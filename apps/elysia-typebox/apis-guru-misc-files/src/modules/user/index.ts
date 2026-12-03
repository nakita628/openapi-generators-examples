import { Elysia, t } from 'elysia'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PublicKeyEntitySchema,
  UserEntitySchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    ApiKeyEntity: ApiKeyEntitySchema,
    GroupUserEntity: GroupUserEntitySchema,
    PublicKeyEntity: PublicKeyEntitySchema,
    UserEntity: UserEntitySchema,
  })
  .patch('/user', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.PatchUserBody,
    response: {
      200: 'UserEntity',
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
      tags: ['user'],
      summary: 'Update User',
      description: 'Update User',
      operationId: 'PatchUser',
    },
  })
  .get('/user/api_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserApiKeysQuery,
    response: {
      200: UserModel.GetUserApiKeysResponse200,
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
      tags: ['user'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      operationId: 'GetUserApiKeys',
    },
  })
  .post('/user/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.PostUserApiKeysBody,
    response: {
      201: 'ApiKeyEntity',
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
      tags: ['user'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      operationId: 'PostUserApiKeys',
    },
  })
  .get('/user/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserGroupsQuery,
    response: {
      200: UserModel.GetUserGroupsResponse200,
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
      tags: ['user'],
      summary: 'List Group Users',
      description: 'List Group Users',
      operationId: 'GetUserGroups',
    },
  })
  .get('/user/public_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.GetUserPublicKeysQuery,
    response: {
      200: UserModel.GetUserPublicKeysResponse200,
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
      tags: ['user'],
      summary: 'List Public Keys',
      description: 'List Public Keys',
      operationId: 'GetUserPublicKeys',
    },
  })
  .post('/user/public_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserModel.PostUserPublicKeysBody,
    response: {
      201: 'PublicKeyEntity',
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
      tags: ['user'],
      summary: 'Create Public Key',
      description: 'Create Public Key',
      operationId: 'PostUserPublicKeys',
    },
  })
