import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  RbacRoleBaseSchema,
  RbacRoleCompactSchema,
  RbacRoleRequestSchema,
  RbacRoleResponseSchema,
  RbacRoleUpdateRequestSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    RbacRoleBase: RbacRoleBaseSchema,
    RbacRoleCompact: RbacRoleCompactSchema,
    RbacRoleRequest: RbacRoleRequestSchema,
    RbacRoleResponse: RbacRoleResponseSchema,
    RbacRoleUpdateRequest: RbacRoleUpdateRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RolesModel.getRolesQuery,
    response: {
      200: RolesModel.getRolesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get multiple roles',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns all RBAC roles for a workspace.',
      operationId: 'getRoles',
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:read'] }],
    },
  })
  .post('/roles', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RolesModel.createRoleQuery,
    body: RolesModel.createRoleBody,
    response: {
      201: RolesModel.createRoleResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Create a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nCreates a new RBAC role in the workspace.',
      operationId: 'createRole',
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:write'] }],
    },
  })
  .get('/roles/:role_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getRoleParams,
    query: RolesModel.getRoleQuery,
    response: {
      200: RolesModel.getRoleResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Get a role',
      description:
        '<b>Required scope: </b><code>roles:read</code>\n\nReturns the complete role record for a single role.',
      operationId: 'getRole',
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:read'] }],
    },
  })
  .put('/roles/:role_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.updateRoleParams,
    query: RolesModel.updateRoleQuery,
    body: RolesModel.updateRoleBody,
    response: {
      200: RolesModel.updateRoleResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Update a role',
      description:
        '<b>Required scope: </b><code>roles:write</code>\n\nUpdates a role in a workspace.',
      operationId: 'updateRole',
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:write'] }],
    },
  })
  .delete('/roles/:role_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.deleteRoleParams,
    query: RolesModel.deleteRoleQuery,
    response: {
      200: RolesModel.deleteRoleResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role',
      description:
        '<b>Required scope: </b><code>roles:delete</code>\n\nDeletes a role from a workspace.',
      operationId: 'deleteRole',
      security: [{ personalAccessToken: [] }, { oauth2: ['roles:delete'] }],
    },
  })
