import { Hono } from 'hono'
import { getSubscriptionTypesHandler, getSubscriptionTypesIdHandler } from '../routes'

export const subscriptionTypesHandler = new Hono()
  .get(
    '/subscription_types',
    getSubscriptionTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscription_types/:id',
    getSubscriptionTypesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
