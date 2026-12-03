import { t, type UnwrapSchema } from 'elysia'

export const RecentBuildsModel = {
  getRecentBuildsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 100, default: 30 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type RecentBuildsModel = {
  [k in keyof typeof RecentBuildsModel]: UnwrapSchema<(typeof RecentBuildsModel)[k]>
}
