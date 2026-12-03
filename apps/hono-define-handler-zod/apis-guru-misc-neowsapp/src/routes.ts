import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MissDistanceSchema = z.object({
  astronomical: z.string().exactOptional(),
  kilometers: z.string().exactOptional(),
  lunar: z.string().exactOptional(),
  miles: z.string().exactOptional(),
})

export type MissDistance = z.infer<typeof MissDistanceSchema>

export const RelVelocitySchema = z.object({
  kilometers_per_hour: z.string().exactOptional(),
  miles_per_hour: z.string().exactOptional(),
})

export type RelVelocity = z.infer<typeof RelVelocitySchema>

export const CloseApproachDataSchema = z.object({
  close_approach_date: z.string().exactOptional(),
  close_approach_date_full: z.string().exactOptional(),
  epoch_date_close_approach: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  miss_distance: MissDistanceSchema.exactOptional(),
  orbiting_body: z.string().exactOptional(),
  relative_velocity: RelVelocitySchema.exactOptional(),
})

export type CloseApproachData = z.infer<typeof CloseApproachDataSchema>

export const EstimatedDiameterSchema = z.object({
  estimated_diameter_max: z
    .number()
    .meta({
      description:
        'An estimate of the maximum size of the Asteroid - bases on the abosolute magnitude',
    })
    .exactOptional(),
  estimated_diameter_min: z
    .number()
    .meta({
      description:
        'An estimate of the minimum size of the Asteroid - bases on the abosolute magnitude',
    })
    .exactOptional(),
})

export type EstimatedDiameter = z.infer<typeof EstimatedDiameterSchema>

export const EstimatedDiameterContainerSchema = z.object({
  feet: EstimatedDiameterSchema.meta({ description: 'estimated diameter feet' }).exactOptional(),
  kilometers: EstimatedDiameterSchema.meta({
    description: 'estimated diameter kilometer',
  }).exactOptional(),
  meters: EstimatedDiameterSchema.meta({ description: 'estimated diameter meter' }).exactOptional(),
  miles: EstimatedDiameterSchema.meta({ description: 'estimated diameter miles' }).exactOptional(),
})

export type EstimatedDiameterContainer = z.infer<typeof EstimatedDiameterContainerSchema>

export const HashMapStringListNearEarthObjectSchema = z.any()

export type HashMapStringListNearEarthObject = z.infer<
  typeof HashMapStringListNearEarthObjectSchema
>

export const OrbitClassSchema = z.object({
  orbit_class_description: z.string().exactOptional(),
  orbit_class_range: z.string().exactOptional(),
  orbit_class_type: z
    .enum([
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
    ])
    .exactOptional(),
})

export type OrbitClass = z.infer<typeof OrbitClassSchema>

export const OrbitalDataSchema = z.object({
  aphelion_distance: z.string().exactOptional(),
  ascending_node_longitude: z.string().exactOptional(),
  data_arc_in_days: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  eccentricity: z.string().exactOptional(),
  epoch_osculation: z.string().exactOptional(),
  equinox: z.string().exactOptional(),
  first_observation_date: z.string().exactOptional(),
  inclination: z.string().exactOptional(),
  jupiter_tisserand_invariant: z.string().exactOptional(),
  last_observation_date: z.string().exactOptional(),
  mean_anomaly: z.string().exactOptional(),
  mean_motion: z.string().exactOptional(),
  minimum_orbit_intersection: z.string().exactOptional(),
  observations_used: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  orbit_class: OrbitClassSchema.exactOptional(),
  orbit_determination_date: z.string().exactOptional(),
  orbit_id: z.string().exactOptional(),
  orbit_uncertainty: z.string().exactOptional(),
  orbital_period: z.string().exactOptional(),
  perihelion_argument: z.string().exactOptional(),
  perihelion_distance: z.string().exactOptional(),
  perihelion_time: z.string().exactOptional(),
  semi_major_axis: z.string().exactOptional(),
})

export type OrbitalData = z.infer<typeof OrbitalDataSchema>

export const NearEarthObjectSchema = z.object({
  absolute_magnitude_h: z
    .number()
    .meta({ description: 'Is a measure of an asteroids brightness' })
    .exactOptional(),
  close_approach_data: z
    .array(CloseApproachDataSchema)
    .meta({ description: 'Close approach information of the Asteroid' })
    .exactOptional(),
  designation: z.string().exactOptional(),
  estimated_diameter: EstimatedDiameterContainerSchema.meta({
    description: 'A collection of estimated diameters (kilometers, meters, miles, feet',
  }).exactOptional(),
  is_potentially_hazardous_asteroid: z.boolean().exactOptional(),
  is_sentry_object: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  name_limited: z.string().exactOptional(),
  nasa_jpl_url: z
    .string()
    .meta({ description: 'A Link to the NASA JPL Small-Body Database website' })
    .exactOptional(),
  neo_reference_id: z
    .string()
    .meta({
      description:
        'The reference ID of the Asteroid - This correlates to the SPK ID for the JPL NEO data',
    })
    .exactOptional(),
  orbital_data: OrbitalDataSchema.meta({
    description: 'Orbital information of t1he asteroid',
  }).exactOptional(),
  sentry_data: z.string().exactOptional(),
})

export type NearEarthObject = z.infer<typeof NearEarthObjectSchema>

export const NearEarthObjectListSchema = z.object({
  element_count: z.int32().meta({ description: 'Number of NEOs in list' }).exactOptional(),
  links: z.object({}).meta({ description: 'Hypermedia links to collection' }).exactOptional(),
  near_earth_objects: HashMapStringListNearEarthObjectSchema.meta({
    description: 'A collection of NearEarthObjects',
  }).exactOptional(),
})

export type NearEarthObjectList = z.infer<typeof NearEarthObjectListSchema>

export const PageMetaDataSchema = z.object({
  number: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_elements: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  total_pages: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PageMetaData = z.infer<typeof PageMetaDataSchema>

export const SentryImpactRiskObjectSchema = z.object({
  Palermo_scale_max: z.string().exactOptional(),
  absolute_magnitude: z.string().exactOptional(),
  average_lunar_distance: z.number().exactOptional(),
  designation: z.string().exactOptional(),
  estimated_diameter: z.string().exactOptional(),
  fullname: z.string().exactOptional(),
  impact_probability: z.string().exactOptional(),
  is_active_sentry_object: z.boolean().exactOptional(),
  last_obs: z.string().exactOptional(),
  last_obs_jd: z.string().exactOptional(),
  palermo_scale_ave: z.string().exactOptional(),
  potential_impacts: z.string().exactOptional(),
  removal_date: z.string().exactOptional(),
  sentryId: z.string().exactOptional(),
  torino_scale: z.string().exactOptional(),
  v_infinity: z.string().exactOptional(),
  year_range_max: z.string().exactOptional(),
  year_range_min: z.string().exactOptional(),
})

export type SentryImpactRiskObject = z.infer<typeof SentryImpactRiskObjectSchema>

export const SentryObjectPagingDtoSchema = z.object({
  links: z.object({}).exactOptional(),
  page: PageMetaDataSchema.exactOptional(),
  sentry_objects: z.array(SentryImpactRiskObjectSchema).exactOptional(),
})

export type SentryObjectPagingDto = z.infer<typeof SentryObjectPagingDtoSchema>

export const URLSchema = z.object({
  authority: z.string().exactOptional(),
  content: z.object({}).exactOptional(),
  defaultPort: z.int32().exactOptional(),
  file: z.string().exactOptional(),
  host: z.string().exactOptional(),
  path: z.string().exactOptional(),
  port: z.int32().exactOptional(),
  protocol: z.string().exactOptional(),
  query: z.string().exactOptional(),
  ref: z.string().exactOptional(),
  userInfo: z.string().exactOptional(),
})

export type URL = z.infer<typeof URLSchema>

export const StatisticsSchema = z.object({
  close_approach_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of Close Approach listings across all NEOs listed in NeoWs' })
    .exactOptional(),
  last_updated: z
    .string()
    .meta({ description: 'TimeStamp the last time the DB was updated' })
    .exactOptional(),
  nasa_jpl_url: URLSchema.exactOptional(),
  near_earth_object_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of NearEarthObjects listed in NeoWs' })
    .exactOptional(),
  source: z.string().exactOptional(),
})

export type Statistics = z.infer<typeof StatisticsSchema>

export const getRestV1FeedHandler = defineHandler({
  query: z.object({
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    detailed: z.stringbool().exactOptional(),
  }),
  response: NearEarthObjectListSchema,
})

export const getRestV1FeedTodayHandler = defineHandler({
  query: z.object({ detailed: z.stringbool().exactOptional() }),
  response: NearEarthObjectListSchema,
})

export const getRestV1NeoBrowseHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: NearEarthObjectSchema,
})

export const getRestV1NeoSentryHandler = defineHandler({
  query: z.object({
    is_active: z.stringbool().default(true).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: SentryObjectPagingDtoSchema,
})

export const getRestV1NeoSentryAsteroidIdHandler = defineHandler({
  param: z.object({ asteroid_id: z.string() }),
  response: SentryImpactRiskObjectSchema,
})

export const getRestV1NeoAsteroidIdHandler = defineHandler({
  param: z.object({ asteroid_id: z.string() }),
  response: NearEarthObjectSchema,
})

export const getRestV1StatsHandler = defineHandler({ response: StatisticsSchema })
