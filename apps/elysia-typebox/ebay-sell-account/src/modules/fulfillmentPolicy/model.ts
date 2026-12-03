import { t, type UnwrapSchema } from 'elysia'

export const FulfillmentPolicyModel = {
  getFulfillmentPoliciesQuery: t.Object({ marketplace_id: t.String() }),
  getFulfillmentPolicyByNameQuery: t.Object({ marketplace_id: t.String(), name: t.String() }),
  getFulfillmentPolicyParams: t.Object({ fulfillmentPolicyId: t.String() }),
  updateFulfillmentPolicyParams: t.Object({ fulfillmentPolicyId: t.String() }),
  deleteFulfillmentPolicyParams: t.Object({ fulfillmentPolicyId: t.String() }),
} as const

export type FulfillmentPolicyModel = {
  [k in keyof typeof FulfillmentPolicyModel]: UnwrapSchema<(typeof FulfillmentPolicyModel)[k]>
}
