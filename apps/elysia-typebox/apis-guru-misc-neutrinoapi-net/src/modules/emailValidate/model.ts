import { t, type UnwrapSchema } from 'elysia'

export const EmailValidateModel = {
  EmailValidateQuery: t.Object({
    email: t.String(),
    'fix-typos': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type EmailValidateModel = {
  [k in keyof typeof EmailValidateModel]: UnwrapSchema<(typeof EmailValidateModel)[k]>
}
