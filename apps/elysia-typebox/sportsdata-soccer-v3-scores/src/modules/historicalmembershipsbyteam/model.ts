import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const HistoricalmembershipsbyteamModel = {
  MembershipsByTeamHistoricalParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    teamid: t.String(),
  }),
  MembershipsByTeamHistoricalResponse200: t.Array(MembershipSchema),
} as const

export type HistoricalmembershipsbyteamModel = {
  [k in keyof typeof HistoricalmembershipsbyteamModel]: UnwrapSchema<
    (typeof HistoricalmembershipsbyteamModel)[k]
  >
}
