import { t, type UnwrapSchema } from 'elysia'

export const EtagModel = {
  getEtagByEtagParams: t.Object({ etag: t.String() }),
  getEtagByEtagHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    'if-match': t.Optional(t.String()),
  }),
} as const

export type EtagModel = { [k in keyof typeof EtagModel]: UnwrapSchema<(typeof EtagModel)[k]> }
