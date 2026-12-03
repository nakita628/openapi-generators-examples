import { t, type UnwrapSchema } from 'elysia'

export const VerificationModel = {
  getVerificationStatusQuery: t.Object({
    accountId: t.Optional(t.String()),
    providerAccountId: t.Optional(t.String()),
    verificationType: t.Optional(t.String()),
  }),
} as const

export type VerificationModel = {
  [k in keyof typeof VerificationModel]: UnwrapSchema<(typeof VerificationModel)[k]>
}
