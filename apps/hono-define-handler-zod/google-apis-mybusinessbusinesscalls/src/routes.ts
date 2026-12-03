import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const HourlyMetricsSchema = z
  .object({
    hour: z
      .int32()
      .meta({ description: 'Hour of the day. Allowed values are 0-23.' })
      .exactOptional(),
    missedCallsCount: z
      .int32()
      .meta({ description: 'Total count of missed calls for this hour.' })
      .exactOptional(),
  })
  .meta({ description: 'Metrics for an hour.' })

export type HourlyMetrics = z.infer<typeof HourlyMetricsSchema>

export const WeekDayMetricsSchema = z
  .object({
    day: z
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
      .meta({ description: 'Day of the week. Allowed values are Sunday - Saturday.' })
      .exactOptional(),
    missedCallsCount: z
      .int32()
      .meta({ description: 'Total count of missed calls for this hour.' })
      .exactOptional(),
  })
  .meta({ description: 'Metrics for a week day.' })

export type WeekDayMetrics = z.infer<typeof WeekDayMetricsSchema>

export const AggregateMetricsSchema = z
  .object({
    answeredCallsCount: z
      .int32()
      .meta({ description: 'Total count of answered calls.' })
      .exactOptional(),
    endDate: DateSchema.meta({ description: 'End date for this metric.' }).exactOptional(),
    hourlyMetrics: z
      .array(HourlyMetricsSchema)
      .meta({ description: 'A list of metrics by hour of day.' })
      .exactOptional(),
    missedCallsCount: z
      .int32()
      .meta({ description: 'Total count of missed calls.' })
      .exactOptional(),
    startDate: DateSchema.meta({
      description: 'Date for this metric. If metric is monthly, only year and month are used.',
    }).exactOptional(),
    weekdayMetrics: z
      .array(WeekDayMetricsSchema)
      .meta({ description: 'A list of metrics by day of week.' })
      .exactOptional(),
  })
  .meta({ description: 'Metrics aggregated over the input time range.' })

export type AggregateMetrics = z.infer<typeof AggregateMetricsSchema>

export const BusinessCallsInsightsSchema = z
  .object({
    aggregateMetrics: AggregateMetricsSchema.meta({
      description: 'Metric for the time range based on start_date and end_date.',
    }).exactOptional(),
    metricType: z
      .enum(['METRIC_TYPE_UNSPECIFIED', 'AGGREGATE_COUNT'])
      .meta({ description: 'The metric for which the value applies.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
      })
      .exactOptional(),
  })
  .meta({ description: 'Insights for calls made to a location.' })

export type BusinessCallsInsights = z.infer<typeof BusinessCallsInsightsSchema>

export const BusinessCallsSettingsSchema = z
  .object({
    callsState: z
      .enum(['CALLS_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED'])
      .meta({ description: "Required. The state of this location's enrollment in Business calls." })
      .exactOptional(),
    consentTime: z
      .string()
      .meta({
        description:
          'Input only. Time when the end user provided consent to the API user to enable business calls.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
      })
      .exactOptional(),
  })
  .meta({ description: 'Business calls settings for a location.' })

export type BusinessCallsSettings = z.infer<typeof BusinessCallsSettingsSchema>

export const ListBusinessCallsInsightsResponseSchema = z
  .object({
    businessCallsInsights: z
      .array(BusinessCallsInsightsSchema)
      .meta({ description: 'A collection of business calls insights for the location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListBusinessCallsInsights.' })

export type ListBusinessCallsInsightsResponse = z.infer<
  typeof ListBusinessCallsInsightsResponseSchema
>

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

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
  response: BusinessCallsSettingsSchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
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
    updateMask: z.string().exactOptional(),
  }),
  json: BusinessCallsSettingsSchema,
  response: BusinessCallsSettingsSchema,
})

export const getV1ParentBusinesscallsinsightsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListBusinessCallsInsightsResponseSchema,
})
