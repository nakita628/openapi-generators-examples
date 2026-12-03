import { t, type UnwrapSchema } from 'elysia'
import { ApiKeyListSchema } from '../../components/schemas'

export const ApiKeysModel = {
  listApiKeysHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  listApiKeysResponse200: t.Array(ApiKeyListSchema),
  createApiKeyHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getCurrentApiKeyHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getApiKeyParams: t.Object({ userId: t.String() }),
  getApiKeyHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteApiKeyParams: t.Object({ userId: t.String() }),
  deleteApiKeyHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deleteApiKeyForUserParams: t.Object({ userId: t.String(), name: t.String() }),
  deleteApiKeyForUserHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
