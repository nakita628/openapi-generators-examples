import { Hono } from 'hono'
import {
  getBillinginfoHandler,
  getBillinginfoAccountIdHandler,
  getBillinginfoAccountIdBillingIdHandler,
  putBillinginfoAccountIdBillingIdHandler,
  patchBillinginfoAccountIdBillingIdHandler,
} from '../routes'

export const billinginfoHandler = new Hono()
  .get(
    '/billinginfo',
    getBillinginfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billinginfo/:accountId',
    getBillinginfoAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billinginfo/:accountId/:billingId',
    getBillinginfoAccountIdBillingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billinginfo/:accountId/:billingId',
    putBillinginfoAccountIdBillingIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billinginfo/:accountId/:billingId',
    patchBillinginfoAccountIdBillingIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
