import { Elysia, t } from 'elysia'
import {
  PortainerMembershipRoleSchema,
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
  TeammembershipsTeamMembershipUpdatePayloadSchema,
} from '../../components/schemas'
import { TeamMembershipsModel } from './model'

export const teamMemberships = new Elysia()
  .model({
    PortainerMembershipRole: PortainerMembershipRoleSchema,
    PortainerTeamMembership: PortainerTeamMembershipSchema,
    TeammembershipsTeamMembershipCreatePayload: TeammembershipsTeamMembershipCreatePayloadSchema,
    TeammembershipsTeamMembershipUpdatePayload: TeammembershipsTeamMembershipUpdatePayloadSchema,
  })
  .get('/team_memberships', () => { throw new Error('Not implemented') }, {
    response: {
      200: TeamMembershipsModel.TeamMembershipListResponse200,
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['team_memberships'],
      summary: 'List team memberships',
      description:
        'List team memberships. Access is only available to administrators and team leaders. Team leaders only see memberships of teams they lead.\n**Access policy**: administrator or team leader',
      operationId: 'TeamMembershipList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .post('/team_memberships', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TeammembershipsTeamMembershipCreatePayload',
    response: {
      200: 'PortainerTeamMembership',
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['team_memberships'],
      summary: 'Create a new team membership',
      description:
        'Create a new team memberships. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipCreate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .put('/team_memberships/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TeamMembershipsModel.TeamMembershipUpdateParams,
    body: 'TeammembershipsTeamMembershipUpdatePayload',
    response: {
      200: 'PortainerTeamMembership',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['team_memberships'],
      summary: 'Update a team membership',
      description:
        'Update a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipUpdate',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .delete('/team_memberships/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamMembershipsModel.TeamMembershipDeleteParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['team_memberships'],
      summary: 'Remove a team membership',
      description:
        'Remove a team membership. Access is only available to administrators or leaders of the associated team.\n**Access policy**: administrator or leaders of the associated team',
      operationId: 'TeamMembershipDelete',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
