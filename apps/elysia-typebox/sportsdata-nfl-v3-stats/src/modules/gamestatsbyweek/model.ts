import { t, type UnwrapSchema } from 'elysia'
import { GameSchema } from '../../components/schemas'

export const GamestatsbyweekModel = {
  GameStatsByWeekDeprecatedUseTeamGameStatsInsteadParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  GameStatsByWeekDeprecatedUseTeamGameStatsInsteadResponse200: t.Array(GameSchema),
} as const

export type GamestatsbyweekModel = {
  [k in keyof typeof GamestatsbyweekModel]: UnwrapSchema<(typeof GamestatsbyweekModel)[k]>
}
