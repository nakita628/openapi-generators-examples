import { t, type UnwrapSchema } from 'elysia'

export const ChangelogsModel = {
  getChangelogsQuery: t.Object({
    perPage: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  getChangelogParams: t.Object({ slug: t.String() }),
  updateChangelogParams: t.Object({ slug: t.String() }),
  deleteChangelogParams: t.Object({ slug: t.String() }),
} as const

export type ChangelogsModel = {
  [k in keyof typeof ChangelogsModel]: UnwrapSchema<(typeof ChangelogsModel)[k]>
}
