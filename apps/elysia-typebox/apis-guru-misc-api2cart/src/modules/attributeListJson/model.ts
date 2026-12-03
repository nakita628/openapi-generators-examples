import { t, type UnwrapSchema } from 'elysia'

export const AttributeListJsonModel = {
  AttributeListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    type: t.Optional(t.String()),
    attribute_ids: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,name,code,type' })),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
    visible: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
    system: t.Optional(t.Boolean()),
  }),
} as const

export type AttributeListJsonModel = {
  [k in keyof typeof AttributeListJsonModel]: UnwrapSchema<(typeof AttributeListJsonModel)[k]>
}
