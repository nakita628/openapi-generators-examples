import { Hono } from 'hono'
import { getMerchantMerchantIdStatusHandler } from '../routes'

export const merchantHandler = new Hono().get(
  '/merchant/:merchant_id/status',
  getMerchantMerchantIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
