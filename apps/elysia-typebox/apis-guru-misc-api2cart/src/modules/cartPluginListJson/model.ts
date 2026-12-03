import { t, type UnwrapSchema } from 'elysia'
import { PluginListSchema } from '../../components/schemas'

export const CartPluginListJsonModel = {
  CartPluginListQuery: t.Object({
    store_key: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  CartPluginListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        all_plugins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        plugins: t.Optional(t.Array(PluginListSchema)),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartPluginListJsonModel = {
  [k in keyof typeof CartPluginListJsonModel]: UnwrapSchema<(typeof CartPluginListJsonModel)[k]>
}
