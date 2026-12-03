import { t, type UnwrapSchema } from 'elysia'

export const PaymentsProgramModel = {
  getPaymentsProgramParams: t.Object({
    marketplace_id: t.String(),
    payments_program_type: t.String(),
  }),
  getPaymentsProgramOnboardingParams: t.Object({
    marketplace_id: t.String(),
    payments_program_type: t.String(),
  }),
} as const

export type PaymentsProgramModel = {
  [k in keyof typeof PaymentsProgramModel]: UnwrapSchema<(typeof PaymentsProgramModel)[k]>
}
