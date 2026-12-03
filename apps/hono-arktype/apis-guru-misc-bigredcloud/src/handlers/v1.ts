import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BankAccountDtoSchema,
  BatchItemBankAccountDtoSchema,
  BatchItemCashPaymentDtoSchema,
  BatchItemCashReceiptDtoSchema,
  BatchItemCustomerDtoSchema,
  BatchItemPaymentDtoSchema,
  BatchItemProductDtoSchema,
  BatchItemPurchaseDtoSchema,
  BatchItemQuoteDtoSchema,
  BatchItemSaleRepsDtoSchema,
  BatchItemSalesEntryDtoSchema,
  BatchItemSalesInvoiceCreditNoteDtoSchema,
  BatchItemSupplierDtoSchema,
  CashPaymentDtoSchema,
  CashReceiptDtoSchema,
  CustomerDtoSchema,
  EmailQuoteDtoSchema,
  EmailStatementDtoSchema,
  PaymentDtoSchema,
  ProductDtoSchema,
  PurchaseDtoSchema,
  QuoteDtoSchema,
  QuoteGeneratingInvoiceDtoSchema,
  SaleRepsDtoSchema,
  SalesEntryDtoSchema,
  SalesInvoiceCreditNoteDtoSchema,
  SalesInvoiceEmailInfoDtoSchema,
  SupplierDtoSchema,
  VatRatesByVatCategoryDtoSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .get('/v1/analysisCategories', (c) => { throw new Error('Not implemented') })
  .get('/v1/bankAccounts', (c) => { throw new Error('Not implemented') })
  .post('/v1/bankAccounts', sValidator('json', BankAccountDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/bankAccounts/batch',
    sValidator('json', type(BatchItemBankAccountDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', BankAccountDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/bookTranTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/cashPayments', (c) => { throw new Error('Not implemented') })
  .post('/v1/cashPayments', sValidator('json', CashPaymentDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/cashPayments/batch',
    sValidator('json', type(BatchItemCashPaymentDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', CashPaymentDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cashReceipts', (c) => { throw new Error('Not implemented') })
  .post('/v1/cashReceipts', sValidator('json', CashReceiptDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/cashReceipts/batch',
    sValidator('json', type(BatchItemCashReceiptDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', CashReceiptDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/categoryTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySettings', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getCompanyOptions', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getFinancialYear', (c) => { throw new Error('Not implemented') })
  .get('/v1/customers', (c) => { throw new Error('Not implemented') })
  .post('/v1/customers', sValidator('json', CustomerDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/customers/batch',
    sValidator('json', type(BatchItemCustomerDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'needBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', CustomerDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/customers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/accountTrans',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalance',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalanceList',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/quotes',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/email/sendEmailStatement', sValidator('json', EmailStatementDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/email/sendQuote', sValidator('json', EmailQuoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/email/sendSalesInvoice', sValidator('json', SalesInvoiceEmailInfoDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/ownerTypeGroups', (c) => { throw new Error('Not implemented') })
  .get('/v1/ownerTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/payments', (c) => { throw new Error('Not implemented') })
  .post('/v1/payments', sValidator('json', PaymentDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/payments/batch', sValidator('json', type(BatchItemPaymentDtoSchema).array()), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', PaymentDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/productTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .post('/v1/products', sValidator('json', ProductDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/products/batch', sValidator('json', type(BatchItemProductDtoSchema).array()), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/products/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', ProductDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/purchases', (c) => { throw new Error('Not implemented') })
  .post('/v1/purchases', sValidator('json', PurchaseDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/purchases/batch',
    sValidator('json', type(BatchItemPurchaseDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/purchases/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/purchases/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', PurchaseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/purchases/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/quotes', (c) => { throw new Error('Not implemented') })
  .post('/v1/quotes', sValidator('json', QuoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/quotes/batch', sValidator('json', type(BatchItemQuoteDtoSchema).array()), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/quotes/close/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/createQuoteWithGeneratingReference',
    sValidator('json', QuoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/generateSaleInvoice',
    sValidator('json', QuoteGeneratingInvoiceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/reopen/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', QuoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/quotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sales', (c) => { throw new Error('Not implemented') })
  .get('/v1/salesCreditNotes', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesCreditNotes', sValidator('json', SalesInvoiceCreditNoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesCreditNotes/batch',
    sValidator('json', type(BatchItemSalesInvoiceCreditNoteDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesEntries', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesEntries', sValidator('json', SalesEntryDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesEntries/batch',
    sValidator('json', type(BatchItemSalesEntryDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', SalesEntryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesInvoices', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesInvoices', sValidator('json', SalesInvoiceCreditNoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesInvoices/batch',
    sValidator('json', type(BatchItemSalesInvoiceCreditNoteDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    sValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesReps', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesReps', sValidator('json', SaleRepsDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesReps/batch',
    sValidator('json', type(BatchItemSaleRepsDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', SaleRepsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/suppliers', (c) => { throw new Error('Not implemented') })
  .post('/v1/suppliers', sValidator('json', SupplierDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/suppliers/batch',
    sValidator('json', type(BatchItemSupplierDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'needBalance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', SupplierDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('query', type({ timestamp: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/accountTrans',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalance',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalanceList',
    sValidator(
      'param',
      type({
        itemId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/userDefinedFields', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatAnalysisTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatCategories', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/vatCategories/vatRates',
    sValidator('json', type(VatRatesByVatCategoryDtoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/vatRates', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatTypes', (c) => { throw new Error('Not implemented') })
