import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MissDistanceSchema = type({
  'astronomical?': 'string',
  'kilometers?': 'string',
  'lunar?': 'string',
  'miles?': 'string',
})

export type MissDistance = typeof MissDistanceSchema.infer

export const RelVelocitySchema = type({
  'kilometers_per_hour?': 'string',
  'miles_per_hour?': 'string',
})

export type RelVelocity = typeof RelVelocitySchema.infer

export const CloseApproachDataSchema = type({
  'close_approach_date?': 'string',
  'close_approach_date_full?': 'string',
  'epoch_date_close_approach?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'miss_distance?': MissDistanceSchema,
  'orbiting_body?': 'string',
  'relative_velocity?': RelVelocitySchema,
})

export type CloseApproachData = typeof CloseApproachDataSchema.infer

export const EstimatedDiameterSchema = type({
  'estimated_diameter_max?': type('number').describe(
    'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
  ),
  'estimated_diameter_min?': type('number').describe(
    'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
  ),
})

export type EstimatedDiameter = typeof EstimatedDiameterSchema.infer

export const EstimatedDiameterContainerSchema = type({
  'feet?': EstimatedDiameterSchema.describe('estimated diameter feet'),
  'kilometers?': EstimatedDiameterSchema.describe('estimated diameter kilometer'),
  'meters?': EstimatedDiameterSchema.describe('estimated diameter meter'),
  'miles?': EstimatedDiameterSchema.describe('estimated diameter miles'),
})

export type EstimatedDiameterContainer = typeof EstimatedDiameterContainerSchema.infer

export const HashMapStringListNearEarthObjectSchema = type('unknown')

export type HashMapStringListNearEarthObject = typeof HashMapStringListNearEarthObjectSchema.infer

export const OrbitClassSchema = type({
  'orbit_class_description?': 'string',
  'orbit_class_range?': 'string',
  'orbit_class_type?': type.enumerated(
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
  ),
})

export type OrbitClass = typeof OrbitClassSchema.infer

export const OrbitalDataSchema = type({
  'aphelion_distance?': 'string',
  'ascending_node_longitude?': 'string',
  'data_arc_in_days?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'eccentricity?': 'string',
  'epoch_osculation?': 'string',
  'equinox?': 'string',
  'first_observation_date?': 'string',
  'inclination?': 'string',
  'jupiter_tisserand_invariant?': 'string',
  'last_observation_date?': 'string',
  'mean_anomaly?': 'string',
  'mean_motion?': 'string',
  'minimum_orbit_intersection?': 'string',
  'observations_used?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'orbit_class?': OrbitClassSchema,
  'orbit_determination_date?': 'string',
  'orbit_id?': 'string',
  'orbit_uncertainty?': 'string',
  'orbital_period?': 'string',
  'perihelion_argument?': 'string',
  'perihelion_distance?': 'string',
  'perihelion_time?': 'string',
  'semi_major_axis?': 'string',
})

export type OrbitalData = typeof OrbitalDataSchema.infer

export const NearEarthObjectSchema = type({
  'absolute_magnitude_h?': type('number').describe('Is a measure of an asteroids brightness'),
  'close_approach_data?': type(CloseApproachDataSchema)
    .array()
    .describe('Close approach information of the Asteroid'),
  'designation?': 'string',
  'estimated_diameter?': EstimatedDiameterContainerSchema.describe(
    'A collection of estimated diameters (kilometers, meters, miles, feet',
  ),
  'is_potentially_hazardous_asteroid?': 'boolean',
  'is_sentry_object?': 'boolean',
  'name?': 'string',
  'name_limited?': 'string',
  'nasa_jpl_url?': type('string').describe('A Link to the NASA JPL Small-Body Database website'),
  'neo_reference_id?': type('string').describe(
    'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
  ),
  'orbital_data?': OrbitalDataSchema.describe('Orbital information of t1he asteroid'),
  'sentry_data?': 'string',
})

export type NearEarthObject = typeof NearEarthObjectSchema.infer

export const NearEarthObjectListSchema = type({
  'element_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of NEOs in list',
  ),
  'links?': type({}).describe('Hypermedia links to collection'),
  'near_earth_objects?': HashMapStringListNearEarthObjectSchema.describe(
    'A collection of NearEarthObjects',
  ),
})

export type NearEarthObjectList = typeof NearEarthObjectListSchema.infer

export const PageMetaDataSchema = type({
  'number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_elements?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total_pages?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PageMetaData = typeof PageMetaDataSchema.infer

export const SentryImpactRiskObjectSchema = type({
  'Palermo_scale_max?': 'string',
  'absolute_magnitude?': 'string',
  'average_lunar_distance?': 'number',
  'designation?': 'string',
  'estimated_diameter?': 'string',
  'fullname?': 'string',
  'impact_probability?': 'string',
  'is_active_sentry_object?': 'boolean',
  'last_obs?': 'string',
  'last_obs_jd?': 'string',
  'palermo_scale_ave?': 'string',
  'potential_impacts?': 'string',
  'removal_date?': 'string',
  'sentryId?': 'string',
  'torino_scale?': 'string',
  'v_infinity?': 'string',
  'year_range_max?': 'string',
  'year_range_min?': 'string',
})

export type SentryImpactRiskObject = typeof SentryImpactRiskObjectSchema.infer

export const SentryObjectPagingDtoSchema = type({
  'links?': type({}),
  'page?': PageMetaDataSchema,
  'sentry_objects?': type(SentryImpactRiskObjectSchema).array(),
})

export type SentryObjectPagingDto = typeof SentryObjectPagingDtoSchema.infer

export const URLSchema = type({
  'authority?': 'string',
  'content?': type({}),
  'defaultPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'file?': 'string',
  'host?': 'string',
  'path?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'protocol?': 'string',
  'query?': 'string',
  'ref?': 'string',
  'userInfo?': 'string',
})

export type URL = typeof URLSchema.infer

export const StatisticsSchema = type({
  'close_approach_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of Close Approach listings across all NEOs listed in NeoWs'),
  'last_updated?': type('string').describe('TimeStamp the last time the DB was updated'),
  'nasa_jpl_url?': URLSchema,
  'near_earth_object_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of NearEarthObjects listed in NeoWs'),
  'source?': 'string',
})

export type Statistics = typeof StatisticsSchema.infer

export const getRestV1FeedHandler = defineHandler({
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NearEarthObjectListSchema['~standard'] },
})

export const getRestV1FeedTodayHandler = defineHandler({
  query: {
    '~standard': type({
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NearEarthObjectListSchema['~standard'] },
})

export const getRestV1NeoBrowseHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NearEarthObjectSchema['~standard'] },
})

export const getRestV1NeoSentryHandler = defineHandler({
  query: {
    '~standard': type({
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SentryObjectPagingDtoSchema['~standard'] },
})

export const getRestV1NeoSentryAsteroidIdHandler = defineHandler({
  param: { '~standard': type({ asteroid_id: 'string' })['~standard'] },
  response: { '~standard': SentryImpactRiskObjectSchema['~standard'] },
})

export const getRestV1NeoAsteroidIdHandler = defineHandler({
  param: { '~standard': type({ asteroid_id: 'string' })['~standard'] },
  response: { '~standard': NearEarthObjectSchema['~standard'] },
})

export const getRestV1StatsHandler = defineHandler({
  response: { '~standard': StatisticsSchema['~standard'] },
})
