import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PayslipLinesSchema } from '../components'

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    sValidator(
      'param',
      z.object({
        PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payslip/:PayslipID',
    sValidator(
      'param',
      z.object({
        PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', z.array(PayslipLinesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
