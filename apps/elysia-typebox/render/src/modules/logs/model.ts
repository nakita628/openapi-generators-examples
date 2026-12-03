import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  listLogsQuery: t.Object({
    ownerId: t.String(),
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    direction: t.Optional(t.UnionEnum(['forward', 'backward'], { default: 'backward' })),
    resource: t.Optional(t.Array(t.String())),
    project: t.Optional(t.String()),
    environment: t.Optional(t.String()),
    region: t.Optional(t.String()),
    instance: t.Optional(t.Array(t.String())),
    host: t.Optional(t.Array(t.String())),
    statusCode: t.Optional(t.Array(t.String())),
    method: t.Optional(t.Array(t.String())),
    task: t.Optional(t.Array(t.String())),
    taskRun: t.Optional(t.Array(t.String())),
    sandbox: t.Optional(t.Array(t.String())),
    build: t.Optional(t.Array(t.String())),
    level: t.Optional(t.Array(t.String())),
    type: t.Optional(t.Array(t.String())),
    text: t.Optional(t.Array(t.String())),
    path: t.Optional(t.Array(t.String())),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listLogsResponse200: t.Object(
    {
      hasMore: t.Boolean({ description: 'True if there are more logs to fetch' }),
      nextStartTime: t.Date({
        example: '2021-07-15T07:20:05.777035-07:00',
        description: 'The start time to use in the next query to fetch the next set of logs',
      }),
      nextEndTime: t.Date({
        example: '2021-07-15T07:20:05.777035-07:00',
        description: 'The end time to use in the next query to fetch the next set of logs',
      }),
      logs: t.Array(t.Unknown()),
    },
    { description: 'A run of a cron job' },
  ),
  subscribeLogsQuery: t.Object({
    ownerId: t.String(),
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  subscribeLogsResponse101: t.Object(
    {
      id: t.String({ description: 'A unique ID of the log entry' }),
      message: t.String({ description: 'The message of the log entry' }),
      timestamp: t.Date({ description: 'The timestamp of the log entry' }),
      labels: t.Array(
        t.Object(
          {
            name: t.UnionEnum(
              [
                'resource',
                'instance',
                'host',
                'statusCode',
                'method',
                'level',
                'workflowService',
                'workflowVeresion',
                'task',
                'taskRun',
                'sandbox',
                'build',
                'type',
                'text',
                'path',
                'blocked',
              ],
              { description: 'The name of the log label', default: undefined },
            ),
            value: t.String({ description: 'The value of the log label' }),
          },
          { description: 'A log label' },
        ),
      ),
    },
    { description: 'A log entry with metadata' },
  ),
  listLogsValuesQuery: t.Object({
    ownerId: t.String(),
    label: t.UnionEnum(['instance', 'host', 'statusCode', 'method', 'level', 'type'], {
      default: undefined,
    }),
    startTime: t.Optional(t.Date({ example: '2021-06-17T08:15:30Z' })),
    endTime: t.Optional(t.Date({ example: '2021-06-17T08:30:30Z' })),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listLogsValuesResponse200: t.Array(t.String()),
  getOwnerLogStreamParams: t.Object({ ownerId: t.String() }),
  getOwnerLogStreamResponse200: t.Object(
    {
      ownerId: t.Optional(t.String({ description: 'The ID of the owner.' })),
      endpoint: t.Optional(t.String({ description: 'The endpoint to stream logs to.' })),
      preview: t.Optional(t.Unknown()),
    },
    { description: 'Owner log stream settings' },
  ),
  updateOwnerLogStreamParams: t.Object({ ownerId: t.String() }),
  updateOwnerLogStreamBody: t.Object({
    endpoint: t.Optional(t.String({ description: 'The endpoint to stream logs to.' })),
    token: t.Optional(
      t.String({ description: 'The optional token to authenticate the log stream.' }),
    ),
    preview: t.UnionEnum(['send', 'drop'], {
      description: 'Whether to send logs or drop them.',
      default: undefined,
    }),
  }),
  deleteOwnerLogStreamParams: t.Object({ ownerId: t.String() }),
  listResourceLogStreamsQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    logStreamId: t.Optional(t.Array(t.String())),
    resourceId: t.Optional(t.Array(t.String())),
    setting: t.Optional(
      t.Array(
        t.UnionEnum(['send', 'drop'], {
          description: 'Whether to send logs or drop them.',
          default: undefined,
        }),
      ),
    ),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listResourceLogStreamsResponse200: t.Array(t.Unknown()),
  getResourceLogStreamParams: t.Object({ resourceId: t.String() }),
  getResourceLogStreamResponse200: t.Object(
    {
      resourceId: t.Optional(t.String({ description: 'The ID of the resource.' })),
      endpoint: t.Optional(
        t.String({
          description:
            'The endpoint to stream logs to. Must be present if setting is send. Cannot be present if setting is drop.',
        }),
      ),
      setting: t.Optional(t.Unknown()),
    },
    { description: 'Resource log stream overrides' },
  ),
  updateResourceLogStreamParams: t.Object({ resourceId: t.String() }),
  updateResourceLogStreamBody: t.Object({
    endpoint: t.Optional(t.Unknown()),
    token: t.Optional(t.Unknown()),
    setting: t.Unknown(),
  }),
  deleteResourceLogStreamParams: t.Object({ resourceId: t.String() }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
