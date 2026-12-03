import { t, type UnwrapSchema } from 'elysia'

export const ReturnPolicyModel = {
  getReturnPoliciesQuery: t.Object({ marketplace_id: t.String() }),
  getReturnPolicyByNameQuery: t.Object({ marketplace_id: t.String(), name: t.String() }),
  getReturnPolicyParams: t.Object({ return_policy_id: t.String() }),
  updateReturnPolicyParams: t.Object({ return_policy_id: t.String() }),
  deleteReturnPolicyParams: t.Object({ return_policy_id: t.String() }),
} as const

export type ReturnPolicyModel = {
  [k in keyof typeof ReturnPolicyModel]: UnwrapSchema<(typeof ReturnPolicyModel)[k]>
}
