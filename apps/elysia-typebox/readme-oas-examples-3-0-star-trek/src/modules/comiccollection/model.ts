import { t, type UnwrapSchema } from 'elysia'

export const ComiccollectionModel = {
  getComicCollectionQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getComicCollectionSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postComicCollectionSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postComicCollectionSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Comic collection title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the comic collection was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the comic collection was published',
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
      t.Numeric({ format: 'float', description: 'Starting stardate of comic collection stories' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Ending stardate of comic collections stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of comic collection stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of comic collections stories',
      }),
    ),
    photonovel: t.Optional(
      t.BooleanString({ description: 'Whether it should be an photonovel collection' }),
    ),
  }),
} as const

export type ComiccollectionModel = {
  [k in keyof typeof ComiccollectionModel]: UnwrapSchema<(typeof ComiccollectionModel)[k]>
}
