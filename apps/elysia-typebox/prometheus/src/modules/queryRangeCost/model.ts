import { t, type UnwrapSchema } from 'elysia'

export const QueryRangeCostModel = {
  queryRangeCostQuery: t.Object({
    start: t.Union(
      [
        t.Date({ description: 'RFC3339 timestamp.' }),
        t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
      ],
      { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
    ),
    end: t.Union(
      [
        t.Date({ description: 'RFC3339 timestamp.' }),
        t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
      ],
      { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
    ),
    step: t.Union(
      [
        t.String({
          format: 'duration',
          description:
            'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
        }),
        t.Number({ format: 'float', description: 'Fractional number of seconds.' }),
      ],
      { description: 'Duration in human-readable or numeric format.' },
    ),
    query: t.String(),
    timeout: t.Optional(
      t.Union(
        [
          t.String({
            format: 'duration',
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          t.Number({ format: 'float', description: 'Fractional number of seconds.' }),
        ],
        { description: 'Duration in human-readable or numeric format.' },
      ),
    ),
    lookback_delta: t.Optional(
      t.Union(
        [
          t.String({
            format: 'duration',
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          t.Number({ format: 'float', description: 'Fractional number of seconds.' }),
        ],
        { description: 'Duration in human-readable or numeric format.' },
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    stats: t.Optional(t.String()),
    cost: t.Optional(t.Boolean()),
    max_series: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    max_samples_read: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    max_query_duration: t.Optional(
      t.Union(
        [
          t.String({
            format: 'duration',
            description:
              'Human-readable form such as 15s or 2m30s. Supported units are ms (milliseconds), s (seconds), m (minutes), h (hours), d (days), w (weeks) and y (years).',
          }),
          t.Number({ format: 'float', description: 'Fractional number of seconds.' }),
        ],
        { description: 'Duration in human-readable or numeric format.' },
      ),
    ),
  }),
  queryRangeCostPostBody: t.Object(
    {
      query: t.String({
        example: 'rate(http_requests_total[5m])',
        description: 'Form field: The PromQL query to estimate.',
      }),
      start: t.String({
        example: '2023-07-21T20:10:30.781Z',
        description: 'Form field: The start time of the query.',
      }),
      end: t.String({
        example: '2023-07-21T20:20:30.781Z',
        description: 'Form field: The end time of the query.',
      }),
      step: t.String({ example: '15s', description: 'Form field: The step size of the query.' }),
      timeout: t.Optional(
        t.String({
          example: '30s',
          description:
            'Form field: Evaluation timeout. Optional. Must be positive. Defaults to and is capped by the effective server-side maximum: global.query_max_duration when the query-cost feature is enabled and the value is set, otherwise the -query.timeout flag.',
        }),
      ),
      lookback_delta: t.Optional(
        t.String({
          example: '5m',
          description: 'Form field: Override the lookback period for this query (optional).',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description:
            'Form field: The maximum number of metrics to return. Validated identically to /api/v1/query but ignored, as no series are returned.',
        }),
      ),
      stats: t.Optional(
        t.String({
          example: 'all',
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as no query statistics are returned.',
        }),
      ),
      cost: t.Optional(
        t.BooleanString({
          description:
            'Form field: Validated identically to /api/v1/query but ignored, as the response is already a cost estimate. Any non-boolean value is an error.',
        }),
      ),
      max_series: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'Form field: Lower the maximum number of series this query may load. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_series ceiling, never raise it: a higher value is rejected.',
        }),
      ),
      max_samples_read: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100000,
          description:
            'Form field: Lower the maximum number of samples this query may read. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the query_max_samples_read ceiling, never raise it: a higher value is rejected.',
        }),
      ),
      max_query_duration: t.Optional(
        t.String({
          example: '30s',
          description:
            'Form field: Lower the maximum execution duration of this query. Optional. Honored only with the query-cost feature flag (--enable-feature=query-cost). It may only lower the effective duration ceiling (query_max_duration when set, otherwise the -query.timeout flag), never raise it: a higher value is rejected.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description: 'POST request body for range query cost estimation.',
    },
  ),
} as const

export type QueryRangeCostModel = {
  [k in keyof typeof QueryRangeCostModel]: UnwrapSchema<(typeof QueryRangeCostModel)[k]>
}
