import { Hono } from 'hono'
import {
  getBillingGroupsBgIdHandler,
  postBillingGroupsBgIdHandler,
  getBillingGroupsHandler,
  postBillingGroupsHandler,
} from '../routes'

export const billingGroupsHandler = new Hono()
  .get(
    '/billing_groups/:bg_id',
    getBillingGroupsBgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing_groups/:bg_id',
    postBillingGroupsBgIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing_groups',
    getBillingGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing_groups',
    postBillingGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
