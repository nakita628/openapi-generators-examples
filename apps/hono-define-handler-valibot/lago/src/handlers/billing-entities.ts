import { Hono } from 'hono'
import {
  getBillingEntitiesHandler,
  postBillingEntitiesHandler,
  getBillingEntitiesCodeHandler,
  putBillingEntitiesCodeHandler,
} from '../routes'

export const billingEntitiesHandler = new Hono()
  .get(
    '/billing_entities',
    getBillingEntitiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing_entities',
    postBillingEntitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing_entities/:code',
    getBillingEntitiesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing_entities/:code',
    putBillingEntitiesCodeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
