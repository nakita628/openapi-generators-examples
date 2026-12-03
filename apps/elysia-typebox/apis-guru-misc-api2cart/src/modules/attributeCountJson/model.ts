import { t, type UnwrapSchema } from 'elysia'

export const AttributeCountJsonModel = {
  AttributeCountQuery: t.Object({
    type: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    lang_id: t.Optional(t.String()),
    visible: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
    system: t.Optional(t.Boolean()),
  }),
  AttributeCountResponse200: t.Object({
    result: t.Optional(
      t.Object({ attributes_count: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type AttributeCountJsonModel = {
  [k in keyof typeof AttributeCountJsonModel]: UnwrapSchema<(typeof AttributeCountJsonModel)[k]>
}
