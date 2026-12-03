import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProviderInvoiceCreateDTOSchema, StatusRequestDTOSchema } from '../components'

export const accountingHandler = new Hono()
  .get(
    '/accounting/customers/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ embed: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/dates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/document',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/duplicate/proForma',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/paymentTerms',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/:invoiceId/sendReminder',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices',
    sValidator('json', Schema.toStandardSchemaV1(ProviderInvoiceCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          updatedSince: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/document',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/providers/invoices/:invoiceId/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StatusRequestDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
