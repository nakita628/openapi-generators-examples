import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TimeOfDaySchema = z
  .object({
    hours: z
      .int32()
      .meta({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({ description: 'Minutes of hour of day. Must be from 0 to 59.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({ description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.' })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  })
  .meta({ ref: 'TimeOfDay' })

export type TimeOfDay = z.infer<typeof TimeOfDaySchema>

export const DailySubEntityTypeSchema = z
  .object({
    dayOfWeek: z
      .enum([
        'DAY_OF_WEEK_UNSPECIFIED',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
        'SUNDAY',
      ])
      .meta({
        description:
          'Represents the day of the week. Eg: MONDAY. Currently supported DailyMetrics = NONE.',
      })
      .exactOptional(),
    timeOfDay: TimeOfDaySchema.meta({
      description:
        'Represents the time of the day in 24 hour format. Eg: 13:34:20 Currently supported DailyMetrics = NONE.',
    }).exactOptional(),
  })
  .meta({
    description: 'Represents all possible subentity types that are associated with DailyMetrics.',
  })
  .meta({ ref: 'DailySubEntityType' })

export type DailySubEntityType = z.infer<typeof DailySubEntityTypeSchema>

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
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const DatedValueSchema = z
  .object({
    date: DateSchema.meta({
      description:
        'The date that the datapoint corresponds to. This represents a month value if the day field is not set.',
    }).exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The value of the datapoint. This will not be present when the value is zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single datapoint in the timeseries, where each datapoint is a date-value pair.',
  })
  .meta({ ref: 'DatedValue' })

export type DatedValue = z.infer<typeof DatedValueSchema>

export const TimeSeriesSchema = z
  .object({
    datedValues: z
      .array(DatedValueSchema)
      .meta({
        description:
          'List of datapoints in the timeseries, where each datapoint is a date-value pair.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a timeseries.' })
  .meta({ ref: 'TimeSeries' })

export type TimeSeries = z.infer<typeof TimeSeriesSchema>

export const DailyMetricTimeSeriesSchema = z
  .object({
    dailyMetric: z
      .enum([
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
      ])
      .meta({ description: 'The DailyMetric that the TimeSeries represents.' })
      .exactOptional(),
    dailySubEntityType: DailySubEntityTypeSchema.meta({
      description:
        'The DailySubEntityType that the TimeSeries represents. Will not be present when breakdown does not exist.',
    }).exactOptional(),
    timeSeries: TimeSeriesSchema.meta({
      description: 'List of datapoints where each datapoint is a date-value pair.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents a single datapoint, where each datapoint is a DailyMetric-DailySubEntityType-TimeSeries tuple.',
  })
  .meta({ ref: 'DailyMetricTimeSeries' })

export type DailyMetricTimeSeries = z.infer<typeof DailyMetricTimeSeriesSchema>

export const MultiDailyMetricTimeSeriesSchema = z
  .object({
    dailyMetricTimeSeries: z
      .array(DailyMetricTimeSeriesSchema)
      .meta({ description: 'List of DailyMetric-TimeSeries pairs.' })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a list of tuples of DailyMetric-DailySubEntityType-TimeSeries.',
  })
  .meta({ ref: 'MultiDailyMetricTimeSeries' })

export type MultiDailyMetricTimeSeries = z.infer<typeof MultiDailyMetricTimeSeriesSchema>

export const FetchMultiDailyMetricsTimeSeriesResponseSchema = z
  .object({
    multiDailyMetricTimeSeries: z
      .array(MultiDailyMetricTimeSeriesSchema)
      .meta({ description: 'DailyMetrics and their corresponding time series.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the response for FetchMultiDailyMetricsTimeSeries.' })
  .meta({ ref: 'FetchMultiDailyMetricsTimeSeriesResponse' })

export type FetchMultiDailyMetricsTimeSeriesResponse = z.infer<
  typeof FetchMultiDailyMetricsTimeSeriesResponseSchema
>

export const GetDailyMetricsTimeSeriesResponseSchema = z
  .object({
    timeSeries: TimeSeriesSchema.meta({ description: 'The daily time series.' }).exactOptional(),
  })
  .meta({ description: 'Represents the response for GetDailyMetricsTimeSeries.' })
  .meta({ ref: 'GetDailyMetricsTimeSeriesResponse' })

export type GetDailyMetricsTimeSeriesResponse = z.infer<
  typeof GetDailyMetricsTimeSeriesResponseSchema
>

export const InsightsValueSchema = z
  .object({
    threshold: z
      .string()
      .meta({ description: 'Represents the threshold below which the actual value falls.' })
      .exactOptional(),
    value: z.string().meta({ description: 'Represents the actual value.' }).exactOptional(),
  })
  .meta({ description: 'Represents an insights value.' })
  .meta({ ref: 'InsightsValue' })

export type InsightsValue = z.infer<typeof InsightsValueSchema>

export const SearchKeywordCountSchema = z
  .object({
    insightsValue: InsightsValueSchema.meta({
      description:
        'One of either: 1) The sum of the number of unique users that used the keyword in a month, aggregated for each month requested. 2) A threshold that indicates that the actual value is below this threshold.',
    }).exactOptional(),
    searchKeyword: z
      .string()
      .meta({ description: 'The lower-cased string that the user entered.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single search keyword and its value.' })
  .meta({ ref: 'SearchKeywordCount' })

export type SearchKeywordCount = z.infer<typeof SearchKeywordCountSchema>

export const ListSearchKeywordImpressionsMonthlyResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token indicating the last paginated result returned. This can be used by succeeding requests to get the next "page" of keywords. It will only be present when there are more results to be returned.',
      })
      .exactOptional(),
    searchKeywordsCounts: z
      .array(SearchKeywordCountSchema)
      .meta({ description: 'Search terms which have been used to find a business.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the response for ListSearchKeywordImpressionsMonthly.' })
  .meta({ ref: 'ListSearchKeywordImpressionsMonthlyResponse' })

export type ListSearchKeywordImpressionsMonthlyResponse = z.infer<
  typeof ListSearchKeywordImpressionsMonthlyResponseSchema
>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())
