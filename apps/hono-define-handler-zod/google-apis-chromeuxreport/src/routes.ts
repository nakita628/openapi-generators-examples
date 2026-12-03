import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BinSchema = z
  .object({
    density: z
      .number()
      .meta({
        description:
          "The proportion of users that experienced this bin's value for the given metric.",
      })
      .exactOptional(),
    end: z
      .any()
      .meta({
        description:
          'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
      })
      .exactOptional(),
    start: z.any().meta({ description: 'Start is the beginning of the data bin.' }).exactOptional(),
  })
  .meta({
    description:
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
  })

export type Bin = z.infer<typeof BinSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const CollectionPeriodSchema = z
  .object({
    firstDate: DateSchema.meta({
      description: 'The first day in the collection period, inclusive.',
    }).exactOptional(),
    lastDate: DateSchema.meta({
      description: 'The last day in the collection period, inclusive.',
    }).exactOptional(),
  })
  .meta({
    description: 'The collection period is a date range which includes the `first` and `last` day.',
  })

export type CollectionPeriod = z.infer<typeof CollectionPeriodSchema>

export const HistoryKeySchema = z
  .object({
    formFactor: z
      .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
      .meta({
        description:
          'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Url specifies a specific url that this record is for. This url should be normalized, following the normalization actions taken in the request to increase the chances of successful lookup. Note: When specifying a "url" only data for that specific url will be aggregated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Key defines all the dimensions that identify this record as unique.' })

export type HistoryKey = z.infer<typeof HistoryKeySchema>

export const TimeseriesBinSchema = z
  .object({
    densities: z
      .array(z.number())
      .meta({
        description:
          "The proportion of users that experienced this bin's value for the given metric in a given collection period; the index for each of these entries corresponds to an entry in the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field. Thus, the length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message.",
      })
      .exactOptional(),
    end: z
      .any()
      .meta({
        description:
          'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
      })
      .exactOptional(),
    start: z.any().meta({ description: 'Start is the beginning of the data bin.' }).exactOptional(),
  })
  .meta({
    description:
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
  })

export type TimeseriesBin = z.infer<typeof TimeseriesBinSchema>

export const TimeseriesPercentilesSchema = z
  .object({
    p75s: z
      .array(z.any())
      .meta({
        description:
          '75% of users experienced the given metric at or below this value. The length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
  })

export type TimeseriesPercentiles = z.infer<typeof TimeseriesPercentilesSchema>

export const MetricTimeseriesSchema = z
  .object({
    histogramTimeseries: z
      .array(TimeseriesBinSchema)
      .meta({
        description:
          'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1, for each timeseries entry.',
      })
      .exactOptional(),
    percentilesTimeseries: TimeseriesPercentilesSchema.meta({
      description:
        'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A `metric timeseries` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`, where each bin has density values for a particular time period.',
  })

export type MetricTimeseries = z.infer<typeof MetricTimeseriesSchema>

export const HistoryRecordSchema = z
  .object({
    collectionPeriods: z
      .array(CollectionPeriodSchema)
      .meta({
        description:
          'The collection periods indicate when each of the data points reflected in the time series data in metrics was collected. Note that all the time series share the same collection periods, and it is enforced in the CrUX pipeline that every time series has the same number of data points.',
      })
      .exactOptional(),
    key: HistoryKeySchema.meta({
      description:
        'Key defines all of the unique querying parameters needed to look up a user experience history record.',
    }).exactOptional(),
    metrics: z
      .record(z.string(), MetricTimeseriesSchema)
      .meta({
        description:
          'Metrics is the map of user experience time series data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'HistoryRecord is a timeseries of Chrome UX Report data. It contains user experience statistics for a single url pattern and a set of dimensions.',
  })

export type HistoryRecord = z.infer<typeof HistoryRecordSchema>

export const KeySchema = z
  .object({
    effectiveConnectionType: z
      .string()
      .meta({
        description:
          'The effective connection type is the general connection class that all users experienced for this record. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types If the effective connection type is unspecified, then aggregated data over all effective connection types will be returned.',
      })
      .exactOptional(),
    formFactor: z
      .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
      .meta({
        description:
          'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'Url specifies a specific url that this record is for. Note: When specifying a "url" only data for that specific url will be aggregated.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Key defines all the dimensions that identify this record as unique.' })

export type Key = z.infer<typeof KeySchema>

export const PercentilesSchema = z
  .object({
    p75: z
      .any()
      .meta({ description: '75% of users experienced the given metric at or below this value.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
  })

export type Percentiles = z.infer<typeof PercentilesSchema>

export const MetricSchema = z
  .object({
    histogram: z
      .array(BinSchema)
      .meta({
        description:
          'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1.',
      })
      .exactOptional(),
    percentiles: PercentilesSchema.meta({
      description:
        'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A `metric` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`.',
  })

export type Metric = z.infer<typeof MetricSchema>

export const QueryHistoryRequestSchema = z
  .object({
    formFactor: z
      .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
      .meta({
        description:
          "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
      })
      .exactOptional(),
    metrics: z
      .array(z.string())
      .meta({
        description:
          'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience history record.',
  })

export type QueryHistoryRequest = z.infer<typeof QueryHistoryRequestSchema>

export const UrlNormalizationSchema = z
  .object({
    normalizedUrl: z
      .string()
      .meta({
        description:
          'The URL after any normalization actions. This is a valid user experience URL that could reasonably be looked up.',
      })
      .exactOptional(),
    originalUrl: z
      .string()
      .meta({ description: 'The original requested URL prior to any normalization actions.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Object representing the normalization actions taken to normalize a url to achieve a higher chance of successful lookup. These are simple automated changes that are taken when looking up the provided `url_patten` would be known to fail. Complex actions like following redirects are not handled.',
  })

export type UrlNormalization = z.infer<typeof UrlNormalizationSchema>

export const QueryHistoryResponseSchema = z
  .object({
    record: HistoryRecordSchema.meta({ description: 'The record that was found.' }).exactOptional(),
    urlNormalizationDetails: UrlNormalizationSchema.meta({
      description:
        'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryHistoryRequest`. The returned response will have a history record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
  })

export type QueryHistoryResponse = z.infer<typeof QueryHistoryResponseSchema>

export const QueryRequestSchema = z
  .object({
    effectiveConnectionType: z
      .string()
      .meta({
        description:
          'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
      })
      .exactOptional(),
    formFactor: z
      .enum(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET'])
      .meta({
        description:
          "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
      })
      .exactOptional(),
    metrics: z
      .array(z.string())
      .meta({
        description:
          'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      })
      .exactOptional(),
    origin: z
      .string()
      .meta({
        description:
          'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience record.',
  })

export type QueryRequest = z.infer<typeof QueryRequestSchema>

export const RecordSchema = z
  .object({
    collectionPeriod: CollectionPeriodSchema.meta({
      description:
        'The collection period indicates when the data reflected in this record was collected.',
    }).exactOptional(),
    key: KeySchema.meta({
      description:
        'Key defines all of the unique querying parameters needed to look up a user experience record.',
    }).exactOptional(),
    metrics: z
      .record(z.string(), MetricSchema)
      .meta({
        description:
          'Metrics is the map of user experience data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Record is a single Chrome UX report data record. It contains use experience statistics for a single url pattern and set of dimensions.',
  })

export type Record = z.infer<typeof RecordSchema>

export const QueryResponseSchema = z
  .object({
    record: RecordSchema.meta({ description: 'The record that was found.' }).exactOptional(),
    urlNormalizationDetails: UrlNormalizationSchema.meta({
      description:
        'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryRequest`. The returned response will have a record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
  })

export type QueryResponse = z.infer<typeof QueryResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const postV1RecordsQueryHistoryRecordHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryHistoryRequestSchema,
  response: QueryHistoryResponseSchema,
})

export const postV1RecordsQueryRecordHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: QueryRequestSchema,
  response: QueryResponseSchema,
})
