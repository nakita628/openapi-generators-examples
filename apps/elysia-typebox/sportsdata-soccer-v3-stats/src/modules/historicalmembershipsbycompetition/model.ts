import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const HistoricalmembershipsbycompetitionModel = {
  MembershipsByCompetitionHistoricalParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
  }),
  MembershipsByCompetitionHistoricalResponse200: t.Array(MembershipSchema),
} as const

export type HistoricalmembershipsbycompetitionModel = {
  [k in keyof typeof HistoricalmembershipsbycompetitionModel]: UnwrapSchema<
    (typeof HistoricalmembershipsbycompetitionModel)[k]
  >
}
