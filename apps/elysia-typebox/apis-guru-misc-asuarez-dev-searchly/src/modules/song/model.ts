import { t, type UnwrapSchema } from 'elysia'

export const SongModel = {
  srcSearchlyApiV1ControllersSongSearchQuery: t.Object({ query: t.String() }),
} as const

export type SongModel = { [k in keyof typeof SongModel]: UnwrapSchema<(typeof SongModel)[k]> }
