import { Elysia, t } from 'elysia'
import { UserRequestEntitySchema } from '../../components/schemas'
import { UserRequestsModel } from './model'

export const userRequests = new Elysia()
  .model({ UserRequestEntity: UserRequestEntitySchema })
  .get('/user_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserRequestsModel.GetUserRequestsQuery,
    response: {
      200: UserRequestsModel.GetUserRequestsResponse200,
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
      tags: ['user_requests'],
      summary: 'List User Requests',
      description: 'List User Requests',
      operationId: 'GetUserRequests',
    },
  })
  .post('/user_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserRequestsModel.PostUserRequestsBody,
    response: {
      201: 'UserRequestEntity',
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
      tags: ['user_requests'],
      summary: 'Create User Request',
      description: 'Create User Request',
      operationId: 'PostUserRequests',
    },
  })
  .get('/user_requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserRequestsModel.GetUserRequestsIdParams,
    response: {
      200: 'UserRequestEntity',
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
      tags: ['user_requests'],
      summary: 'Show User Request',
      description: 'Show User Request',
      operationId: 'GetUserRequestsId',
    },
  })
  .delete('/user_requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserRequestsModel.DeleteUserRequestsIdParams,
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
      tags: ['user_requests'],
      summary: 'Delete User Request',
      description: 'Delete User Request',
      operationId: 'DeleteUserRequestsId',
    },
  })
