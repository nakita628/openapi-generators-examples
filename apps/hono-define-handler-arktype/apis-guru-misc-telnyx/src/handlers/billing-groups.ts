import { Hono } from 'hono'
import {
  getBillingGroupsHandler,
  postBillingGroupsHandler,
  getBillingGroupsIdHandler,
  deleteBillingGroupsIdHandler,
  patchBillingGroupsIdHandler,
} from '../routes'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups',
    getBillingGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing_groups',
    postBillingGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing_groups/:id',
    getBillingGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/billing_groups/:id',
    deleteBillingGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billing_groups/:id',
    patchBillingGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
