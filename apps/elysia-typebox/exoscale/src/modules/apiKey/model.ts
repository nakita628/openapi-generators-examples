import { t, type UnwrapSchema } from 'elysia'
import { IamApiKeySchema } from '../../components/schemas'

export const ApiKeyModel = {
  listApiKeysResponse200: t.Object({ 'api-keys': t.Optional(t.Array(IamApiKeySchema)) }),
  createApiKeyBody: t.Object({
    'role-id': t.String({ format: 'uuid', description: 'IAM API Key Role ID' }),
    name: t.String({ minLength: 1, maxLength: 255, description: 'IAM API Key Name' }),
  }),
  getApiKeyParams: t.Object({ id: t.String() }),
  deleteApiKeyParams: t.Object({ id: t.String() }),
} as const

export type ApiKeyModel = { [k in keyof typeof ApiKeyModel]: UnwrapSchema<(typeof ApiKeyModel)[k]> }
