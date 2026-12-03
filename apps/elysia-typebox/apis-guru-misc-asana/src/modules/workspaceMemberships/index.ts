import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  UserCompactSchema,
  UserTaskListCompactSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceMembershipResponseSchema,
} from '../../components/schemas'
import { WorkspaceMembershipsModel } from './model'

export const workspaceMemberships = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    UserCompact: UserCompactSchema,
    UserTaskListCompact: UserTaskListCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
    WorkspaceMembershipCompact: WorkspaceMembershipCompactSchema,
    WorkspaceMembershipResponse: WorkspaceMembershipResponseSchema,
  })
  .get('/workspace_memberships/:workspace_membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspaceMembershipsModel.getWorkspaceMembershipParams,
    query: WorkspaceMembershipsModel.getWorkspaceMembershipQuery,
    response: {
      200: WorkspaceMembershipsModel.getWorkspaceMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspace memberships'],
      summary: 'Get a workspace membership',
      description: 'Returns the complete workspace record for a single workspace membership.',
      operationId: 'getWorkspaceMembership',
    },
  })
