import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProviderInvoiceCreateDTOSchema, StatusRequestDTOSchema } from '../components'

export const accountingHandler = new Hono()
  .get(
    '/accounting/customers/invoices',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounting/customers/invoices', (c) => { throw new Error('Not implemented') })
  .post('/accounting/customers/invoices/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/accounting/customers/invoices/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounting/customers/invoices/sendReminders', (c) => { throw new Error('Not implemented') })
  .get(
    '/accounting/customers/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ embed: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/dates',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/document',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate/proForma',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/paymentTerms',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/sendReminder',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices',
    sValidator('json', ProviderInvoiceCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/ids',
    sValidator(
      'query',
      z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/document',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/send',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/status',
    sValidator('param', z.object({ invoiceId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', StatusRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
