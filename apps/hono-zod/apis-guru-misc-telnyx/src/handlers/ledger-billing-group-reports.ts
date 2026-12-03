import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewLedgerBillingGroupReportSchema } from '../components'

export const ledgerBillingGroupReportsHandler = new Hono()
  .post(
    '/ledger_billing_group_reports',
    sValidator('json', NewLedgerBillingGroupReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ledger_billing_group_reports/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
