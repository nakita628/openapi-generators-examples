import { t, type UnwrapSchema } from 'elysia'

export const PlayerModel = {
  PlayerParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    playerid: t.String(),
  }),
} as const

export type PlayerModel = { [k in keyof typeof PlayerModel]: UnwrapSchema<(typeof PlayerModel)[k]> }
