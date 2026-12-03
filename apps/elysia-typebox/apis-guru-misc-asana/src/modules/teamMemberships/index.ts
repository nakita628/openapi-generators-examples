import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { TeamMembershipsModel } from './model'

export const teamMemberships = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    TeamCompact: TeamCompactSchema,
    TeamMembershipCompact: TeamMembershipCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/team_memberships', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamMembershipsModel.getTeamMembershipsQuery,
    response: {
      200: TeamMembershipsModel.getTeamMembershipsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Team memberships'],
      summary: 'Get team memberships',
      description: 'Returns compact team membership records.',
      operationId: 'getTeamMemberships',
    },
  })
  .get('/team_memberships/:team_membership_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TeamMembershipsModel.getTeamMembershipParams,
    query: TeamMembershipsModel.getTeamMembershipQuery,
    response: {
      200: TeamMembershipsModel.getTeamMembershipResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Team memberships'],
      summary: 'Get a team membership',
      description: 'Returns the complete team membership record for a single team membership.',
      operationId: 'getTeamMembership',
    },
  })
