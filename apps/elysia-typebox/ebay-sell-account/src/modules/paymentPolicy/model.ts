import { t, type UnwrapSchema } from 'elysia'

export const PaymentPolicyModel = {
  getPaymentPoliciesQuery: t.Object({ marketplace_id: t.String() }),
  getPaymentPolicyByNameQuery: t.Object({ marketplace_id: t.String(), name: t.String() }),
  getPaymentPolicyParams: t.Object({ payment_policy_id: t.String() }),
  updatePaymentPolicyParams: t.Object({ payment_policy_id: t.String() }),
  deletePaymentPolicyParams: t.Object({ payment_policy_id: t.String() }),
} as const

export type PaymentPolicyModel = {
  [k in keyof typeof PaymentPolicyModel]: UnwrapSchema<(typeof PaymentPolicyModel)[k]>
}
