import { Elysia, t } from 'elysia'
import { LockEntitySchema } from '../../components/schemas'
import { LocksModel } from './model'

export const locks = new Elysia()
  .model({ LockEntity: LockEntitySchema })
  .get('/locks/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocksModel.LockListForPathParams,
    query: LocksModel.LockListForPathQuery,
    response: {
      200: LocksModel.LockListForPathResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['locks'],
      summary: 'List Locks by path',
      description: 'List Locks by path',
      operationId: 'LockListForPath',
    },
  })
  .post('/locks/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LocksModel.PostLocksPathParams,
    body: LocksModel.PostLocksPathBody,
    response: {
      201: 'LockEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['locks'],
      summary: 'Create Lock',
      description: 'Create Lock',
      operationId: 'PostLocksPath',
    },
  })
  .delete('/locks/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocksModel.DeleteLocksPathParams,
    query: LocksModel.DeleteLocksPathQuery,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['locks'],
      summary: 'Delete Lock',
      description: 'Delete Lock',
      operationId: 'DeleteLocksPath',
    },
  })
