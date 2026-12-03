import { t, type UnwrapSchema } from 'elysia'
import { PortainerTeamSchema, PortainerTeamMembershipSchema } from '../../components/schemas'

export const TeamsModel = {
  TeamListQuery: t.Object({
    onlyLedTeams: t.Optional(t.Boolean()),
    environmentId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  TeamListResponse200: t.Array(PortainerTeamSchema),
  TeamInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  TeamUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  TeamDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  TeamMembershipsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  TeamMembershipsResponse200: t.Array(PortainerTeamMembershipSchema),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
