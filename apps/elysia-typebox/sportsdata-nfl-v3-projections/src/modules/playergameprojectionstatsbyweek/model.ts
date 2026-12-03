import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbyweekModel = {
  ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  ProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type PlayergameprojectionstatsbyweekModel = {
  [k in keyof typeof PlayergameprojectionstatsbyweekModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyweekModel)[k]
  >
}
