import { t, type UnwrapSchema } from 'elysia'

export const TagsModel = {
  getAllStreamTagsQuery: t.Object({
    tag_id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
