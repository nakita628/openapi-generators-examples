import { t, type UnwrapSchema } from 'elysia'

export const CartConfigJsonModel = {
  CartConfigQuery: t.Object({
    params: t.Optional(t.String({ default: 'store_name,store_url,db_prefix' })),
    exclude: t.Optional(t.String()),
  }),
  CartConfigResponse200: t.Object({
    result: t.Optional(
      t.Object({
        db_prefix: t.Optional(t.String()),
        store_name: t.Optional(t.String()),
        store_url: t.Optional(t.String()),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartConfigJsonModel = {
  [k in keyof typeof CartConfigJsonModel]: UnwrapSchema<(typeof CartConfigJsonModel)[k]>
}
