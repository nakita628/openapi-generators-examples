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

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const DailySubEntityTypeSchema = Type.Object(
  {
    dayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        {
          description:
            'Represents the day of the week. Eg: MONDAY. Currently supported DailyMetrics = NONE.',
        },
      ),
    ),
    timeOfDay: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DailySubEntityType',
    description: 'Represents all possible subentity types that are associated with DailyMetrics.',
  },
)

export type DailySubEntityType = Static<typeof DailySubEntityTypeSchema>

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

export const DatedValueSchema = Type.Object(
  {
    date: Type.Optional(DateSchema),
    value: Type.Optional(
      Type.String({
        description: 'The value of the datapoint. This will not be present when the value is zero.',
      }),
    ),
  },
  {
    ref: 'DatedValue',
    description:
      'Represents a single datapoint in the timeseries, where each datapoint is a date-value pair.',
  },
)

export type DatedValue = Static<typeof DatedValueSchema>

export const TimeSeriesSchema = Type.Object(
  {
    datedValues: Type.Optional(
      Type.Array(DatedValueSchema, {
        description:
          'List of datapoints in the timeseries, where each datapoint is a date-value pair.',
      }),
    ),
  },
  { ref: 'TimeSeries', description: 'Represents a timeseries.' },
)

export type TimeSeries = Static<typeof TimeSeriesSchema>

export const DailyMetricTimeSeriesSchema = Type.Object(
  {
    dailyMetric: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAILY_METRIC_UNKNOWN'),
          Type.Literal('BUSINESS_IMPRESSIONS_DESKTOP_MAPS'),
          Type.Literal('BUSINESS_IMPRESSIONS_DESKTOP_SEARCH'),
          Type.Literal('BUSINESS_IMPRESSIONS_MOBILE_MAPS'),
          Type.Literal('BUSINESS_IMPRESSIONS_MOBILE_SEARCH'),
          Type.Literal('BUSINESS_CONVERSATIONS'),
          Type.Literal('BUSINESS_DIRECTION_REQUESTS'),
          Type.Literal('CALL_CLICKS'),
          Type.Literal('WEBSITE_CLICKS'),
          Type.Literal('BUSINESS_BOOKINGS'),
          Type.Literal('BUSINESS_FOOD_ORDERS'),
          Type.Literal('BUSINESS_FOOD_MENU_CLICKS'),
        ],
        { description: 'The DailyMetric that the TimeSeries represents.' },
      ),
    ),
    dailySubEntityType: Type.Optional(DailySubEntityTypeSchema),
    timeSeries: Type.Optional(TimeSeriesSchema),
  },
  {
    ref: 'DailyMetricTimeSeries',
    description:
      'Represents a single datapoint, where each datapoint is a DailyMetric-DailySubEntityType-TimeSeries tuple.',
  },
)

export type DailyMetricTimeSeries = Static<typeof DailyMetricTimeSeriesSchema>

export const MultiDailyMetricTimeSeriesSchema = Type.Object(
  {
    dailyMetricTimeSeries: Type.Optional(
      Type.Array(DailyMetricTimeSeriesSchema, {
        description: 'List of DailyMetric-TimeSeries pairs.',
      }),
    ),
  },
  {
    ref: 'MultiDailyMetricTimeSeries',
    description: 'Represents a list of tuples of DailyMetric-DailySubEntityType-TimeSeries.',
  },
)

export type MultiDailyMetricTimeSeries = Static<typeof MultiDailyMetricTimeSeriesSchema>

export const FetchMultiDailyMetricsTimeSeriesResponseSchema = Type.Object(
  {
    multiDailyMetricTimeSeries: Type.Optional(
      Type.Array(MultiDailyMetricTimeSeriesSchema, {
        description: 'DailyMetrics and their corresponding time series.',
      }),
    ),
  },
  {
    ref: 'FetchMultiDailyMetricsTimeSeriesResponse',
    description: 'Represents the response for FetchMultiDailyMetricsTimeSeries.',
  },
)

export type FetchMultiDailyMetricsTimeSeriesResponse = Static<
  typeof FetchMultiDailyMetricsTimeSeriesResponseSchema
>

export const GetDailyMetricsTimeSeriesResponseSchema = Type.Object(
  { timeSeries: Type.Optional(TimeSeriesSchema) },
  {
    ref: 'GetDailyMetricsTimeSeriesResponse',
    description: 'Represents the response for GetDailyMetricsTimeSeries.',
  },
)

export type GetDailyMetricsTimeSeriesResponse = Static<
  typeof GetDailyMetricsTimeSeriesResponseSchema
>

export const InsightsValueSchema = Type.Object(
  {
    threshold: Type.Optional(
      Type.String({ description: 'Represents the threshold below which the actual value falls.' }),
    ),
    value: Type.Optional(Type.String({ description: 'Represents the actual value.' })),
  },
  { ref: 'InsightsValue', description: 'Represents an insights value.' },
)

export type InsightsValue = Static<typeof InsightsValueSchema>

export const SearchKeywordCountSchema = Type.Object(
  {
    insightsValue: Type.Optional(InsightsValueSchema),
    searchKeyword: Type.Optional(
      Type.String({ description: 'The lower-cased string that the user entered.' }),
    ),
  },
  { ref: 'SearchKeywordCount', description: 'Represents a single search keyword and its value.' },
)

export type SearchKeywordCount = Static<typeof SearchKeywordCountSchema>

export const ListSearchKeywordImpressionsMonthlyResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token indicating the last paginated result returned. This can be used by succeeding requests to get the next "page" of keywords. It will only be present when there are more results to be returned.',
      }),
    ),
    searchKeywordsCounts: Type.Optional(
      Type.Array(SearchKeywordCountSchema, {
        description: 'Search terms which have been used to find a business.',
      }),
    ),
  },
  {
    ref: 'ListSearchKeywordImpressionsMonthlyResponse',
    description: 'Represents the response for ListSearchKeywordImpressionsMonthly.',
  },
)

export type ListSearchKeywordImpressionsMonthlyResponse = Static<
  typeof ListSearchKeywordImpressionsMonthlyResponseSchema
>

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
