import { t, type UnwrapSchema } from 'elysia'

export const SignupModel = { postSignupHeaders: t.Object({ 'content-type': t.String() }) } as const

export type SignupModel = { [k in keyof typeof SignupModel]: UnwrapSchema<(typeof SignupModel)[k]> }
