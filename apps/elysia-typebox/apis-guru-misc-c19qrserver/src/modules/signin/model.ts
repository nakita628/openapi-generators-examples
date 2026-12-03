import { t, type UnwrapSchema } from 'elysia'

export const SigninModel = {
  getSigninBySigninIdParams: t.Object({
    signinId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  putSigninBySigninIdParams: t.Object({
    signinId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  deleteSigninBySigninIdParams: t.Object({
    signinId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
} as const

export type SigninModel = { [k in keyof typeof SigninModel]: UnwrapSchema<(typeof SigninModel)[k]> }
