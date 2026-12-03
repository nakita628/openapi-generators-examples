import { Elysia, t } from 'elysia'
import { RequestEntitySchema } from '../../components/schemas'
import { RequestsModel } from './model'

export const requests = new Elysia()
  .model({ RequestEntity: RequestEntitySchema })
  .get('/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestsModel.GetRequestsQuery,
    response: {
      200: RequestsModel.GetRequestsResponse200,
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
      tags: ['requests'],
      summary: 'List Requests',
      description: 'List Requests',
      operationId: 'GetRequests',
    },
  })
  .post('/requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: RequestsModel.PostRequestsBody,
    response: {
      201: 'RequestEntity',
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
      tags: ['requests'],
      summary: 'Create Request',
      description: 'Create Request',
      operationId: 'PostRequests',
    },
  })
  .get('/requests/folders/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.GetRequestsFoldersPathParams,
    query: RequestsModel.GetRequestsFoldersPathQuery,
    response: {
      200: RequestsModel.GetRequestsFoldersPathResponse200,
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
      tags: ['requests'],
      summary: 'List Requests',
      description: 'List Requests',
      operationId: 'GetRequestsFoldersPath',
    },
  })
  .delete('/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestsModel.DeleteRequestsIdParams,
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
      tags: ['requests'],
      summary: 'Delete Request',
      description: 'Delete Request',
      operationId: 'DeleteRequestsId',
    },
  })
