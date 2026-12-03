import { t, type UnwrapSchema } from 'elysia'

export const GenresModel = {
  GetGenresParams: t.Object({ type: t.UnionEnum(['movies', 'shows'], { default: undefined }) }),
  GetGenresHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type GenresModel = { [k in keyof typeof GenresModel]: UnwrapSchema<(typeof GenresModel)[k]> }
