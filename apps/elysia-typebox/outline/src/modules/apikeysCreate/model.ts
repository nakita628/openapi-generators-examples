import { t, type UnwrapSchema } from 'elysia'
import { ApiKeySchema } from '../../components/schemas'

export const ApikeysCreateModel = {
  apiKeysCreateBody: t.Object({
    name: t.String({ maxLength: 255, description: 'A name to identify the API key.' }),
    expiresAt: t.Optional(
      t.Date({ description: 'An optional date and time when the key should expire.' }),
    ),
    scope: t.Optional(
      t.Array(t.String(), {
        description: 'An optional list of scopes to restrict which endpoints the key can access.',
      }),
    ),
  }),
  apiKeysCreateResponse200: t.Object({ data: t.Optional(ApiKeySchema) }),
  apiKeysCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type ApikeysCreateModel = {
  [k in keyof typeof ApikeysCreateModel]: UnwrapSchema<(typeof ApikeysCreateModel)[k]>
}
