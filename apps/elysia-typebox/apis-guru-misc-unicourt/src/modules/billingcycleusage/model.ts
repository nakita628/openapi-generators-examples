import { t, type UnwrapSchema } from 'elysia'

export const BillingcycleusageModel = {
  getBillingUsageByBillingCycleParams: t.Object({ billingCycle: t.Date() }),
} as const

export type BillingcycleusageModel = {
  [k in keyof typeof BillingcycleusageModel]: UnwrapSchema<(typeof BillingcycleusageModel)[k]>
}
