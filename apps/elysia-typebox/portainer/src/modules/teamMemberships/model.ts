import { t, type UnwrapSchema } from 'elysia'
import { PortainerTeamMembershipSchema } from '../../components/schemas'

export const TeamMembershipsModel = {
  TeamMembershipListResponse200: t.Array(PortainerTeamMembershipSchema),
  TeamMembershipUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  TeamMembershipDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type TeamMembershipsModel = {
  [k in keyof typeof TeamMembershipsModel]: UnwrapSchema<(typeof TeamMembershipsModel)[k]>
}
