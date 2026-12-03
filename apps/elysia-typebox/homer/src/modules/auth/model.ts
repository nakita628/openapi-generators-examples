import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  authSessionDeleteParams: t.Object({ sessionId: t.String() }),
  authOauth2RedirectParams: t.Object({ provider: t.String() }),
  authOauth2CallbackParams: t.Object({ provider: t.String() }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
