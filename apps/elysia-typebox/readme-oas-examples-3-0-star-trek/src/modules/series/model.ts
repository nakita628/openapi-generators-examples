import { t, type UnwrapSchema } from 'elysia'

export const SeriesModel = {
  getSeriesQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSeriesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSeriesSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Series title' })),
    abbreviation: t.Optional(t.String({ description: 'Series abbreviation' })),
    productionStartYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal year the series production started',
      }),
    ),
    productionStartYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal year the series production started',
      }),
    ),
    productionEndYearFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal year the series production ended',
      }),
    ),
    productionEndYearTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal year the series production ended',
      }),
    ),
    originalRunStartDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the series originally ran from' }),
    ),
    originalRunStartDateTo: t.Optional(
      t.Date({ description: 'Maximal date the series originally ran from' }),
    ),
    originalRunEndDateFrom: t.Optional(
      t.Date({ description: 'Minimal date the series originally ran to' }),
    ),
    originalRunEndDateTo: t.Optional(
      t.Date({ description: 'Maximal date the series originally ran to' }),
    ),
  }),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }
