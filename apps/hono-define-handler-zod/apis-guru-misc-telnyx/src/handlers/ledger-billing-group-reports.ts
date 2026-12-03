import { Hono } from 'hono'
import {
  postLedgerBillingGroupReportsHandler,
  getLedgerBillingGroupReportsIdHandler,
} from '../routes'

export const ledgerBillingGroupReportsHandler = new Hono()
  .post(
    '/ledger_billing_group_reports',
    postLedgerBillingGroupReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ledger_billing_group_reports/:id',
    getLedgerBillingGroupReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
