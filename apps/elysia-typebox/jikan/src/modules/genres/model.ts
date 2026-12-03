import { t, type UnwrapSchema } from 'elysia'

export const GenresModel = {
  getAnimeGenresQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['genres', 'explicit_genres', 'themes', 'demographics'], {
        description: 'Filter genres by type',
        default: undefined,
      }),
    ),
  }),
  getMangaGenresQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['genres', 'explicit_genres', 'themes', 'demographics'], {
        description: 'Filter genres by type',
        default: undefined,
      }),
    ),
  }),
} as const

export type GenresModel = { [k in keyof typeof GenresModel]: UnwrapSchema<(typeof GenresModel)[k]> }
