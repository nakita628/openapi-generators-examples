import { t, type UnwrapSchema } from 'elysia'

export const GenresModel = {
  getGenresMovieQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getGenresMovieResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Number({ example: 10751 })),
      name: t.Optional(t.String({ example: 'Family' })),
    }),
  ),
  getGenresTvQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getGenresTvResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Number({ example: 18 })),
      name: t.Optional(t.String({ example: 'Drama' })),
    }),
  ),
} as const

export type GenresModel = { [k in keyof typeof GenresModel]: UnwrapSchema<(typeof GenresModel)[k]> }
