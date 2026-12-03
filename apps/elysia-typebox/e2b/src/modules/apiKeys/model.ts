import { t, type UnwrapSchema } from 'elysia'
import { TeamAPIKeySchema } from '../../components/schemas'

export const ApiKeysModel = {
  getApiKeysResponse200: t.Array(TeamAPIKeySchema),
  deleteApiKeysByApiKeyIDParams: t.Object({ apiKeyID: t.String() }),
  patchApiKeysByApiKeyIDParams: t.Object({ apiKeyID: t.String() }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
