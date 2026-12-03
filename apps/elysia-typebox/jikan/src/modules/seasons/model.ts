import { t, type UnwrapSchema } from 'elysia'

export const SeasonsModel = {
  getSeasonNowQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['tv', 'movie', 'ova', 'special', 'ona', 'music'], { default: undefined }),
    ),
    sfw: t.Optional(t.Boolean()),
    unapproved: t.Optional(t.Boolean()),
    continuing: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSeasonParams: t.Object({ year: t.Integer({ maximum: 9007199254740991 }), season: t.String() }),
  getSeasonQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['tv', 'movie', 'ova', 'special', 'ona', 'music'], { default: undefined }),
    ),
    sfw: t.Optional(t.Boolean()),
    unapproved: t.Optional(t.Boolean()),
    continuing: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSeasonUpcomingQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['tv', 'movie', 'ova', 'special', 'ona', 'music'], { default: undefined }),
    ),
    sfw: t.Optional(t.Boolean()),
    unapproved: t.Optional(t.Boolean()),
    continuing: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type SeasonsModel = {
  [k in keyof typeof SeasonsModel]: UnwrapSchema<(typeof SeasonsModel)[k]>
}
