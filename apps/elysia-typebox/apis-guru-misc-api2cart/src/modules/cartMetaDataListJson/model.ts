import { t, type UnwrapSchema } from 'elysia'

export const CartMetaDataListJsonModel = {
  CartMetaDataListQuery: t.Object({
    entity_id: t.String(),
    entity: t.Optional(t.String({ default: 'product' })),
    store_id: t.Optional(t.String()),
    key: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    page_cursor: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'key,value' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type CartMetaDataListJsonModel = {
  [k in keyof typeof CartMetaDataListJsonModel]: UnwrapSchema<(typeof CartMetaDataListJsonModel)[k]>
}
