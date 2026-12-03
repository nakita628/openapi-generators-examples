import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getCurrentUserResponse200: t.Object({
    id: t.String(),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    email: t.Optional(t.Union([t.String(), t.Null()])),
    image: t.Optional(t.Union([t.String(), t.Null()])),
    localUser: t.Boolean(),
  }),
  getCurrentUserStatsResponse200: t.Object({
    numBookmarks: t.Number(),
    numFavorites: t.Number(),
    numArchived: t.Number(),
    numTags: t.Number(),
    numLists: t.Number(),
    numHighlights: t.Number(),
    bookmarksByType: t.Object({ link: t.Number(), text: t.Number(), asset: t.Number() }),
    topDomains: t.Array(t.Object({ domain: t.String(), count: t.Number() }), { maxItems: 10 }),
    totalAssetSize: t.Number(),
    assetsByType: t.Array(t.Object({ type: t.String(), count: t.Number(), totalSize: t.Number() })),
    bookmarkingActivity: t.Object({
      thisWeek: t.Number(),
      thisMonth: t.Number(),
      thisYear: t.Number(),
      byHour: t.Array(t.Object({ hour: t.Number(), count: t.Number() })),
      byDayOfWeek: t.Array(t.Object({ day: t.Number(), count: t.Number() })),
    }),
    tagUsage: t.Array(t.Object({ name: t.String(), count: t.Number() }), { maxItems: 10 }),
    bookmarksBySource: t.Array(
      t.Object({
        source: t.Union([
          t.Union([
            t.Literal('api'),
            t.Literal('web'),
            t.Literal('cli'),
            t.Literal('mobile'),
            t.Literal('extension'),
            t.Literal('singlefile'),
            t.Literal('rss'),
            t.Literal('import'),
            t.Null(),
          ]),
          t.Null(),
        ]),
        count: t.Number(),
      }),
    ),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
