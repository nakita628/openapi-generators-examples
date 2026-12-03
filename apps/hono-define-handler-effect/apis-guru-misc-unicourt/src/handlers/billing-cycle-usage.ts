import { Hono } from 'hono'
import { getBillingCycleUsageBillingCycleHandler } from '../routes'

export const billingCycleUsageHandler = new Hono().get(
  '/billingCycleUsage/:billingCycle',
  getBillingCycleUsageBillingCycleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
