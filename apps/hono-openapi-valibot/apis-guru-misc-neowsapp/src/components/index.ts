import * as v from 'valibot'

export const MissDistanceSchema = v.pipe(
  v.partial(
    v.object({
      astronomical: v.string(),
      kilometers: v.string(),
      lunar: v.string(),
      miles: v.string(),
    }),
  ),
  v.metadata({ ref: 'MissDistance' }),
)

export type MissDistance = v.InferOutput<typeof MissDistanceSchema>

export const RelVelocitySchema = v.pipe(
  v.partial(v.object({ kilometers_per_hour: v.string(), miles_per_hour: v.string() })),
  v.metadata({ ref: 'RelVelocity' }),
)

export type RelVelocity = v.InferOutput<typeof RelVelocitySchema>

export const CloseApproachDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CloseApproachData' }),
)

export type CloseApproachData = v.InferOutput<typeof CloseApproachDataSchema>

export const EstimatedDiameterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EstimatedDiameter' }),
)

export type EstimatedDiameter = v.InferOutput<typeof EstimatedDiameterSchema>

export const EstimatedDiameterContainerSchema = v.pipe(
  v.partial(
    v.object({
      feet: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter feet')),
      kilometers: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter kilometer')),
      meters: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter meter')),
      miles: v.pipe(EstimatedDiameterSchema, v.description('estimated diameter miles')),
    }),
  ),
  v.metadata({ ref: 'EstimatedDiameterContainer' }),
)

export type EstimatedDiameterContainer = v.InferOutput<typeof EstimatedDiameterContainerSchema>

export const HashMapStringListNearEarthObjectSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'HashMap_string_List_NearEarthObject_' }),
)

export type HashMapStringListNearEarthObject = v.InferOutput<
  typeof HashMapStringListNearEarthObjectSchema
>

export const OrbitClassSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OrbitClass' }),
)

export type OrbitClass = v.InferOutput<typeof OrbitClassSchema>

export const OrbitalDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OrbitalData' }),
)

export type OrbitalData = v.InferOutput<typeof OrbitalDataSchema>

export const NearEarthObjectSchema = v.pipe(
  v.partial(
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
      orbital_data: v.pipe(
        OrbitalDataSchema,
        v.description('Orbital information of t1he asteroid'),
      ),
      sentry_data: v.string(),
    }),
  ),
  v.metadata({ ref: 'NearEarthObject' }),
)

export type NearEarthObject = v.InferOutput<typeof NearEarthObjectSchema>

export const NearEarthObjectListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NearEarthObjectList' }),
)

export type NearEarthObjectList = v.InferOutput<typeof NearEarthObjectListSchema>

export const PageMetaDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PageMetaData' }),
)

export type PageMetaData = v.InferOutput<typeof PageMetaDataSchema>

export const SentryImpactRiskObjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SentryImpactRiskObject' }),
)

export type SentryImpactRiskObject = v.InferOutput<typeof SentryImpactRiskObjectSchema>

export const SentryObjectPagingDtoSchema = v.pipe(
  v.partial(
    v.object({
      links: v.object({}),
      page: PageMetaDataSchema,
      sentry_objects: v.array(SentryImpactRiskObjectSchema),
    }),
  ),
  v.metadata({ ref: 'SentryObjectPagingDto' }),
)

export type SentryObjectPagingDto = v.InferOutput<typeof SentryObjectPagingDtoSchema>

export const URLSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'URL' }),
)

export type URL = v.InferOutput<typeof URLSchema>

export const StatisticsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Statistics' }),
)

export type Statistics = v.InferOutput<typeof StatisticsSchema>
