import { Type, type Static } from 'typebox'

export const MissDistanceSchema = Type.Object(
  {
    astronomical: Type.Optional(Type.String()),
    kilometers: Type.Optional(Type.String()),
    lunar: Type.Optional(Type.String()),
    miles: Type.Optional(Type.String()),
  },
  { ref: 'MissDistance' },
)

export type MissDistance = Static<typeof MissDistanceSchema>

export const RelVelocitySchema = Type.Object(
  {
    kilometers_per_hour: Type.Optional(Type.String()),
    miles_per_hour: Type.Optional(Type.String()),
  },
  { ref: 'RelVelocity' },
)

export type RelVelocity = Static<typeof RelVelocitySchema>

export const CloseApproachDataSchema = Type.Object(
  {
    close_approach_date: Type.Optional(Type.String()),
    close_approach_date_full: Type.Optional(Type.String()),
    epoch_date_close_approach: Type.Optional(Type.Integer()),
    miss_distance: Type.Optional(MissDistanceSchema),
    orbiting_body: Type.Optional(Type.String()),
    relative_velocity: Type.Optional(RelVelocitySchema),
  },
  { ref: 'CloseApproachData' },
)

export type CloseApproachData = Static<typeof CloseApproachDataSchema>

export const EstimatedDiameterSchema = Type.Object(
  {
    estimated_diameter_max: Type.Optional(
      Type.Number({
        description:
          'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
      }),
    ),
    estimated_diameter_min: Type.Optional(
      Type.Number({
        description:
          'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
      }),
    ),
  },
  { ref: 'EstimatedDiameter' },
)

export type EstimatedDiameter = Static<typeof EstimatedDiameterSchema>

export const EstimatedDiameterContainerSchema = Type.Object(
  {
    feet: Type.Optional(EstimatedDiameterSchema),
    kilometers: Type.Optional(EstimatedDiameterSchema),
    meters: Type.Optional(EstimatedDiameterSchema),
    miles: Type.Optional(EstimatedDiameterSchema),
  },
  { ref: 'EstimatedDiameterContainer' },
)

export type EstimatedDiameterContainer = Static<typeof EstimatedDiameterContainerSchema>

export const HashMapStringListNearEarthObjectSchema = Type.Any({
  ref: 'HashMap_string_List_NearEarthObject_',
})

export type HashMapStringListNearEarthObject = Static<typeof HashMapStringListNearEarthObjectSchema>

export const OrbitClassSchema = Type.Object(
  {
    orbit_class_description: Type.Optional(Type.String()),
    orbit_class_range: Type.Optional(Type.String()),
    orbit_class_type: Type.Optional(
      Type.Union([
        Type.Literal('IEO'),
        Type.Literal('ATE'),
        Type.Literal('APO'),
        Type.Literal('AMO'),
        Type.Literal('MCA'),
        Type.Literal('IMB'),
        Type.Literal('MBA'),
        Type.Literal('OMB'),
        Type.Literal('TJN'),
        Type.Literal('CEN'),
        Type.Literal('TNO'),
        Type.Literal('PAA'),
        Type.Literal('HYA'),
        Type.Literal('HYP'),
        Type.Literal('PAR'),
        Type.Literal('COM'),
        Type.Literal('JFC'),
        Type.Literal('HTC'),
        Type.Literal('ETC'),
        Type.Literal('CTC'),
        Type.Literal('JFc'),
      ]),
    ),
  },
  { ref: 'OrbitClass' },
)

export type OrbitClass = Static<typeof OrbitClassSchema>

export const OrbitalDataSchema = Type.Object(
  {
    aphelion_distance: Type.Optional(Type.String()),
    ascending_node_longitude: Type.Optional(Type.String()),
    data_arc_in_days: Type.Optional(Type.Integer()),
    eccentricity: Type.Optional(Type.String()),
    epoch_osculation: Type.Optional(Type.String()),
    equinox: Type.Optional(Type.String()),
    first_observation_date: Type.Optional(Type.String()),
    inclination: Type.Optional(Type.String()),
    jupiter_tisserand_invariant: Type.Optional(Type.String()),
    last_observation_date: Type.Optional(Type.String()),
    mean_anomaly: Type.Optional(Type.String()),
    mean_motion: Type.Optional(Type.String()),
    minimum_orbit_intersection: Type.Optional(Type.String()),
    observations_used: Type.Optional(Type.Integer()),
    orbit_class: Type.Optional(OrbitClassSchema),
    orbit_determination_date: Type.Optional(Type.String()),
    orbit_id: Type.Optional(Type.String()),
    orbit_uncertainty: Type.Optional(Type.String()),
    orbital_period: Type.Optional(Type.String()),
    perihelion_argument: Type.Optional(Type.String()),
    perihelion_distance: Type.Optional(Type.String()),
    perihelion_time: Type.Optional(Type.String()),
    semi_major_axis: Type.Optional(Type.String()),
  },
  { ref: 'OrbitalData' },
)

export type OrbitalData = Static<typeof OrbitalDataSchema>

export const NearEarthObjectSchema = Type.Object(
  {
    absolute_magnitude_h: Type.Optional(
      Type.Number({ description: 'Is a measure of an asteroids brightness' }),
    ),
    close_approach_data: Type.Optional(
      Type.Array(CloseApproachDataSchema, {
        description: 'Close approach information of the Asteroid',
      }),
    ),
    designation: Type.Optional(Type.String()),
    estimated_diameter: Type.Optional(EstimatedDiameterContainerSchema),
    is_potentially_hazardous_asteroid: Type.Optional(Type.Boolean()),
    is_sentry_object: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    name_limited: Type.Optional(Type.String()),
    nasa_jpl_url: Type.Optional(
      Type.String({ description: 'A Link to the NASA JPL Small-Body Database website' }),
    ),
    neo_reference_id: Type.Optional(
      Type.String({
        description:
          'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
      }),
    ),
    orbital_data: Type.Optional(OrbitalDataSchema),
    sentry_data: Type.Optional(Type.String()),
  },
  { ref: 'NearEarthObject' },
)

export type NearEarthObject = Static<typeof NearEarthObjectSchema>

export const NearEarthObjectListSchema = Type.Object(
  {
    element_count: Type.Optional(Type.Integer({ description: 'Number of NEOs in list' })),
    links: Type.Optional(Type.Object({}, { description: 'Hypermedia links to collection' })),
    near_earth_objects: Type.Optional(HashMapStringListNearEarthObjectSchema),
  },
  { ref: 'NearEarthObjectList' },
)

export type NearEarthObjectList = Static<typeof NearEarthObjectListSchema>

export const PageMetaDataSchema = Type.Object(
  {
    number: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Integer()),
    total_elements: Type.Optional(Type.Integer()),
    total_pages: Type.Optional(Type.Integer()),
  },
  { ref: 'PageMetaData' },
)

export type PageMetaData = Static<typeof PageMetaDataSchema>

export const SentryImpactRiskObjectSchema = Type.Object(
  {
    Palermo_scale_max: Type.Optional(Type.String()),
    absolute_magnitude: Type.Optional(Type.String()),
    average_lunar_distance: Type.Optional(Type.Number()),
    designation: Type.Optional(Type.String()),
    estimated_diameter: Type.Optional(Type.String()),
    fullname: Type.Optional(Type.String()),
    impact_probability: Type.Optional(Type.String()),
    is_active_sentry_object: Type.Optional(Type.Boolean()),
    last_obs: Type.Optional(Type.String()),
    last_obs_jd: Type.Optional(Type.String()),
    palermo_scale_ave: Type.Optional(Type.String()),
    potential_impacts: Type.Optional(Type.String()),
    removal_date: Type.Optional(Type.String()),
    sentryId: Type.Optional(Type.String()),
    torino_scale: Type.Optional(Type.String()),
    v_infinity: Type.Optional(Type.String()),
    year_range_max: Type.Optional(Type.String()),
    year_range_min: Type.Optional(Type.String()),
  },
  { ref: 'SentryImpactRiskObject' },
)

export type SentryImpactRiskObject = Static<typeof SentryImpactRiskObjectSchema>

export const SentryObjectPagingDtoSchema = Type.Object(
  {
    links: Type.Optional(Type.Object({})),
    page: Type.Optional(PageMetaDataSchema),
    sentry_objects: Type.Optional(Type.Array(SentryImpactRiskObjectSchema)),
  },
  { ref: 'SentryObjectPagingDto' },
)

export type SentryObjectPagingDto = Static<typeof SentryObjectPagingDtoSchema>

export const URLSchema = Type.Object(
  {
    authority: Type.Optional(Type.String()),
    content: Type.Optional(Type.Object({})),
    defaultPort: Type.Optional(Type.Integer()),
    file: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    ref: Type.Optional(Type.String()),
    userInfo: Type.Optional(Type.String()),
  },
  { ref: 'URL' },
)

export type URL = Static<typeof URLSchema>

export const StatisticsSchema = Type.Object(
  {
    close_approach_count: Type.Optional(
      Type.Integer({
        description: 'Number of Close Approach listings across all NEOs listed in NeoWs',
      }),
    ),
    last_updated: Type.Optional(
      Type.String({ description: 'TimeStamp the last time the DB was updated' }),
    ),
    nasa_jpl_url: Type.Optional(URLSchema),
    near_earth_object_count: Type.Optional(
      Type.Integer({ description: 'Number of NearEarthObjects listed in NeoWs' }),
    ),
    source: Type.Optional(Type.String()),
  },
  { ref: 'Statistics' },
)

export type Statistics = Static<typeof StatisticsSchema>
