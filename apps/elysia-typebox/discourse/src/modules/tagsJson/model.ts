import { t, type UnwrapSchema } from 'elysia'

export const TagsJsonModel = {
  listTagsResponse200: t.Object({
    tags: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          text: t.Optional(t.String()),
          name: t.Optional(t.String()),
          count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          pm_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          target_tag: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
    extras: t.Optional(t.Object({ categories: t.Optional(t.Array(t.Unknown())) })),
  }),
} as const

export type TagsJsonModel = {
  [k in keyof typeof TagsJsonModel]: UnwrapSchema<(typeof TagsJsonModel)[k]>
}
