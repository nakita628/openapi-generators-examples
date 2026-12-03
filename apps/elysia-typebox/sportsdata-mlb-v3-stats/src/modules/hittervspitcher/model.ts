import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const HittervspitcherModel = {
  BatterVsPitcherStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    hitterid: t.String(),
    pitcherid: t.String(),
  }),
  BatterVsPitcherStatsResponse200: t.Array(PlayerSeasonSchema),
} as const

export type HittervspitcherModel = {
  [k in keyof typeof HittervspitcherModel]: UnwrapSchema<(typeof HittervspitcherModel)[k]>
}
