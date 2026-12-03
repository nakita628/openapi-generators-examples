import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const GamestatsModel = {
  GameStatsBySeasonDeprecatedUseTeamGameStatsInsteadParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
  }),
  GameStatsBySeasonDeprecatedUseTeamGameStatsInsteadResponse200: t.Array(GameSchema),
} as const

export type GamestatsModel = {
  [k in keyof typeof GamestatsModel]: UnwrapSchema<(typeof GamestatsModel)[k]>
}
