import { t, type UnwrapSchema } from 'elysia'

export const AccountverificationModel = {
  getAccountVerificationReportsCodeParams: t.Object({ code: t.String({ minLength: 1 }) }),
} as const

export type AccountverificationModel = {
  [k in keyof typeof AccountverificationModel]: UnwrapSchema<(typeof AccountverificationModel)[k]>
}
