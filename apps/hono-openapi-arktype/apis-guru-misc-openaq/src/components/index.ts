import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CitiesOrderSchema = type("'city' | 'country' | 'firstUpdated' | 'lastUpdated'")
  .describe('An enumeration.')
  .configure({ ref: 'CitiesOrder' })

export type CitiesOrder = typeof CitiesOrderSchema.infer

export const CitiesRowSchema = type({
  city: 'string',
  count: 'number.integer',
  'country?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locations: 'number.integer',
  parameters: 'string[]',
}).configure({ ref: 'CitiesRow' })

export type CitiesRow = typeof CitiesRowSchema.infer

export const CountriesOrderSchema = type(
  "'country' | 'firstUpdated' | 'lastUpdated' | 'locations' | 'count'",
)
  .describe('An enumeration.')
  .configure({ ref: 'CountriesOrder' })

export type CountriesOrder = typeof CountriesOrderSchema.infer

export const CountriesRowSchema = type({
  cities: 'number.integer',
  code: 'string',
  count: 'number.integer',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locations: 'number.integer',
  name: 'string',
  parameters: 'string[]',
  sources: 'number.integer',
}).configure({ ref: 'CountriesRow' })

export type CountriesRow = typeof CountriesRowSchema.infer

export const EntityTypesSchema = type("'government' | 'community' | 'research'")
  .describe('An enumeration.')
  .configure({ ref: 'EntityTypes' })

export type EntityTypes = typeof EntityTypesSchema.infer

export const ValidationErrorSchema = type({
  loc: 'string[]',
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const LocationsOrderSchema = type(
  "'city' | 'country' | 'location' | 'sourceName' | 'firstUpdated' | 'lastUpdated' | 'count' | 'random'",
)
  .describe('An enumeration.')
  .configure({ ref: 'LocationsOrder' })

export type LocationsOrder = typeof LocationsOrderSchema.infer

export const MeasOrderSchema = type("'city' | 'country' | 'location' | 'datetime'")
  .describe('An enumeration.')
  .configure({ ref: 'MeasOrder' })

export type MeasOrder = typeof MeasOrderSchema.infer

export const MetaSchema = type({
  'found?': 'number.integer',
  'license?': 'string',
  'limit?': 'number.integer',
  'name?': 'string',
  'page?': 'number.integer',
  'website?': 'string',
}).configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const OpenAQCitiesResultSchema = type({
  'meta?': MetaSchema,
  results: type(CitiesRowSchema).array(),
}).configure({ ref: 'OpenAQCitiesResult' })

export type OpenAQCitiesResult = typeof OpenAQCitiesResultSchema.infer

export const OpenAQCountriesResultSchema = type({
  'meta?': MetaSchema,
  results: type(CountriesRowSchema).array(),
}).configure({ ref: 'OpenAQCountriesResult' })

export type OpenAQCountriesResult = typeof OpenAQCountriesResultSchema.infer

export const ParametersRowSchema = type({
  description: 'string',
  displayName: 'string',
  id: 'number.integer',
  'isCore?': 'boolean',
  'maxColorValue?': 'number',
  name: 'string',
  preferredUnit: 'string',
}).configure({ ref: 'ParametersRow' })

export type ParametersRow = typeof ParametersRowSchema.infer

export const OpenAQParametersResultSchema = type({
  'meta?': MetaSchema,
  results: type(ParametersRowSchema).array(),
}).configure({ ref: 'OpenAQParametersResult' })

export type OpenAQParametersResult = typeof OpenAQParametersResultSchema.infer

export const ProjectParameterDetailsSchema = type({
  average: 'number',
  count: 'number.integer',
  'displayName?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastValue: 'number',
  locations: 'number.integer',
  parameter: 'string',
  parameterId: 'number.integer',
  unit: 'string',
}).configure({ ref: 'ProjectParameterDetails' })

export type ProjectParameterDetails = typeof ProjectParameterDetailsSchema.infer

export const ProjectsRowSchema = type({
  'bbox?': 'number[]',
  'countries?': 'string[]',
  'entity?': 'string',
  firstUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'number.integer',
  'isAnalysis?': 'boolean',
  'isMobile?': 'boolean',
  lastUpdated: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  locationIds: 'number.integer[]',
  locations: 'number.integer',
  measurements: 'number.integer',
  name: 'string',
  parameters: type(ProjectParameterDetailsSchema).array(),
  'sensorType?': 'string',
  'sources?': 'unknown[]',
  subtitle: 'string',
}).configure({ ref: 'ProjectsRow' })

export type ProjectsRow = typeof ProjectsRowSchema.infer

export const OpenAQProjectsResultSchema = type({
  'meta?': MetaSchema,
  results: type(ProjectsRowSchema).array(),
}).configure({ ref: 'OpenAQProjectsResult' })

export type OpenAQProjectsResult = typeof OpenAQProjectsResultSchema.infer

export const OpenAQResultSchema = type({ 'meta?': MetaSchema, 'results?': 'unknown[]' }).configure({
  ref: 'OpenAQResult',
})

export type OpenAQResult = typeof OpenAQResultSchema.infer

export const ProjectsOrderSchema = type(
  "'id' | 'name' | 'subtitle' | 'firstUpdated' | 'lastUpdated'",
)
  .describe('An enumeration.')
  .configure({ ref: 'ProjectsOrder' })

export type ProjectsOrder = typeof ProjectsOrderSchema.infer

export const SensorTypesSchema = type("'reference grade' | 'low-cost sensor'")
  .describe('An enumeration.')
  .configure({ ref: 'SensorTypes' })

export type SensorTypes = typeof SensorTypesSchema.infer

export const SortSchema = type("'asc' | 'desc'")
  .describe('An enumeration.')
  .configure({ ref: 'Sort' })

export type Sort = typeof SortSchema.infer

export const SourcesOrderSchema = type("'sourceName' | 'firstUpdated' | 'lastUpdated'")
  .describe('An enumeration.')
  .configure({ ref: 'SourcesOrder' })

export type SourcesOrder = typeof SourcesOrderSchema.infer

export const SourcesV1OrderSchema = type("'name'")
  .describe('An enumeration.')
  .configure({ ref: 'SourcesV1Order' })

export type SourcesV1Order = typeof SourcesV1OrderSchema.infer

export const SpatialSchema = type("'country' | 'location' | 'project' | 'total'")
  .describe('An enumeration.')
  .configure({ ref: 'Spatial' })

export type Spatial = typeof SpatialSchema.infer

export const TemporalSchema = type("'day' | 'month' | 'year' | 'moy' | 'dow' | 'hour' | 'hod'")
  .describe('An enumeration.')
  .configure({ ref: 'Temporal' })

export type Temporal = typeof TemporalSchema.infer

export const TileJSONSchema = type({
  'attribution?': 'string',
  'bounds?': 'number[]',
  'data?': 'string[]',
  'description?': 'string',
  'grids?': 'string[]',
  'legend?': 'string',
  'maxzoom?': 'number.integer >= 0 & number.integer <= 30',
  'minzoom?': 'number.integer >= 0 & number.integer <= 30',
  'name?': 'string',
  'scheme?': 'string',
  'template?': 'string',
  'tilejson?': 'string',
  tiles: 'string[]',
  'version?': 'string',
})
  .describe('TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0')
  .configure({ ref: 'TileJSON' })

export type TileJSON = typeof TileJSONSchema.infer
