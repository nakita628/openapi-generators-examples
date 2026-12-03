import { t, type UnwrapSchema } from 'elysia'

export const GamesModel = {
  getTopGamesQuery: t.Object({
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getGamesQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    name: t.Optional(t.Array(t.String())),
    igdb_id: t.Optional(t.Array(t.String())),
  }),
} as const

export type GamesModel = { [k in keyof typeof GamesModel]: UnwrapSchema<(typeof GamesModel)[k]> }
