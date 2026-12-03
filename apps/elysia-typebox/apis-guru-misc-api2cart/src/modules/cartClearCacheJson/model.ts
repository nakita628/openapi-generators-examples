import { t, type UnwrapSchema } from 'elysia'

export const CartClearCacheJsonModel = {
  CartClearCacheQuery: t.Object({ cache_type: t.String() }),
  CartClearCacheResponse200: t.Object({
    result: t.Optional(t.Object({ cache_cleared: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartClearCacheJsonModel = {
  [k in keyof typeof CartClearCacheJsonModel]: UnwrapSchema<(typeof CartClearCacheJsonModel)[k]>
}
