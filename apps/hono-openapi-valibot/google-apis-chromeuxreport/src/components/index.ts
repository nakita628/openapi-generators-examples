import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BinSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        density: v.pipe(
          v.number(),
          v.description(
            "The proportion of users that experienced this bin's value for the given metric.",
          ),
        ),
        end: v.pipe(
          v.any(),
          v.description(
            'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
          ),
        ),
        start: v.pipe(v.any(), v.description('Start is the beginning of the data bin.')),
      }),
    ),
    v.description(
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
    ),
  ),
  v.metadata({ ref: 'Bin' }),
)

export type Bin = v.InferOutput<typeof BinSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        day: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
          ),
        ),
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
          ),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const CollectionPeriodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        firstDate: v.pipe(
          DateSchema,
          v.description('The first day in the collection period, inclusive.'),
        ),
        lastDate: v.pipe(
          DateSchema,
          v.description('The last day in the collection period, inclusive.'),
        ),
      }),
    ),
    v.description(
      'The collection period is a date range which includes the `first` and `last` day.',
    ),
  ),
  v.metadata({ ref: 'CollectionPeriod' }),
)

export type CollectionPeriod = v.InferOutput<typeof CollectionPeriodSchema>

export const HistoryKeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formFactor: v.pipe(
          v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
          v.description(
            'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
          ),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Url specifies a specific url that this record is for. This url should be normalized, following the normalization actions taken in the request to increase the chances of successful lookup. Note: When specifying a "url" only data for that specific url will be aggregated.',
          ),
        ),
      }),
    ),
    v.description('Key defines all the dimensions that identify this record as unique.'),
  ),
  v.metadata({ ref: 'HistoryKey' }),
)

export type HistoryKey = v.InferOutput<typeof HistoryKeySchema>

export const TimeseriesBinSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        densities: v.pipe(
          v.array(v.number()),
          v.description(
            "The proportion of users that experienced this bin's value for the given metric in a given collection period; the index for each of these entries corresponds to an entry in the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field. Thus, the length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message.",
          ),
        ),
        end: v.pipe(
          v.any(),
          v.description(
            'End is the end of the data bin. If end is not populated, then the bin has no end and is valid from start to +inf.',
          ),
        ),
        start: v.pipe(v.any(), v.description('Start is the beginning of the data bin.')),
      }),
    ),
    v.description(
      'A bin is a discrete portion of data spanning from start to end, or if no end is given, then from start to +inf. A bin\'s start and end values are given in the value type of the metric it represents. For example, "first contentful paint" is measured in milliseconds and exposed as ints, therefore its metric bins will use int32s for its start and end types. However, "cumulative layout shift" is measured in unitless decimals and is exposed as a decimal encoded as a string, therefore its metric bins will use strings for its value type.',
    ),
  ),
  v.metadata({ ref: 'TimeseriesBin' }),
)

export type TimeseriesBin = v.InferOutput<typeof TimeseriesBinSchema>

export const TimeseriesPercentilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        p75s: v.pipe(
          v.array(v.any()),
          v.description(
            '75% of users experienced the given metric at or below this value. The length of this list of densities is equal to the length of the CollectionPeriods field in the HistoryRecord message, which describes when the density was observed in the field.',
          ),
        ),
      }),
    ),
    v.description(
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
    ),
  ),
  v.metadata({ ref: 'TimeseriesPercentiles' }),
)

export type TimeseriesPercentiles = v.InferOutput<typeof TimeseriesPercentilesSchema>

export const MetricTimeseriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        histogramTimeseries: v.pipe(
          v.array(TimeseriesBinSchema),
          v.description(
            'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1, for each timeseries entry.',
          ),
        ),
        percentilesTimeseries: v.pipe(
          TimeseriesPercentilesSchema,
          v.description(
            'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
          ),
        ),
      }),
    ),
    v.description(
      'A `metric timeseries` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`, where each bin has density values for a particular time period.',
    ),
  ),
  v.metadata({ ref: 'MetricTimeseries' }),
)

export type MetricTimeseries = v.InferOutput<typeof MetricTimeseriesSchema>

export const HistoryRecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collectionPeriods: v.pipe(
          v.array(CollectionPeriodSchema),
          v.description(
            'The collection periods indicate when each of the data points reflected in the time series data in metrics was collected. Note that all the time series share the same collection periods, and it is enforced in the CrUX pipeline that every time series has the same number of data points.',
          ),
        ),
        key: v.pipe(
          HistoryKeySchema,
          v.description(
            'Key defines all of the unique querying parameters needed to look up a user experience history record.',
          ),
        ),
        metrics: v.pipe(
          v.record(v.string(), MetricTimeseriesSchema),
          v.description(
            'Metrics is the map of user experience time series data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          ),
        ),
      }),
    ),
    v.description(
      'HistoryRecord is a timeseries of Chrome UX Report data. It contains user experience statistics for a single url pattern and a set of dimensions.',
    ),
  ),
  v.metadata({ ref: 'HistoryRecord' }),
)

export type HistoryRecord = v.InferOutput<typeof HistoryRecordSchema>

export const KeySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        effectiveConnectionType: v.pipe(
          v.string(),
          v.description(
            'The effective connection type is the general connection class that all users experienced for this record. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types If the effective connection type is unspecified, then aggregated data over all effective connection types will be returned.',
          ),
        ),
        formFactor: v.pipe(
          v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
          v.description(
            'The form factor is the device class that all users used to access the site for this record. If the form factor is unspecified, then aggregated data over all form factors will be returned.',
          ),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin specifies the origin that this record is for. Note: When specifying an origin, data for loads under this origin over all pages are aggregated into origin level user experience data.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'Url specifies a specific url that this record is for. Note: When specifying a "url" only data for that specific url will be aggregated.',
          ),
        ),
      }),
    ),
    v.description('Key defines all the dimensions that identify this record as unique.'),
  ),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const PercentilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        p75: v.pipe(
          v.any(),
          v.description('75% of users experienced the given metric at or below this value.'),
        ),
      }),
    ),
    v.description(
      "Percentiles contains synthetic values of a metric at a given statistical percentile. These are used for estimating a metric's value as experienced by a percentage of users out of the total number of users.",
    ),
  ),
  v.metadata({ ref: 'Percentiles' }),
)

export type Percentiles = v.InferOutput<typeof PercentilesSchema>

export const MetricSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        histogram: v.pipe(
          v.array(BinSchema),
          v.description(
            'The histogram of user experiences for a metric. The histogram will have at least one bin and the densities of all bins will add up to ~1.',
          ),
        ),
        percentiles: v.pipe(
          PercentilesSchema,
          v.description(
            'Commonly useful percentiles of the Metric. The value type for the percentiles will be the same as the value types given for the Histogram bins.',
          ),
        ),
      }),
    ),
    v.description(
      'A `metric` is a set of user experience data for a single web performance metric, like "first contentful paint". It contains a summary histogram of real world Chrome usage as a series of `bins`.',
    ),
  ),
  v.metadata({ ref: 'Metric' }),
)

export type Metric = v.InferOutput<typeof MetricSchema>

export const QueryHistoryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formFactor: v.pipe(
          v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
          v.description(
            "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
          ),
        ),
        metrics: v.pipe(
          v.array(v.string()),
          v.description(
            'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          ),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
          ),
        ),
      }),
    ),
    v.description(
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience history record.',
    ),
  ),
  v.metadata({ ref: 'QueryHistoryRequest' }),
)

export type QueryHistoryRequest = v.InferOutput<typeof QueryHistoryRequestSchema>

export const UrlNormalizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        normalizedUrl: v.pipe(
          v.string(),
          v.description(
            'The URL after any normalization actions. This is a valid user experience URL that could reasonably be looked up.',
          ),
        ),
        originalUrl: v.pipe(
          v.string(),
          v.description('The original requested URL prior to any normalization actions.'),
        ),
      }),
    ),
    v.description(
      'Object representing the normalization actions taken to normalize a url to achieve a higher chance of successful lookup. These are simple automated changes that are taken when looking up the provided `url_patten` would be known to fail. Complex actions like following redirects are not handled.',
    ),
  ),
  v.metadata({ ref: 'UrlNormalization' }),
)

export type UrlNormalization = v.InferOutput<typeof UrlNormalizationSchema>

export const QueryHistoryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        record: v.pipe(HistoryRecordSchema, v.description('The record that was found.')),
        urlNormalizationDetails: v.pipe(
          UrlNormalizationSchema,
          v.description(
            'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
          ),
        ),
      }),
    ),
    v.description(
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryHistoryRequest`. The returned response will have a history record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
    ),
  ),
  v.metadata({ ref: 'QueryHistoryResponse' }),
)

export type QueryHistoryResponse = v.InferOutput<typeof QueryHistoryResponseSchema>

export const QueryRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        effectiveConnectionType: v.pipe(
          v.string(),
          v.description(
            'The effective connection type is a query dimension that specifies the effective network class that the record\'s data should belong to. This field uses the values ["offline", "slow-2G", "2G", "3G", "4G"] as specified in: https://wicg.github.io/netinfo/#effective-connection-types Note: If no effective connection type is specified, then a special record with aggregated data over all effective connection types will be returned.',
          ),
        ),
        formFactor: v.pipe(
          v.picklist(['ALL_FORM_FACTORS', 'PHONE', 'DESKTOP', 'TABLET']),
          v.description(
            "The form factor is a query dimension that specifies the device class that the record's data should belong to. Note: If no form factor is specified, then a special record with aggregated data over all form factors will be returned.",
          ),
        ),
        metrics: v.pipe(
          v.array(v.string()),
          v.description(
            'The metrics that should be included in the response. If none are specified then any metrics found will be returned. Allowed values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          ),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'The url pattern "origin" refers to a url pattern that is the origin of a website. Examples: "https://example.com", "https://cloud.google.com"',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The url pattern "url" refers to a url pattern that is any arbitrary url. Examples: "https://example.com/", "https://cloud.google.com/why-google-cloud/"',
          ),
        ),
      }),
    ),
    v.description(
      'Request payload sent by a physical web client. This request includes all necessary context to load a particular user experience record.',
    ),
  ),
  v.metadata({ ref: 'QueryRequest' }),
)

export type QueryRequest = v.InferOutput<typeof QueryRequestSchema>

export const RecordSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        collectionPeriod: v.pipe(
          CollectionPeriodSchema,
          v.description(
            'The collection period indicates when the data reflected in this record was collected.',
          ),
        ),
        key: v.pipe(
          KeySchema,
          v.description(
            'Key defines all of the unique querying parameters needed to look up a user experience record.',
          ),
        ),
        metrics: v.pipe(
          v.record(v.string(), MetricSchema),
          v.description(
            'Metrics is the map of user experience data available for the record defined in the key field. Metrics are keyed on the metric name. Allowed key values: ["first_contentful_paint", "first_input_delay", "largest_contentful_paint", "cumulative_layout_shift", "experimental_time_to_first_byte", "experimental_interaction_to_next_paint"]',
          ),
        ),
      }),
    ),
    v.description(
      'Record is a single Chrome UX report data record. It contains use experience statistics for a single url pattern and set of dimensions.',
    ),
  ),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const QueryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        record: v.pipe(RecordSchema, v.description('The record that was found.')),
        urlNormalizationDetails: v.pipe(
          UrlNormalizationSchema,
          v.description(
            'These are details about automated normalization actions that were taken in order to make the requested `url_pattern` valid.',
          ),
        ),
      }),
    ),
    v.description(
      'Response payload sent back to a physical web client. This response contains the record found based on the identiers present in a `QueryRequest`. The returned response will have a record, and sometimes details on normalization actions taken on the request that were necessary to make the request successful.',
    ),
  ),
  v.metadata({ ref: 'QueryResponse' }),
)

export type QueryResponse = v.InferOutput<typeof QueryResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())
