import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbyplayerModel = {
  ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalariesParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
    playerid: t.String(),
  }),
  ProjectedPlayerGameStatsByPlayerWInjuriesDfsSalariesResponse200: t.Array(
    PlayerGameProjectionSchema,
  ),
} as const

export type PlayergameprojectionstatsbyplayerModel = {
  [k in keyof typeof PlayergameprojectionstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyplayerModel)[k]
  >
}
