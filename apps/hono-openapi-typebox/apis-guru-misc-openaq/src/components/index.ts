import { Type, type Static } from 'typebox'

export const CitiesOrderSchema = Type.Union(
  [
    Type.Literal('city'),
    Type.Literal('country'),
    Type.Literal('firstUpdated'),
    Type.Literal('lastUpdated'),
  ],
  { ref: 'CitiesOrder', description: 'An enumeration.' },
)

export type CitiesOrder = Static<typeof CitiesOrderSchema>

export const CitiesRowSchema = Type.Object(
  {
    city: Type.String(),
    count: Type.Integer(),
    country: Type.Optional(Type.String()),
    firstUpdated: Type.String({ format: 'date-time' }),
    lastUpdated: Type.String({ format: 'date-time' }),
    locations: Type.Integer(),
    parameters: Type.Array(Type.String()),
  },
  { ref: 'CitiesRow' },
)

export type CitiesRow = Static<typeof CitiesRowSchema>

export const CountriesOrderSchema = Type.Union(
  [
    Type.Literal('country'),
    Type.Literal('firstUpdated'),
    Type.Literal('lastUpdated'),
    Type.Literal('locations'),
    Type.Literal('count'),
  ],
  { ref: 'CountriesOrder', description: 'An enumeration.' },
)

export type CountriesOrder = Static<typeof CountriesOrderSchema>

export const CountriesRowSchema = Type.Object(
  {
    cities: Type.Integer(),
    code: Type.String(),
    count: Type.Integer(),
    firstUpdated: Type.String({ format: 'date-time' }),
    lastUpdated: Type.String({ format: 'date-time' }),
    locations: Type.Integer(),
    name: Type.String(),
    parameters: Type.Array(Type.String()),
    sources: Type.Integer(),
  },
  { ref: 'CountriesRow' },
)

export type CountriesRow = Static<typeof CountriesRowSchema>

export const EntityTypesSchema = Type.Union(
  [Type.Literal('government'), Type.Literal('community'), Type.Literal('research')],
  { ref: 'EntityTypes', description: 'An enumeration.' },
)

export type EntityTypes = Static<typeof EntityTypesSchema>

export const ValidationErrorSchema = Type.Object(
  { loc: Type.Array(Type.String()), msg: Type.String(), type: Type.String() },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Type.Object(
  { detail: Type.Optional(Type.Array(ValidationErrorSchema)) },
  { ref: 'HTTPValidationError' },
)

export type HTTPValidationError = Static<typeof HTTPValidationErrorSchema>

export const LocationsOrderSchema = Type.Union(
  [
    Type.Literal('city'),
    Type.Literal('country'),
    Type.Literal('location'),
    Type.Literal('sourceName'),
    Type.Literal('firstUpdated'),
    Type.Literal('lastUpdated'),
    Type.Literal('count'),
    Type.Literal('random'),
  ],
  { ref: 'LocationsOrder', description: 'An enumeration.' },
)

export type LocationsOrder = Static<typeof LocationsOrderSchema>

export const MeasOrderSchema = Type.Union(
  [
    Type.Literal('city'),
    Type.Literal('country'),
    Type.Literal('location'),
    Type.Literal('datetime'),
  ],
  { ref: 'MeasOrder', description: 'An enumeration.' },
)

export type MeasOrder = Static<typeof MeasOrderSchema>

export const MetaSchema = Type.Object(
  {
    found: Type.Optional(Type.Integer({ default: 0 })),
    license: Type.Optional(Type.String({ default: 'CC BY 4.0d' })),
    limit: Type.Optional(Type.Integer({ default: 100 })),
    name: Type.Optional(Type.String({ default: 'openaq-api' })),
    page: Type.Optional(Type.Integer({ default: 1 })),
    website: Type.Optional(Type.String({ default: '/' })),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const OpenAQCitiesResultSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Intersect([MetaSchema], {
        default: {
          found: 0,
          license: 'CC BY 4.0d',
          limit: 100,
          name: 'openaq-api',
          page: 1,
          website: '/',
        },
      }),
    ),
    results: Type.Array(CitiesRowSchema),
  },
  { ref: 'OpenAQCitiesResult' },
)

export type OpenAQCitiesResult = Static<typeof OpenAQCitiesResultSchema>

export const OpenAQCountriesResultSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Intersect([MetaSchema], {
        default: {
          found: 0,
          license: 'CC BY 4.0d',
          limit: 100,
          name: 'openaq-api',
          page: 1,
          website: '/',
        },
      }),
    ),
    results: Type.Array(CountriesRowSchema),
  },
  { ref: 'OpenAQCountriesResult' },
)

export type OpenAQCountriesResult = Static<typeof OpenAQCountriesResultSchema>

export const ParametersRowSchema = Type.Object(
  {
    description: Type.String(),
    displayName: Type.String(),
    id: Type.Integer(),
    isCore: Type.Optional(Type.Boolean()),
    maxColorValue: Type.Optional(Type.Number()),
    name: Type.String(),
    preferredUnit: Type.String(),
  },
  { ref: 'ParametersRow' },
)

export type ParametersRow = Static<typeof ParametersRowSchema>

export const OpenAQParametersResultSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Intersect([MetaSchema], {
        default: {
          found: 0,
          license: 'CC BY 4.0d',
          limit: 100,
          name: 'openaq-api',
          page: 1,
          website: '/',
        },
      }),
    ),
    results: Type.Array(ParametersRowSchema),
  },
  { ref: 'OpenAQParametersResult' },
)

export type OpenAQParametersResult = Static<typeof OpenAQParametersResultSchema>

export const ProjectParameterDetailsSchema = Type.Object(
  {
    average: Type.Number(),
    count: Type.Integer(),
    displayName: Type.Optional(Type.String()),
    firstUpdated: Type.String({ format: 'date-time' }),
    lastUpdated: Type.String({ format: 'date-time' }),
    lastValue: Type.Number(),
    locations: Type.Integer(),
    parameter: Type.String(),
    parameterId: Type.Integer(),
    unit: Type.String(),
  },
  { ref: 'ProjectParameterDetails' },
)

export type ProjectParameterDetails = Static<typeof ProjectParameterDetailsSchema>

export const ProjectsRowSchema = Type.Object(
  {
    bbox: Type.Optional(Type.Array(Type.Number())),
    countries: Type.Optional(Type.Array(Type.String())),
    entity: Type.Optional(Type.String()),
    firstUpdated: Type.String({ format: 'date-time' }),
    id: Type.Integer(),
    isAnalysis: Type.Optional(Type.Boolean()),
    isMobile: Type.Optional(Type.Boolean()),
    lastUpdated: Type.String({ format: 'date-time' }),
    locationIds: Type.Array(Type.Integer()),
    locations: Type.Integer(),
    measurements: Type.Integer(),
    name: Type.String(),
    parameters: Type.Array(ProjectParameterDetailsSchema),
    sensorType: Type.Optional(Type.String()),
    sources: Type.Optional(Type.Array(Type.Any())),
    subtitle: Type.String(),
  },
  { ref: 'ProjectsRow' },
)

export type ProjectsRow = Static<typeof ProjectsRowSchema>

export const OpenAQProjectsResultSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Intersect([MetaSchema], {
        default: {
          found: 0,
          license: 'CC BY 4.0d',
          limit: 100,
          name: 'openaq-api',
          page: 1,
          website: '/',
        },
      }),
    ),
    results: Type.Array(ProjectsRowSchema),
  },
  { ref: 'OpenAQProjectsResult' },
)

export type OpenAQProjectsResult = Static<typeof OpenAQProjectsResultSchema>

export const OpenAQResultSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Intersect([MetaSchema], {
        default: {
          found: 0,
          license: 'CC BY 4.0d',
          limit: 100,
          name: 'openaq-api',
          page: 1,
          website: '/',
        },
      }),
    ),
    results: Type.Optional(Type.Array(Type.Any(), { default: [] })),
  },
  { ref: 'OpenAQResult' },
)

export type OpenAQResult = Static<typeof OpenAQResultSchema>

export const ProjectsOrderSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('name'),
    Type.Literal('subtitle'),
    Type.Literal('firstUpdated'),
    Type.Literal('lastUpdated'),
  ],
  { ref: 'ProjectsOrder', description: 'An enumeration.' },
)

export type ProjectsOrder = Static<typeof ProjectsOrderSchema>

export const SensorTypesSchema = Type.Union(
  [Type.Literal('reference grade'), Type.Literal('low-cost sensor')],
  { ref: 'SensorTypes', description: 'An enumeration.' },
)

export type SensorTypes = Static<typeof SensorTypesSchema>

export const SortSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'Sort',
  description: 'An enumeration.',
})

export type Sort = Static<typeof SortSchema>

export const SourcesOrderSchema = Type.Union(
  [Type.Literal('sourceName'), Type.Literal('firstUpdated'), Type.Literal('lastUpdated')],
  { ref: 'SourcesOrder', description: 'An enumeration.' },
)

export type SourcesOrder = Static<typeof SourcesOrderSchema>

export const SourcesV1OrderSchema = Type.Literal('name', {
  ref: 'SourcesV1Order',
  description: 'An enumeration.',
})

export type SourcesV1Order = Static<typeof SourcesV1OrderSchema>

export const SpatialSchema = Type.Union(
  [
    Type.Literal('country'),
    Type.Literal('location'),
    Type.Literal('project'),
    Type.Literal('total'),
  ],
  { ref: 'Spatial', description: 'An enumeration.' },
)

export type Spatial = Static<typeof SpatialSchema>

export const TemporalSchema = Type.Union(
  [
    Type.Literal('day'),
    Type.Literal('month'),
    Type.Literal('year'),
    Type.Literal('moy'),
    Type.Literal('dow'),
    Type.Literal('hour'),
    Type.Literal('hod'),
  ],
  { ref: 'Temporal', description: 'An enumeration.' },
)

export type Temporal = Static<typeof TemporalSchema>

export const TileJSONSchema = Type.Object(
  {
    attribution: Type.Optional(Type.String()),
    bounds: Type.Optional(Type.Array(Type.Number(), { default: [-180, -90, 180, 90] })),
    data: Type.Optional(Type.Array(Type.String(), { default: [] })),
    description: Type.Optional(Type.String()),
    grids: Type.Optional(Type.Array(Type.String(), { default: [] })),
    legend: Type.Optional(Type.String()),
    maxzoom: Type.Optional(Type.Integer({ minimum: 0, maximum: 30, default: 30 })),
    minzoom: Type.Optional(Type.Integer({ minimum: 0, maximum: 30, default: 0 })),
    name: Type.Optional(Type.String()),
    scheme: Type.Optional(Type.String({ default: 'xyz' })),
    template: Type.Optional(Type.String()),
    tilejson: Type.Optional(Type.String({ default: '2.2.0' })),
    tiles: Type.Array(Type.String()),
    version: Type.Optional(Type.String({ default: '1.0.0' })),
  },
  {
    ref: 'TileJSON',
    description:
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  },
)

export type TileJSON = Static<typeof TileJSONSchema>
