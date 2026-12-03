import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  cities_getv1_v1_cities_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['city', 'country', 'firstUpdated', 'lastUpdated'], {
        title: 'CitiesOrder',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    entity: t.Optional(t.String({ title: 'Entity' })),
  }),
  countries_getv1_v1_countries_getQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 200 })),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'], {
        title: 'CountriesOrder',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
  }),
  countries_get_v1_countries__country_id__getParams: t.Object({
    country_id: t.String({
      pattern: '[a-zA-Z][a-zA-Z]',
      minLength: 2,
      maxLength: 2,
      title: 'Country Id',
    }),
  }),
  countries_get_v1_countries__country_id__getQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 200 })),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['country', 'firstUpdated', 'lastUpdated', 'locations', 'count'], {
        title: 'CountriesOrder',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
  }),
  latest_v1_get_v1_latest_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    has_geo: t.Optional(t.Boolean({ title: 'Has Geo' })),
    parameter_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Parameter Id' })),
    parameter: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 2147483647, exclusiveMinimum: 0 }), t.String()]), {
        title: 'Parameter',
      }),
    ),
    unit: t.Optional(t.Array(t.String(), { title: 'Unit' })),
    coordinates: t.Optional(
      t.String({
        pattern: '^-?\\d{1,2}\\.?\\d{0,8},-?1?\\d{1,2}\\.?\\d{0,8}$',
        title: 'Coordinates',
      }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 100000, exclusiveMinimum: 0, title: 'Radius', default: 1000 }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    location_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Location Id' })),
    location: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        title: 'Location',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'city',
          'country',
          'location',
          'sourceName',
          'firstUpdated',
          'lastUpdated',
          'count',
          'random',
        ],
        { title: 'LocationsOrder', description: 'An enumeration.', default: undefined },
      ),
    ),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile', description: 'Location is mobile' })),
    isAnalysis: t.Optional(
      t.Boolean({
        title: 'Isanalysis',
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      }),
    ),
    sourceName: t.Optional(
      t.Array(t.String(), { title: 'Sourcename', description: 'Name of the data source' }),
    ),
    entity: t.Optional(
      t.UnionEnum(['government', 'community', 'research'], {
        title: 'EntityTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sensorType: t.Optional(
      t.UnionEnum(['reference grade', 'low-cost sensor'], {
        title: 'SensorTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    modelName: t.Optional(
      t.Array(t.String(), { title: 'Modelname', description: 'Model Name of Sensor' }),
    ),
    manufacturerName: t.Optional(
      t.Array(t.String(), { title: 'Manufacturername', description: 'Manufacturer of Sensor' }),
    ),
    dumpRaw: t.Optional(t.Boolean({ title: 'Dumpraw', default: false })),
  }),
  latest_v1_get_v1_latest__location_id__getParams: t.Object({
    location_id: t.Integer({ maximum: 9007199254740991, title: 'Location Id' }),
  }),
  latest_v1_get_v1_latest__location_id__getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    has_geo: t.Optional(t.Boolean({ title: 'Has Geo' })),
    parameter_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Parameter Id' })),
    parameter: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 2147483647, exclusiveMinimum: 0 }), t.String()]), {
        title: 'Parameter',
      }),
    ),
    unit: t.Optional(t.Array(t.String(), { title: 'Unit' })),
    coordinates: t.Optional(
      t.String({
        pattern: '^-?\\d{1,2}\\.?\\d{0,8},-?1?\\d{1,2}\\.?\\d{0,8}$',
        title: 'Coordinates',
      }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 100000, exclusiveMinimum: 0, title: 'Radius', default: 1000 }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    location: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        title: 'Location',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'city',
          'country',
          'location',
          'sourceName',
          'firstUpdated',
          'lastUpdated',
          'count',
          'random',
        ],
        { title: 'LocationsOrder', description: 'An enumeration.', default: undefined },
      ),
    ),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile', description: 'Location is mobile' })),
    isAnalysis: t.Optional(
      t.Boolean({
        title: 'Isanalysis',
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      }),
    ),
    sourceName: t.Optional(
      t.Array(t.String(), { title: 'Sourcename', description: 'Name of the data source' }),
    ),
    entity: t.Optional(
      t.UnionEnum(['government', 'community', 'research'], {
        title: 'EntityTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sensorType: t.Optional(
      t.UnionEnum(['reference grade', 'low-cost sensor'], {
        title: 'SensorTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    modelName: t.Optional(
      t.Array(t.String(), { title: 'Modelname', description: 'Model Name of Sensor' }),
    ),
    manufacturerName: t.Optional(
      t.Array(t.String(), { title: 'Manufacturername', description: 'Manufacturer of Sensor' }),
    ),
    dumpRaw: t.Optional(t.Boolean({ title: 'Dumpraw', default: false })),
  }),
  locationsv1_get_v1_locations_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    has_geo: t.Optional(t.Boolean({ title: 'Has Geo' })),
    parameter_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Parameter Id' })),
    parameter: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 2147483647, exclusiveMinimum: 0 }), t.String()]), {
        title: 'Parameter',
      }),
    ),
    unit: t.Optional(t.Array(t.String(), { title: 'Unit' })),
    coordinates: t.Optional(
      t.String({
        pattern: '^-?\\d{1,2}\\.?\\d{0,8},-?1?\\d{1,2}\\.?\\d{0,8}$',
        title: 'Coordinates',
      }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 100000, exclusiveMinimum: 0, title: 'Radius', default: 1000 }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    location_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Location Id' })),
    location: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        title: 'Location',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'city',
          'country',
          'location',
          'sourceName',
          'firstUpdated',
          'lastUpdated',
          'count',
          'random',
        ],
        { title: 'LocationsOrder', description: 'An enumeration.', default: undefined },
      ),
    ),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile', description: 'Location is mobile' })),
    isAnalysis: t.Optional(
      t.Boolean({
        title: 'Isanalysis',
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      }),
    ),
    sourceName: t.Optional(
      t.Array(t.String(), { title: 'Sourcename', description: 'Name of the data source' }),
    ),
    entity: t.Optional(
      t.UnionEnum(['government', 'community', 'research'], {
        title: 'EntityTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sensorType: t.Optional(
      t.UnionEnum(['reference grade', 'low-cost sensor'], {
        title: 'SensorTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    modelName: t.Optional(
      t.Array(t.String(), { title: 'Modelname', description: 'Model Name of Sensor' }),
    ),
    manufacturerName: t.Optional(
      t.Array(t.String(), { title: 'Manufacturername', description: 'Manufacturer of Sensor' }),
    ),
    dumpRaw: t.Optional(t.Boolean({ title: 'Dumpraw', default: false })),
  }),
  locationsv1_get_v1_locations__location_id__getParams: t.Object({
    location_id: t.Integer({ maximum: 9007199254740991, title: 'Location Id' }),
  }),
  locationsv1_get_v1_locations__location_id__getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    has_geo: t.Optional(t.Boolean({ title: 'Has Geo' })),
    parameter_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Parameter Id' })),
    parameter: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 2147483647, exclusiveMinimum: 0 }), t.String()]), {
        title: 'Parameter',
      }),
    ),
    unit: t.Optional(t.Array(t.String(), { title: 'Unit' })),
    coordinates: t.Optional(
      t.String({
        pattern: '^-?\\d{1,2}\\.?\\d{0,8},-?1?\\d{1,2}\\.?\\d{0,8}$',
        title: 'Coordinates',
      }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 100000, exclusiveMinimum: 0, title: 'Radius', default: 1000 }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    location: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        title: 'Location',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'city',
          'country',
          'location',
          'sourceName',
          'firstUpdated',
          'lastUpdated',
          'count',
          'random',
        ],
        { title: 'LocationsOrder', description: 'An enumeration.', default: undefined },
      ),
    ),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile', description: 'Location is mobile' })),
    isAnalysis: t.Optional(
      t.Boolean({
        title: 'Isanalysis',
        description:
          'Data is the product of a previous analysis/aggregation and not raw measurements',
      }),
    ),
    sourceName: t.Optional(
      t.Array(t.String(), { title: 'Sourcename', description: 'Name of the data source' }),
    ),
    entity: t.Optional(
      t.UnionEnum(['government', 'community', 'research'], {
        title: 'EntityTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sensorType: t.Optional(
      t.UnionEnum(['reference grade', 'low-cost sensor'], {
        title: 'SensorTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    modelName: t.Optional(
      t.Array(t.String(), { title: 'Modelname', description: 'Model Name of Sensor' }),
    ),
    manufacturerName: t.Optional(
      t.Array(t.String(), { title: 'Manufacturername', description: 'Manufacturer of Sensor' }),
    ),
    dumpRaw: t.Optional(t.Boolean({ title: 'Dumpraw', default: false })),
  }),
  measurements_get_v1_v1_measurements_getQuery: t.Object({
    format: t.Optional(t.String({ title: 'Format' })),
    date_from: t.Optional(
      t.Union([t.Date(), t.Date()], { title: 'Date From', default: '2000-01-01T00:00:00+00:00' }),
    ),
    date_to: t.Optional(
      t.Union([t.Date(), t.Date()], { title: 'Date To', default: '2021-08-23T09:48:00+00:00' }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    has_geo: t.Optional(t.Boolean({ title: 'Has Geo' })),
    parameter_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Parameter Id' })),
    parameter: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 2147483647, exclusiveMinimum: 0 }), t.String()]), {
        title: 'Parameter',
      }),
    ),
    unit: t.Optional(t.Array(t.String(), { title: 'Unit' })),
    coordinates: t.Optional(
      t.String({
        pattern: '^-?\\d{1,2}\\.?\\d{0,8},-?1?\\d{1,2}\\.?\\d{0,8}$',
        title: 'Coordinates',
      }),
    ),
    radius: t.Optional(
      t.Integer({ maximum: 100000, exclusiveMinimum: 0, title: 'Radius', default: 1000 }),
    ),
    country_id: t.Optional(
      t.String({
        pattern: '[a-zA-Z][a-zA-Z]',
        minLength: 2,
        maxLength: 2,
        title: 'Country Id',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. /US)\n        ',
      }),
    ),
    country: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z][a-zA-Z]', minLength: 2, maxLength: 2 }), {
        title: 'Country',
        description:
          '\n        Limit results by a certain country using two letter country code.\n        (ex. ?country=US or ?country=US&country=MX)\n        ',
      }),
    ),
    city: t.Optional(
      t.Array(t.String(), {
        title: 'City',
        description:
          '\n        Limit results by a certain city or cities.\n        (ex. ?city=Chicago or ?city=Chicago&city=Boston)\n        ',
      }),
    ),
    location_id: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Location Id' })),
    location: t.Optional(
      t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), {
        title: 'Location',
      }),
    ),
    order_by: t.Optional(
      t.UnionEnum(['city', 'country', 'location', 'datetime'], {
        title: 'MeasOrder',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    isMobile: t.Optional(t.Boolean({ title: 'Ismobile' })),
    isAnalysis: t.Optional(t.Boolean({ title: 'Isanalysis' })),
    project: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Project' })),
    entity: t.Optional(
      t.UnionEnum(['government', 'community', 'research'], {
        title: 'EntityTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sensorType: t.Optional(
      t.UnionEnum(['reference grade', 'low-cost sensor'], {
        title: 'SensorTypes',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    value_from: t.Optional(t.Number({ title: 'Value From' })),
    value_to: t.Optional(t.Number({ title: 'Value To' })),
    include_fields: t.Optional(t.String({ title: 'Include Fields' })),
  }),
  measurements_get_v1_v1_measurements_getResponse200: t.Unknown(),
  parameters_getv1_v1_parameters_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    sourceName: t.Optional(t.Array(t.String(), { title: 'Sourcename' })),
    sourceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }), { title: 'Sourceid' })),
    sourceSlug: t.Optional(t.Array(t.String(), { title: 'Sourceslug' })),
    order_by: t.Optional(
      t.Union([t.String(), t.String(), t.String()], { title: 'Order By', default: 'id' }),
    ),
  }),
  sources_v1_get_v1_sources_getQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        maximum: 100000,
        exclusiveMinimum: 0,
        title: 'Limit',
        description: 'Change the number of results returned.',
        default: 100,
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 6000,
        exclusiveMinimum: 0,
        title: 'Page',
        description: 'Paginate through results.',
        default: 1,
      }),
    ),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 10000, title: 'Offset', default: 0 })),
    sort: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        title: 'Sort',
        description: 'An enumeration.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ title: 'Name' })),
    order_by: t.Optional(
      t.Literal('name', { title: 'SourcesV1Order', description: 'An enumeration.' }),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
