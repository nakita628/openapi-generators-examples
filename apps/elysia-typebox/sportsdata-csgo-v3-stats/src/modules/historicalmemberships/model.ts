import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const HistoricalmembershipsModel = {
  MembershipsHistoricalParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
  }),
  MembershipsHistoricalResponse200: t.Array(MembershipSchema),
} as const

export type HistoricalmembershipsModel = {
  [k in keyof typeof HistoricalmembershipsModel]: UnwrapSchema<
    (typeof HistoricalmembershipsModel)[k]
  >
}
