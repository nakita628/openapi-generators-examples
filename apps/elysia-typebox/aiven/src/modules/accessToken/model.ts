import { t, type UnwrapSchema } from 'elysia'

export const AccessTokenModel = {
  AccessTokenUpdateParams: t.Object({ token_prefix: t.String() }),
  AccessTokenRevokeParams: t.Object({ token_prefix: t.String() }),
} as const

export type AccessTokenModel = {
  [k in keyof typeof AccessTokenModel]: UnwrapSchema<(typeof AccessTokenModel)[k]>
}
