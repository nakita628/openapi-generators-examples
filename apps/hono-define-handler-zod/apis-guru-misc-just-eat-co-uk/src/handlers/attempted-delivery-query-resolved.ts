import { Hono } from 'hono'
import { putAttemptedDeliveryQueryResolvedHandler } from '../routes'

export const attemptedDeliveryQueryResolvedHandler = new Hono().put(
  '/attempted-delivery-query-resolved',
  putAttemptedDeliveryQueryResolvedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
