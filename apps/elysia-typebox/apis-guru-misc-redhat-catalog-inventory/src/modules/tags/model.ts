import { t, type UnwrapSchema } from 'elysia'

export const TagsModel = {
  listTagsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    filter: t.Optional(t.ObjectString({})),
    sort_by: t.Optional(t.ObjectString({})),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
