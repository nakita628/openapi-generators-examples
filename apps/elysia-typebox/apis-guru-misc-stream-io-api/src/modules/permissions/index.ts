import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GetCustomPermissionResponseSchema,
  ListPermissionsResponseSchema,
  PermissionSchema,
} from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GetCustomPermissionResponse: GetCustomPermissionResponseSchema,
    ListPermissionsResponse: ListPermissionsResponseSchema,
    Permission: PermissionSchema,
  })
  .get('/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListPermissionsResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Permissions V2'],
      summary: 'List permissions',
      description: 'Lists all available permissions',
      operationId: 'ListPermissions',
    },
  })
  .get('/permissions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.GetPermissionParams,
    response: { 200: 'GetCustomPermissionResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Permissions V2'],
      summary: 'Get permission',
      description: 'Gets custom permission',
      operationId: 'GetPermission',
    },
  })
