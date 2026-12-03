import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TeamCompactSchema,
  TeamMembershipCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { TeamMembershipsModel } from './model'

export const teamMemberships = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TeamCompact: TeamCompactSchema,
    TeamMembershipCompact: TeamMembershipCompactSchema,
    UserCompact: UserCompactSchema,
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
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n</table>\n\nReturns the complete team membership record for a single team membership.',
      operationId: 'getTeamMembership',
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    },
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
      description:
        '<b>Required scope: </b><code>team_memberships:read</code>\n\nReturns compact team membership records.',
      operationId: 'getTeamMemberships',
      security: [{ personalAccessToken: [] }, { oauth2: ['team_memberships:read'] }],
    },
  })
