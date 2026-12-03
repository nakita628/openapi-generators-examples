import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  getCpuQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    resolutionSeconds: t.Optional(t.Number({ minimum: 30, example: 60, default: 60 })),
    resource: t.Optional(t.String({ example: 'srv-xxxxx,dpg-xxxxx,red-xxxxx' })),
    service: t.Optional(t.String({ example: 'srv-xxxxx' })),
    project: t.Optional(t.String({ example: 'prj-xxxxx' })),
    environment: t.Optional(t.String({ example: 'evm-xxxxx' })),
    instance: t.Optional(t.String({ example: 'srv-xxxxx-yyyy' })),
    aggregationMethod: t.Optional(t.UnionEnum(['AVG', 'MAX', 'MIN'], { default: undefined })),
    region: t.Optional(t.String({ example: 'oregon' })),
  }),
  getCpuResponse200: t.Array(
    t.Object(
      {
        labels: t.Array(
          t.Object(
            { field: t.String({ example: 'service' }), value: t.String({ example: 'srv-xxxxx' }) },
            { description: 'A time series datapoint label' },
          ),
          { description: 'List of labels describing the time series' },
        ),
        values: t.Array(
          t.Object(
            {
              timestamp: t.Date({ example: '2021-06-17T08:15:30Z' }),
              value: t.Number({ example: 1 }),
            },
            { description: 'A time series datapoint value' },
          ),
          { description: 'The values of the time series' },
        ),
        unit: t.String({ example: 'GB' }),
      },
      { description: 'A time series data point' },
    ),
    { description: 'A collection of time series' },
  ),
  getCpuLimitQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getCpuTargetQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getMemoryQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getMemoryLimitQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getMemoryTargetQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getHttpRequestsQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    aggregateBy: t.Optional(t.UnionEnum(['statusCode', 'host'], { default: undefined })),
  }),
  getHttpLatencyQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    host: t.Optional(t.String({ example: 'example.com' })),
    path: t.Optional(t.String({ example: '/graphql' })),
    quantile: t.Optional(t.Number({ format: 'float', example: 0.99 })),
  }),
  getBandwidthQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    resource: t.Optional(t.String({ example: 'srv-xxxxx' })),
  }),
  getBandwidthSourcesQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getBandwidthSourcesResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          labels: t.Optional(
            t.Object({
              resource: t.Optional(t.String({ example: 'srv-abc123' })),
              trafficSource: t.Optional(
                t.UnionEnum(['total', 'http', 'websocket', 'nat', 'privatelink'], {
                  example: 'http',
                  default: undefined,
                }),
              ),
            }),
          ),
          values: t.Optional(
            t.Array(
              t.Object({
                timestamp: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 1709856000 }),
                ),
                value: t.Optional(t.Number({ example: 100 })),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  getDiskUsageQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getDiskCapacityQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getInstanceCountQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  getActiveConnectionsQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    resource: t.Optional(t.String({ example: 'dpg-xxxxx,red-xxxxx' })),
  }),
  getReplicationLagQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    resource: t.Optional(t.String({ example: 'dpg-xxxxx' })),
  }),
  listApplicationFilterValuesQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  listApplicationFilterValuesResponse200: t.Array(
    t.Object({
      filter: t.Optional(t.Literal('instance')),
      values: t.Optional(t.Array(t.String({ example: 'srv-xxxxx-yyyy' }))),
    }),
    { description: 'A collection of filter values for application metrics' },
  ),
  listHttpFilterValuesQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    statusCode: t.Optional(t.String({ example: '200' })),
  }),
  listHttpFilterValuesResponse200: t.Array(
    t.Object({
      filter: t.Optional(t.UnionEnum(['host', 'statusCode'], { default: undefined })),
      values: t.Optional(t.Array(t.String({ example: 'api.example.com' }))),
    }),
    { description: 'A collection of filter values for HTTP metrics' },
  ),
  listPathFilterValuesQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
  }),
  listPathFilterValuesResponse200: t.Array(t.String({ example: '/user/*' }), {
    description: 'A collection of suggested paths to filter by',
  }),
  getTaskRunsQueuedQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    resource: t.Optional(t.String({ example: 'tsk-xxxxx' })),
  }),
  getTaskRunsCompletedQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    state: t.Optional(t.UnionEnum(['succeeded', 'failed'], { default: undefined })),
    aggregateBy: t.Optional(t.Literal('state')),
  }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
