import { t, type UnwrapSchema } from 'elysia'

export const CategoryImageDeleteJsonModel = {
  CategoryImageDeleteQuery: t.Object({
    category_id: t.String(),
    image_id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  CategoryImageDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryImageDeleteJsonModel = {
  [k in keyof typeof CategoryImageDeleteJsonModel]: UnwrapSchema<
    (typeof CategoryImageDeleteJsonModel)[k]
  >
}
