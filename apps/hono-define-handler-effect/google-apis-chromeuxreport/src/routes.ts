import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BinSchema = Schema.Struct({
  density: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The proportion of users that experienced this bin's value for the given metric.",
    }),
  ),
  end: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Start is the beginning of the data bin.' }),
  ),
}).annotate({
  description:
    'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
})

export type Bin = Schema.Schema.Type<typeof BinSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const CollectionPeriodSchema = Schema.Struct({
  firstDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The first day in the collection period, inclusive.' }),
  ),
  lastDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The last day in the collection period, inclusive.' }),
  ),
}).annotate({
  description: 'The collection period is a date range which includes the `first` and `last` day.',
})

export type CollectionPeriod = Schema.Schema.Type<typeof CollectionPeriodSchema>

export const HistoryKeySchema = Schema.Struct({
  formFactor: Schema.optionalKey(
    Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
      description:
        'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Url specifies a specific url that this record is for. This url should be normalized, following the normalization actions taken in the request to increase the chances of successful lookup. Note: When specifying a "url" only data for that specific url will be aggregated.',
    }),
  ),
}).annotate({ description: 'Key defines all the dimensions that identify this record as unique.' })

export type HistoryKey = Schema.Schema.Type<typeof HistoryKeySchema>

export const TimeseriesBinSchema = Schema.Struct({
  densities: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        "The proportion of users that experienced this bin's value for the given metric in a given collection period; the index for each of these entries corresponds to an entry in the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field. Thus, the length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message.",
    }),
  ),
  end: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Start is the beginning of the data bin.' }),
  ),
}).annotate({
  description:
    'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
})

export type TimeseriesBin = Schema.Schema.Type<typeof TimeseriesBinSchema>

export const TimeseriesPercentilesSchema = Schema.Struct({
  p75s: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        '75% of users experienced the given metric at or below this value. The length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field.',
    }),
  ),
}).annotate({
  description:
    "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
})

export type TimeseriesPercentiles = Schema.Schema.Type<typeof TimeseriesPercentilesSchema>

export const MetricTimeseriesSchema = Schema.Struct({
  histogramTimeseries: Schema.optionalKey(
    Schema.Array(TimeseriesBinSchema).annotate({
      description:
        'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1, for each timeseries entry.',
    }),
  ),
  percentilesTimeseries: Schema.optionalKey(
    TimeseriesPercentilesSchema.annotate({
      description:
        'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
    }),
  ),
}).annotate({
  description:
    'A `metric timeseries` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`, where each bin has density values for a particular time period.',
})

export type MetricTimeseries = Schema.Schema.Type<typeof MetricTimeseriesSchema>

export const HistoryRecordSchema = Schema.Struct({
  collectionPeriods: Schema.optionalKey(
    Schema.Array(CollectionPeriodSchema).annotate({
      description:
        'The collection periods indicate when each of the data points reflected in the time series data in metrics was collected. Note that all the time series share the same collection periods, and it is enforced in the CrUX pipeline that every time series has the same number of data points.',
    }),
  ),
  key: Schema.optionalKey(
    HistoryKeySchema.annotate({
      description:
        'Key defines all of the unique querying parameters needed to look up a user experience history record.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Record(Schema.String, MetricTimeseriesSchema).annotate({
      description:
        'Metrics is the map of user experience time series data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
    }),
  ),
}).annotate({
  description:
    'HistoryRecord is a timeseries of Chrome UX Report data. It contains user experience statistics for a single url pattern and a set of dimensions.',
})

export type HistoryRecord = Schema.Schema.Type<typeof HistoryRecordSchema>

export const KeySchema = Schema.Struct({
  effectiveConnectionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The effective connection type is the general connection class that all users experienced for this record. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types If the effective connection type is unspecified, then aggregated data over all effective connection types will be returned.',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
      description:
        'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Url specifies a specific url that this record is for. Note: When specifying a "url" only data for that specific url will be aggregated.',
    }),
  ),
}).annotate({ description: 'Key defines all the dimensions that identify this record as unique.' })

export type Key = Schema.Schema.Type<typeof KeySchema>

export const PercentilesSchema = Schema.Struct({
  p75: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: '75% of users experienced the given metric at or below this value.',
    }),
  ),
}).annotate({
  description:
    "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
})

export type Percentiles = Schema.Schema.Type<typeof PercentilesSchema>

export const MetricSchema = Schema.Struct({
  histogram: Schema.optionalKey(
    Schema.Array(BinSchema).annotate({
      description:
        'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1.',
    }),
  ),
  percentiles: Schema.optionalKey(
    PercentilesSchema.annotate({
      description:
        'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
    }),
  ),
}).annotate({
  description:
    'A `metric` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`.',
})

export type Metric = Schema.Schema.Type<typeof MetricSchema>

export const QueryHistoryRequestSchema = Schema.Struct({
  formFactor: Schema.optionalKey(
    Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
      description:
        "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
    }),
  ),
}).annotate({
  description:
    'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience history record.',
})

export type QueryHistoryRequest = Schema.Schema.Type<typeof QueryHistoryRequestSchema>

export const UrlNormalizationSchema = Schema.Struct({
  normalizedUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL after any normalization actions. This is a valid user experience URL that could reasonably be looked up.',
    }),
  ),
  originalUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The original requested URL prior to any normalization actions.',
    }),
  ),
}).annotate({
  description:
    'Object representing the normalization actions taken to normalize a url to achieve a higher chance of successful lookup. These are simple automated changes that are taken when looking up the provided `url_patten` would be known to fail. Complex actions like following redirects are not handled.',
})

export type UrlNormalization = Schema.Schema.Type<typeof UrlNormalizationSchema>

export const QueryHistoryResponseSchema = Schema.Struct({
  record: Schema.optionalKey(
    HistoryRecordSchema.annotate({ description: 'The record that was found.' }),
  ),
  urlNormalizationDetails: Schema.optionalKey(
    UrlNormalizationSchema.annotate({
      description:
        'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
    }),
  ),
}).annotate({
  description:
    'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryHistoryRequest`. The returned response will have a history record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
})

export type QueryHistoryResponse = Schema.Schema.Type<typeof QueryHistoryResponseSchema>

export const QueryRequestSchema = Schema.Struct({
  effectiveConnectionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.Literals(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']).annotate({
      description:
        "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
    }),
  ),
}).annotate({
  description:
    'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience record.',
})

export type QueryRequest = Schema.Schema.Type<typeof QueryRequestSchema>

export const RecordSchema = Schema.Struct({
  collectionPeriod: Schema.optionalKey(
    CollectionPeriodSchema.annotate({
      description:
        'The collection period indicates when the data reflected in this record was collected.',
    }),
  ),
  key: Schema.optionalKey(
    KeySchema.annotate({
      description:
        'Key defines all of the unique querying parameters needed to look up a user experience record.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Record(Schema.String, MetricSchema).annotate({
      description:
        'Metrics is the map of user experience data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
    }),
  ),
}).annotate({
  description:
    'Record is a single Chrome UX report data record. It contains use experience statistics for a single url pattern and set of dimensions.',
})

export type Record = Schema.Schema.Type<typeof RecordSchema>

export const QueryResponseSchema = Schema.Struct({
  record: Schema.optionalKey(RecordSchema.annotate({ description: 'The record that was found.' })),
  urlNormalizationDetails: Schema.optionalKey(
    UrlNormalizationSchema.annotate({
      description:
        'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
    }),
  ),
}).annotate({
  description:
    'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryRequest`. The returned response will have a record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
})

export type QueryResponse = Schema.Schema.Type<typeof QueryResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const postV1RecordsQueryHistoryRecordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryHistoryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryHistoryResponseSchema),
})

export const postV1RecordsQueryRecordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryRequestSchema),
  response: Schema.toStandardSchemaV1(QueryResponseSchema),
})
