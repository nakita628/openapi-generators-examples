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

export const HourlyMetricsSchema = Type.Object(
  {
    hour: Type.Optional(Type.Integer({ description: 'Hour of the day. Allowed values are 0-23.' })),
    missedCallsCount: Type.Optional(
      Type.Integer({ description: 'Total count of missed calls for this hour.' }),
    ),
  },
  { ref: 'HourlyMetrics', description: 'Metrics for an hour.' },
)

export type HourlyMetrics = Static<typeof HourlyMetricsSchema>

export const WeekDayMetricsSchema = Type.Object(
  {
    day: Type.Optional(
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
        { description: 'Day of the week. Allowed values are Sunday - Saturday.' },
      ),
    ),
    missedCallsCount: Type.Optional(
      Type.Integer({ description: 'Total count of missed calls for this hour.' }),
    ),
  },
  { ref: 'WeekDayMetrics', description: 'Metrics for a week day.' },
)

export type WeekDayMetrics = Static<typeof WeekDayMetricsSchema>

export const AggregateMetricsSchema = Type.Object(
  {
    answeredCallsCount: Type.Optional(
      Type.Integer({ description: 'Total count of answered calls.' }),
    ),
    endDate: Type.Optional(DateSchema),
    hourlyMetrics: Type.Optional(
      Type.Array(HourlyMetricsSchema, { description: 'A list of metrics by hour of day.' }),
    ),
    missedCallsCount: Type.Optional(Type.Integer({ description: 'Total count of missed calls.' })),
    startDate: Type.Optional(DateSchema),
    weekdayMetrics: Type.Optional(
      Type.Array(WeekDayMetricsSchema, { description: 'A list of metrics by day of week.' }),
    ),
  },
  { ref: 'AggregateMetrics', description: 'Metrics aggregated over the input time range.' },
)

export type AggregateMetrics = Static<typeof AggregateMetricsSchema>

export const BusinessCallsInsightsSchema = Type.Object(
  {
    aggregateMetrics: Type.Optional(AggregateMetricsSchema),
    metricType: Type.Optional(
      Type.Union([Type.Literal('METRIC_TYPE_UNSPECIFIED'), Type.Literal('AGGREGATE_COUNT')], {
        description: 'The metric for which the value applies.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
      }),
    ),
  },
  { ref: 'BusinessCallsInsights', description: 'Insights for calls made to a location.' },
)

export type BusinessCallsInsights = Static<typeof BusinessCallsInsightsSchema>

export const BusinessCallsSettingsSchema = Type.Object(
  {
    callsState: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALLS_STATE_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        { description: "Required. The state of this location's enrollment in Business calls." },
      ),
    ),
    consentTime: Type.Optional(
      Type.String({
        description:
          'Input only. Time when the end user provided consent to the API user to enable business calls.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
      }),
    ),
  },
  { ref: 'BusinessCallsSettings', description: 'Business calls settings for a location.' },
)

export type BusinessCallsSettings = Static<typeof BusinessCallsSettingsSchema>

export const ListBusinessCallsInsightsResponseSchema = Type.Object(
  {
    businessCallsInsights: Type.Optional(
      Type.Array(BusinessCallsInsightsSchema, {
        description: 'A collection of business calls insights for the location.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
      }),
    ),
  },
  {
    ref: 'ListBusinessCallsInsightsResponse',
    description: 'Response message for ListBusinessCallsInsights.',
  },
)

export type ListBusinessCallsInsightsResponse = Static<
  typeof ListBusinessCallsInsightsResponseSchema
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
