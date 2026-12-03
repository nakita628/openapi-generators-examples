import { Elysia, t } from 'elysia'
import {
  PortainerMembershipRoleSchema,
  PortainerTeamSchema,
  PortainerTeamMembershipSchema,
  TeamsTeamCreatePayloadSchema,
  TeamsTeamUpdatePayloadSchema,
} from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({
    PortainerMembershipRole: PortainerMembershipRoleSchema,
    PortainerTeam: PortainerTeamSchema,
    PortainerTeamMembership: PortainerTeamMembershipSchema,
    TeamsTeamCreatePayload: TeamsTeamCreatePayloadSchema,
    TeamsTeamUpdatePayload: TeamsTeamUpdatePayloadSchema,
  })
  .get('/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: TeamsModel.TeamListQuery,
    response: { 200: TeamsModel.TeamListResponse200, 500: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'List teams',
      description:
        'List teams. For non-administrator users, will only list the teams they are member of.\n**Access policy**: restricted',
      operationId: 'TeamList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/teams', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeamsTeamCreatePayload',
    response: { 200: 'PortainerTeam', 400: t.Void(), 409: t.Void(), 500: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Create a new team',
      description: 'Create a new team.\n**Access policy**: administrator',
      operationId: 'TeamCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamInspectParams,
    response: { 200: 'PortainerTeam', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Inspect a team',
      description:
        'Retrieve details about a team. Access is only available for administrator and leaders of that team.\n**Access policy**: administrator',
      operationId: 'TeamInspect',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/teams/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamUpdateParams,
    body: 'TeamsTeamUpdatePayload',
    response: { 200: 'PortainerTeam', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Update a team',
      description: 'Update a team.\n**Access policy**: administrator',
      operationId: 'TeamUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/teams/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['teams'],
      summary: 'Remove a team',
      description: 'Remove a team.\n**Access policy**: administrator',
      operationId: 'TeamDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/teams/:id/memberships', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamMembershipsParams,
    response: {
      200: TeamsModel.TeamMembershipsResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['team_memberships'],
      summary: 'List team memberships',
      description:
        'List team memberships. Access is only available to administrators and team leaders.\n**Access policy**: restricted',
      operationId: 'TeamMemberships',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
