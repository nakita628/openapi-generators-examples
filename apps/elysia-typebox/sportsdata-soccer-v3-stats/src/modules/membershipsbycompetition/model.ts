import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema } from '../../components/schemas'

export const MembershipsbycompetitionModel = {
  MembershipsByCompetitionActiveParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    competition: t.String(),
  }),
  MembershipsByCompetitionActiveResponse200: t.Array(MembershipSchema),
} as const

export type MembershipsbycompetitionModel = {
  [k in keyof typeof MembershipsbycompetitionModel]: UnwrapSchema<
    (typeof MembershipsbycompetitionModel)[k]
  >
}
