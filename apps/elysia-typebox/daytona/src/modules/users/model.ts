import { t, type UnwrapSchema } from 'elysia'
import { AccountProviderSchema } from '../../components/schemas'

export const UsersModel = {
  getAvailableAccountProvidersResponse200: t.Array(AccountProviderSchema),
  unlinkAccountParams: t.Object({ provider: t.String(), providerUserId: t.String() }),
  enrollInSmsMfaResponse200: t.String(),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
