import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MissDistanceSchema = Schema.Struct({
  astronomical: Schema.optionalKey(Schema.String),
  kilometers: Schema.optionalKey(Schema.String),
  lunar: Schema.optionalKey(Schema.String),
  miles: Schema.optionalKey(Schema.String),
})

export type MissDistance = Schema.Schema.Type<typeof MissDistanceSchema>

export const RelVelocitySchema = Schema.Struct({
  kilometers_per_hour: Schema.optionalKey(Schema.String),
  miles_per_hour: Schema.optionalKey(Schema.String),
})

export type RelVelocity = Schema.Schema.Type<typeof RelVelocitySchema>

export const CloseApproachDataSchema = Schema.Struct({
  close_approach_date: Schema.optionalKey(Schema.String),
  close_approach_date_full: Schema.optionalKey(Schema.String),
  epoch_date_close_approach: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  miss_distance: Schema.optionalKey(MissDistanceSchema),
  orbiting_body: Schema.optionalKey(Schema.String),
  relative_velocity: Schema.optionalKey(RelVelocitySchema),
})

export type CloseApproachData = Schema.Schema.Type<typeof CloseApproachDataSchema>

export const EstimatedDiameterSchema = Schema.Struct({
  estimated_diameter_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
    }),
  ),
  estimated_diameter_min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
    }),
  ),
})

export type EstimatedDiameter = Schema.Schema.Type<typeof EstimatedDiameterSchema>

export const EstimatedDiameterContainerSchema = Schema.Struct({
  feet: Schema.optionalKey(
    EstimatedDiameterSchema.annotate({ description: 'estimated diameter feet' }),
  ),
  kilometers: Schema.optionalKey(
    EstimatedDiameterSchema.annotate({ description: 'estimated diameter kilometer' }),
  ),
  meters: Schema.optionalKey(
    EstimatedDiameterSchema.annotate({ description: 'estimated diameter meter' }),
  ),
  miles: Schema.optionalKey(
    EstimatedDiameterSchema.annotate({ description: 'estimated diameter miles' }),
  ),
})

export type EstimatedDiameterContainer = Schema.Schema.Type<typeof EstimatedDiameterContainerSchema>

export const HashMapStringListNearEarthObjectSchema = Schema.Unknown

export type HashMapStringListNearEarthObject = Schema.Schema.Type<
  typeof HashMapStringListNearEarthObjectSchema
>

export const OrbitClassSchema = Schema.Struct({
  orbit_class_description: Schema.optionalKey(Schema.String),
  orbit_class_range: Schema.optionalKey(Schema.String),
  orbit_class_type: Schema.optionalKey(
    Schema.Literals([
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
  ),
})

export type OrbitClass = Schema.Schema.Type<typeof OrbitClassSchema>

export const OrbitalDataSchema = Schema.Struct({
  aphelion_distance: Schema.optionalKey(Schema.String),
  ascending_node_longitude: Schema.optionalKey(Schema.String),
  data_arc_in_days: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  eccentricity: Schema.optionalKey(Schema.String),
  epoch_osculation: Schema.optionalKey(Schema.String),
  equinox: Schema.optionalKey(Schema.String),
  first_observation_date: Schema.optionalKey(Schema.String),
  inclination: Schema.optionalKey(Schema.String),
  jupiter_tisserand_invariant: Schema.optionalKey(Schema.String),
  last_observation_date: Schema.optionalKey(Schema.String),
  mean_anomaly: Schema.optionalKey(Schema.String),
  mean_motion: Schema.optionalKey(Schema.String),
  minimum_orbit_intersection: Schema.optionalKey(Schema.String),
  observations_used: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  orbit_class: Schema.optionalKey(OrbitClassSchema),
  orbit_determination_date: Schema.optionalKey(Schema.String),
  orbit_id: Schema.optionalKey(Schema.String),
  orbit_uncertainty: Schema.optionalKey(Schema.String),
  orbital_period: Schema.optionalKey(Schema.String),
  perihelion_argument: Schema.optionalKey(Schema.String),
  perihelion_distance: Schema.optionalKey(Schema.String),
  perihelion_time: Schema.optionalKey(Schema.String),
  semi_major_axis: Schema.optionalKey(Schema.String),
})

export type OrbitalData = Schema.Schema.Type<typeof OrbitalDataSchema>

export const NearEarthObjectSchema = Schema.Struct({
  absolute_magnitude_h: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Is a measure of an asteroids brightness' }),
  ),
  close_approach_data: Schema.optionalKey(
    Schema.Array(CloseApproachDataSchema).annotate({
      description: 'Close approach information of the Asteroid',
    }),
  ),
  designation: Schema.optionalKey(Schema.String),
  estimated_diameter: Schema.optionalKey(
    EstimatedDiameterContainerSchema.annotate({
      description: 'A collection of estimated diameters (kilometers, meters, miles, feet',
    }),
  ),
  is_potentially_hazardous_asteroid: Schema.optionalKey(Schema.Boolean),
  is_sentry_object: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  name_limited: Schema.optionalKey(Schema.String),
  nasa_jpl_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A Link to the NASA JPL Small-Body Database website' }),
  ),
  neo_reference_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
    }),
  ),
  orbital_data: Schema.optionalKey(
    OrbitalDataSchema.annotate({ description: 'Orbital information of t1he asteroid' }),
  ),
  sentry_data: Schema.optionalKey(Schema.String),
})

export type NearEarthObject = Schema.Schema.Type<typeof NearEarthObjectSchema>

export const NearEarthObjectListSchema = Schema.Struct({
  element_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of NEOs in list' }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Hypermedia links to collection' }),
  ),
  near_earth_objects: Schema.optionalKey(
    HashMapStringListNearEarthObjectSchema.annotate({
      description: 'A collection of NearEarthObjects',
    }),
  ),
})

export type NearEarthObjectList = Schema.Schema.Type<typeof NearEarthObjectListSchema>

export const PageMetaDataSchema = Schema.Struct({
  number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total_elements: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  total_pages: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PageMetaData = Schema.Schema.Type<typeof PageMetaDataSchema>

export const SentryImpactRiskObjectSchema = Schema.Struct({
  Palermo_scale_max: Schema.optionalKey(Schema.String),
  absolute_magnitude: Schema.optionalKey(Schema.String),
  average_lunar_distance: Schema.optionalKey(Schema.Number),
  designation: Schema.optionalKey(Schema.String),
  estimated_diameter: Schema.optionalKey(Schema.String),
  fullname: Schema.optionalKey(Schema.String),
  impact_probability: Schema.optionalKey(Schema.String),
  is_active_sentry_object: Schema.optionalKey(Schema.Boolean),
  last_obs: Schema.optionalKey(Schema.String),
  last_obs_jd: Schema.optionalKey(Schema.String),
  palermo_scale_ave: Schema.optionalKey(Schema.String),
  potential_impacts: Schema.optionalKey(Schema.String),
  removal_date: Schema.optionalKey(Schema.String),
  sentryId: Schema.optionalKey(Schema.String),
  torino_scale: Schema.optionalKey(Schema.String),
  v_infinity: Schema.optionalKey(Schema.String),
  year_range_max: Schema.optionalKey(Schema.String),
  year_range_min: Schema.optionalKey(Schema.String),
})

export type SentryImpactRiskObject = Schema.Schema.Type<typeof SentryImpactRiskObjectSchema>

export const SentryObjectPagingDtoSchema = Schema.Struct({
  links: Schema.optionalKey(Schema.Struct({})),
  page: Schema.optionalKey(PageMetaDataSchema),
  sentry_objects: Schema.optionalKey(Schema.Array(SentryImpactRiskObjectSchema)),
})

export type SentryObjectPagingDto = Schema.Schema.Type<typeof SentryObjectPagingDtoSchema>

export const URLSchema = Schema.Struct({
  authority: Schema.optionalKey(Schema.String),
  content: Schema.optionalKey(Schema.Struct({})),
  defaultPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  file: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  protocol: Schema.optionalKey(Schema.String),
  query: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  userInfo: Schema.optionalKey(Schema.String),
})

export type URL = Schema.Schema.Type<typeof URLSchema>

export const StatisticsSchema = Schema.Struct({
  close_approach_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Number of Close Approach listings across all NEOs listed in NeoWs',
      }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.annotate({ description: 'TimeStamp the last time the DB was updated' }),
  ),
  nasa_jpl_url: Schema.optionalKey(URLSchema),
  near_earth_object_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Number of NearEarthObjects listed in NeoWs' }),
  ),
  source: Schema.optionalKey(Schema.String),
})

export type Statistics = Schema.Schema.Type<typeof StatisticsSchema>

export const getRestV1FeedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      detailed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NearEarthObjectListSchema),
})

export const getRestV1FeedTodayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detailed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NearEarthObjectListSchema),
})

export const getRestV1NeoBrowseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NearEarthObjectSchema),
})

export const getRestV1NeoSentryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SentryObjectPagingDtoSchema),
})

export const getRestV1NeoSentryAsteroidIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SentryImpactRiskObjectSchema),
})

export const getRestV1NeoAsteroidIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ asteroid_id: Schema.String })),
  response: Schema.toStandardSchemaV1(NearEarthObjectSchema),
})

export const getRestV1StatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StatisticsSchema),
})
