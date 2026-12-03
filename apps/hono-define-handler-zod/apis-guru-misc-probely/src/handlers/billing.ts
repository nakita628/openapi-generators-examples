import { Hono } from 'hono'
import {
  getBillingIndexHandler,
  putBillingIndexHandler,
  patchBillingIndexHandler,
  postBillingActionsIndexHandler,
  postBillingEstimateIndexHandler,
  postBillingSubscribeIndexHandler,
} from '../routes'

export const billingHandler = new Hono()
  .get(
    '/billing/',
    getBillingIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing/',
    putBillingIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billing/',
    patchBillingIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing/actions/',
    postBillingActionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing/estimate/',
    postBillingEstimateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing/subscribe/',
    postBillingSubscribeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
