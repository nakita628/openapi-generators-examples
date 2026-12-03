import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CitiesOrderSchema = z
  .enum(['city', 'country', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type CitiesOrder = z.infer<typeof CitiesOrderSchema>

export const CitiesRowSchema = z.object({
  city: z.string(),
  count: z.int(),
  country: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  locations: z.int(),
  parameters: z.array(z.string()),
})

export type CitiesRow = z.infer<typeof CitiesRowSchema>

export const CountriesOrderSchema = z
  .enum(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'])
  .meta({ description: 'An enumeration.' })

export type CountriesOrder = z.infer<typeof CountriesOrderSchema>

export const CountriesRowSchema = z.object({
  cities: z.int(),
  code: z.string(),
  count: z.int(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  locations: z.int(),
  name: z.string(),
  parameters: z.array(z.string()),
  sources: z.int(),
})

export type CountriesRow = z.infer<typeof CountriesRowSchema>

export const EntityTypesSchema = z
  .enum(['government', 'community', 'research'])
  .meta({ description: 'An enumeration.' })

export type EntityTypes = z.infer<typeof EntityTypesSchema>

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationError = z.infer<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = z
  .enum([
    'city',
    'country',
    'location',
    'sourceName',
    'firstUpdated',
    'lastUpdated',
    'count',
    'random',
  ])
  .meta({ description: 'An enumeration.' })

export type LocationsOrder = z.infer<typeof LocationsOrderSchema>

export const MeasOrderSchema = z
  .enum(['city', 'country', 'location', 'datetime'])
  .meta({ description: 'An enumeration.' })

export type MeasOrder = z.infer<typeof MeasOrderSchema>

export const MetaSchema = z.object({
  found: z.int().default(0).exactOptional(),
  license: z.string().default('CC BY 4.0d').exactOptional(),
  limit: z.int().default(100).exactOptional(),
  name: z.string().default('openaq-api').exactOptional(),
  page: z.int().default(1).exactOptional(),
  website: z.string().default('/').exactOptional(),
})

export type Meta = z.infer<typeof MetaSchema>

export const OpenAQCitiesResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(CitiesRowSchema),
})

export type OpenAQCitiesResult = z.infer<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(CountriesRowSchema),
})

export type OpenAQCountriesResult = z.infer<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = z.object({
  description: z.string(),
  displayName: z.string(),
  id: z.int(),
  isCore: z.boolean().exactOptional(),
  maxColorValue: z.number().exactOptional(),
  name: z.string(),
  preferredUnit: z.string(),
})

export type ParametersRow = z.infer<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(ParametersRowSchema),
})

export type OpenAQParametersResult = z.infer<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = z.object({
  average: z.number(),
  count: z.int(),
  displayName: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  lastUpdated: z.iso.datetime({ offset: true }),
  lastValue: z.number(),
  locations: z.int(),
  parameter: z.string(),
  parameterId: z.int(),
  unit: z.string(),
})

export type ProjectParameterDetails = z.infer<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = z.object({
  bbox: z.array(z.number()).exactOptional(),
  countries: z.array(z.string()).exactOptional(),
  entity: z.string().exactOptional(),
  firstUpdated: z.iso.datetime({ offset: true }),
  id: z.int(),
  isAnalysis: z.boolean().exactOptional(),
  isMobile: z.boolean().exactOptional(),
  lastUpdated: z.iso.datetime({ offset: true }),
  locationIds: z.array(z.int()),
  locations: z.int(),
  measurements: z.int(),
  name: z.string(),
  parameters: z.array(ProjectParameterDetailsSchema),
  sensorType: z.string().exactOptional(),
  sources: z.array(z.any()).exactOptional(),
  subtitle: z.string(),
})

export type ProjectsRow = z.infer<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(ProjectsRowSchema),
})

export type OpenAQProjectsResult = z.infer<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = z.object({
  meta: MetaSchema.default({
    found: 0,
    license: 'CC BY 4.0d',
    limit: 100,
    name: 'openaq-api',
    page: 1,
    website: '/',
  }).exactOptional(),
  results: z.array(z.any()).default([]).exactOptional(),
})

export type OpenAQResult = z.infer<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = z
  .enum(['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type ProjectsOrder = z.infer<typeof ProjectsOrderSchema>

export const SensorTypesSchema = z
  .enum(['reference grade', 'low-cost sensor'])
  .meta({ description: 'An enumeration.' })

export type SensorTypes = z.infer<typeof SensorTypesSchema>

export const SortSchema = z.enum(['asc', 'desc']).meta({ description: 'An enumeration.' })

export type Sort = z.infer<typeof SortSchema>

export const SourcesOrderSchema = z
  .enum(['sourceName', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })

export type SourcesOrder = z.infer<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = z.literal('name').meta({ description: 'An enumeration.' })

export type SourcesV1Order = z.infer<typeof SourcesV1OrderSchema>

export const SpatialSchema = z
  .enum(['country', 'location', 'project', 'total'])
  .meta({ description: 'An enumeration.' })

export type Spatial = z.infer<typeof SpatialSchema>

export const TemporalSchema = z
  .enum(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod'])
  .meta({ description: 'An enumeration.' })

export type Temporal = z.infer<typeof TemporalSchema>

export const TileJSONSchema = z
  .object({
    attribution: z.string().exactOptional(),
    bounds: z.array(z.number()).default([-180, -90, 180, 90]).exactOptional(),
    data: z.array(z.string()).default([]).exactOptional(),
    description: z.string().exactOptional(),
    grids: z.array(z.string()).default([]).exactOptional(),
    legend: z.string().exactOptional(),
    maxzoom: z.int().min(0).max(30).default(30).exactOptional(),
    minzoom: z.int().min(0).max(30).default(0).exactOptional(),
    name: z.string().exactOptional(),
    scheme: z.string().default('xyz').exactOptional(),
    template: z.string().exactOptional(),
    tilejson: z.string().default('2.2.0').exactOptional(),
    tiles: z.array(z.string()),
    version: z.string().default('1.0.0').exactOptional(),
  })
  .meta({
    description:
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  })

export type TileJSON = z.infer<typeof TileJSONSchema>

export const getFaviconIcoHandler = defineHandler({ response: z.any() })

export const getPingHandler = defineHandler({ response: z.any() })

export const getV1CitiesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    order_by: CitiesOrderSchema.default('city')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    entity: z.string().exactOptional(),
  }),
  response: OpenAQCitiesResultSchema,
})

export const getV1CountriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    order_by: CountriesOrderSchema.default('country').exactOptional(),
  }),
  response: OpenAQCountriesResultSchema,
})

export const getV1CountriesCountryIdHandler = defineHandler({
  param: z.object({
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    order_by: CountriesOrderSchema.default('country').exactOptional(),
  }),
  response: OpenAQCountriesResultSchema,
})

export const getV1LatestHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV1LatestLocationIdHandler = defineHandler({
  param: z.object({
    location_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV1LocationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV1LocationsLocationIdHandler = defineHandler({
  param: z.object({
    location_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV1MeasurementsHandler = defineHandler({
  query: z.object({
    format: z.string().exactOptional(),
    date_from: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2000-01-01T00:00:00+00:00')
      .exactOptional(),
    date_to: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2021-08-23T09:48:00+00:00')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: MeasOrderSchema.default('datetime').exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
    project: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    entity: EntityTypesSchema.exactOptional(),
    sensorType: SensorTypesSchema.exactOptional(),
    value_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    value_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    include_fields: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getV1ParametersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sourceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    sourceSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.union([z.string(), z.string(), z.string()]).default('id').exactOptional(),
  }),
  response: OpenAQParametersResultSchema,
})

export const getV1SourcesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    name: z.string().exactOptional(),
    order_by: SourcesV1OrderSchema.default('name').exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2AveragesHandler = defineHandler({
  query: z.object({
    date_from: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2000-01-01T00:00:00+00:00')
      .exactOptional(),
    date_to: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2021-08-23T09:48:00+00:00')
      .exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Define sort order.' }).exactOptional(),
    spatial: SpatialSchema,
    temporal: TemporalSchema,
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    group: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2CitiesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    order_by: CitiesOrderSchema.default('city')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    entity: z.string().exactOptional(),
  }),
  response: OpenAQCitiesResultSchema,
})

export const getV2CountriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    order_by: CountriesOrderSchema.default('country').exactOptional(),
  }),
  response: OpenAQCountriesResultSchema,
})

export const getV2CountriesCountryIdHandler = defineHandler({
  param: z.object({
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    order_by: CountriesOrderSchema.default('country').exactOptional(),
  }),
  response: OpenAQCountriesResultSchema,
})

export const getV2LatestHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2LatestLocationIdHandler = defineHandler({
  param: z.object({
    location_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2LocationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2LocationsTilesMobileGeneralizedTilesJsonHandler = defineHandler({
  response: TileJSONSchema,
})

export const getV2LocationsTilesMobileGeneralizedZXYPbfHandler = defineHandler({
  param: z.object({
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    parameter: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.string(),
      ])
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .meta({ description: 'limit data to location id' })
      .exactOptional(),
    lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    project: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
  }),
})

export const getV2LocationsTilesMobileTilesJsonHandler = defineHandler({ response: TileJSONSchema })

export const getV2LocationsTilesMobileZXYPbfHandler = defineHandler({
  param: z.object({
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    dateFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
    dateTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]),
    parameter: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.string(),
      ])
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .meta({ description: 'limit data to location id' })
      .exactOptional(),
    lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    project: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
  }),
})

export const getV2LocationsTilesTilesJsonHandler = defineHandler({ response: TileJSONSchema })

export const getV2LocationsTilesViewerHandler = defineHandler({})

export const getV2LocationsTilesZXYPbfHandler = defineHandler({
  param: z.object({
    z: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    x: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    y: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    parameter: z
      .union([
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        z.string(),
      ])
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .meta({ description: 'limit data to location id' })
      .exactOptional(),
    lastUpdatedFrom: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    lastUpdatedTo: z.union([z.iso.datetime({ offset: true }), z.iso.date()]).exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    project: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
  }),
})

export const getV2LocationsLocationIdHandler = defineHandler({
  param: z.object({
    location_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').meta({ description: 'Sort Direction' }).exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: LocationsOrderSchema.default('lastUpdated')
      .meta({ description: 'Order by a field' })
      .exactOptional(),
    isMobile: z.stringbool().meta({ description: 'Location is mobile' }).exactOptional(),
    isAnalysis: z
      .stringbool()
      .meta({
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      })
      .exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Name of the data source' })
      .exactOptional(),
    entity: EntityTypesSchema.meta({ description: 'Source entity type.' }).exactOptional(),
    sensorType: SensorTypesSchema.meta({ description: 'Type of Sensor' }).exactOptional(),
    modelName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Model Name of Sensor' })
      .exactOptional(),
    manufacturerName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'Manufacturer of Sensor' })
      .exactOptional(),
    dumpRaw: z.stringbool().default(false).exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2ManufacturersHandler = defineHandler({ response: OpenAQResultSchema })

export const getV2MeasurementsHandler = defineHandler({
  query: z.object({
    format: z.string().exactOptional(),
    date_from: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2000-01-01T00:00:00+00:00')
      .exactOptional(),
    date_to: z
      .union([z.iso.datetime({ offset: true }), z.iso.date()])
      .default('2021-08-23T09:48:00+00:00')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('desc').exactOptional(),
    has_geo: z.stringbool().exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    coordinates: z
      .string()
      .regex(/^-?\d{1,2}\.?\d{0,8},-?1?\d{1,2}\.?\d{0,8}$/)
      .exactOptional(),
    radius: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(1000)
      .exactOptional(),
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    city: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      })
      .exactOptional(),
    location_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    location: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: MeasOrderSchema.default('datetime').exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
    project: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    entity: EntityTypesSchema.exactOptional(),
    sensorType: SensorTypesSchema.exactOptional(),
    value_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    value_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    include_fields: z.string().exactOptional(),
  }),
  response: z.any(),
})

export const getV2ModelsHandler = defineHandler({ response: OpenAQResultSchema })

export const getV2ParametersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sourceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    sourceSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: z.union([z.string(), z.string(), z.string()]).default('id').exactOptional(),
  }),
  response: OpenAQParametersResultSchema,
})

export const getV2ProjectsHandler = defineHandler({
  query: z.object({
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    project: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
    entity: z.string().exactOptional(),
    sensorType: z.string().exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OpenAQProjectsResultSchema,
})

export const getV2ProjectsProjectIdHandler = defineHandler({
  param: z.object({
    project_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    country_id: z
      .string()
      .regex(/[a-zA-Z][a-zA-Z]/)
      .length(2)
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      })
      .exactOptional(),
    country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .string()
            .regex(/[a-zA-Z][a-zA-Z]/)
            .length(2),
        ),
      )
      .meta({
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    parameter_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    parameter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    unit: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    project: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().positive().max(2147483647),
            ),
            z.string(),
          ]),
        ),
      )
      .exactOptional(),
    order_by: ProjectsOrderSchema.default('lastUpdated').exactOptional(),
    isMobile: z.stringbool().exactOptional(),
    isAnalysis: z.stringbool().exactOptional(),
    entity: z.string().exactOptional(),
    sensorType: z.string().exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: OpenAQProjectsResultSchema,
})

export const getV2SourcesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(100000),
      )
      .default(100)
      .meta({ description: 'Change the number of results returned.' })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().positive().max(6000),
      )
      .default(1)
      .meta({ description: 'Paginate through results.' })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(10000),
      )
      .default(0)
      .exactOptional(),
    sort: SortSchema.default('asc').meta({ description: 'Define sort order.' }).exactOptional(),
    sourceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sourceId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    sourceSlug: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    order_by: SourcesOrderSchema.default('sourceName').exactOptional(),
  }),
  response: OpenAQResultSchema,
})

export const getV2SourcesReadmeSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  response: z.any(),
})

export const getV2SummaryHandler = defineHandler({ response: OpenAQResultSchema })
