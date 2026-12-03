import { t, type UnwrapSchema } from 'elysia'

export const MagazineseriesModel = {
  getMagazineSeriesQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getMagazineSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postMagazineSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postMagazineSeriesSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Magazine series title' })),
    publishedYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Starting year the magazine series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Ending year the magazine series was published',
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
  }),
} as const

export type MagazineseriesModel = {
  [k in keyof typeof MagazineseriesModel]: UnwrapSchema<(typeof MagazineseriesModel)[k]>
}
