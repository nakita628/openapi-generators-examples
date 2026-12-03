import { t, type UnwrapSchema } from 'elysia'

export const CustomPolicyModel = {
  getCustomPoliciesQuery: t.Object({ policy_types: t.Optional(t.String()) }),
  getCustomPoliciesHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  createCustomPolicyHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  createCustomPolicyResponse201: t.Object({}),
  getCustomPolicyParams: t.Object({ custom_policy_id: t.String() }),
  getCustomPolicyHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
  updateCustomPolicyParams: t.Object({ custom_policy_id: t.String() }),
  updateCustomPolicyHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.String() }),
} as const

export type CustomPolicyModel = {
  [k in keyof typeof CustomPolicyModel]: UnwrapSchema<(typeof CustomPolicyModel)[k]>
}
