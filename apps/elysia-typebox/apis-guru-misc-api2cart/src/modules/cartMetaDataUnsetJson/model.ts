import { t, type UnwrapSchema } from 'elysia'

export const CartMetaDataUnsetJsonModel = {
  CartMetaDataUnsetQuery: t.Object({
    entity_id: t.String(),
    entity: t.Optional(t.String({ default: 'product' })),
    store_id: t.Optional(t.String()),
    key: t.String(),
    id: t.String(),
  }),
  CartMetaDataUnsetResponse200: t.Object({
    result: t.Optional(t.Object({ status: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartMetaDataUnsetJsonModel = {
  [k in keyof typeof CartMetaDataUnsetJsonModel]: UnwrapSchema<
    (typeof CartMetaDataUnsetJsonModel)[k]
  >
}
