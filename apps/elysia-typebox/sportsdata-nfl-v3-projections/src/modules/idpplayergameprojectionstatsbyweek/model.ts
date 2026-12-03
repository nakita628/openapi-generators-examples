import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const IdpplayergameprojectionstatsbyweekModel = {
  IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    season: t.String(),
    week: t.String(),
  }),
  IdpProjectedPlayerGameStatsByWeekWInjuriesLineupsDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type IdpplayergameprojectionstatsbyweekModel = {
  [k in keyof typeof IdpplayergameprojectionstatsbyweekModel]: UnwrapSchema<
    (typeof IdpplayergameprojectionstatsbyweekModel)[k]
  >
}
