import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CreateRoleRequestSchema,
  CreateRoleResponseSchema,
  ListRolesResponseSchema,
  ResponseSchema,
  RoleSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CreateRoleRequest: CreateRoleRequestSchema,
    CreateRoleResponse: CreateRoleResponseSchema,
    ListRolesResponse: ListRolesResponseSchema,
    Response: ResponseSchema,
    Role: RoleSchema,
  })
  .get('/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListRolesResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Permissions V2'],
      summary: 'List roles',
      description: 'Lists all available roles',
      operationId: 'ListRoles',
    },
  })
  .post('/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRoleRequest',
    response: { 201: 'CreateRoleResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Permissions V2'],
      summary: 'Create role',
      description: 'Creates custom role',
      operationId: 'CreateRole',
    },
  })
  .delete('/roles/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.DeleteRoleParams,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Permissions V2'],
      summary: 'Delete role',
      description: 'Deletes custom role',
      operationId: 'DeleteRole',
    },
  })
