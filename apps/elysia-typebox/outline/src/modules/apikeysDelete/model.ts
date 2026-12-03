import { t, type UnwrapSchema } from 'elysia'

export const ApikeysDeleteModel = {
  apiKeysDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the API key.' }),
  }),
  apiKeysDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  apiKeysDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type ApikeysDeleteModel = {
  [k in keyof typeof ApikeysDeleteModel]: UnwrapSchema<(typeof ApikeysDeleteModel)[k]>
}
