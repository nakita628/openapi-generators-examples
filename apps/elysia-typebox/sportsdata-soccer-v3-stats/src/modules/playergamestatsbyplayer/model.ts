import { t, type UnwrapSchema } from 'elysia'
import { PlayerGameSchema } from '../../components/schemas'

export const PlayergamestatsbyplayerModel = {
  PlayerGameStatsByPlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    date: t.String(),
    playerid: t.String(),
  }),
  PlayerGameStatsByPlayerResponse200: t.Array(PlayerGameSchema),
} as const

export type PlayergamestatsbyplayerModel = {
  [k in keyof typeof PlayergamestatsbyplayerModel]: UnwrapSchema<
    (typeof PlayergamestatsbyplayerModel)[k]
  >
}
