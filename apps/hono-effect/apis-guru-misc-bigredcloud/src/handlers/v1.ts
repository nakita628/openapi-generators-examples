import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
  .post(
    '/v1/bankAccounts',
    sValidator('json', Schema.toStandardSchemaV1(BankAccountDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bankAccounts/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemBankAccountDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BankAccountDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bankAccounts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/bookTranTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/cashPayments', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cashPayments',
    sValidator('json', Schema.toStandardSchemaV1(CashPaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashPayments/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemCashPaymentDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CashPaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashPayments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cashReceipts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cashReceipts',
    sValidator('json', Schema.toStandardSchemaV1(CashReceiptDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashReceipts/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemCashReceiptDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CashReceiptDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashReceipts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/categoryTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySettings', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getCompanyOptions', (c) => { throw new Error('Not implemented') })
  .get('/v1/companySetupConfig/getFinancialYear', (c) => { throw new Error('Not implemented') })
  .get('/v1/customers', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/customers',
    sValidator('json', Schema.toStandardSchemaV1(CustomerDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemCustomerDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          needBalance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/customers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/accountTrans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/customers/:itemId/openingBalance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/customers/:itemId/openingBalanceList',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/customers/:itemId/quotes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/email/sendEmailStatement',
    sValidator('json', Schema.toStandardSchemaV1(EmailStatementDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email/sendQuote',
    sValidator('json', Schema.toStandardSchemaV1(EmailQuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email/sendSalesInvoice',
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceEmailInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ownerTypeGroups', (c) => { throw new Error('Not implemented') })
  .get('/v1/ownerTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/payments', (c) => { throw new Error('Not implemented') })
  .post('/v1/payments', sValidator('json', Schema.toStandardSchemaV1(PaymentDtoSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/payments/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemPaymentDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/payments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/productTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/products', (c) => { throw new Error('Not implemented') })
  .post('/v1/products', sValidator('json', Schema.toStandardSchemaV1(ProductDtoSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/products/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemProductDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/products/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProductDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/purchases', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/purchases',
    sValidator('json', Schema.toStandardSchemaV1(PurchaseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/purchases/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemPurchaseDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/purchases/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/purchases/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PurchaseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/purchases/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/quotes', (c) => { throw new Error('Not implemented') })
  .post('/v1/quotes', sValidator('json', Schema.toStandardSchemaV1(QuoteDtoSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/quotes/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemQuoteDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/close/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
    '/v1/quotes/createQuoteWithGeneratingReference',
    sValidator('json', Schema.toStandardSchemaV1(QuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/generateSaleInvoice',
    sValidator('json', Schema.toStandardSchemaV1(QuoteGeneratingInvoiceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/reopen/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
    '/v1/quotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/quotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/quotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/sales', (c) => { throw new Error('Not implemented') })
  .get('/v1/salesCreditNotes', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/salesCreditNotes',
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesCreditNotes/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesCreditNotes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesEntries', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/salesEntries',
    sValidator('json', Schema.toStandardSchemaV1(SalesEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesEntries/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesEntryDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SalesEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesEntries/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesInvoices', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/salesInvoices',
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesInvoices/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Array(BatchItemSalesInvoiceCreditNoteDtoSchema)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesInvoices/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/salesReps', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/salesReps',
    sValidator('json', Schema.toStandardSchemaV1(SaleRepsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesReps/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemSaleRepsDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
  .put(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SaleRepsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesReps/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/suppliers', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/suppliers',
    sValidator('json', Schema.toStandardSchemaV1(SupplierDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/batch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(BatchItemSupplierDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          needBalance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SupplierDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/suppliers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ timestamp: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/accountTrans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/suppliers/:itemId/openingBalance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
    '/v1/suppliers/:itemId/openingBalanceList',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.BigIntFromString.check(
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
  .get('/v1/userDefinedFields', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatAnalysisTypes', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatCategories', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/vatCategories/vatRates',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(VatRatesByVatCategoryDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/vatRates', (c) => { throw new Error('Not implemented') })
  .get('/v1/vatTypes', (c) => { throw new Error('Not implemented') })
