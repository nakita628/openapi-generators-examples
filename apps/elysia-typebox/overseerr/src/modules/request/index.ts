import { Elysia, t } from 'elysia'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  PageInfoSchema,
  UserSchema,
} from '../../components/schemas'
import { RequestModel } from './model'

export const request = new Elysia()
  .model({
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    PageInfo: PageInfoSchema,
    User: UserSchema,
  })
  .get('/request', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequestModel.getRequestQuery,
    response: { 200: RequestModel.getRequestResponse200 },
    detail: {
      tags: ['request'],
      summary: 'Get all requests',
      description:
        "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
      operationId: 'getRequest',
    },
  })
  .post('/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: RequestModel.postRequestBody,
    response: { 201: 'MediaRequest' },
    detail: {
      tags: ['request'],
      summary: 'Create new request',
      description:
        'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
      operationId: 'postRequest',
    },
  })
  .get('/request/count', () => { throw new Error('Not implemented') }, {
    response: { 200: RequestModel.getRequestCountResponse200 },
    detail: {
      tags: ['request'],
      summary: 'Gets request counts',
      description: 'Returns the number of pending and approved requests.\n',
      operationId: 'getRequestCount',
    },
  })
  .get('/request/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.getRequestByRequestIdParams,
    response: { 200: 'MediaRequest' },
    detail: {
      tags: ['request'],
      summary: 'Get MediaRequest',
      description: 'Returns a specific MediaRequest in a JSON object.',
      operationId: 'getRequestByRequestId',
    },
  })
  .put('/request/:requestId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RequestModel.putRequestByRequestIdParams,
    body: RequestModel.putRequestByRequestIdBody,
    response: { 200: 'MediaRequest' },
    detail: {
      tags: ['request'],
      summary: 'Update MediaRequest',
      description:
        'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
      operationId: 'putRequestByRequestId',
    },
  })
  .delete('/request/:requestId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.deleteRequestByRequestIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['request'],
      summary: 'Delete request',
      description:
        'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
      operationId: 'deleteRequestByRequestId',
    },
  })
  .post('/request/:requestId/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.postRequestByRequestIdRetryParams,
    response: { 200: 'MediaRequest' },
    detail: {
      tags: ['request'],
      summary: 'Retry failed request',
      description:
        'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
      operationId: 'postRequestByRequestIdRetry',
    },
  })
  .post('/request/:requestId/:status', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequestModel.postRequestByRequestIdByStatusParams,
    response: { 200: 'MediaRequest' },
    detail: {
      tags: ['request'],
      summary: "Update a request's status",
      description:
        "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
      operationId: 'postRequestByRequestIdByStatus',
    },
  })
