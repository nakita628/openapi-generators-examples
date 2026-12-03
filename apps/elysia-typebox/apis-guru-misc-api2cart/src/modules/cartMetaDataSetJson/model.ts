import { t, type UnwrapSchema } from 'elysia'

export const CartMetaDataSetJsonModel = {
  CartMetaDataSetQuery: t.Object({
    entity_id: t.String(),
    entity: t.Optional(t.String({ default: 'product' })),
    store_id: t.Optional(t.String()),
    key: t.String(),
    value: t.String(),
    namespace: t.String(),
  }),
  CartMetaDataSetResponse200: t.Object({
    result: t.Optional(t.Object({ id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartMetaDataSetJsonModel = {
  [k in keyof typeof CartMetaDataSetJsonModel]: UnwrapSchema<(typeof CartMetaDataSetJsonModel)[k]>
}
