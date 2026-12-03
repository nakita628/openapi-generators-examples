import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DateSchema = v.pipe(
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
)

export type Date = v.InferOutput<typeof DateSchema>

export const HourlyMetricsSchema = v.pipe(
  v.partial(
    v.object({
      hour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Hour of the day. Allowed values are 0-23.'),
      ),
      missedCallsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total count of missed calls for this hour.'),
      ),
    }),
  ),
  v.description('Metrics for an hour.'),
)

export type HourlyMetrics = v.InferOutput<typeof HourlyMetricsSchema>

export const WeekDayMetricsSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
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
        v.description('Day of the week. Allowed values are Sunday - Saturday.'),
      ),
      missedCallsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total count of missed calls for this hour.'),
      ),
    }),
  ),
  v.description('Metrics for a week day.'),
)

export type WeekDayMetrics = v.InferOutput<typeof WeekDayMetricsSchema>

export const AggregateMetricsSchema = v.pipe(
  v.partial(
    v.object({
      answeredCallsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total count of answered calls.'),
      ),
      endDate: v.pipe(DateSchema, v.description('End date for this metric.')),
      hourlyMetrics: v.pipe(
        v.array(HourlyMetricsSchema),
        v.description('A list of metrics by hour of day.'),
      ),
      missedCallsCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total count of missed calls.'),
      ),
      startDate: v.pipe(
        DateSchema,
        v.description('Date for this metric. If metric is monthly, only year and month are used.'),
      ),
      weekdayMetrics: v.pipe(
        v.array(WeekDayMetricsSchema),
        v.description('A list of metrics by day of week.'),
      ),
    }),
  ),
  v.description('Metrics aggregated over the input time range.'),
)

export type AggregateMetrics = v.InferOutput<typeof AggregateMetricsSchema>

export const BusinessCallsInsightsSchema = v.pipe(
  v.partial(
    v.object({
      aggregateMetrics: v.pipe(
        AggregateMetricsSchema,
        v.description('Metric for the time range based on start_date and end_date.'),
      ),
      metricType: v.pipe(
        v.picklist(['METRIC_TYPE_UNSPECIFIED', 'AGGREGATE_COUNT']),
        v.description('The metric for which the value applies.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
        ),
      ),
    }),
  ),
  v.description('Insights for calls made to a location.'),
)

export type BusinessCallsInsights = v.InferOutput<typeof BusinessCallsInsightsSchema>

export const BusinessCallsSettingsSchema = v.pipe(
  v.partial(
    v.object({
      callsState: v.pipe(
        v.picklist(['CALLS_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED']),
        v.description("Required. The state of this location's enrollment in Business calls."),
      ),
      consentTime: v.pipe(
        v.string(),
        v.description(
          'Input only. Time when the end user provided consent to the API user to enable business calls.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
        ),
      ),
    }),
  ),
  v.description('Business calls settings for a location.'),
)

export type BusinessCallsSettings = v.InferOutput<typeof BusinessCallsSettingsSchema>

export const ListBusinessCallsInsightsResponseSchema = v.pipe(
  v.partial(
    v.object({
      businessCallsInsights: v.pipe(
        v.array(BusinessCallsInsightsSchema),
        v.description('A collection of business calls insights for the location.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListBusinessCallsInsights.'),
)

export type ListBusinessCallsInsightsResponse = v.InferOutput<
  typeof ListBusinessCallsInsightsResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: BusinessCallsSettingsSchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: BusinessCallsSettingsSchema,
  response: BusinessCallsSettingsSchema,
})

export const getV1ParentBusinesscallsinsightsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListBusinessCallsInsightsResponseSchema,
})
