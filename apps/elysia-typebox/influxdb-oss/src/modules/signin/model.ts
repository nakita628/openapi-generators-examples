import { t, type UnwrapSchema } from 'elysia'

export const SigninModel = {
  PostSigninHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type SigninModel = { [k in keyof typeof SigninModel]: UnwrapSchema<(typeof SigninModel)[k]> }
