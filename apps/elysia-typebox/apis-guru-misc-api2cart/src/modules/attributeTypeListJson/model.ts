import { t, type UnwrapSchema } from 'elysia'

export const AttributeTypeListJsonModel = {
  AttributeTypeListResponse200: t.Object({
    result: t.Optional(t.Object({ attribute_type: t.Optional(t.Array(t.String())) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeTypeListJsonModel = {
  [k in keyof typeof AttributeTypeListJsonModel]: UnwrapSchema<
    (typeof AttributeTypeListJsonModel)[k]
  >
}
