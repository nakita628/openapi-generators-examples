import { Elysia, t } from 'elysia'
import { GroupUserEntitySchema } from '../../components/schemas'
import { GroupUsersModel } from './model'

export const groupUsers = new Elysia()
  .model({ GroupUserEntity: GroupUserEntitySchema })
  .get('/group_users', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupUsersModel.GetGroupUsersQuery,
    response: {
      200: GroupUsersModel.GetGroupUsersResponse200,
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
      tags: ['group_users'],
      summary: 'List Group Users',
      description: 'List Group Users',
      operationId: 'GetGroupUsers',
    },
  })
  .post('/group_users', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupUsersModel.PostGroupUsersBody,
    response: {
      201: 'GroupUserEntity',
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
      tags: ['group_users'],
      summary: 'Create Group User',
      description: 'Create Group User',
      operationId: 'PostGroupUsers',
    },
  })
  .delete('/group_users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupUsersModel.DeleteGroupUsersIdParams,
    query: GroupUsersModel.DeleteGroupUsersIdQuery,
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
      tags: ['group_users'],
      summary: 'Delete Group User',
      description: 'Delete Group User',
      operationId: 'DeleteGroupUsersId',
    },
  })
  .patch('/group_users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupUsersModel.PatchGroupUsersIdParams,
    body: GroupUsersModel.PatchGroupUsersIdBody,
    response: {
      200: 'GroupUserEntity',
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
      tags: ['group_users'],
      summary: 'Update Group User',
      description: 'Update Group User',
      operationId: 'PatchGroupUsersId',
    },
  })
