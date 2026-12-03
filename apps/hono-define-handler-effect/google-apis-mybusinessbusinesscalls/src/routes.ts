import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const HourlyMetricsSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hour of the day. Allowed values are 0-23.',
    }),
  ),
  missedCallsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total count of missed calls for this hour.',
    }),
  ),
}).annotate({ description: 'Metrics for an hour.' })

export type HourlyMetrics = Schema.Schema.Type<typeof HourlyMetricsSchema>

export const WeekDayMetricsSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Day of the week. Allowed values are Sunday - Saturday.' }),
  ),
  missedCallsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total count of missed calls for this hour.',
    }),
  ),
}).annotate({ description: 'Metrics for a week day.' })

export type WeekDayMetrics = Schema.Schema.Type<typeof WeekDayMetricsSchema>

export const AggregateMetricsSchema = Schema.Struct({
  answeredCallsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total count of answered calls.',
    }),
  ),
  endDate: Schema.optionalKey(DateSchema.annotate({ description: 'End date for this metric.' })),
  hourlyMetrics: Schema.optionalKey(
    Schema.Array(HourlyMetricsSchema).annotate({
      description: 'A list of metrics by hour of day.',
    }),
  ),
  missedCallsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total count of missed calls.' }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description: 'Date for this metric. If metric is monthly, only year and month are used.',
    }),
  ),
  weekdayMetrics: Schema.optionalKey(
    Schema.Array(WeekDayMetricsSchema).annotate({
      description: 'A list of metrics by day of week.',
    }),
  ),
}).annotate({ description: 'Metrics aggregated over the input time range.' })

export type AggregateMetrics = Schema.Schema.Type<typeof AggregateMetricsSchema>

export const BusinessCallsInsightsSchema = Schema.Struct({
  aggregateMetrics: Schema.optionalKey(
    AggregateMetricsSchema.annotate({
      description: 'Metric for the time range based on start_date and end_date.',
    }),
  ),
  metricType: Schema.optionalKey(
    Schema.Literals(['METRIC_TYPE_UNSPECIFIED', 'AGGREGATE_COUNT']).annotate({
      description: 'The metric for which the value applies.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
    }),
  ),
}).annotate({ description: 'Insights for calls made to a location.' })

export type BusinessCallsInsights = Schema.Schema.Type<typeof BusinessCallsInsightsSchema>

export const BusinessCallsSettingsSchema = Schema.Struct({
  callsState: Schema.optionalKey(
    Schema.Literals(['CALLS_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED']).annotate({
      description: "Required. The state of this location's enrollment in Business calls.",
    }),
  ),
  consentTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Input only. Time when the end user provided consent to the API user to enable business calls.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
    }),
  ),
}).annotate({ description: 'Business calls settings for a location.' })

export type BusinessCallsSettings = Schema.Schema.Type<typeof BusinessCallsSettingsSchema>

export const ListBusinessCallsInsightsResponseSchema = Schema.Struct({
  businessCallsInsights: Schema.optionalKey(
    Schema.Array(BusinessCallsInsightsSchema).annotate({
      description: 'A collection of business calls insights for the location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
    }),
  ),
}).annotate({ description: 'Response message for ListBusinessCallsInsights.' })

export type ListBusinessCallsInsightsResponse = Schema.Schema.Type<
  typeof ListBusinessCallsInsightsResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BusinessCallsSettingsSchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BusinessCallsSettingsSchema),
  response: Schema.toStandardSchemaV1(BusinessCallsSettingsSchema),
})

export const getV1ParentBusinesscallsinsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBusinessCallsInsightsResponseSchema),
})
