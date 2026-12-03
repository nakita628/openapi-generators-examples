import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { LogsModel } from './model'

export const logs = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.listLogsQuery,
    response: {
      200: LogsModel.listLogsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'List logs',
      description:
        'List logs matching the provided filters. Logs are paginated by start and end timestamps.\nThere are more logs to fetch if `hasMore` is true in the response. Provide the `nextStartTime`\nand `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch the next page of logs.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
      operationId: 'list-logs',
    },
  })
  .get('/logs/subscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.subscribeLogsQuery,
    response: {
      101: LogsModel.subscribeLogsResponse101,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Subscribe to new logs',
      description:
        'Open a websocket connection to subscribe to logs matching the provided filters. Logs are streamed in real-time as they are generated.\n\nYou can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner.\n',
      operationId: 'subscribe-logs',
    },
  })
  .get('/logs/values', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.listLogsValuesQuery,
    response: {
      200: LogsModel.listLogsValuesResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'List log label values',
      description:
        'List all values for a given log label in the logs matching the provided filters.',
      operationId: 'list-logs-values',
    },
  })
  .get('/logs/streams/owner/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getOwnerLogStreamParams,
    response: {
      200: LogsModel.getOwnerLogStreamResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Retrieve log stream',
      description: 'Returns log stream information for the specified workspace.',
      operationId: 'get-owner-log-stream',
    },
  })
  .put('/logs/streams/owner/:ownerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LogsModel.updateOwnerLogStreamParams,
    body: LogsModel.updateOwnerLogStreamBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Update log stream',
      description:
        'Updates log stream information for the specified workspace. All logs for resources owned by this workspace will be sent to this log stream unless overridden by individual resources.',
      operationId: 'update-owner-log-stream',
    },
  })
  .delete('/logs/streams/owner/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.deleteOwnerLogStreamParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Delete log stream',
      description: 'Removes the log stream for the specified workspace.',
      operationId: 'delete-owner-log-stream',
    },
  })
  .get('/logs/streams/resource', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.listResourceLogStreamsQuery,
    response: {
      200: LogsModel.listResourceLogStreamsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'List log stream overrides',
      description:
        "Lists log stream overrides for the provided workspace that match the provided filters. These overrides take precedence over the workspace's default log stream.",
      operationId: 'list-resource-log-streams',
    },
  })
  .get('/logs/streams/resource/:resourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getResourceLogStreamParams,
    response: {
      200: LogsModel.getResourceLogStreamResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Retrieve log stream override',
      description:
        "Returns log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
      operationId: 'get-resource-log-stream',
    },
  })
  .put('/logs/streams/resource/:resourceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LogsModel.updateResourceLogStreamParams,
    body: LogsModel.updateResourceLogStreamBody,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Update log stream override',
      description:
        "Updates log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.",
      operationId: 'update-resource-log-stream',
    },
  })
  .delete('/logs/streams/resource/:resourceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.deleteResourceLogStreamParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Logs'],
      summary: 'Delete log stream override',
      description:
        "Removes the log stream override for the specified resource. After deletion, the resource will use the workspace's default log stream setting.",
      operationId: 'delete-resource-log-stream',
    },
  })
