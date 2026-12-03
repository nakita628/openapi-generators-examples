import { t, type UnwrapSchema } from 'elysia'

export const ApiKeyModel = {
  accountApiKeyListQuery: t.Object({ account_id: t.Optional(t.String()) }),
  accountApiKeyCreateQuery: t.Object({ account_id: t.Optional(t.String()) }),
  accountApiKeyGetParams: t.Object({
    api_key_id: t.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
  }),
  accountApiKeyGetQuery: t.Object({ account_id: t.Optional(t.String()) }),
  accountApiKeyUpdateParams: t.Object({
    api_key_id: t.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
  }),
  accountApiKeyUpdateQuery: t.Object({ account_id: t.Optional(t.String()) }),
  accountApiKeyDeleteParams: t.Object({
    api_key_id: t.String({ pattern: '^[0-9a-fA-F]{40}$', minLength: 40, maxLength: 40 }),
  }),
  accountApiKeyDeleteQuery: t.Object({ account_id: t.Optional(t.String()) }),
} as const

export type ApiKeyModel = { [k in keyof typeof ApiKeyModel]: UnwrapSchema<(typeof ApiKeyModel)[k]> }
