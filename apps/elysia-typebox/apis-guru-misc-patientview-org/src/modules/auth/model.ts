import { t, type UnwrapSchema } from 'elysia'

export const AuthModel = {
  logOutParams: t.Object({ token: t.String() }),
  getBasicUserInformationParams: t.Object({ token: t.String() }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
