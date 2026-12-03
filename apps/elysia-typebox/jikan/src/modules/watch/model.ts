import { t, type UnwrapSchema } from 'elysia'

export const WatchModel = {
  getWatchRecentPromosQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type WatchModel = { [k in keyof typeof WatchModel]: UnwrapSchema<(typeof WatchModel)[k]> }
