import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const HourlyMetricsSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hour of the day. Allowed values are 0-23.',
  ),
  'missedCallsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total count of missed calls for this hour.'),
}).describe('Metrics for an hour.')

export type HourlyMetrics = typeof HourlyMetricsSchema.infer

export const WeekDayMetricsSchema = type({
  'day?': type(
    "'DAY_OF_WEEK_UNSPECIFIED' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe('Day of the week. Allowed values are Sunday - Saturday.'),
  'missedCallsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total count of missed calls for this hour.'),
}).describe('Metrics for a week day.')

export type WeekDayMetrics = typeof WeekDayMetricsSchema.infer

export const AggregateMetricsSchema = type({
  'answeredCallsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total count of answered calls.'),
  'endDate?': DateSchema.describe('End date for this metric.'),
  'hourlyMetrics?': type(HourlyMetricsSchema).array().describe('A list of metrics by hour of day.'),
  'missedCallsCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total count of missed calls.'),
  'startDate?': DateSchema.describe(
    'Date for this metric. If metric is monthly, only year and month are used.',
  ),
  'weekdayMetrics?': type(WeekDayMetricsSchema)
    .array()
    .describe('A list of metrics by day of week.'),
}).describe('Metrics aggregated over the input time range.')

export type AggregateMetrics = typeof AggregateMetricsSchema.infer

export const BusinessCallsInsightsSchema = type({
  'aggregateMetrics?': AggregateMetricsSchema.describe(
    'Metric for the time range based on start_date and end_date.',
  ),
  'metricType?': type("'METRIC_TYPE_UNSPECIFIED' | 'AGGREGATE_COUNT'").describe(
    'The metric for which the value applies.',
  ),
  'name?': type('string').describe(
    'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
  ),
}).describe('Insights for calls made to a location.')

export type BusinessCallsInsights = typeof BusinessCallsInsightsSchema.infer

export const BusinessCallsSettingsSchema = type({
  'callsState?': type("'CALLS_STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED'").describe(
    "Required. The state of this location's enrollment in Business calls.",
  ),
  'consentTime?': type('string').describe(
    'Input only. Time when the end user provided consent to the API user to enable business calls.',
  ),
  'name?': type('string').describe(
    'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
  ),
}).describe('Business calls settings for a location.')

export type BusinessCallsSettings = typeof BusinessCallsSettingsSchema.infer

export const ListBusinessCallsInsightsResponseSchema = type({
  'businessCallsInsights?': type(BusinessCallsInsightsSchema)
    .array()
    .describe('A collection of business calls insights for the location.'),
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
  ),
}).describe('Response message for ListBusinessCallsInsights.')

export type ListBusinessCallsInsightsResponse = typeof ListBusinessCallsInsightsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': BusinessCallsSettingsSchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': BusinessCallsSettingsSchema['~standard'] },
  response: { '~standard': BusinessCallsSettingsSchema['~standard'] },
})

export const getV1ParentBusinesscallsinsightsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBusinessCallsInsightsResponseSchema['~standard'] },
})
