import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BinSchema = Type.Object(
  {
    density: Type.Optional(
      Type.Number({
        description:
          "The proportion of users that experienced this bin's value for the given metric.",
      }),
    ),
    end: Type.Optional(
      Type.Any({
        description:
          'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
      }),
    ),
    start: Type.Optional(Type.Any({ description: 'Start is the beginning of the data bin.' })),
  },
  {
    ref: 'Bin',
    description:
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
  },
)

export type Bin = Static<typeof BinSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const CollectionPeriodSchema = Type.Object(
  { firstDate: Type.Optional(DateSchema), lastDate: Type.Optional(DateSchema) },
  {
    ref: 'CollectionPeriod',
    description: 'The collection period is a date range which includes the `first` and `last` day.',
  },
)

export type CollectionPeriod = Static<typeof CollectionPeriodSchema>

export const HistoryKeySchema = Type.Object(
  {
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALL_FORM_FACTORS'),
          Type.Literal('PHONE'),
          Type.Literal('DESKTOP'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
        },
      ),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Url specifies a specific url that this record is for. This url should be normalized, following the normalization actions taken in the request to increase the chances of successful lookup. Note: When specifying a "url" only data for that specific url will be aggregated.',
      }),
    ),
  },
  {
    ref: 'HistoryKey',
    description: 'Key defines all the dimensions that identify this record as unique.',
  },
)

export type HistoryKey = Static<typeof HistoryKeySchema>

export const TimeseriesBinSchema = Type.Object(
  {
    densities: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          "The proportion of users that experienced this bin's value for the given metric in a given collection period; the index for each of these entries corresponds to an entry in the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field. Thus, the length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message.",
      }),
    ),
    end: Type.Optional(
      Type.Any({
        description:
          'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
      }),
    ),
    start: Type.Optional(Type.Any({ description: 'Start is the beginning of the data bin.' })),
  },
  {
    ref: 'TimeseriesBin',
    description:
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
  },
)

export type TimeseriesBin = Static<typeof TimeseriesBinSchema>

export const TimeseriesPercentilesSchema = Type.Object(
  {
    p75s: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          '75% of users experienced the given metric at or below this value. The length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field.',
      }),
    ),
  },
  {
    ref: 'TimeseriesPercentiles',
    description:
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
  },
)

export type TimeseriesPercentiles = Static<typeof TimeseriesPercentilesSchema>

export const MetricTimeseriesSchema = Type.Object(
  {
    histogramTimeseries: Type.Optional(
      Type.Array(TimeseriesBinSchema, {
        description:
          'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1, for each timeseries entry.',
      }),
    ),
    percentilesTimeseries: Type.Optional(TimeseriesPercentilesSchema),
  },
  {
    ref: 'MetricTimeseries',
    description:
      'A `metric timeseries` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`, where each bin has density values for a particular time period.',
  },
)

export type MetricTimeseries = Static<typeof MetricTimeseriesSchema>

export const HistoryRecordSchema = Type.Object(
  {
    collectionPeriods: Type.Optional(
      Type.Array(CollectionPeriodSchema, {
        description:
          'The collection periods indicate when each of the data points reflected in the time series data in metrics was collected. Note that all the time series share the same collection periods, and it is enforced in the CrUX pipeline that every time series has the same number of data points.',
      }),
    ),
    key: Type.Optional(HistoryKeySchema),
    metrics: Type.Optional(
      Type.Record(Type.String(), MetricTimeseriesSchema, {
        description:
          'Metrics is the map of user experience time series data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      }),
    ),
  },
  {
    ref: 'HistoryRecord',
    description:
      'HistoryRecord is a timeseries of Chrome UX Report data. It contains user experience statistics for a single url pattern and a set of dimensions.',
  },
)

export type HistoryRecord = Static<typeof HistoryRecordSchema>

export const KeySchema = Type.Object(
  {
    effectiveConnectionType: Type.Optional(
      Type.String({
        description:
          'The effective connection type is the general connection class that all users experienced for this record. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types If the effective connection type is unspecified, then aggregated data over all effective connection types will be returned.',
      }),
    ),
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALL_FORM_FACTORS'),
          Type.Literal('PHONE'),
          Type.Literal('DESKTOP'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
        },
      ),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'Url specifies a specific url that this record is for. Note: When specifying a "url" only data for that specific url will be aggregated.',
      }),
    ),
  },
  {
    ref: 'Key',
    description: 'Key defines all the dimensions that identify this record as unique.',
  },
)

export type Key = Static<typeof KeySchema>

export const PercentilesSchema = Type.Object(
  {
    p75: Type.Optional(
      Type.Any({
        description: '75% of users experienced the given metric at or below this value.',
      }),
    ),
  },
  {
    ref: 'Percentiles',
    description:
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
  },
)

export type Percentiles = Static<typeof PercentilesSchema>

export const MetricSchema = Type.Object(
  {
    histogram: Type.Optional(
      Type.Array(BinSchema, {
        description:
          'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1.',
      }),
    ),
    percentiles: Type.Optional(PercentilesSchema),
  },
  {
    ref: 'Metric',
    description:
      'A `metric` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const QueryHistoryRequestSchema = Type.Object(
  {
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALL_FORM_FACTORS'),
          Type.Literal('PHONE'),
          Type.Literal('DESKTOP'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
        },
      ),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
      }),
    ),
  },
  {
    ref: 'QueryHistoryRequest',
    description:
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience history record.',
  },
)

export type QueryHistoryRequest = Static<typeof QueryHistoryRequestSchema>

export const UrlNormalizationSchema = Type.Object(
  {
    normalizedUrl: Type.Optional(
      Type.String({
        description:
          'The URL after any normalization actions. This is a valid user experience URL that could reasonably be looked up.',
      }),
    ),
    originalUrl: Type.Optional(
      Type.String({
        description: 'The original requested URL prior to any normalization actions.',
      }),
    ),
  },
  {
    ref: 'UrlNormalization',
    description:
      'Object representing the normalization actions taken to normalize a url to achieve a higher chance of successful lookup. These are simple automated changes that are taken when looking up the provided `url_patten` would be known to fail. Complex actions like following redirects are not handled.',
  },
)

export type UrlNormalization = Static<typeof UrlNormalizationSchema>

export const QueryHistoryResponseSchema = Type.Object(
  {
    record: Type.Optional(HistoryRecordSchema),
    urlNormalizationDetails: Type.Optional(UrlNormalizationSchema),
  },
  {
    ref: 'QueryHistoryResponse',
    description:
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryHistoryRequest`. The returned response will have a history record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
  },
)

export type QueryHistoryResponse = Static<typeof QueryHistoryResponseSchema>

export const QueryRequestSchema = Type.Object(
  {
    effectiveConnectionType: Type.Optional(
      Type.String({
        description:
          'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
      }),
    ),
    formFactor: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALL_FORM_FACTORS'),
          Type.Literal('PHONE'),
          Type.Literal('DESKTOP'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
        },
      ),
    ),
    metrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      }),
    ),
    origin: Type.Optional(
      Type.String({
        description:
          'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
      }),
    ),
  },
  {
    ref: 'QueryRequest',
    description:
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience record.',
  },
)

export type QueryRequest = Static<typeof QueryRequestSchema>

export const RecordSchema = Type.Object(
  {
    collectionPeriod: Type.Optional(CollectionPeriodSchema),
    key: Type.Optional(KeySchema),
    metrics: Type.Optional(
      Type.Record(Type.String(), MetricSchema, {
        description:
          'Metrics is the map of user experience data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      }),
    ),
  },
  {
    ref: 'Record',
    description:
      'Record is a single Chrome UX report data record. It contains use experience statistics for a single url pattern and set of dimensions.',
  },
)

export type Record = Static<typeof RecordSchema>

export const QueryResponseSchema = Type.Object(
  {
    record: Type.Optional(RecordSchema),
    urlNormalizationDetails: Type.Optional(UrlNormalizationSchema),
  },
  {
    ref: 'QueryResponse',
    description:
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryRequest`. The returned response will have a record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
  },
)

export type QueryResponse = Static<typeof QueryResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
