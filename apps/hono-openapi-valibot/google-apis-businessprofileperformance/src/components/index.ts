import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TimeOfDaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
          ),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Minutes of hour of day. Must be from 0 to 59.'),
        ),
        nanos: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
    ),
  ),
  v.metadata({ ref: 'TimeOfDay' }),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const DailySubEntityTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dayOfWeek: v.pipe(
          v.picklist([
            'DAY_OF_WEEK_UNSPECIFIED',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY',
            'SUNDAY',
          ]),
          v.description(
            'Represents the day of the week. Eg: MONDAY. Currently supported DailyMetrics = NONE.',
          ),
        ),
        timeOfDay: v.pipe(
          TimeOfDaySchema,
          v.description(
            'Represents the time of the day in 24 hour format. Eg: 13:34:20 Currently supported DailyMetrics = NONE.',
          ),
        ),
      }),
    ),
    v.description('Represents all possible subentity types that are associated with DailyMetrics.'),
  ),
  v.metadata({ ref: 'DailySubEntityType' }),
)

export type DailySubEntityType = v.InferOutput<typeof DailySubEntityTypeSchema>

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

export const DatedValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date: v.pipe(
          DateSchema,
          v.description(
            'The date that the datapoint corresponds to. This represents a month value if the day field is not set.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The value of the datapoint. This will not be present when the value is zero.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a single datapoint in the timeseries, where each datapoint is a date-value pair.',
    ),
  ),
  v.metadata({ ref: 'DatedValue' }),
)

export type DatedValue = v.InferOutput<typeof DatedValueSchema>

export const TimeSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        datedValues: v.pipe(
          v.array(DatedValueSchema),
          v.description(
            'List of datapoints in the timeseries, where each datapoint is a date-value pair.',
          ),
        ),
      }),
    ),
    v.description('Represents a timeseries.'),
  ),
  v.metadata({ ref: 'TimeSeries' }),
)

export type TimeSeries = v.InferOutput<typeof TimeSeriesSchema>

export const DailyMetricTimeSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dailyMetric: v.pipe(
          v.picklist([
            'DAILY_METRIC_UNKNOWN',
            'BUSINESS_IMPRESSIONS_DESKTOP_MAPS',
            'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH',
            'BUSINESS_IMPRESSIONS_MOBILE_MAPS',
            'BUSINESS_IMPRESSIONS_MOBILE_SEARCH',
            'BUSINESS_CONVERSATIONS',
            'BUSINESS_DIRECTION_REQUESTS',
            'CALL_CLICKS',
            'WEBSITE_CLICKS',
            'BUSINESS_BOOKINGS',
            'BUSINESS_FOOD_ORDERS',
            'BUSINESS_FOOD_MENU_CLICKS',
          ]),
          v.description('The DailyMetric that the TimeSeries represents.'),
        ),
        dailySubEntityType: v.pipe(
          DailySubEntityTypeSchema,
          v.description(
            'The DailySubEntityType that the TimeSeries represents. Will not be present when breakdown does not exist.',
          ),
        ),
        timeSeries: v.pipe(
          TimeSeriesSchema,
          v.description('List of datapoints where each datapoint is a date-value pair.'),
        ),
      }),
    ),
    v.description(
      'Represents a single datapoint, where each datapoint is a DailyMetric-DailySubEntityType-TimeSeries tuple.',
    ),
  ),
  v.metadata({ ref: 'DailyMetricTimeSeries' }),
)

export type DailyMetricTimeSeries = v.InferOutput<typeof DailyMetricTimeSeriesSchema>

export const MultiDailyMetricTimeSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dailyMetricTimeSeries: v.pipe(
          v.array(DailyMetricTimeSeriesSchema),
          v.description('List of DailyMetric-TimeSeries pairs.'),
        ),
      }),
    ),
    v.description('Represents a list of tuples of DailyMetric-DailySubEntityType-TimeSeries.'),
  ),
  v.metadata({ ref: 'MultiDailyMetricTimeSeries' }),
)

export type MultiDailyMetricTimeSeries = v.InferOutput<typeof MultiDailyMetricTimeSeriesSchema>

export const FetchMultiDailyMetricsTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        multiDailyMetricTimeSeries: v.pipe(
          v.array(MultiDailyMetricTimeSeriesSchema),
          v.description('DailyMetrics and their corresponding time series.'),
        ),
      }),
    ),
    v.description('Represents the response for FetchMultiDailyMetricsTimeSeries.'),
  ),
  v.metadata({ ref: 'FetchMultiDailyMetricsTimeSeriesResponse' }),
)

export type FetchMultiDailyMetricsTimeSeriesResponse = v.InferOutput<
  typeof FetchMultiDailyMetricsTimeSeriesResponseSchema
>

export const GetDailyMetricsTimeSeriesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ timeSeries: v.pipe(TimeSeriesSchema, v.description('The daily time series.')) }),
    ),
    v.description('Represents the response for GetDailyMetricsTimeSeries.'),
  ),
  v.metadata({ ref: 'GetDailyMetricsTimeSeriesResponse' }),
)

export type GetDailyMetricsTimeSeriesResponse = v.InferOutput<
  typeof GetDailyMetricsTimeSeriesResponseSchema
>

export const InsightsValueSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        threshold: v.pipe(
          v.string(),
          v.description('Represents the threshold below which the actual value falls.'),
        ),
        value: v.pipe(v.string(), v.description('Represents the actual value.')),
      }),
    ),
    v.description('Represents an insights value.'),
  ),
  v.metadata({ ref: 'InsightsValue' }),
)

export type InsightsValue = v.InferOutput<typeof InsightsValueSchema>

export const SearchKeywordCountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        insightsValue: v.pipe(
          InsightsValueSchema,
          v.description(
            'One of either: 1) The sum of the number of unique users that used the keyword in a month, aggregated for each month requested. 2) A threshold that indicates that the actual value is below this threshold.',
          ),
        ),
        searchKeyword: v.pipe(
          v.string(),
          v.description('The lower-cased string that the user entered.'),
        ),
      }),
    ),
    v.description('Represents a single search keyword and its value.'),
  ),
  v.metadata({ ref: 'SearchKeywordCount' }),
)

export type SearchKeywordCount = v.InferOutput<typeof SearchKeywordCountSchema>

export const ListSearchKeywordImpressionsMonthlyResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token indicating the last paginated result returned. This can be used by succeeding requests to get the next "page" of keywords. It will only be present when there are more results to be returned.',
          ),
        ),
        searchKeywordsCounts: v.pipe(
          v.array(SearchKeywordCountSchema),
          v.description('Search terms which have been used to find a business.'),
        ),
      }),
    ),
    v.description('Represents the response for ListSearchKeywordImpressionsMonthly.'),
  ),
  v.metadata({ ref: 'ListSearchKeywordImpressionsMonthlyResponse' }),
)

export type ListSearchKeywordImpressionsMonthlyResponse = v.InferOutput<
  typeof ListSearchKeywordImpressionsMonthlyResponseSchema
>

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
