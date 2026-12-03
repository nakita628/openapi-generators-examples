import { t, type UnwrapSchema } from 'elysia'

export const AttributeAssignGroupJsonModel = {
  AttributeAssignGroupQuery: t.Object({
    id: t.String(),
    group_id: t.String(),
    attribute_set_id: t.Optional(t.String()),
  }),
  AttributeAssignGroupResponse200: t.Object({
    result: t.Optional(t.Object({ assigned: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeAssignGroupJsonModel = {
  [k in keyof typeof AttributeAssignGroupJsonModel]: UnwrapSchema<
    (typeof AttributeAssignGroupJsonModel)[k]
  >
}
