import { t } from 'elysia'

export const CitiesOrderSchema = t.UnionEnum(['city', 'country', 'firstUpdated', 'lastUpdated'], {
  title: 'CitiesOrder',
  description: 'An enumeration.',
  default: undefined,
})

export const CitiesRowSchema = t.Object(
  {
    city: t.String({ title: 'City' }),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    country: t.Optional(t.String({ title: 'Country' })),
    firstUpdated: t.Date({ title: 'Firstupdated' }),
    lastUpdated: t.Date({ title: 'Lastupdated' }),
    locations: t.Integer({ maximum: 9007199254740991, title: 'Locations' }),
    parameters: t.Array(t.String(), { title: 'Parameters' }),
  },
  { title: 'CitiesRow' },
)

export const CountriesOrderSchema = t.UnionEnum(
  ['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'],
  { title: 'CountriesOrder', description: 'An enumeration.', default: undefined },
)

export const CountriesRowSchema = t.Object(
  {
    cities: t.Integer({ maximum: 9007199254740991, title: 'Cities' }),
    code: t.String({ title: 'Code' }),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    firstUpdated: t.Date({ title: 'Firstupdated' }),
    lastUpdated: t.Date({ title: 'Lastupdated' }),
    locations: t.Integer({ maximum: 9007199254740991, title: 'Locations' }),
    name: t.String({ title: 'Name' }),
    parameters: t.Array(t.String(), { title: 'Parameters' }),
    sources: t.Integer({ maximum: 9007199254740991, title: 'Sources' }),
  },
  { title: 'CountriesRow' },
)

export const EntityTypesSchema = t.UnionEnum(['government', 'community', 'research'], {
  title: 'EntityTypes',
  description: 'An enumeration.',
  default: undefined,
})

export const ValidationErrorSchema = t.Object(
  {
    loc: t.Array(t.String(), { title: 'Location' }),
    msg: t.String({ title: 'Message' }),
    type: t.String({ title: 'Error Type' }),
  },
  { title: 'ValidationError' },
)

export const HTTPValidationErrorSchema = t.Object(
  { detail: t.Optional(t.Array(ValidationErrorSchema, { title: 'Detail' })) },
  { title: 'HTTPValidationError' },
)

export const LocationsOrderSchema = t.UnionEnum(
  ['city', 'country', 'location', 'sourceName', 'firstUpdated', 'lastUpdated', 'count', 'random'],
  { title: 'LocationsOrder', description: 'An enumeration.', default: undefined },
)

export const MeasOrderSchema = t.UnionEnum(['city', 'country', 'location', 'datetime'], {
  title: 'MeasOrder',
  description: 'An enumeration.',
  default: undefined,
})

export const MetaSchema = t.Object(
  {
    found: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Found', default: 0 })),
    license: t.Optional(t.String({ title: 'License', default: 'CC BY 4.0d' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 100 })),
    name: t.Optional(t.String({ title: 'Name', default: 'openaq-api' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Page', default: 1 })),
    website: t.Optional(t.String({ title: 'Website', default: '/' })),
  },
  { title: 'Meta' },
)

export const OpenAQCitiesResultSchema = t.Object(
  { meta: t.Optional(MetaSchema), results: t.Array(CitiesRowSchema, { title: 'Results' }) },
  { title: 'OpenAQCitiesResult' },
)

export const OpenAQCountriesResultSchema = t.Object(
  { meta: t.Optional(MetaSchema), results: t.Array(CountriesRowSchema, { title: 'Results' }) },
  { title: 'OpenAQCountriesResult' },
)

export const ParametersRowSchema = t.Object(
  {
    description: t.String({ title: 'Description' }),
    displayName: t.String({ title: 'Displayname' }),
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    isCore: t.Optional(t.Boolean({ title: 'Iscore' })),
    maxColorValue: t.Optional(t.Number({ title: 'Maxcolorvalue' })),
    name: t.String({ title: 'Name' }),
    preferredUnit: t.String({ title: 'Preferredunit' }),
  },
  { title: 'ParametersRow' },
)

export const OpenAQParametersResultSchema = t.Object(
  { meta: t.Optional(MetaSchema), results: t.Array(ParametersRowSchema, { title: 'Results' }) },
  { title: 'OpenAQParametersResult' },
)

export const ProjectParameterDetailsSchema = t.Object(
  {
    average: t.Number({ title: 'Average' }),
    count: t.Integer({ maximum: 9007199254740991, title: 'Count' }),
    displayName: t.Optional(t.String({ title: 'Displayname' })),
    firstUpdated: t.Date({ title: 'Firstupdated' }),
    lastUpdated: t.Date({ title: 'Lastupdated' }),
    lastValue: t.Number({ title: 'Lastvalue' }),
    locations: t.Integer({ maximum: 9007199254740991, title: 'Locations' }),
    parameter: t.String({ title: 'Parameter' }),
    parameterId: t.Integer({ maximum: 9007199254740991, title: 'Parameterid' }),
    unit: t.String({ title: 'Unit' }),
  },
  { title: 'ProjectParameterDetails' },
)

export const ProjectsRowSchema = t.Object(
  {
    bbox: t.Optional(t.Array(t.Number(), { title: 'Bbox' })),
    countries: t.Optional(t.Array(t.String(), { title: 'Countries' })),
    entity: t.Optional(t.String({ title: 'Entity' })),
    firstUpdated: t.Date({ title: 'Firstupdated' }),
    id: t.Integer({ maximum: 9007199254740991, title: 'Id' }),
    isAnalysis: t.Optional(t.Boolean({ title: 'Isanalysis' })),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile' })),
    lastUpdated: t.Date({ title: 'Lastupdated' }),
    locationIds: t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Locationids' }),
    locations: t.Integer({ maximum: 9007199254740991, title: 'Locations' }),
    measurements: t.Integer({ maximum: 9007199254740991, title: 'Measurements' }),
    name: t.String({ title: 'Name' }),
    parameters: t.Array(ProjectParameterDetailsSchema, { title: 'Parameters' }),
    sensorType: t.Optional(t.String({ title: 'Sensortype' })),
    sources: t.Optional(t.Array(t.Unknown(), { title: 'Sources' })),
    subtitle: t.String({ title: 'Subtitle' }),
  },
  { title: 'ProjectsRow' },
)

export const OpenAQProjectsResultSchema = t.Object(
  { meta: t.Optional(MetaSchema), results: t.Array(ProjectsRowSchema, { title: 'Results' }) },
  { title: 'OpenAQProjectsResult' },
)

export const OpenAQResultSchema = t.Object(
  {
    meta: t.Optional(MetaSchema),
    results: t.Optional(t.Array(t.Unknown(), { title: 'Results', default: [] })),
  },
  { title: 'OpenAQResult' },
)

export const ProjectsOrderSchema = t.UnionEnum(
  ['id', 'name', 'subtitle', 'firstUpdated', 'lastUpdated'],
  { title: 'ProjectsOrder', description: 'An enumeration.', default: undefined },
)

export const SensorTypesSchema = t.UnionEnum(['reference grade', 'low-cost sensor'], {
  title: 'SensorTypes',
  description: 'An enumeration.',
  default: undefined,
})

export const SortSchema = t.UnionEnum(['asc', 'desc'], {
  title: 'Sort',
  description: 'An enumeration.',
  default: undefined,
})

export const SourcesOrderSchema = t.UnionEnum(['sourceName', 'firstUpdated', 'lastUpdated'], {
  title: 'SourcesOrder',
  description: 'An enumeration.',
  default: undefined,
})

export const SourcesV1OrderSchema = t.Literal('name', {
  title: 'SourcesV1Order',
  description: 'An enumeration.',
})

export const SpatialSchema = t.UnionEnum(['country', 'location', 'project', 'total'], {
  title: 'Spatial',
  description: 'An enumeration.',
  default: undefined,
})

export const TemporalSchema = t.UnionEnum(['day', 'month', 'year', 'moy', 'dow', 'hour', 'hod'], {
  title: 'Temporal',
  description: 'An enumeration.',
  default: undefined,
})

export const TileJSONSchema = t.Object(
  {
    attribution: t.Optional(t.String({ title: 'Attribution' })),
    bounds: t.Optional(t.Array(t.Number(), { title: 'Bounds', default: [-180, -90, 180, 90] })),
    data: t.Optional(t.Array(t.String(), { title: 'Data', default: [] })),
    description: t.Optional(t.String({ title: 'Description' })),
    grids: t.Optional(t.Array(t.String(), { title: 'Grids', default: [] })),
    legend: t.Optional(t.String({ title: 'Legend' })),
    maxzoom: t.Optional(t.Integer({ minimum: 0, maximum: 30, title: 'Maxzoom', default: 30 })),
    minzoom: t.Optional(t.Integer({ minimum: 0, maximum: 30, title: 'Minzoom', default: 0 })),
    name: t.Optional(t.String({ title: 'Name' })),
    scheme: t.Optional(t.String({ title: 'Scheme', default: 'xyz' })),
    template: t.Optional(t.String({ title: 'Template' })),
    tilejson: t.Optional(t.String({ title: 'Tilejson', default: '2.2.0' })),
    tiles: t.Array(t.String(), { title: 'Tiles' }),
    version: t.Optional(t.String({ title: 'Version', default: '1.0.0' })),
  },
  {
    title: 'TileJSON',
    description:
      'TileJSON model.\nBased on https://github.com/mapbox/tilejson-spec/tree/master/2.2.0',
  },
)
