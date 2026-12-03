import { Elysia, t } from 'elysia'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    GroupEntity: GroupEntitySchema,
    GroupUserEntity: GroupUserEntitySchema,
    PermissionEntity: PermissionEntitySchema,
    UserEntity: UserEntitySchema,
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.GetGroupsQuery,
    response: {
      200: GroupsModel.GetGroupsResponse200,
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
      tags: ['groups'],
      summary: 'List Groups',
      description: 'List Groups',
      operationId: 'GetGroups',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.PostGroupsBody,
    response: {
      201: 'GroupEntity',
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
      tags: ['groups'],
      summary: 'Create Group',
      description: 'Create Group',
      operationId: 'PostGroups',
    },
  })
  .delete('/groups/:group_id/memberships/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DeleteGroupsGroupIdMembershipsUserIdParams,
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
      tags: ['groups'],
      summary: 'Delete Group User',
      description: 'Delete Group User',
      operationId: 'DeleteGroupsGroupIdMembershipsUserId',
    },
  })
  .patch('/groups/:group_id/memberships/:user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PatchGroupsGroupIdMembershipsUserIdParams,
    body: GroupsModel.PatchGroupsGroupIdMembershipsUserIdBody,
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
      tags: ['groups'],
      summary: 'Update Group User',
      description: 'Update Group User',
      operationId: 'PatchGroupsGroupIdMembershipsUserId',
    },
  })
  .get('/groups/:group_id/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupsGroupIdPermissionsParams,
    query: GroupsModel.GetGroupsGroupIdPermissionsQuery,
    response: {
      200: GroupsModel.GetGroupsGroupIdPermissionsResponse200,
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
      tags: ['groups'],
      summary: 'List Permissions',
      description: 'List Permissions',
      operationId: 'GetGroupsGroupIdPermissions',
    },
  })
  .get('/groups/:group_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupsGroupIdUsersParams,
    query: GroupsModel.GetGroupsGroupIdUsersQuery,
    response: {
      200: GroupsModel.GetGroupsGroupIdUsersResponse200,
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
      tags: ['groups'],
      summary: 'List Group Users',
      description: 'List Group Users',
      operationId: 'GetGroupsGroupIdUsers',
    },
  })
  .post('/groups/:group_id/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PostGroupsGroupIdUsersParams,
    body: GroupsModel.PostGroupsGroupIdUsersBody,
    response: {
      201: 'UserEntity',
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
      tags: ['groups'],
      summary: 'Create User',
      description: 'Create User',
      operationId: 'PostGroupsGroupIdUsers',
    },
  })
  .get('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupsIdParams,
    response: {
      200: 'GroupEntity',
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
      tags: ['groups'],
      summary: 'Show Group',
      description: 'Show Group',
      operationId: 'GetGroupsId',
    },
  })
  .delete('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DeleteGroupsIdParams,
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
      tags: ['groups'],
      summary: 'Delete Group',
      description: 'Delete Group',
      operationId: 'DeleteGroupsId',
    },
  })
  .patch('/groups/:group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PatchGroupsIdParams,
    body: GroupsModel.PatchGroupsIdBody,
    response: {
      200: 'GroupEntity',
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
      tags: ['groups'],
      summary: 'Update Group',
      description: 'Update Group',
      operationId: 'PatchGroupsId',
    },
  })
