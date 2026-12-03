import { t, type UnwrapSchema } from 'elysia'

export const AttributeDeleteJsonModel = {
  AttributeDeleteQuery: t.Object({ store_id: t.Optional(t.String()), id: t.String() }),
  AttributeDeleteResponse200: t.Object({
    result: t.Optional(t.Object({ deleted: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeDeleteJsonModel = {
  [k in keyof typeof AttributeDeleteJsonModel]: UnwrapSchema<(typeof AttributeDeleteJsonModel)[k]>
}
