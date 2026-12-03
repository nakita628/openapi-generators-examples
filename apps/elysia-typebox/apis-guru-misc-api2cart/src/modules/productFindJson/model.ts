import { t, type UnwrapSchema } from 'elysia'

export const ProductFindJsonModel = {
  ProductFindQuery: t.Object({
    find_value: t.String(),
    find_where: t.Optional(t.String({ default: 'name' })),
    find_params: t.Optional(t.String({ default: 'whole_words' })),
    find_what: t.Optional(t.String({ default: 'product' })),
    lang_id: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
  }),
  ProductFindResponse200: t.Object({
    result: t.Optional(
      t.Object({
        product: t.Optional(
          t.Array(
            t.Object({
              description: t.Optional(t.String()),
              id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              price: t.Optional(t.Number()),
            }),
          ),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductFindJsonModel = {
  [k in keyof typeof ProductFindJsonModel]: UnwrapSchema<(typeof ProductFindJsonModel)[k]>
}
