import { t, type UnwrapSchema } from 'elysia'

export const MovieModel = {
  getMovieQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getMovieSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postMovieSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postMovieSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Movie title' })),
    stardateFrom: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of movie story' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Ending stardate of movie story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of movie story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of movie story',
      }),
    ),
    usReleaseDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the movie was first released in the United States' }),
    ),
    usReleaseDateTo: t.Optional(
      t.Date({ description: 'Maximal date the movie was first released in the United States' }),
    ),
  }),
} as const

export type MovieModel = { [k in keyof typeof MovieModel]: UnwrapSchema<(typeof MovieModel)[k]> }
