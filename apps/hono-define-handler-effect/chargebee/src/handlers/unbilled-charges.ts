import { Hono } from 'hono'
import {
  postUnbilledChargesUnbilledChargeIdDeleteHandler,
  postUnbilledChargesInvoiceNowEstimateHandler,
  postUnbilledChargesInvoiceUnbilledChargesHandler,
  getUnbilledChargesHandler,
  postUnbilledChargesHandler,
} from '../routes'

export const unbilledChargesHandler = new Hono()
  .post(
    '/unbilled_charges/:unbilled-charge-id/delete',
    postUnbilledChargesUnbilledChargeIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unbilled_charges/invoice_now_estimate',
    postUnbilledChargesInvoiceNowEstimateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unbilled_charges/invoice_unbilled_charges',
    postUnbilledChargesInvoiceUnbilledChargesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unbilled_charges',
    getUnbilledChargesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unbilled_charges',
    postUnbilledChargesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
