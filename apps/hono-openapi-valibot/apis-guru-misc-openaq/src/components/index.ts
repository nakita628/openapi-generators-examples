import * as v from 'valibot'

export const CitiesOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['city', 'country', 'firstUpdated', 'lastUpdated']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'CitiesOrder' }),
)

export type CitiesOrder = v.InferOutput<typeof CitiesOrderSchema>

export const CitiesRowSchema = v.pipe(
  v.object({
    city: v.string(),
    count: v.pipe(v.number(), v.integer()),
    country: v.optional(v.string()),
    firstUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    locations: v.pipe(v.number(), v.integer()),
    parameters: v.array(v.string()),
  }),
  v.metadata({ ref: 'CitiesRow' }),
)

export type CitiesRow = v.InferOutput<typeof CitiesRowSchema>

export const CountriesOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'CountriesOrder' }),
)

export type CountriesOrder = v.InferOutput<typeof CountriesOrderSchema>

export const CountriesRowSchema = v.pipe(
  v.object({
    cities: v.pipe(v.number(), v.integer()),
    code: v.string(),
    count: v.pipe(v.number(), v.integer()),
    firstUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    locations: v.pipe(v.number(), v.integer()),
    name: v.string(),
    parameters: v.array(v.string()),
    sources: v.pipe(v.number(), v.integer()),
  }),
  v.metadata({ ref: 'CountriesRow' }),
)

export type CountriesRow = v.InferOutput<typeof CountriesRowSchema>

export const EntityTypesSchema = v.pipe(
  v.pipe(v.picklist(['government', 'community', 'research']), v.description('An enumeration.')),
  v.metadata({ ref: 'EntityTypes' }),
)

export type EntityTypes = v.InferOutput<typeof EntityTypesSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({ loc: v.array(v.string()), msg: v.string(), type: v.string() }),
  v.metadata({ ref: 'ValidationError' }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = v.pipe(
  v.partial(v.object({ detail: v.array(ValidationErrorSchema) })),
  v.metadata({ ref: 'HTTPValidationError' }),
)

export type HTTPValidationError = v.InferOutput<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = v.pipe(
  v.pipe(
    v.picklist([
      'city',
      'country',
      'location',
      'sourceName',
      'firstUpdated',
      'lastUpdated',
      'count',
      'random',
    ]),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'LocationsOrder' }),
)

export type LocationsOrder = v.InferOutput<typeof LocationsOrderSchema>

export const MeasOrderSchema = v.pipe(
  v.pipe(v.picklist(['city', 'country', 'location', 'datetime']), v.description('An enumeration.')),
  v.metadata({ ref: 'MeasOrder' }),
)

export type MeasOrder = v.InferOutput<typeof MeasOrderSchema>

export const MetaSchema = v.pipe(
  v.object({
    found: v.optional(v.pipe(v.number(), v.integer()), 0),
    license: v.optional(v.string(), 'CC BY 4.0d'),
    limit: v.optional(v.pipe(v.number(), v.integer()), 100),
    name: v.optional(v.string(), 'openaq-api'),
    page: v.optional(v.pipe(v.number(), v.integer()), 1),
    website: v.optional(v.string(), '/'),
  }),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const OpenAQCitiesResultSchema = v.pipe(
  v.object({
    meta: v.optional(MetaSchema, {
      found: 0,
      license: 'CC BY 4.0d',
      limit: 100,
      name: 'openaq-api',
      page: 1,
      website: '/',
    }),
    results: v.array(CitiesRowSchema),
  }),
  v.metadata({ ref: 'OpenAQCitiesResult' }),
)

export type OpenAQCitiesResult = v.InferOutput<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = v.pipe(
  v.object({
    meta: v.optional(MetaSchema, {
      found: 0,
      license: 'CC BY 4.0d',
      limit: 100,
      name: 'openaq-api',
      page: 1,
      website: '/',
    }),
    results: v.array(CountriesRowSchema),
  }),
  v.metadata({ ref: 'OpenAQCountriesResult' }),
)

export type OpenAQCountriesResult = v.InferOutput<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = v.pipe(
  v.object({
    description: v.string(),
    displayName: v.string(),
    id: v.pipe(v.number(), v.integer()),
    isCore: v.optional(v.boolean()),
    maxColorValue: v.optional(v.number()),
    name: v.string(),
    preferredUnit: v.string(),
  }),
  v.metadata({ ref: 'ParametersRow' }),
)

export type ParametersRow = v.InferOutput<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = v.pipe(
  v.object({
    meta: v.optional(MetaSchema, {
      found: 0,
      license: 'CC BY 4.0d',
      limit: 100,
      name: 'openaq-api',
      page: 1,
      website: '/',
    }),
    results: v.array(ParametersRowSchema),
  }),
  v.metadata({ ref: 'OpenAQParametersResult' }),
)

export type OpenAQParametersResult = v.InferOutput<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = v.pipe(
  v.object({
    average: v.number(),
    count: v.pipe(v.number(), v.integer()),
    displayName: v.optional(v.string()),
    firstUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastValue: v.number(),
    locations: v.pipe(v.number(), v.integer()),
    parameter: v.string(),
    parameterId: v.pipe(v.number(), v.integer()),
    unit: v.string(),
  }),
  v.metadata({ ref: 'ProjectParameterDetails' }),
)

export type ProjectParameterDetails = v.InferOutput<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = v.pipe(
  v.object({
    bbox: v.optional(v.array(v.number())),
    countries: v.optional(v.array(v.string())),
    entity: v.optional(v.string()),
    firstUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.pipe(v.number(), v.integer()),
    isAnalysis: v.optional(v.boolean()),
    isMobile: v.optional(v.boolean()),
    lastUpdated: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    locationIds: v.array(v.pipe(v.number(), v.integer())),
    locations: v.pipe(v.number(), v.integer()),
    measurements: v.pipe(v.number(), v.integer()),
    name: v.string(),
    parameters: v.array(ProjectParameterDetailsSchema),
    sensorType: v.optional(v.string()),
    sources: v.optional(v.array(v.any())),
    subtitle: v.string(),
  }),
  v.metadata({ ref: 'ProjectsRow' }),
)

export type ProjectsRow = v.InferOutput<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = v.pipe(
  v.object({
    meta: v.optional(MetaSchema, {
      found: 0,
      license: 'CC BY 4.0d',
      limit: 100,
      name: 'openaq-api',
      page: 1,
      website: '/',
    }),
    results: v.array(ProjectsRowSchema),
  }),
  v.metadata({ ref: 'OpenAQProjectsResult' }),
)

export type OpenAQProjectsResult = v.InferOutput<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = v.pipe(
  v.object({
    meta: v.optional(MetaSchema, {
      found: 0,
      license: 'CC BY 4.0d',
      limit: 100,
      name: 'openaq-api',
      page: 1,
      website: '/',
    }),
    results: v.optional(v.array(v.any()), []),
  }),
  v.metadata({ ref: 'OpenAQResult' }),
)

export type OpenAQResult = v.InferOutput<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'ProjectsOrder' }),
)

export type ProjectsOrder = v.InferOutput<typeof ProjectsOrderSchema>

export const SensorTypesSchema = v.pipe(
  v.pipe(v.picklist(['reference grade', 'low-cost sensor']), v.description('An enumeration.')),
  v.metadata({ ref: 'SensorTypes' }),
)

export type SensorTypes = v.InferOutput<typeof SensorTypesSchema>

export const SortSchema = v.pipe(
  v.pipe(v.picklist(['asc', 'desc']), v.description('An enumeration.')),
  v.metadata({ ref: 'Sort' }),
)

export type Sort = v.InferOutput<typeof SortSchema>

export const SourcesOrderSchema = v.pipe(
  v.pipe(
    v.picklist(['sourceName', 'firstUpdated', 'lastUpdated']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'SourcesOrder' }),
)

export type SourcesOrder = v.InferOutput<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = v.pipe(
  v.pipe(v.literal('name'), v.description('An enumeration.')),
  v.metadata({ ref: 'SourcesV1Order' }),
)

export type SourcesV1Order = v.InferOutput<typeof SourcesV1OrderSchema>

export const SpatialSchema = v.pipe(
  v.pipe(v.picklist(['country', 'location', 'project', 'total']), v.description('An enumeration.')),
  v.metadata({ ref: 'Spatial' }),
)

export type Spatial = v.InferOutput<typeof SpatialSchema>

export const TemporalSchema = v.pipe(
  v.pipe(
    v.picklist(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod']),
    v.description('An enumeration.'),
  ),
  v.metadata({ ref: 'Temporal' }),
)

export type Temporal = v.InferOutput<typeof TemporalSchema>

export const TileJSONSchema = v.pipe(
  v.pipe(
    v.object({
      attribution: v.optional(v.string()),
      bounds: v.optional(v.array(v.number()), [-180, -90, 180, 90]),
      data: v.optional(v.array(v.string()), []),
      description: v.optional(v.string()),
      grids: v.optional(v.array(v.string()), []),
      legend: v.optional(v.string()),
      maxzoom: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 30),
      minzoom: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30)), 0),
      name: v.optional(v.string()),
      scheme: v.optional(v.string(), 'xyz'),
      template: v.optional(v.string()),
      tilejson: v.optional(v.string(), '2.2.0'),
      tiles: v.array(v.string()),
      version: v.optional(v.string(), '1.0.0'),
    }),
    v.description(
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
    ),
  ),
  v.metadata({ ref: 'TileJSON' }),
)

export type TileJSON = v.InferOutput<typeof TileJSONSchema>
