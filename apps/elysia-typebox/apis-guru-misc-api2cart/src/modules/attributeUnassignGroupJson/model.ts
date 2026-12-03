import { t, type UnwrapSchema } from 'elysia'

export const AttributeUnassignGroupJsonModel = {
  AttributeUnassignGroupQuery: t.Object({ id: t.String(), group_id: t.String() }),
  AttributeUnassignGroupResponse200: t.Object({
    result: t.Optional(t.Object({ unassigned: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeUnassignGroupJsonModel = {
  [k in keyof typeof AttributeUnassignGroupJsonModel]: UnwrapSchema<
    (typeof AttributeUnassignGroupJsonModel)[k]
  >
}
