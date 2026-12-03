import { t, type UnwrapSchema } from 'elysia'

export const TagsJsonModel = {
  listTagsResponse200: t.Object({
    extras: t.Optional(t.Object({ categories: t.Optional(t.Array(t.Unknown())) })),
    tags: t.Optional(
      t.Array(
        t.Object({
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          id: t.Optional(t.String()),
          pm_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          target_tag: t.Optional(t.Union([t.String(), t.Null()])),
          text: t.Optional(t.String()),
        }),
      ),
    ),
  }),
} as const

export type TagsJsonModel = {
  [k in keyof typeof TagsJsonModel]: UnwrapSchema<(typeof TagsJsonModel)[k]>
}
