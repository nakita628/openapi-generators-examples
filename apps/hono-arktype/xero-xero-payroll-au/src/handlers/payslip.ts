import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PayslipLinesSchema } from '../components'

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    sValidator('param', type({ PayslipID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payslip/:PayslipID',
    sValidator('param', type({ PayslipID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', type(PayslipLinesSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
