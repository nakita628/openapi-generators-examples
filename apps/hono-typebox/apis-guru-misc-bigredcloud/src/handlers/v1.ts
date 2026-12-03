import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/v1/bankAccounts', tbValidator('json', BankAccountDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/bankAccounts/batch',
    tbValidator('json', Type.Array(BatchItemBankAccountDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bankAccounts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bankAccounts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', BankAccountDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bankAccounts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/bookTranTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/cashPayments', (c) => { throw new Error('Not implemented') })
  .post('/v1/cashPayments', tbValidator('json', CashPaymentDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/cashPayments/batch',
    tbValidator('json', Type.Array(BatchItemCashPaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashPayments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashPayments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CashPaymentDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashPayments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cashReceipts', (c) => { throw new Error('Not implemented') })
  .post('/v1/cashReceipts', tbValidator('json', CashReceiptDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/cashReceipts/batch',
    tbValidator('json', Type.Array(BatchItemCashReceiptDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashReceipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashReceipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CashReceiptDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashReceipts/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/categoryTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySettings', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getCompanyOptions', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getFinancialYear', (c) => { throw new Error('Not implemented') })
  .get('/v1/customers', (c) => { throw new Error('Not implemented') })
  .post('/v1/customers', tbValidator('json', CustomerDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/customers/batch',
    tbValidator('json', Type.Array(BatchItemCustomerDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        needBalance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', CustomerDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/customers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/accountTrans',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalance',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalanceList',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/quotes',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/email/sendEmailStatement', tbValidator('json', EmailStatementDtoSchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/email/sendQuote', tbValidator('json', EmailQuoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/email/sendSalesInvoice',
    tbValidator('json', SalesInvoiceEmailInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ownerTypeGroups', (c) => { throw new Error('Not implemented') })
  .get('/v1/ownerTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/payments', (c) => { throw new Error('Not implemented') })
  .post('/v1/payments', tbValidator('json', PaymentDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/payments/batch', tbValidator('json', Type.Array(BatchItemPaymentDtoSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PaymentDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/productTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .post('/v1/products', tbValidator('json', ProductDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/products/batch', tbValidator('json', Type.Array(BatchItemProductDtoSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/products/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ProductDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/purchases', (c) => { throw new Error('Not implemented') })
  .post('/v1/purchases', tbValidator('json', PurchaseDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/purchases/batch',
    tbValidator('json', Type.Array(BatchItemPurchaseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/purchases/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/purchases/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PurchaseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/purchases/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/quotes', (c) => { throw new Error('Not implemented') })
  .post('/v1/quotes', tbValidator('json', QuoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put('/v1/quotes/batch', tbValidator('json', Type.Array(BatchItemQuoteDtoSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/quotes/close/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/createQuoteWithGeneratingReference',
    tbValidator('json', QuoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/generateSaleInvoice',
    tbValidator('json', QuoteGeneratingInvoiceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/reopen/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', QuoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/quotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sales', (c) => { throw new Error('Not implemented') })
  .get('/v1/salesCreditNotes', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesCreditNotes', tbValidator('json', SalesInvoiceCreditNoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesCreditNotes/batch',
    tbValidator('json', Type.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesCreditNotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesCreditNotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesCreditNotes/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesEntries', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesEntries', tbValidator('json', SalesEntryDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesEntries/batch',
    tbValidator('json', Type.Array(BatchItemSalesEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesEntries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesEntries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SalesEntryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesEntries/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesInvoices', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesInvoices', tbValidator('json', SalesInvoiceCreditNoteDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesInvoices/batch',
    tbValidator('json', Type.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    tbValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesInvoices/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesInvoices/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SalesInvoiceCreditNoteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesInvoices/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesReps', (c) => { throw new Error('Not implemented') })
  .post('/v1/salesReps', tbValidator('json', SaleRepsDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/salesReps/batch',
    tbValidator('json', Type.Array(BatchItemSaleRepsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesReps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SaleRepsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesReps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/suppliers', (c) => { throw new Error('Not implemented') })
  .post('/v1/suppliers', tbValidator('json', SupplierDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/suppliers/batch',
    tbValidator('json', Type.Array(BatchItemSupplierDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        needBalance: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', SupplierDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/suppliers/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ timestamp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/accountTrans',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalance',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalanceList',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/userDefinedFields', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatAnalysisTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatCategories', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/vatCategories/vatRates',
    tbValidator('json', Type.Array(VatRatesByVatCategoryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/vatRates', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatTypes', (c) => { throw new Error('Not implemented') })
