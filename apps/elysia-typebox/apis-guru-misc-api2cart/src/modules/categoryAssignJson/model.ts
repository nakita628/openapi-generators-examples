import { t, type UnwrapSchema } from 'elysia'

export const CategoryAssignJsonModel = {
  CategoryAssignQuery: t.Object({
    product_id: t.String(),
    category_id: t.String(),
    store_id: t.Optional(t.String()),
  }),
  CategoryAssignResponse200: t.Object({
    result: t.Optional(t.Object({})),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CategoryAssignJsonModel = {
  [k in keyof typeof CategoryAssignJsonModel]: UnwrapSchema<(typeof CategoryAssignJsonModel)[k]>
}
