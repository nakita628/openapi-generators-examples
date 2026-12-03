import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbyseasonModel = {
  PlayerGameLogsBySeasonParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: undefined }),
    season: t.String(),
    playerid: t.String(),
    numberofgames: t.String(),
  }),
  PlayerGameLogsBySeasonResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbyseasonModel = {
  [k in keyof typeof PlayergamestatsbyseasonModel]: UnwrapSchema<
    (typeof PlayergamestatsbyseasonModel)[k]
  >
}
