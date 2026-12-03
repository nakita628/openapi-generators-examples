import { t, type UnwrapSchema } from 'elysia'
import { PlayerInfoSchema } from '../../components/schemas'

export const ProbowlersModel = {
  ProBowlersParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ProBowlersResponse200: t.Array(PlayerInfoSchema),
} as const

export type ProbowlersModel = {
  [k in keyof typeof ProbowlersModel]: UnwrapSchema<(typeof ProbowlersModel)[k]>
}
