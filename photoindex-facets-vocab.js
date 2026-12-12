/* ------------------------------------------------------------------
   PHOTOINDEX FACET VOCABULARY (client)
   Source: PhotoIndex Controlled Vocabulary v6.2, with the additions
   named in the tagging skill up to v7.5 (site terms, aluminium, sunscreen,
   fins, curtain wall, Details group). Brisbane Inner City is retired.
   Physical Condition, Development Status and urban process terms are
   no longer tagged and have no checkbox.

   Terms are lowercase as written in Keywords. Matching is done by the
   Worker against normalised IPTC Keywords (lowercase, spaces collapsed).
   OR inside a group, AND between groups.
   CHECK BEFORE DEPLOY: compare with PHOTOINDEX_CONTROLLED_VOCABULARY_v7_5.md.
------------------------------------------------------------------ */

var PI_VOCAB = {

  version: '7.5',

  groups: [
    {
      id: 'region',
      label: 'Region',
      section: '1. Location',
      part: 1,
      terms: [
        { t: 'Australia' },
        { t: 'Queensland' },
        { t: 'Brisbane' },
        { t: 'Brisbane River' }
      ]
    },

    {
      id: 'suburb',
      label: 'Suburb',
      section: '1. Location',
      part: 1,
      terms: [
        { t: 'Albion' },
        { t: 'Bowen Hills' },
        { t: 'Brisbane City' },
        { t: 'Fortitude Valley' },
        { t: 'Herston' },
        { t: 'Kangaroo Point' },
        { t: 'Kelvin Grove' },
        { t: 'Milton' },
        { t: 'New Farm' },
        { t: 'Newstead' },
        { t: 'Paddington' },
        { t: 'Red Hill' },
        { t: 'South Brisbane' },
        { t: 'Spring Hill' },
        { t: 'Teneriffe' },
        { t: 'West End' },
        { t: 'Woolloongabba' }
      ]
    },

    {
      id: 'year',
      label: 'Year',
      section: '2. Time',
      part: 1,
      terms: [
        { t: '2026' },
        { t: '2027' },
        { t: '2028' },
        { t: '2029' },
        { t: '2030' },
        { t: '2031' },
        { t: '2032' },
        { t: '2033' }
      ]
    },

    {
      id: 'housing',
      label: 'Housing',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'queenslander' },
        { t: 'cottage' },
        { t: 'terrace' },
        { t: 'duplex' },
        { t: 'townhouse' },
        { t: 'apartment' },
        { t: 'social housing' },
        { t: 'student housing' }
      ]
    },

    {
      id: 'commercial',
      label: 'Commercial',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'office' },
        { t: 'shopfront' },
        { t: 'shopping centre' },
        { t: 'hotel' },
        { t: 'cafe' },
        { t: 'restaurant' },
        { t: 'pub' },
        { t: 'bar' },
        { t: 'kiosk' },
        { t: 'mixed use' }
      ]
    },

    {
      id: 'public',
      label: 'Public',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'school' },
        { t: 'university' },
        { t: 'hospital' },
        { t: 'clinic' },
        { t: 'government' },
        { t: 'library' },
        { t: 'museum' },
        { t: 'gallery' },
        { t: 'theatre' },
        { t: 'stadium' },
        { t: 'church' },
        { t: 'place of worship' },
        { t: 'community centre' }
      ]
    },

    {
      id: 'industrial',
      label: 'Industrial',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'warehouse' },
        { t: 'factory' },
        { t: 'parking structure' }
      ]
    },

    {
      id: 'height',
      label: 'Height',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'lowrise' },
        { t: 'midrise' },
        { t: 'highrise' }
      ]
    },

    {
      id: 'heritage',
      label: 'Heritage',
      section: '3. Typology & use',
      part: 1,
      terms: [
        { t: 'heritage' },
        { t: 'adaptive reuse' }
      ]
    },

    {
      id: 'site',
      label: 'Site',
      section: '4. Site',
      part: 1,
      note: 'From visible evidence only.',
      terms: [
        { t: 'construction site' },
        { t: 'demolition site' },
        { t: 'vacant site' }
      ]
    },

    {
      id: 'site-elements',
      label: 'Site elements',
      section: '4. Site',
      part: 1,
      note: 'Only when part of the primary or second subject.',
      terms: [
        { t: 'crane' },
        { t: 'scaffolding' },
        { t: 'hoarding' },
        { t: 'excavation' },
        { t: 'site fencing' }
      ]
    },

    {
      id: 'architecture',
      label: 'Architecture & material',
      section: '5. Architecture & material',
      part: 1,
      terms: [
        { t: 'verandah' },
        { t: 'sleepout' },
        { t: 'awning' },
        { t: 'stumps' },
        { t: 'louvre' },
        { t: 'breezeway' },
        { t: 'balcony' },
        { t: 'roof' },
        { t: 'facade' },
        { t: 'weatherboard' },
        { t: 'corrugated' },
        { t: 'brick' },
        { t: 'concrete' },
        { t: 'timber' },
        { t: 'glass' },
        { t: 'metal' },
        { t: 'aluminium' },
        { t: 'stone' },
        { t: 'sandstone' },
        { t: 'tile' },
        { t: 'cast iron' },
        { t: 'render' },
        { t: 'gable' },
        { t: 'colonnade' }
      ]
    },

    {
      id: 'components',
      label: 'Components',
      section: '5. Architecture & material',
      part: 1,
      note: 'Naming words need a source for the building.',
      terms: [
        { t: 'podium' },
        { t: 'parapet' },
        { t: 'pediment' },
        { t: 'portico' },
        { t: 'sunscreen' },
        { t: 'fins' },
        { t: 'curtain wall' }
      ]
    },

    {
      id: 'details',
      label: 'Details',
      section: '5. Architecture & material',
      part: 1,
      note: 'Close-ups only. Added in v7.5.',
      terms: [
        { t: 'column' },
        { t: 'capital' },
        { t: 'cornice' },
        { t: 'arch' },
        { t: 'keystone' },
        { t: 'bracket' },
        { t: 'tympanum' },
        { t: 'relief' },
        { t: 'pilaster' },
        { t: 'balustrade' },
        { t: 'window' },
        { t: 'door' }
      ]
    },

    {
      id: 'urban',
      label: 'Urban context & infrastructure',
      section: '6. Urban context',
      part: 1,
      terms: [
        { t: 'street' },
        { t: 'laneway' },
        { t: 'bikeway' },
        { t: 'footpath' },
        { t: 'intersection' },
        { t: 'roundabout' },
        { t: 'overpass' },
        { t: 'underpass' },
        { t: 'tunnel' },
        { t: 'retaining wall' },
        { t: 'hill' },
        { t: 'cliff' },
        { t: 'bridge' },
        { t: 'train station' },
        { t: 'bus stop' },
        { t: 'ferry terminal' },
        { t: 'pontoon' },
        { t: 'railway' },
        { t: 'powerlines' },
        { t: 'streetlight' },
        { t: 'traffic light' },
        { t: 'bench' },
        { t: 'bin' },
        { t: 'bollard' },
        { t: 'hydrant' },
        { t: 'postbox' },
        { t: 'fence' },
        { t: 'river' },
        { t: 'creek' },
        { t: 'park' },
        { t: 'reserve' },
        { t: 'tree' },
        { t: 'palm' },
        { t: 'lawn' },
        { t: 'garden' },
        { t: 'planter' },
        { t: 'plaza' },
        { t: 'canopy' },
        { t: 'overgrowth' },
        { t: 'statue' },
        { t: 'sculpture' },
        { t: 'memorial' },
        { t: 'clock tower' },
        { t: 'stairs' },
        { t: 'driveway' },
        { t: 'paving' }
      ]
    },

    {
      id: 'signage',
      label: 'Visual communication',
      section: '7. Visual communication',
      part: 1,
      terms: [
        { t: 'roadsign' },
        { t: 'streetsign' },
        { t: 'wayfinding' },
        { t: 'shop sign' },
        { t: 'billboard' },
        { t: 'neon' },
        { t: 'plaque' },
        { t: 'mural' },
        { t: 'graffiti' },
        { t: 'signage' },
        { t: 'development sign' }
      ]
    },

    {
      id: 'scale',
      label: 'Scale & perspective',
      section: '8. Scale & perspective',
      part: 1,
      terms: [
        { t: 'wide shot' },
        { t: 'elevation' },
        { t: 'perspective' },
        { t: 'detail' },
        { t: 'aerial' },
        { t: 'elevated view' },
        { t: 'skyline' }
      ]
    },

    {
      id: 'brisbane-2032',
      label: 'Brisbane 2032',
      section: '9. Brisbane 2032',
      part: 1,
      note: 'Only inside a confirmed zone.',
      terms: [
        { t: 'olympic venue' },
        { t: 'olympic precinct' },
        { t: 'olympic infrastructure' },
        { t: 'transport upgrade' },
        { t: 'athlete village' },
        { t: 'temporary structure' },
        { t: 'legacy project' }
      ]
    },

    {
      id: 'light',
      label: 'Light & atmosphere',
      section: '10. Light & atmosphere',
      part: 2,
      terms: [
        { t: 'morning' },
        { t: 'midday' },
        { t: 'afternoon' },
        { t: 'evening' },
        { t: 'night' },
        { t: 'golden hour' },
        { t: 'blue hour' },
        { t: 'sunset light' },
        { t: 'city lights' },
        { t: 'daylight' },
        { t: 'overcast' },
        { t: 'clear sky' },
        { t: 'wet weather' },
        { t: 'after rain' },
        { t: 'reflection' },
        { t: 'shadow' }
      ]
    },

    {
      id: 'era',
      label: 'Architectural eras',
      section: '11. Architectural eras',
      part: 2,
      note: 'Each needs a source. Never from appearance.',
      terms: [
        { t: 'victorian' },
        { t: 'federation' },
        { t: 'interwar' },
        { t: 'late modernism' },
        { t: 'brutalism' },
        { t: 'postmodern' }
      ]
    }

  ]
};

/* Shared normalisation. Must stay identical to the Worker's norm(). */
function piNormTerm(s) {
  return String(s).toLowerCase().replace(/\s+/g, ' ').replace(/[.,;]+$/, '').trim();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PI_VOCAB: PI_VOCAB, piNormTerm: piNormTerm };
}
