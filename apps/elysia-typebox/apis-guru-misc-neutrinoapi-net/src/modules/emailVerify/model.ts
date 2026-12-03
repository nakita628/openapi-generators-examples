import { t, type UnwrapSchema } from 'elysia'

export const EmailVerifyModel = {
  EmailVerifyQuery: t.Object({
    email: t.String(),
    'fix-typos': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type EmailVerifyModel = {
  [k in keyof typeof EmailVerifyModel]: UnwrapSchema<(typeof EmailVerifyModel)[k]>
}
