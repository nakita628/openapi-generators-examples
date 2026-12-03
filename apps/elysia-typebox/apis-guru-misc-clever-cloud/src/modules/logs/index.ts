import { Elysia, t } from 'elysia'
import { LogsModel } from './model'

export const logs = new Elysia()
  .get('/logs/drains', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      operationId: 'getLogsDrains',
    },
  })
  .put('/logs/drains/:drainId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.putLogsDrainsByDrainIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      operationId: 'putLogsDrainsByDrainId',
    },
  })
  .get('/logs/logs-chunked/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsLogsChunkedByAppIdParams,
    query: LogsModel.getLogsLogsChunkedByAppIdQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      operationId: 'getLogsLogsChunkedByAppId',
    },
  })
  .get('/logs/logs-socket/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsLogsSocketByAppIdParams,
    query: LogsModel.getLogsLogsSocketByAppIdQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      operationId: 'getLogsLogsSocketByAppId',
    },
  })
  .get('/logs/:appId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsByAppIdParams,
    query: LogsModel.getLogsByAppIdQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
      operationId: 'getLogsByAppId',
    },
  })
  .get('/logs/:appId/drains', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsByAppIdDrainsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
      operationId: 'getLogsByAppIdDrains',
    },
  })
  .post('/logs/:appId/drains', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.postLogsByAppIdDrainsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      operationId: 'postLogsByAppIdDrains',
    },
  })
  .get('/logs/:appId/drains/:idOrUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsByAppIdDrainsIdOrUrlParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
      operationId: 'getLogsByAppIdDrains:idOrUrl',
    },
  })
  .delete('/logs/:appId/drains/:idOrUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.deleteLogsByAppIdDrainsIdOrUrlParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      operationId: 'deleteLogsByAppIdDrains:idOrUrl',
    },
  })
  .get('/logs/:appId/sse', ({ params }) => { throw new Error('Not implemented') }, {
    params: LogsModel.getLogsByAppIdSseParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
      operationId: 'getLogsByAppIdSse',
    },
  })
