import { t, type UnwrapSchema } from 'elysia'

export const ComicseriesModel = {
  getComicSeriesQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getComicSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postComicSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postComicSeriesSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Comic series title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the comic series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the comic series was published',
      }),
    ),
    numberOfIssuesFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of issues',
      }),
    ),
    numberOfIssuesTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of issues',
      }),
    ),
    stardateFrom: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of comic series stories' }),
    ),
    stardateTo: t.Optional(
      t.Numeric({ format: 'float', description: 'Starting stardate of comic series stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year of comic series stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year of comic series stories',
      }),
    ),
    miniseries: t.Optional(t.BooleanString({ description: 'Whether it should be a miniseries' })),
    photonovelSeries: t.Optional(
      t.BooleanString({ description: 'Whether it should be photonovel series' }),
    ),
  }),
} as const

export type ComicseriesModel = {
  [k in keyof typeof ComicseriesModel]: UnwrapSchema<(typeof ComicseriesModel)[k]>
}
