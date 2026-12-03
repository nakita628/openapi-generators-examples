import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MissDistanceSchema = v.partial(
  v.object({
    astronomical: v.string(),
    kilometers: v.string(),
    lunar: v.string(),
    miles: v.string(),
  }),
)

export type MissDistance = v.InferOutput<typeof MissDistanceSchema>

export const RelVelocitySchema = v.partial(
  v.object({ kilometers_per_hour: v.string(), miles_per_hour: v.string() }),
)

export type RelVelocity = v.InferOutput<typeof RelVelocitySchema>

export const CloseApproachDataSchema = v.partial(
  v.object({
    close_approach_date: v.string(),
    close_approach_date_full: v.string(),
    epoch_date_close_approach: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    miss_distance: MissDistanceSchema,
    orbiting_body: v.string(),
    relative_velocity: RelVelocitySchema,
  }),
)

export type CloseApproachData = v.InferOutput<typeof CloseApproachDataSchema>

export const EstimatedDiameterSchema = v.partial(
  v.object({
    estimated_diameter_max: v.pipe(
      v.number(),
      v.description(
        'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
      ),
    ),
    estimated_diameter_min: v.pipe(
      v.number(),
      v.description(
        'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
      ),
    ),
  }),
)

export type EstimatedDiameter = v.InferOutput<typeof EstimatedDiameterSchema>

export const EstimatedDiameterContainerSchema = v.partial(
  v.object({
    feet: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter feet')),
    kilometers: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter kilometer')),
    meters: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter meter')),
    miles: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter miles')),
  }),
)

export type EstimatedDiameterContainer = v.InferOutput<typeof EstimatedDiameterContainerSchema>

export const HashMapStringListNearEarthObjectSchema = v.any()

export type HashMapStringListNearEarthObject = v.InferOutput<
  typeof HashMapStringListNearEarthObjectSchema
>

export const OrbitClassSchema = v.partial(
  v.object({
    orbit_class_description: v.string(),
    orbit_class_range: v.string(),
    orbit_class_type: v.picklist([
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
    ]),
  }),
)

export type OrbitClass = v.InferOutput<typeof OrbitClassSchema>

export const OrbitalDataSchema = v.partial(
  v.object({
    aphelion_distance: v.string(),
    ascending_node_longitude: v.string(),
    data_arc_in_days: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    eccentricity: v.string(),
    epoch_osculation: v.string(),
    equinox: v.string(),
    first_observation_date: v.string(),
    inclination: v.string(),
    jupiter_tisserand_invariant: v.string(),
    last_observation_date: v.string(),
    mean_anomaly: v.string(),
    mean_motion: v.string(),
    minimum_orbit_intersection: v.string(),
    observations_used: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    orbit_class: OrbitClassSchema,
    orbit_determination_date: v.string(),
    orbit_id: v.string(),
    orbit_uncertainty: v.string(),
    orbital_period: v.string(),
    perihelion_argument: v.string(),
    perihelion_distance: v.string(),
    perihelion_time: v.string(),
    semi_major_axis: v.string(),
  }),
)

export type OrbitalData = v.InferOutput<typeof OrbitalDataSchema>

export const NearEarthObjectSchema = v.partial(
  v.object({
    absolute_magnitude_h: v.pipe(
      v.number(),
      v.description('Is a measure of an asteroids brightness'),
    ),
    close_approach_data: v.pipe(
      v.array(CloseApproachDataSchema),
      v.description('Close approach information of the Asteroid'),
    ),
    designation: v.string(),
    estimated_diameter: v.pipe(
      EstimatedDiameterContainerSchema,
      v.description('A collection of estimated diameters (kilometers, meters, miles, feet'),
    ),
    is_potentially_hazardous_asteroid: v.boolean(),
    is_sentry_object: v.boolean(),
    name: v.string(),
    name_limited: v.string(),
    nasa_jpl_url: v.pipe(
      v.string(),
      v.description('A Link to the NASA JPL Small-Body Database website'),
    ),
    neo_reference_id: v.pipe(
      v.string(),
      v.description(
        'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
      ),
    ),
    orbital_data: v.pipe(OrbitalDataSchema, v.description('Orbital information of t1he asteroid')),
    sentry_data: v.string(),
  }),
)

export type NearEarthObject = v.InferOutput<typeof NearEarthObjectSchema>

export const NearEarthObjectListSchema = v.partial(
  v.object({
    element_count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of NEOs in list'),
    ),
    links: v.pipe(v.object({}), v.description('Hypermedia links to collection')),
    near_earth_objects: v.pipe(
      HashMapStringListNearEarthObjectSchema,
      v.description('A collection of NearEarthObjects'),
    ),
  }),
)

export type NearEarthObjectList = v.InferOutput<typeof NearEarthObjectListSchema>

export const PageMetaDataSchema = v.partial(
  v.object({
    number: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_elements: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    total_pages: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type PageMetaData = v.InferOutput<typeof PageMetaDataSchema>

export const SentryImpactRiskObjectSchema = v.partial(
  v.object({
    Palermo_scale_max: v.string(),
    absolute_magnitude: v.string(),
    average_lunar_distance: v.number(),
    designation: v.string(),
    estimated_diameter: v.string(),
    fullname: v.string(),
    impact_probability: v.string(),
    is_active_sentry_object: v.boolean(),
    last_obs: v.string(),
    last_obs_jd: v.string(),
    palermo_scale_ave: v.string(),
    potential_impacts: v.string(),
    removal_date: v.string(),
    sentryId: v.string(),
    torino_scale: v.string(),
    v_infinity: v.string(),
    year_range_max: v.string(),
    year_range_min: v.string(),
  }),
)

export type SentryImpactRiskObject = v.InferOutput<typeof SentryImpactRiskObjectSchema>

export const SentryObjectPagingDtoSchema = v.partial(
  v.object({
    links: v.object({}),
    page: PageMetaDataSchema,
    sentry_objects: v.array(SentryImpactRiskObjectSchema),
  }),
)

export type SentryObjectPagingDto = v.InferOutput<typeof SentryObjectPagingDtoSchema>

export const URLSchema = v.partial(
  v.object({
    authority: v.string(),
    content: v.object({}),
    defaultPort: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    file: v.string(),
    host: v.string(),
    path: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    protocol: v.string(),
    query: v.string(),
    ref: v.string(),
    userInfo: v.string(),
  }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const StatisticsSchema = v.partial(
  v.object({
    close_approach_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of Close Approach listings across all NEOs listed in NeoWs'),
    ),
    last_updated: v.pipe(v.string(), v.description('TimeStamp the last time the DB was updated')),
    nasa_jpl_url: URLSchema,
    near_earth_object_count: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Number of NearEarthObjects listed in NeoWs'),
    ),
    source: v.string(),
  }),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>

export const getRestV1FeedHandler = defineHandler({
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      detailed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NearEarthObjectListSchema,
})

export const getRestV1FeedTodayHandler = defineHandler({
  query: v.partial(
    v.object({
      detailed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NearEarthObjectListSchema,
})

export const getRestV1NeoBrowseHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: NearEarthObjectSchema,
})

export const getRestV1NeoSentryHandler = defineHandler({
  query: v.object({
    is_active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: SentryObjectPagingDtoSchema,
})

export const getRestV1NeoSentryAsteroidIdHandler = defineHandler({
  param: v.object({ asteroid_id: v.string() }),
  response: SentryImpactRiskObjectSchema,
})

export const getRestV1NeoAsteroidIdHandler = defineHandler({
  param: v.object({ asteroid_id: v.string() }),
  response: NearEarthObjectSchema,
})

export const getRestV1StatsHandler = defineHandler({ response: StatisticsSchema })
