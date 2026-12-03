import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TimeOfDaySchema = type({
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minutes of hour of day. Must be from 0 to 59.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
  ),
})
  .describe(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  )
  .configure({ ref: 'TimeOfDay' })

export type TimeOfDay = typeof TimeOfDaySchema.infer

export const DailySubEntityTypeSchema = type({
  'dayOfWeek?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe(
    'Represents the day of the week. Eg: MONDAY. Currently supported DailyMetrics = NONE.',
  ),
  'timeOfDay?': TimeOfDaySchema.describe(
    'Represents the time of the day in 24 hour format. Eg: 13:34:20 Currently supported DailyMetrics = NONE.',
  ),
})
  .describe('Represents all possible subentity types that are associated with DailyMetrics.')
  .configure({ ref: 'DailySubEntityType' })

export type DailySubEntityType = typeof DailySubEntityTypeSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
})
  .describe(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  )
  .configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const DatedValueSchema = type({
  'date?': DateSchema.describe(
    'The date that the datapoint corresponds to. This represents a month value if the day field is not set.',
  ),
  'value?': type('string').describe(
    'The value of the datapoint. This will not be present when the value is zero.',
  ),
})
  .describe(
    'Represents a single datapoint in the timeseries, where each datapoint is a date-value pair.',
  )
  .configure({ ref: 'DatedValue' })

export type DatedValue = typeof DatedValueSchema.infer

export const TimeSeriesSchema = type({
  'datedValues?': type(DatedValueSchema)
    .array()
    .describe('List of datapoints in the timeseries, where each datapoint is a date-value pair.'),
})
  .describe('Represents a timeseries.')
  .configure({ ref: 'TimeSeries' })

export type TimeSeries = typeof TimeSeriesSchema.infer

export const DailyMetricTimeSeriesSchema = type({
  'dailyMetric?': type(
    "'DAILY_METRIC_UNKNOWN' | 'BUSINESS_IMPRESSIONS_DESKTOP_MAPS' | 'BUSINESS_IMPRESSIONS_DESKTOP_SEARCH' | 'BUSINESS_IMPRESSIONS_MOBILE_MAPS' | 'BUSINESS_IMPRESSIONS_MOBILE_SEARCH' | 'BUSINESS_CONVERSATIONS' | 'BUSINESS_DIRECTION_REQUESTS' | 'CALL_CLICKS' | 'WEBSITE_CLICKS' | 'BUSINESS_BOOKINGS' | 'BUSINESS_FOOD_ORDERS' | 'BUSINESS_FOOD_MENU_CLICKS'",
  ).describe('The DailyMetric that the TimeSeries represents.'),
  'dailySubEntityType?': DailySubEntityTypeSchema.describe(
    'The DailySubEntityType that the TimeSeries represents. Will not be present when breakdown does not exist.',
  ),
  'timeSeries?': TimeSeriesSchema.describe(
    'List of datapoints where each datapoint is a date-value pair.',
  ),
})
  .describe(
    'Represents a single datapoint, where each datapoint is a DailyMetric-DailySubEntityType-TimeSeries tuple.',
  )
  .configure({ ref: 'DailyMetricTimeSeries' })

export type DailyMetricTimeSeries = typeof DailyMetricTimeSeriesSchema.infer

export const MultiDailyMetricTimeSeriesSchema = type({
  'dailyMetricTimeSeries?': type(DailyMetricTimeSeriesSchema)
    .array()
    .describe('List of DailyMetric-TimeSeries pairs.'),
})
  .describe('Represents a list of tuples of DailyMetric-DailySubEntityType-TimeSeries.')
  .configure({ ref: 'MultiDailyMetricTimeSeries' })

export type MultiDailyMetricTimeSeries = typeof MultiDailyMetricTimeSeriesSchema.infer

export const FetchMultiDailyMetricsTimeSeriesResponseSchema = type({
  'multiDailyMetricTimeSeries?': type(MultiDailyMetricTimeSeriesSchema)
    .array()
    .describe('DailyMetrics and their corresponding time series.'),
})
  .describe('Represents the response for FetchMultiDailyMetricsTimeSeries.')
  .configure({ ref: 'FetchMultiDailyMetricsTimeSeriesResponse' })

export type FetchMultiDailyMetricsTimeSeriesResponse =
  typeof FetchMultiDailyMetricsTimeSeriesResponseSchema.infer

export const GetDailyMetricsTimeSeriesResponseSchema = type({
  'timeSeries?': TimeSeriesSchema.describe('The daily time series.'),
})
  .describe('Represents the response for GetDailyMetricsTimeSeries.')
  .configure({ ref: 'GetDailyMetricsTimeSeriesResponse' })

export type GetDailyMetricsTimeSeriesResponse = typeof GetDailyMetricsTimeSeriesResponseSchema.infer

export const InsightsValueSchema = type({
  'threshold?': type('string').describe(
    'Represents the threshold below which the actual value falls.',
  ),
  'value?': type('string').describe('Represents the actual value.'),
})
  .describe('Represents an insights value.')
  .configure({ ref: 'InsightsValue' })

export type InsightsValue = typeof InsightsValueSchema.infer

export const SearchKeywordCountSchema = type({
  'insightsValue?': InsightsValueSchema.describe(
    'One of either: 1) The sum of the number of unique users that used the keyword in a month, aggregated for each month requested. 2) A threshold that indicates that the actual value is below this threshold.',
  ),
  'searchKeyword?': type('string').describe('The lower-cased string that the user entered.'),
})
  .describe('Represents a single search keyword and its value.')
  .configure({ ref: 'SearchKeywordCount' })

export type SearchKeywordCount = typeof SearchKeywordCountSchema.infer

export const ListSearchKeywordImpressionsMonthlyResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token indicating the last paginated result returned. This can be used by succeeding requests to get the next "page" of keywords. It will only be present when there are more results to be returned.',
  ),
  'searchKeywordsCounts?': type(SearchKeywordCountSchema)
    .array()
    .describe('Search terms which have been used to find a business.'),
})
  .describe('Represents the response for ListSearchKeywordImpressionsMonthly.')
  .configure({ ref: 'ListSearchKeywordImpressionsMonthlyResponse' })

export type ListSearchKeywordImpressionsMonthlyResponse =
  typeof ListSearchKeywordImpressionsMonthlyResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))
