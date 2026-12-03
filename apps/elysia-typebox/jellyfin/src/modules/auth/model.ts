import { t, type UnwrapSchema } from 'elysia'
import { NameIdPairSchema } from '../../components/schemas'

export const AuthModel = {
  CreateKeyQuery: t.Object({ app: t.String() }),
  RevokeKeyParams: t.Object({ key: t.String() }),
  GetPasswordResetProvidersResponse200: t.Array(NameIdPairSchema),
  GetAuthProvidersResponse200: t.Array(NameIdPairSchema),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
