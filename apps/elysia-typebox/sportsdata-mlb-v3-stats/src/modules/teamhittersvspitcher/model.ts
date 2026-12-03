import { t, type UnwrapSchema } from 'elysia'
import { PlayerSeasonSchema } from '../../components/schemas'

export const TeamhittersvspitcherModel = {
  TeamHittingVsStartingPitcherParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    gameid: t.String(),
    team: t.String(),
  }),
  TeamHittingVsStartingPitcherResponse200: t.Array(PlayerSeasonSchema),
} as const

export type TeamhittersvspitcherModel = {
  [k in keyof typeof TeamhittersvspitcherModel]: UnwrapSchema<(typeof TeamhittersvspitcherModel)[k]>
}
