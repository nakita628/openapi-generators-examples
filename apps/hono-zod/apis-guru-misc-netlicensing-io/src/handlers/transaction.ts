import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const transactionHandler = new Hono()
  .get('/transaction', (c) => { throw new Error('Not implemented') })
  .post(
    '/transaction',
    sValidator(
      'form',
      z.object({
        active: z.stringbool().meta({ description: "Always 'true' for Transactions" }),
        dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
        licenseeNumber: z.string().exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          })
          .exactOptional(),
        paymentMethod: z.string().exactOptional(),
        source: z.literal('SHOP').meta({ description: 'AUTO Transaction for internal use only' }),
        status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:transactionNumber',
    sValidator('param', z.object({ transactionNumber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction/:transactionNumber',
    sValidator('param', z.object({ transactionNumber: z.string() })),
    sValidator(
      'form',
      z.object({
        active: z
          .stringbool()
          .meta({ description: "Always 'true' for Transactions" })
          .exactOptional(),
        dateClosed: z.iso.datetime({ offset: true }).exactOptional(),
        dateCreated: z.iso.datetime({ offset: true }).exactOptional(),
        number: z
          .string()
          .meta({
            description:
              'Unique number (across all Products of a Vendor) that identifies the Transaction',
          })
          .exactOptional(),
        paymentMethod: z.string().exactOptional(),
        source: z
          .literal('SHOP')
          .meta({ description: 'AUTO Transaction for internal use only' })
          .exactOptional(),
        status: z.enum(['CANCELLED', 'CLOSED', 'PENDING']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
