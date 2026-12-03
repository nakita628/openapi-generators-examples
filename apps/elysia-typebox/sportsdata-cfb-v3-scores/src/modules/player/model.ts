import { t, type UnwrapSchema } from 'elysia'
import { PlayerSchema } from '../../components/schemas'

export const PlayerModel = {
  PlayerDetailsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: undefined }),
    playerid: t.String(),
  }),
  PlayerDetailsByPlayerResponse200: t.Array(PlayerSchema),
} as const

export type PlayerModel = { [k in keyof typeof PlayerModel]: UnwrapSchema<(typeof PlayerModel)[k]> }
