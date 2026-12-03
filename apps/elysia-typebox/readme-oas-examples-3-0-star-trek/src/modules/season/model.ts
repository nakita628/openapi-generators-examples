import { t, type UnwrapSchema } from 'elysia'

export const SeasonModel = {
  getSeasonQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSeasonSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSeasonSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSeasonSearchBody: t.Object({
    title: t.Optional(t.String({ description: 'Season title' })),
    seasonNumberFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal season number',
      }),
    ),
    seasonNumberTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal season number',
      }),
    ),
    numberOfEpisodesFrom: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimal number of episodes in season',
      }),
    ),
    numberOfEpisodesTo: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximal number of episodes in season',
      }),
    ),
  }),
} as const

export type SeasonModel = { [k in keyof typeof SeasonModel]: UnwrapSchema<(typeof SeasonModel)[k]> }
