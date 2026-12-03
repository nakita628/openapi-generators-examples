import { t } from 'elysia'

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

export const HourlyMetricsSchema = t.Object(
  {
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Hour of the day. Allowed values are 0-23.',
      }),
    ),
    missedCallsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total count of missed calls for this hour.',
      }),
    ),
  },
  { description: 'Metrics for an hour.' },
)

export const WeekDayMetricsSchema = t.Object(
  {
    day: t.Optional(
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
          description: 'Day of the week. Allowed values are Sunday - Saturday.',
          default: undefined,
        },
      ),
    ),
    missedCallsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total count of missed calls for this hour.',
      }),
    ),
  },
  { description: 'Metrics for a week day.' },
)

export const AggregateMetricsSchema = t.Object(
  {
    answeredCallsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total count of answered calls.',
      }),
    ),
    endDate: t.Optional(DateSchema),
    hourlyMetrics: t.Optional(
      t.Array(HourlyMetricsSchema, { description: 'A list of metrics by hour of day.' }),
    ),
    missedCallsCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total count of missed calls.',
      }),
    ),
    startDate: t.Optional(DateSchema),
    weekdayMetrics: t.Optional(
      t.Array(WeekDayMetricsSchema, { description: 'A list of metrics by day of week.' }),
    ),
  },
  { description: 'Metrics aggregated over the input time range.' },
)

export const BusinessCallsInsightsSchema = t.Object(
  {
    aggregateMetrics: t.Optional(AggregateMetricsSchema),
    metricType: t.Optional(
      t.UnionEnum(['METRIC_TYPE_UNSPECIFIED', 'AGGREGATE_COUNT'], {
        description: 'The metric for which the value applies.',
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the calls insights. Format: locations/{location}/businesscallsinsights',
      }),
    ),
  },
  { description: 'Insights for calls made to a location.' },
)

export const BusinessCallsSettingsSchema = t.Object(
  {
    callsState: t.Optional(
      t.UnionEnum(['CALLS_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED'], {
        description: "Required. The state of this location's enrollment in Business calls.",
        default: undefined,
      }),
    ),
    consentTime: t.Optional(
      t.String({
        description:
          'Input only. Time when the end user provided consent to the API user to enable business calls.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of the calls settings. Format: locations/{location}/businesscallssettings',
      }),
    ),
  },
  { description: 'Business calls settings for a location.' },
)

export const ListBusinessCallsInsightsResponseSchema = t.Object(
  {
    businessCallsInsights: t.Optional(
      t.Array(BusinessCallsInsightsSchema, {
        description: 'A collection of business calls insights for the location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. Some of the metric_types (e.g, AGGREGATE_COUNT) returns a single page. For these metrics, the next_page_token will be empty.',
      }),
    ),
  },
  { description: 'Response message for ListBusinessCallsInsights.' },
)
