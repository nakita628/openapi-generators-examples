import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameProjectionSchema } from '../../components/schemas'

export const PlayergameprojectionstatsbyplayerModel = {
  ProjectedPlayerGameStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
    playerid: t.String(),
  }),
  ProjectedPlayerGameStatsByPlayerResponse200: t.Array(PlayerGameProjectionSchema),
} as const

export type PlayergameprojectionstatsbyplayerModel = {
  [k in keyof typeof PlayergameprojectionstatsbyplayerModel]: UnwrapSchema<
    (typeof PlayergameprojectionstatsbyplayerModel)[k]
  >
}
