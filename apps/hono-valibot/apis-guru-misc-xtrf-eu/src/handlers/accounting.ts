import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ProviderInvoiceCreateDTOSchema, StatusRequestDTOSchema } from '../components'

export const accountingHandler = new Hono()
  .get(
    '/accounting/customers/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounting/customers/invoices', (c) => { throw new Error('Not implemented') })
  .post('/accounting/customers/invoices/documents', (c) => { throw new Error('Not implemented') })
  .get(
    '/accounting/customers/invoices/ids',
    sValidator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounting/customers/invoices/sendReminders', (c) => { throw new Error('Not implemented') })
  .get(
    '/accounting/customers/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ embed: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/dates',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/document',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate/proForma',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/paymentTerms',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/sendReminder',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/payments/:paymentId',
    sValidator(
      'param',
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/document',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/send',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/status',
    sValidator(
      'param',
      v.object({
        invoiceId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', StatusRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/payments/:paymentId',
    sValidator(
      'param',
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
