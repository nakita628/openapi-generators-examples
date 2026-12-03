import { t, type UnwrapSchema } from 'elysia'

export const CategoryUnassignJsonModel = {
  CategoryUnassignQuery: t.Object({
    category_id: t.String(),
    product_id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  CategoryUnassignResponse200: t.Object({
    result: t.Optional(t.Object({})),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryUnassignJsonModel = {
  [k in keyof typeof CategoryUnassignJsonModel]: UnwrapSchema<(typeof CategoryUnassignJsonModel)[k]>
}
