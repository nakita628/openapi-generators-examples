import { t, type UnwrapSchema } from 'elysia'

export const ComicstripModel = {
  getComicStripQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getComicStripSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postComicStripSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postComicStripSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Comic strip title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the comic strip was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the comic strip was published',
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
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of comic strip story',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of comic strip story',
      }),
    ),
  }),
} as const

export type ComicstripModel = {
  [k in keyof typeof ComicstripModel]: UnwrapSchema<(typeof ComicstripModel)[k]>
}
