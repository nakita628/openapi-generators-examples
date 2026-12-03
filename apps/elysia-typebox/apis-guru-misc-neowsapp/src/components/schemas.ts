import { t } from 'elysia'

export const MissDistanceSchema = t.Object({
  astronomical: t.Optional(t.String()),
  kilometers: t.Optional(t.String()),
  lunar: t.Optional(t.String()),
  miles: t.Optional(t.String()),
})

export const RelVelocitySchema = t.Object({
  kilometers_per_hour: t.Optional(t.String()),
  miles_per_hour: t.Optional(t.String()),
})

export const CloseApproachDataSchema = t.Object({
  close_approach_date: t.Optional(t.String()),
  close_approach_date_full: t.Optional(t.String()),
  epoch_date_close_approach: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  miss_distance: t.Optional(MissDistanceSchema),
  orbiting_body: t.Optional(t.String()),
  relative_velocity: t.Optional(RelVelocitySchema),
})

export const EstimatedDiameterSchema = t.Object({
  estimated_diameter_max: t.Optional(
    t.Number({
      format: 'double',
      description:
        'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
    }),
  ),
  estimated_diameter_min: t.Optional(
    t.Number({
      format: 'double',
      description:
        'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
    }),
  ),
})

export const EstimatedDiameterContainerSchema = t.Object({
  feet: t.Optional(EstimatedDiameterSchema),
  kilometers: t.Optional(EstimatedDiameterSchema),
  meters: t.Optional(EstimatedDiameterSchema),
  miles: t.Optional(EstimatedDiameterSchema),
})

export const HashMapStringListNearEarthObjectSchema = t.Unknown()

export const OrbitClassSchema = t.Object({
  orbit_class_description: t.Optional(t.String()),
  orbit_class_range: t.Optional(t.String()),
  orbit_class_type: t.Optional(
    t.UnionEnum(
      [
        'IEO',
        'ATE',
        'APO',
        'AMO',
        'MCA',
        'IMB',
        'MBA',
        'OMB',
        'TJN',
        'CEN',
        'TNO',
        'PAA',
        'HYA',
        'HYP',
        'PAR',
        'COM',
        'JFC',
        'HTC',
        'ETC',
        'CTC',
        'JFc',
      ],
      { default: undefined },
    ),
  ),
})

export const OrbitalDataSchema = t.Object({
  aphelion_distance: t.Optional(t.String()),
  ascending_node_longitude: t.Optional(t.String()),
  data_arc_in_days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  eccentricity: t.Optional(t.String()),
  epoch_osculation: t.Optional(t.String()),
  equinox: t.Optional(t.String()),
  first_observation_date: t.Optional(t.String()),
  inclination: t.Optional(t.String()),
  jupiter_tisserand_invariant: t.Optional(t.String()),
  last_observation_date: t.Optional(t.String()),
  mean_anomaly: t.Optional(t.String()),
  mean_motion: t.Optional(t.String()),
  minimum_orbit_intersection: t.Optional(t.String()),
  observations_used: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  orbit_class: t.Optional(OrbitClassSchema),
  orbit_determination_date: t.Optional(t.String()),
  orbit_id: t.Optional(t.String()),
  orbit_uncertainty: t.Optional(t.String()),
  orbital_period: t.Optional(t.String()),
  perihelion_argument: t.Optional(t.String()),
  perihelion_distance: t.Optional(t.String()),
  perihelion_time: t.Optional(t.String()),
  semi_major_axis: t.Optional(t.String()),
})

export const NearEarthObjectSchema = t.Object({
  absolute_magnitude_h: t.Optional(
    t.Number({ format: 'double', description: 'Is a measure of an asteroids brightness' }),
  ),
  close_approach_data: t.Optional(
    t.Array(CloseApproachDataSchema, { description: 'Close approach information of the Asteroid' }),
  ),
  designation: t.Optional(t.String()),
  estimated_diameter: t.Optional(EstimatedDiameterContainerSchema),
  is_potentially_hazardous_asteroid: t.Optional(t.Boolean()),
  is_sentry_object: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  name_limited: t.Optional(t.String()),
  nasa_jpl_url: t.Optional(
    t.String({ description: 'A Link to the NASA JPL Small-Body Database website' }),
  ),
  neo_reference_id: t.Optional(
    t.String({
      description:
        'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
    }),
  ),
  orbital_data: t.Optional(OrbitalDataSchema),
  sentry_data: t.Optional(t.String()),
})

export const NearEarthObjectListSchema = t.Object({
  element_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of NEOs in list',
    }),
  ),
  links: t.Optional(t.Object({}, { description: 'Hypermedia links to collection' })),
  near_earth_objects: t.Optional(HashMapStringListNearEarthObjectSchema),
})

export const PageMetaDataSchema = t.Object({
  number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_elements: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  total_pages: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SentryImpactRiskObjectSchema = t.Object({
  Palermo_scale_max: t.Optional(t.String()),
  absolute_magnitude: t.Optional(t.String()),
  average_lunar_distance: t.Optional(t.Number({ format: 'double' })),
  designation: t.Optional(t.String()),
  estimated_diameter: t.Optional(t.String()),
  fullname: t.Optional(t.String()),
  impact_probability: t.Optional(t.String()),
  is_active_sentry_object: t.Optional(t.Boolean()),
  last_obs: t.Optional(t.String()),
  last_obs_jd: t.Optional(t.String()),
  palermo_scale_ave: t.Optional(t.String()),
  potential_impacts: t.Optional(t.String()),
  removal_date: t.Optional(t.String()),
  sentryId: t.Optional(t.String()),
  torino_scale: t.Optional(t.String()),
  v_infinity: t.Optional(t.String()),
  year_range_max: t.Optional(t.String()),
  year_range_min: t.Optional(t.String()),
})

export const SentryObjectPagingDtoSchema = t.Object({
  links: t.Optional(t.Object({})),
  page: t.Optional(PageMetaDataSchema),
  sentry_objects: t.Optional(t.Array(SentryImpactRiskObjectSchema)),
})

export const URLSchema = t.Object({
  authority: t.Optional(t.String()),
  content: t.Optional(t.Object({})),
  defaultPort: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  file: t.Optional(t.String()),
  host: t.Optional(t.String()),
  path: t.Optional(t.String()),
  port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  protocol: t.Optional(t.String()),
  query: t.Optional(t.String()),
  ref: t.Optional(t.String()),
  userInfo: t.Optional(t.String()),
})

export const StatisticsSchema = t.Object({
  close_approach_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of Close Approach listings across all NEOs listed in NeoWs',
    }),
  ),
  last_updated: t.Optional(t.String({ description: 'TimeStamp the last time the DB was updated' })),
  nasa_jpl_url: t.Optional(URLSchema),
  near_earth_object_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of NearEarthObjects listed in NeoWs',
    }),
  ),
  source: t.Optional(t.String()),
})
