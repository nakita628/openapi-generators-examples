import * as z from 'zod'

export const CitiesOrderSchema = z
  .enum(['city', 'country', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'CitiesOrder' })

export type CitiesOrder = z.infer<typeof CitiesOrderSchema>

export const CitiesRowSchema = z
  .object({
    city: z.string(),
    count: z.int(),
    country: z.string().exactOptional(),
    firstUpdated: z.iso.datetime({ offset: true }),
    lastUpdated: z.iso.datetime({ offset: true }),
    locations: z.int(),
    parameters: z.array(z.string()),
  })
  .meta({ ref: 'CitiesRow' })

export type CitiesRow = z.infer<typeof CitiesRowSchema>

export const CountriesOrderSchema = z
  .enum(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'CountriesOrder' })

export type CountriesOrder = z.infer<typeof CountriesOrderSchema>

export const CountriesRowSchema = z
  .object({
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
  .meta({ ref: 'CountriesRow' })

export type CountriesRow = z.infer<typeof CountriesRowSchema>

export const EntityTypesSchema = z
  .enum(['government', 'community', 'research'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'EntityTypes' })

export type EntityTypes = z.infer<typeof EntityTypesSchema>

export const ValidationErrorSchema = z
  .object({ loc: z.array(z.string()), msg: z.string(), type: z.string() })
  .meta({ ref: 'ValidationError' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z
  .object({ detail: z.array(ValidationErrorSchema).exactOptional() })
  .meta({ ref: 'HTTPValidationError' })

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
  .meta({ ref: 'LocationsOrder' })

export type LocationsOrder = z.infer<typeof LocationsOrderSchema>

export const MeasOrderSchema = z
  .enum(['city', 'country', 'location', 'datetime'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'MeasOrder' })

export type MeasOrder = z.infer<typeof MeasOrderSchema>

export const MetaSchema = z
  .object({
    found: z.int().default(0).exactOptional(),
    license: z.string().default('CC BY 4.0d').exactOptional(),
    limit: z.int().default(100).exactOptional(),
    name: z.string().default('openaq-api').exactOptional(),
    page: z.int().default(1).exactOptional(),
    website: z.string().default('/').exactOptional(),
  })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const OpenAQCitiesResultSchema = z
  .object({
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
  .meta({ ref: 'OpenAQCitiesResult' })

export type OpenAQCitiesResult = z.infer<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = z
  .object({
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
  .meta({ ref: 'OpenAQCountriesResult' })

export type OpenAQCountriesResult = z.infer<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = z
  .object({
    description: z.string(),
    displayName: z.string(),
    id: z.int(),
    isCore: z.boolean().exactOptional(),
    maxColorValue: z.number().exactOptional(),
    name: z.string(),
    preferredUnit: z.string(),
  })
  .meta({ ref: 'ParametersRow' })

export type ParametersRow = z.infer<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = z
  .object({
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
  .meta({ ref: 'OpenAQParametersResult' })

export type OpenAQParametersResult = z.infer<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = z
  .object({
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
  .meta({ ref: 'ProjectParameterDetails' })

export type ProjectParameterDetails = z.infer<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = z
  .object({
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
  .meta({ ref: 'ProjectsRow' })

export type ProjectsRow = z.infer<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = z
  .object({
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
  .meta({ ref: 'OpenAQProjectsResult' })

export type OpenAQProjectsResult = z.infer<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = z
  .object({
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
  .meta({ ref: 'OpenAQResult' })

export type OpenAQResult = z.infer<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = z
  .enum(['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'ProjectsOrder' })

export type ProjectsOrder = z.infer<typeof ProjectsOrderSchema>

export const SensorTypesSchema = z
  .enum(['reference grade', 'low-cost sensor'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'SensorTypes' })

export type SensorTypes = z.infer<typeof SensorTypesSchema>

export const SortSchema = z
  .enum(['asc', 'desc'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Sort' })

export type Sort = z.infer<typeof SortSchema>

export const SourcesOrderSchema = z
  .enum(['sourceName', 'firstUpdated', 'lastUpdated'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'SourcesOrder' })

export type SourcesOrder = z.infer<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = z
  .literal('name')
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'SourcesV1Order' })

export type SourcesV1Order = z.infer<typeof SourcesV1OrderSchema>

export const SpatialSchema = z
  .enum(['country', 'location', 'project', 'total'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Spatial' })

export type Spatial = z.infer<typeof SpatialSchema>

export const TemporalSchema = z
  .enum(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod'])
  .meta({ description: 'An enumeration.' })
  .meta({ ref: 'Temporal' })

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
  .meta({ ref: 'TileJSON' })

export type TileJSON = z.infer<typeof TileJSONSchema>
