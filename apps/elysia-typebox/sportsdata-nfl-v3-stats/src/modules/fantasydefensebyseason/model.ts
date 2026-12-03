import { t, type UnwrapSchema } from 'elysia'
import { FantasyDefenseSeasonSchema } from '../../components/schemas'

export const FantasydefensebyseasonModel = {
  FantasyDefenseSeasonStatsParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  FantasyDefenseSeasonStatsResponse200: t.Array(FantasyDefenseSeasonSchema),
} as const

export type FantasydefensebyseasonModel = {
  [k in keyof typeof FantasydefensebyseasonModel]: UnwrapSchema<
    (typeof FantasydefensebyseasonModel)[k]
  >
}
