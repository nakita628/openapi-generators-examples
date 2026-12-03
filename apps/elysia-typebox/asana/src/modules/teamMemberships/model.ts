import { t, type UnwrapSchema } from 'elysia'
import { NextPageSchema, TeamMembershipCompactSchema } from '../../components/schemas'

export const TeamMembershipsModel = {
  getTeamMembershipParams: t.Object({ team_membership_gid: t.String() }),
  getTeamMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          ['is_admin', 'is_guest', 'is_limited_access', 'team', 'team.name', 'user', 'user.name'],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTeamMembershipResponse200: t.Object({ data: t.Optional(TeamMembershipCompactSchema) }),
  getTeamMembershipsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    team: t.Optional(t.String()),
    user: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'is_admin',
            'is_guest',
            'is_limited_access',
            'offset',
            'path',
            'team',
            'team.name',
            'uri',
            'user',
            'user.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getTeamMembershipsResponse200: t.Object({
    data: t.Optional(t.Array(TeamMembershipCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
} as const

export type TeamMembershipsModel = {
  [k in keyof typeof TeamMembershipsModel]: UnwrapSchema<(typeof TeamMembershipsModel)[k]>
}
