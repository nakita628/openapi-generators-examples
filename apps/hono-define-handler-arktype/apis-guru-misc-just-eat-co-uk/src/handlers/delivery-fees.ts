import { Hono } from 'hono'
import { getDeliveryFeesTenantHandler } from '../routes'

export const deliveryFeesHandler = new Hono().get(
  '/delivery-fees/:tenant',
  getDeliveryFeesTenantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
