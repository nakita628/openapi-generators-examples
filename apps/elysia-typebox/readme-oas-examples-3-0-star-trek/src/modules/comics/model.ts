import { t, type UnwrapSchema } from 'elysia'

export const ComicsModel = {
  getComicsQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getComicsSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postComicsSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postComicsSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Comics title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the comics was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the comics was published',
      }),
    ),
    numberOfPagesFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of pages',
      }),
    ),
    numberOfPagesTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of pages',
      }),
    ),
    stardateFrom: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of comics story' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Ending stardate of comics story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of comics story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of comics story',
      }),
    ),
    photonovel: t.Optional(t.BooleanString({ description: 'Whether it should be a photonovel' })),
    adaptation: t.Optional(
      t.BooleanString({
        description: 'Whether it should be an adaptation of an episode or a movie',
      }),
    ),
  }),
} as const

export type ComicsModel = { [k in keyof typeof ComicsModel]: UnwrapSchema<(typeof ComicsModel)[k]> }
