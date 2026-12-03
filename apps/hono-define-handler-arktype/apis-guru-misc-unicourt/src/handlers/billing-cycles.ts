import { Hono } from 'hono'
import { getBillingCyclesHandler } from '../routes'

export const billingCyclesHandler = new Hono().get(
  '/billingCycles',
  getBillingCyclesHandler(async (c) => { throw new Error('Not implemented') }),
)
