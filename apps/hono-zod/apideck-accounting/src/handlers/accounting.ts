import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountingCustomerSchema,
  BalanceSheetFilterSchema,
  BillSchema,
  BillsSortSchema,
  CreditNoteSchema,
  CustomersFilterSchema,
  InvoiceSchema,
  InvoiceItemSchema,
  InvoiceItemsFilterSchema,
  InvoicesSortSchema,
  JournalEntrySchema,
  LedgerAccountSchema,
  PassThroughQuerySchema,
  PaymentSchema,
  ProfitAndLossFilterSchema,
  SupplierSchema,
  SuppliersFilterSchema,
  TaxRateSchema,
} from '../components'

export const accountingHandler = new Hono()
  .get(
    '/accounting/balance-sheet',
    sValidator(
      'query',
      z.object({
        pass_through: PassThroughQuerySchema.exactOptional(),
        filter: BalanceSheetFilterSchema.exactOptional(),
        raw: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/bills',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: BillsSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/bills',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', BillSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/bills/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/bills/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/bills/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', BillSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/company-info',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/credit-notes',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/credit-notes',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreditNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/credit-notes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/credit-notes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/credit-notes/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CreditNoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: CustomersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountingCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/customers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountingCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/invoice-items',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: InvoiceItemsFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/invoice-items',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', InvoiceItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/invoice-items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/invoice-items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/invoice-items/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', InvoiceItemSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/invoices',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        sort: InvoicesSortSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/invoices',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/invoices/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', InvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/journal-entries',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/journal-entries',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', JournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/journal-entries/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/journal-entries/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/journal-entries/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', JournalEntrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/ledger-accounts',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/ledger-accounts',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', LedgerAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/ledger-accounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/ledger-accounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/ledger-accounts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', LedgerAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/payments',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/payments',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/payments/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', PaymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/profit-and-loss',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        filter: ProfitAndLossFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/suppliers',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: SuppliersFilterSchema.exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/suppliers',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', SupplierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/suppliers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/suppliers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/suppliers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', SupplierSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/tax-rates',
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: z
          .strictObject({
            assets: z
              .stringbool()
              .meta({
                description: 'Boolean to describe if tax rate can be used for asset accounts',
                examples: [true],
              })
              .exactOptional(),
            equity: z
              .stringbool()
              .meta({
                description: 'Boolean to describe if tax rate can be used for equity accounts',
                examples: [true],
              })
              .exactOptional(),
            expenses: z
              .stringbool()
              .meta({
                description: 'Boolean to describe if tax rate can be used for expense accounts',
                examples: [true],
              })
              .exactOptional(),
            liabilities: z
              .stringbool()
              .meta({
                description: 'Boolean to describe if tax rate can be used for liability accounts',
                examples: [true],
              })
              .exactOptional(),
            revenue: z
              .stringbool()
              .meta({
                description: 'Boolean to describe if tax rate can be used for revenue accounts',
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
            ],
          })
          .exactOptional(),
        pass_through: PassThroughQuerySchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/tax-rates',
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/tax-rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/tax-rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounting/tax-rates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    sValidator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', TaxRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
