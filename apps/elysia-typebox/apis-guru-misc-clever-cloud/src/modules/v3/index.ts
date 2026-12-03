import { Elysia, t } from 'elysia'
import { V3Model } from './model'

export const v3 = new Elysia()
  .get('/v3/logs/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3LogsByAppIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs for a given application',
      operationId: 'getV3LogsByAppId',
    },
  })
  .get('/v3/logs/:appId/drains', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3LogsByAppIdDrainsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs drains for a given application',
      operationId: 'getV3LogsByAppIdDrains',
    },
  })
  .post('/v3/logs/:appId/drains', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.postV3LogsByAppIdDrainsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Add a log drain for a given application',
      operationId: 'postV3LogsByAppIdDrains',
    },
  })
  .get('/v3/logs/:appId/drains/:idOrUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3LogsByAppIdDrainsIdOrUrlParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Fetch the logs drain by id or url for a given application',
      operationId: 'getV3LogsByAppIdDrains:idOrUrl',
    },
  })
  .delete('/v3/logs/:appId/drains/:idOrUrl', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.deleteV3LogsByAppIdDrainsIdOrUrlParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Delete the logs drain by id or url for a given application',
      operationId: 'deleteV3LogsByAppIdDrains:idOrUrl',
    },
  })
  .get('/v3/logs/:appId/logs-chunked', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3LogsByAppIdLogsChunkedParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      operationId: 'getV3LogsByAppIdLogsChunked',
    },
  })
  .get('/v3/logs/:appId/logs-socket', ({ params }) => { throw new Error('Not implemented') }, {
    params: V3Model.getV3LogsByAppIdLogsSocketParams,
    response: { default: t.Void() },
    detail: {
      tags: ['all', 'logs'],
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      operationId: 'getV3LogsByAppIdLogsSocket',
    },
  })
