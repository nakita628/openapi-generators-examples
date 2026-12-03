import { t, type UnwrapSchema } from 'elysia'

export const AttributeUpdateJsonModel = {
  AttributeUpdateQuery: t.Object({
    id: t.String(),
    name: t.String(),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
  }),
  AttributeUpdateResponse200: t.Object({
    result: t.Optional(t.Object({ updated: t.Optional(t.Boolean()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeUpdateJsonModel = {
  [k in keyof typeof AttributeUpdateJsonModel]: UnwrapSchema<(typeof AttributeUpdateJsonModel)[k]>
}
