import { t, type UnwrapSchema } from 'elysia'

export const TagsModel = {
  getTagsQuery: t.Object({ 'page[size]': t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
