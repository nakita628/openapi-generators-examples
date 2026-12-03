import { t, type UnwrapSchema } from 'elysia'
import { SecuredApiKeyRestrictionsSchema } from '../../components/schemas'

export const GeneratesecuredapikeyModel = {
  generateSecuredApiKeyQuery: t.Object({
    parentApiKey: t.String(),
    restrictions: SecuredApiKeyRestrictionsSchema,
  }),
  generateSecuredApiKeyResponse200: t.String(),
} as const

export type GeneratesecuredapikeyModel = {
  [k in keyof typeof GeneratesecuredapikeyModel]: UnwrapSchema<
    (typeof GeneratesecuredapikeyModel)[k]
  >
}
