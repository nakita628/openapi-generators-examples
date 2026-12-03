import { t } from 'elysia'

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const DailySubEntityTypeSchema = t.Object(
  {
    dayOfWeek: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description:
            'Represents the day of the week. Eg: MONDAY. Currently supported DailyMetrics = NONE.',
          default: undefined,
        },
      ),
    ),
    timeOfDay: t.Optional(TimeOfDaySchema),
  },
  { description: 'Represents all possible subentity types that are associated with DailyMetrics.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const DatedValueSchema = t.Object(
  {
    date: t.Optional(DateSchema),
    value: t.Optional(
      t.String({
        description: 'The value of the datapoint. This will not be present when the value is zero.',
      }),
    ),
  },
  {
    description:
      'Represents a single datapoint in the timeseries, where each datapoint is a date-value pair.',
  },
)

export const TimeSeriesSchema = t.Object(
  {
    datedValues: t.Optional(
      t.Array(DatedValueSchema, {
        description:
          'List of datapoints in the timeseries, where each datapoint is a date-value pair.',
      }),
    ),
  },
  { description: 'Represents a timeseries.' },
)

export const DailyMetricTimeSeriesSchema = t.Object(
  {
    dailyMetric: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The DailyMetric that the TimeSeries represents.', default: undefined },
      ),
    ),
    dailySubEntityType: t.Optional(DailySubEntityTypeSchema),
    timeSeries: t.Optional(TimeSeriesSchema),
  },
  {
    description:
      'Represents a single datapoint, where each datapoint is a DailyMetric-DailySubEntityType-TimeSeries tuple.',
  },
)

export const MultiDailyMetricTimeSeriesSchema = t.Object(
  {
    dailyMetricTimeSeries: t.Optional(
      t.Array(DailyMetricTimeSeriesSchema, {
        description: 'List of DailyMetric-TimeSeries pairs.',
      }),
    ),
  },
  { description: 'Represents a list of tuples of DailyMetric-DailySubEntityType-TimeSeries.' },
)

export const FetchMultiDailyMetricsTimeSeriesResponseSchema = t.Object(
  {
    multiDailyMetricTimeSeries: t.Optional(
      t.Array(MultiDailyMetricTimeSeriesSchema, {
        description: 'DailyMetrics and their corresponding time series.',
      }),
    ),
  },
  { description: 'Represents the response for FetchMultiDailyMetricsTimeSeries.' },
)

export const GetDailyMetricsTimeSeriesResponseSchema = t.Object(
  { timeSeries: t.Optional(TimeSeriesSchema) },
  { description: 'Represents the response for GetDailyMetricsTimeSeries.' },
)

export const InsightsValueSchema = t.Object(
  {
    threshold: t.Optional(
      t.String({ description: 'Represents the threshold below which the actual value falls.' }),
    ),
    value: t.Optional(t.String({ description: 'Represents the actual value.' })),
  },
  { description: 'Represents an insights value.' },
)

export const SearchKeywordCountSchema = t.Object(
  {
    insightsValue: t.Optional(InsightsValueSchema),
    searchKeyword: t.Optional(
      t.String({ description: 'The lower-cased string that the user entered.' }),
    ),
  },
  { description: 'Represents a single search keyword and its value.' },
)

export const ListSearchKeywordImpressionsMonthlyResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        format: 'byte',
        description:
          'A token indicating the last paginated result returned. This can be used by succeeding requests to get the next "page" of keywords. It will only be present when there are more results to be returned.',
      }),
    ),
    searchKeywordsCounts: t.Optional(
      t.Array(SearchKeywordCountSchema, {
        description: 'Search terms which have been used to find a business.',
      }),
    ),
  },
  { description: 'Represents the response for ListSearchKeywordImpressionsMonthly.' },
)
