import { t, type UnwrapSchema } from 'elysia'
import { StoreAttributeSchema } from '../../components/schemas'

export const AttributeInfoJsonModel = {
  AttributeInfoQuery: t.Object({
    id: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'force_all' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  AttributeInfoResponse200: t.Object({
    result: t.Optional(StoreAttributeSchema),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeInfoJsonModel = {
  [k in keyof typeof AttributeInfoJsonModel]: UnwrapSchema<(typeof AttributeInfoJsonModel)[k]>
}
