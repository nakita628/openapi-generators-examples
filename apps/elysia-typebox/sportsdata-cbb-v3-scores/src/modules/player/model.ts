import { t, type UnwrapSchema } from 'elysia'

export const PlayerModel = {
  PlayerDetailsByPlayerParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    playerid: t.String(),
  }),
} as const

export type PlayerModel = { [k in keyof typeof PlayerModel]: UnwrapSchema<(typeof PlayerModel)[k]> }
