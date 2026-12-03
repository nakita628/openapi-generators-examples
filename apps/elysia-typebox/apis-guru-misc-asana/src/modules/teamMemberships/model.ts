import { t, type UnwrapSchema } from 'elysia'
import { TeamMembershipCompactSchema } from '../../components/schemas'

export const TeamMembershipsModel = {
  getTeamMembershipsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    team: t.Optional(t.String()),
    user: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
  }),
  getTeamMembershipsResponse200: t.Object({
    data: t.Optional(t.Array(TeamMembershipCompactSchema)),
  }),
  getTeamMembershipParams: t.Object({ team_membership_gid: t.String() }),
  getTeamMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getTeamMembershipResponse200: t.Object({ data: t.Optional(TeamMembershipCompactSchema) }),
} as const

export type TeamMembershipsModel = {
  [k in keyof typeof TeamMembershipsModel]: UnwrapSchema<(typeof TeamMembershipsModel)[k]>
}
