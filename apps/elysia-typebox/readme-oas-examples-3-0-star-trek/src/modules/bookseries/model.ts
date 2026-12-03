import { t, type UnwrapSchema } from 'elysia'

export const BookseriesModel = {
  getBookSeriesQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getBookSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postBookSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postBookSeriesSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Book series title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the book series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the book series was published',
      }),
    ),
    numberOfBooksFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of books',
      }),
    ),
    numberOfBooksTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of books',
      }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of book series stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of book series stories',
      }),
    ),
    miniseries: t.Optional(t.BooleanString({ description: 'Whether it should be a miniseries' })),
    eBookSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should be an e-book series' }),
    ),
  }),
} as const

export type BookseriesModel = {
  [k in keyof typeof BookseriesModel]: UnwrapSchema<(typeof BookseriesModel)[k]>
}
