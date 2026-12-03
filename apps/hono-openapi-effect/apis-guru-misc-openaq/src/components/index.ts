import { Effect, Schema } from 'effect'

export const CitiesOrderSchema = Schema.Literals(['city', 'country', 'firstUpdated', 'lastUpdated'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'CitiesOrder' })

export type CitiesOrder = Schema.Schema.Type<typeof CitiesOrderSchema>

export const CitiesRowSchema = Schema.Struct({
  city: Schema.String,
  count: Schema.Number.check(Schema.isInt()),
  country: Schema.optionalKey(Schema.String),
  firstUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locations: Schema.Number.check(Schema.isInt()),
  parameters: Schema.Array(Schema.String),
}).annotate({ identifier: 'CitiesRow' })

export type CitiesRow = Schema.Schema.Type<typeof CitiesRowSchema>

export const CountriesOrderSchema = Schema.Literals([
  'country',
  'firstUpdated',
  'lastUpdated',
  'locations',
  'count',
])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'CountriesOrder' })

export type CountriesOrder = Schema.Schema.Type<typeof CountriesOrderSchema>

export const CountriesRowSchema = Schema.Struct({
  cities: Schema.Number.check(Schema.isInt()),
  code: Schema.String,
  count: Schema.Number.check(Schema.isInt()),
  firstUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locations: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  parameters: Schema.Array(Schema.String),
  sources: Schema.Number.check(Schema.isInt()),
}).annotate({ identifier: 'CountriesRow' })

export type CountriesRow = Schema.Schema.Type<typeof CountriesRowSchema>

export const EntityTypesSchema = Schema.Literals(['government', 'community', 'research'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'EntityTypes' })

export type EntityTypes = Schema.Schema.Type<typeof EntityTypesSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
}).annotate({ identifier: 'ValidationError' })

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
}).annotate({ identifier: 'HTTPValidationError' })

export type HTTPValidationError = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = Schema.Literals([
  'city',
  'country',
  'location',
  'sourceName',
  'firstUpdated',
  'lastUpdated',
  'count',
  'random',
])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'LocationsOrder' })

export type LocationsOrder = Schema.Schema.Type<typeof LocationsOrderSchema>

export const MeasOrderSchema = Schema.Literals(['city', 'country', 'location', 'datetime'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'MeasOrder' })

export type MeasOrder = Schema.Schema.Type<typeof MeasOrderSchema>

export const MetaSchema = Schema.Struct({
  found: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  license: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CC BY 4.0d'))),
  limit: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('openaq-api'))),
  page: Schema.Number.check(Schema.isInt()).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  website: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const OpenAQCitiesResultSchema = Schema.Struct({
  meta: MetaSchema.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        found: 0,
        license: 'CC BY 4.0d',
        limit: 100,
        name: 'openaq-api',
        page: 1,
        website: '/',
      }),
    ),
  ),
  results: Schema.Array(CitiesRowSchema),
}).annotate({ identifier: 'OpenAQCitiesResult' })

export type OpenAQCitiesResult = Schema.Schema.Type<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = Schema.Struct({
  meta: MetaSchema.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        found: 0,
        license: 'CC BY 4.0d',
        limit: 100,
        name: 'openaq-api',
        page: 1,
        website: '/',
      }),
    ),
  ),
  results: Schema.Array(CountriesRowSchema),
}).annotate({ identifier: 'OpenAQCountriesResult' })

export type OpenAQCountriesResult = Schema.Schema.Type<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = Schema.Struct({
  description: Schema.String,
  displayName: Schema.String,
  id: Schema.Number.check(Schema.isInt()),
  isCore: Schema.optionalKey(Schema.Boolean),
  maxColorValue: Schema.optionalKey(Schema.Number),
  name: Schema.String,
  preferredUnit: Schema.String,
}).annotate({ identifier: 'ParametersRow' })

export type ParametersRow = Schema.Schema.Type<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = Schema.Struct({
  meta: MetaSchema.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        found: 0,
        license: 'CC BY 4.0d',
        limit: 100,
        name: 'openaq-api',
        page: 1,
        website: '/',
      }),
    ),
  ),
  results: Schema.Array(ParametersRowSchema),
}).annotate({ identifier: 'OpenAQParametersResult' })

export type OpenAQParametersResult = Schema.Schema.Type<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = Schema.Struct({
  average: Schema.Number,
  count: Schema.Number.check(Schema.isInt()),
  displayName: Schema.optionalKey(Schema.String),
  firstUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastValue: Schema.Number,
  locations: Schema.Number.check(Schema.isInt()),
  parameter: Schema.String,
  parameterId: Schema.Number.check(Schema.isInt()),
  unit: Schema.String,
}).annotate({ identifier: 'ProjectParameterDetails' })

export type ProjectParameterDetails = Schema.Schema.Type<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = Schema.Struct({
  bbox: Schema.optionalKey(Schema.Array(Schema.Number)),
  countries: Schema.optionalKey(Schema.Array(Schema.String)),
  entity: Schema.optionalKey(Schema.String),
  firstUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.Number.check(Schema.isInt()),
  isAnalysis: Schema.optionalKey(Schema.Boolean),
  isMobile: Schema.optionalKey(Schema.Boolean),
  lastUpdated: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  locationIds: Schema.Array(Schema.Number.check(Schema.isInt())),
  locations: Schema.Number.check(Schema.isInt()),
  measurements: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  parameters: Schema.Array(ProjectParameterDetailsSchema),
  sensorType: Schema.optionalKey(Schema.String),
  sources: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  subtitle: Schema.String,
}).annotate({ identifier: 'ProjectsRow' })

export type ProjectsRow = Schema.Schema.Type<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = Schema.Struct({
  meta: MetaSchema.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        found: 0,
        license: 'CC BY 4.0d',
        limit: 100,
        name: 'openaq-api',
        page: 1,
        website: '/',
      }),
    ),
  ),
  results: Schema.Array(ProjectsRowSchema),
}).annotate({ identifier: 'OpenAQProjectsResult' })

export type OpenAQProjectsResult = Schema.Schema.Type<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = Schema.Struct({
  meta: MetaSchema.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        found: 0,
        license: 'CC BY 4.0d',
        limit: 100,
        name: 'openaq-api',
        page: 1,
        website: '/',
      }),
    ),
  ),
  results: Schema.Array(Schema.Unknown).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
}).annotate({ identifier: 'OpenAQResult' })

export type OpenAQResult = Schema.Schema.Type<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = Schema.Literals([
  'id',
  'name',
  'subtitle',
  'firstUpdated',
  'lastUpdated',
])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'ProjectsOrder' })

export type ProjectsOrder = Schema.Schema.Type<typeof ProjectsOrderSchema>

export const SensorTypesSchema = Schema.Literals(['reference grade', 'low-cost sensor'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'SensorTypes' })

export type SensorTypes = Schema.Schema.Type<typeof SensorTypesSchema>

export const SortSchema = Schema.Literals(['asc', 'desc'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'Sort' })

export type Sort = Schema.Schema.Type<typeof SortSchema>

export const SourcesOrderSchema = Schema.Literals(['sourceName', 'firstUpdated', 'lastUpdated'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'SourcesOrder' })

export type SourcesOrder = Schema.Schema.Type<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = Schema.Literal('name')
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'SourcesV1Order' })

export type SourcesV1Order = Schema.Schema.Type<typeof SourcesV1OrderSchema>

export const SpatialSchema = Schema.Literals(['country', 'location', 'project', 'total'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'Spatial' })

export type Spatial = Schema.Schema.Type<typeof SpatialSchema>

export const TemporalSchema = Schema.Literals(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod'])
  .annotate({ description: 'An enumeration.' })
  .annotate({ identifier: 'Temporal' })

export type Temporal = Schema.Schema.Type<typeof TemporalSchema>

export const TileJSONSchema = Schema.Struct({
  attribution: Schema.optionalKey(Schema.String),
  bounds: Schema.Array(Schema.Number).pipe(
    Schema.withDecodingDefault(Effect.succeed([-180, -90, 180, 90])),
  ),
  data: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  description: Schema.optionalKey(Schema.String),
  grids: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  legend: Schema.optionalKey(Schema.String),
  maxzoom: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(30),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
  minzoom: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(30),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
  name: Schema.optionalKey(Schema.String),
  scheme: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('xyz'))),
  template: Schema.optionalKey(Schema.String),
  tilejson: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2.2.0'))),
  tiles: Schema.Array(Schema.String),
  version: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1.0.0'))),
})
  .annotate({
    description:
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  })
  .annotate({ identifier: 'TileJSON' })

export type TileJSON = Schema.Schema.Type<typeof TileJSONSchema>
