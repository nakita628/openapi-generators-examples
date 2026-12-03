import { t, type UnwrapSchema } from 'elysia'
import { NameIdPairSchema } from '../../components/schemas'

export const AuthModel = {
  CreateKeyQuery: t.Object({
    app: t.String({ description: 'Name of the app using the authentication key.' }),
  }),
  RevokeKeyParams: t.Object({ key: t.String({ description: 'The access token to delete.' }) }),
  GetPasswordResetProvidersResponse200: t.Array(NameIdPairSchema),
  GetAuthProvidersResponse200: t.Array(NameIdPairSchema),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
