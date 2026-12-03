import { t, type UnwrapSchema } from 'elysia'

export const AttributeUnassignSetJsonModel = {
  AttributeUnassignSetQuery: t.Object({ id: t.String(), attribute_set_id: t.String() }),
  AttributeUnassignSetResponse200: t.Object({
    result: t.Optional(t.Object({ unassigned: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeUnassignSetJsonModel = {
  [k in keyof typeof AttributeUnassignSetJsonModel]: UnwrapSchema<
    (typeof AttributeUnassignSetJsonModel)[k]
  >
}
