import { t, type UnwrapSchema } from 'elysia'

export const CategoryImageAddJsonModel = {
  CategoryImageAddQuery: t.Object({
    category_id: t.String(),
    image_name: t.String(),
    url: t.String(),
    label: t.Optional(t.String()),
    mime: t.Optional(t.String()),
    type: t.UnionEnum(['base', 'thumbnail'], { default: undefined }),
    position: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    store_id: t.Optional(t.String()),
  }),
  CategoryImageAddResponse200: t.Object({
    result: t.Optional(t.Object({ image_path: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryImageAddJsonModel = {
  [k in keyof typeof CategoryImageAddJsonModel]: UnwrapSchema<(typeof CategoryImageAddJsonModel)[k]>
}
