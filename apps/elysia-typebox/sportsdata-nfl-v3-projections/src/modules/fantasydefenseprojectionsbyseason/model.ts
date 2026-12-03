import { t, type UnwrapSchema } from 'elysia'
import { FantasyDefenseSeasonProjectionSchema } from '../../components/schemas'

export const FantasydefenseprojectionsbyseasonModel = {
  ProjectedFantasyDefenseSeasonStatsWAdpParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  ProjectedFantasyDefenseSeasonStatsWAdpResponse200: t.Array(FantasyDefenseSeasonProjectionSchema),
} as const

export type FantasydefenseprojectionsbyseasonModel = {
  [k in keyof typeof FantasydefenseprojectionsbyseasonModel]: UnwrapSchema<
    (typeof FantasydefenseprojectionsbyseasonModel)[k]
  >
}
