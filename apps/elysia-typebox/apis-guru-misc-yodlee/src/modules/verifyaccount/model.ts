import { t, type UnwrapSchema } from 'elysia'

export const VerifyaccountModel = {
  initiateAccountVerificationParams: t.Object({ providerAccountId: t.String() }),
} as const

export type VerifyaccountModel = {
  [k in keyof typeof VerifyaccountModel]: UnwrapSchema<(typeof VerifyaccountModel)[k]>
}
