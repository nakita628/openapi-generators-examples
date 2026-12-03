import { t, type UnwrapSchema } from 'elysia'
import { StoreAttributeGroupSchema } from '../../components/schemas'

export const AttributeAttributesetListJsonModel = {
  AttributeAttributesetListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'id,name' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  AttributeAttributesetListResponse200: t.Object({
    result: t.Optional(t.Array(StoreAttributeGroupSchema)),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeAttributesetListJsonModel = {
  [k in keyof typeof AttributeAttributesetListJsonModel]: UnwrapSchema<
    (typeof AttributeAttributesetListJsonModel)[k]
  >
}
