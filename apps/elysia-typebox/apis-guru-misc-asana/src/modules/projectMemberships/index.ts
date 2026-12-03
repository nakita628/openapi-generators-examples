import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectCompactSchema,
  ProjectMembershipCompactSchema,
  ProjectMembershipResponseSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { ProjectMembershipsModel } from './model'

export const projectMemberships = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectMembershipCompact: ProjectMembershipCompactSchema,
    ProjectMembershipResponse: ProjectMembershipResponseSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/project_memberships/:project_membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectMembershipsModel.getProjectMembershipParams,
    query: ProjectMembershipsModel.getProjectMembershipQuery,
    response: {
      200: ProjectMembershipsModel.getProjectMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project memberships'],
      summary: 'Get a project membership',
      description: 'Returns the complete project record for a single project membership.',
      operationId: 'getProjectMembership',
    },
  })
