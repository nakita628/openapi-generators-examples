import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PayslipLinesSchema } from '../components'

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    tbValidator(
      'param',
      Type.Object({
        PayslipID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payslip/:PayslipID',
    tbValidator(
      'param',
      Type.Object({
        PayslipID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Array(PayslipLinesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
