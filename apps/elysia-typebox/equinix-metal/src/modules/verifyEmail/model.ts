import { t, type UnwrapSchema } from 'elysia'

export const VerifyEmailModel = {
  consumeVerificationRequestQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  createValidationRequestQuery: t.Object({
    login: t.String(),
    include: t.Optional(t.Array(t.String())),
  }),
} as const

export type VerifyEmailModel = {
  [k in keyof typeof VerifyEmailModel]: UnwrapSchema<(typeof VerifyEmailModel)[k]>
}
