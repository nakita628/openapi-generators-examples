import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const MembershipsbyteamModel = {
  MembershipsByTeamActiveParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    teamid: t.String(),
  }),
  MembershipsByTeamActiveResponse200: t.Array(MembershipSchema),
} as const

export type MembershipsbyteamModel = {
  [k in keyof typeof MembershipsbyteamModel]: UnwrapSchema<(typeof MembershipsbyteamModel)[k]>
}
