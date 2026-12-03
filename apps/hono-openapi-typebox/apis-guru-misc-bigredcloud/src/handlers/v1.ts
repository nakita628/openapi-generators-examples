import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountTranDtoSchema,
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
  CompanyOptionDtoSchema,
  CompanySetupConfigViewModelSchema,
  CustomerDtoSchema,
  EmailQuoteDtoSchema,
  EmailStatementDtoSchema,
  FinancialYearDtoSchema,
  OwnerOpeningBalanceDtoSchema,
  OwnerOpeningBalanceInPeriodsDtoSchema,
  PageResultAccountDtoSchema,
  PageResultAnalysisCategoryDtoSchema,
  PageResultBankAccountQueryDtoSchema,
  PageResultBookTranTypeDtoSchema,
  PageResultCashPaymentQueryDtoSchema,
  PageResultCashReceiptQueryDtoSchema,
  PageResultCategoryTypeDtoSchema,
  PageResultCompanySettingDtoSchema,
  PageResultCustomerQueryDtoSchema,
  PageResultOwnerTypeDtoSchema,
  PageResultOwnerTypeGroupDtoSchema,
  PageResultPaymentQueryDtoSchema,
  PageResultProductDtoSchema,
  PageResultPurchaseQueryDtoSchema,
  PageResultQuoteDtoSchema,
  PageResultSaleRepsDtoSchema,
  PageResultSalesCreditNoteQueryDtoSchema,
  PageResultSalesEntryQueryDtoSchema,
  PageResultSalesInvoiceQueryDtoSchema,
  PageResultSalesQueryDtoSchema,
  PageResultSupplierQueryDtoSchema,
  PageResultUserDefinedFieldDtoSchema,
  PageResultVatAnalysisTypeDtoSchema,
  PageResultVatCategoryDtoSchema,
  PageResultVatRateDtoSchema,
  PageResultVatTypeDtoSchema,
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    describeRoute({
      operationId: 'Accounts_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      {
                        accountGroup: 'Sales',
                        accountType: 'Profit and Loss',
                        code: '000',
                        description: 'SALES',
                        id: 355,
                      },
                      {
                        accountGroup: 'Sales',
                        accountType: 'Profit and Loss',
                        code: '008',
                        description: 'SALES STOCK',
                        id: 428,
                      },
                      {
                        accountGroup: 'Other Income',
                        accountType: 'Profit and Loss',
                        code: '050',
                        description: 'DISCOUNT RECEIVED',
                        id: 349,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultAccountDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Accounts. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analysisCategories',
    describeRoute({
      operationId: 'AnalysisCategories_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      {
                        accountCode: '000',
                        accountId: 355,
                        categoryTypeId: 19,
                        description: 'AnCat1',
                        id: 1,
                        orderIndex: 1,
                      },
                      {
                        accountCode: '000',
                        accountId: 355,
                        categoryTypeId: 19,
                        description: 'AnCat2',
                        id: 2,
                        orderIndex: 2,
                      },
                      {
                        accountCode: '000',
                        accountId: 355,
                        categoryTypeId: 19,
                        description: 'AnCat3',
                        id: 3,
                        orderIndex: 3,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultAnalysisCategoryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Analysis Categories. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      tags: ['AnalysisCategories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bankAccounts',
    describeRoute({
      operationId: 'BankAccounts_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'B1',
                        accountName: '',
                        accountNumber: '83700896',
                        address: ['Address Line 1', 'Address Line 2'],
                        bankFeedSource: 0,
                        businessIdentifierCodes: 'AIBKIE2D',
                        categoryId: 41704,
                        creditorScheme: 'XXXX',
                        details: 'Bank_111111111111111111',
                        id: 1,
                        internationalBankAccountNumber: 'IE67 BOFI 9027 0925 7277 59',
                        isDefaultBank: false,
                        lastChq: '000005',
                        nominalAcCode: 'B101',
                        oBalance: 0,
                        sortCode: '900284',
                        timestamp: 'QUFBQUFBQUFDcXc9',
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultBankAccountQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Bank Account. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "acCode" fields.',
      tags: ['BankAccounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/bankAccounts',
    describeRoute({
      operationId: 'BankAccounts_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Bank Account.',
      tags: ['BankAccounts'],
    }),
    validator('json', toStandardSchemaV1(BankAccountDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bankAccounts/batch',
    describeRoute({
      operationId: 'BankAccounts_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Bank Accounts.',
      tags: ['BankAccounts'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemBankAccountDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bankAccounts/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'B1',
                    accountName: '',
                    accountNumber: '83700896',
                    address: ['Address Line 1', 'Address Line 2'],
                    bankFeedSource: 0,
                    businessIdentifierCodes: 'AIBKIE2D',
                    categoryId: 41704,
                    creditorScheme: 'XXXX',
                    details: 'Bank_1',
                    id: 1,
                    internationalBankAccountNumber: 'IE67 BOFI 9027 0925 7277 59',
                    isDefaultBank: false,
                    lastChq: '000005',
                    nominalAcCode: 'B101',
                    oBalance: 0,
                    sortCode: '900284',
                    timestamp: 'QUFBQUFBQUFDcXc9',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(BankAccountDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Bank Account.',
      tags: ['BankAccounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/bankAccounts/:id',
    describeRoute({
      operationId: 'BankAccounts_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Bank Account.',
      tags: ['BankAccounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(BankAccountDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/bankAccounts/:id',
    describeRoute({
      operationId: 'BankAccounts_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Bank Account.',
      tags: ['BankAccounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/bookTranTypes',
    describeRoute({
      operationId: 'BookTranTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 5,
                    Items: [
                      { code: '', description: 'Cash Receipt', id: 1 },
                      { code: '', description: 'Cash Payment', id: 2 },
                      { code: '', description: 'Cheques Entry', id: 3 },
                      { code: '', description: 'Purchases Book Entry', id: 4 },
                      { code: '', description: 'Sales Entry', id: 5 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultBookTranTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Book Transactions\' Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['BookTranTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashPayments',
    describeRoute({
      operationId: 'CashPayments_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: null,
                        acEntries: [
                          {
                            accountCode: 'CP01',
                            analysisCategoryId: 10433,
                            description: 'Cash Pay 01',
                            id: 62741,
                            value: 200,
                          },
                        ],
                        bankAccountCode: 'BAK2',
                        bankAccountId: 11111,
                        bookTranTypeId: 2,
                        customFields: [],
                        detailCollection: ['test'],
                        discount: 0,
                        entryDate: '2017-07-01T00:00:00',
                        id: 12345,
                        ledger: 100,
                        lodgement: 0,
                        note: 'Supplier 1',
                        plaidTransactionId: null,
                        procDate: '2017-07-26T00:00:00',
                        supplierId: 70599,
                        timestamp: '4NYAcBIe2wg=',
                        total: 100,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultCashPaymentQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Cash Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['CashPayments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cashPayments',
    describeRoute({
      operationId: 'CashPayments_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Cash Payment.',
      tags: ['CashPayments'],
    }),
    validator('json', toStandardSchemaV1(CashPaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashPayments/batch',
    describeRoute({
      operationId: 'CashPayments_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Cash Payments.',
      tags: ['CashPayments'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemCashPaymentDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashPayments/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: null,
                    acEntries: [
                      {
                        accountCode: 'CP01',
                        analysisCategoryId: 10433,
                        description: 'Cash Pay 01',
                        id: 62741,
                        value: 200,
                      },
                    ],
                    bankAccountCode: 'BAK2',
                    bankAccountId: 11111,
                    bookTranTypeId: 2,
                    customFields: [],
                    detailCollection: ['test'],
                    discount: 0,
                    entryDate: '2017-07-01T00:00:00',
                    id: 12345,
                    ledger: 100,
                    lodgement: 0,
                    note: 'Supplier 1',
                    plaidTransactionId: null,
                    procDate: '2017-07-26T00:00:00',
                    supplierId: 70599,
                    timestamp: '+/0HcBIe2wg=',
                    total: 100,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CashPaymentDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Cash Payment.',
      tags: ['CashPayments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashPayments/:id',
    describeRoute({
      operationId: 'CashPayments_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Cash Payment.',
      tags: ['CashPayments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CashPaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashPayments/:id',
    describeRoute({
      operationId: 'CashPayments_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Cash Payment.',
      tags: ['CashPayments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashReceipts',
    describeRoute({
      operationId: 'CashReceipts_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: null,
                        acEntries: [
                          {
                            accountCode: '000',
                            analysisCategoryId: 1,
                            description: 'AnCat1',
                            id: 1,
                            value: 30,
                          },
                        ],
                        bookTranTypeId: 1,
                        customFields: [
                          {
                            description: 'acudf_1',
                            id: 1,
                            userDefinedFieldId: 1,
                            value: 'acudfv_1',
                          },
                        ],
                        customerId: null,
                        detailCollection: ['det_1', 'det_2', 'det_3'],
                        discount: 0,
                        entryDate: '2011-01-01T00:00:00',
                        id: 1,
                        ledger: 0,
                        note: 'note1',
                        plaidTransactionId: null,
                        procDate: '2011-01-05T00:00:00',
                        timestamp: 'EiUPcBIe2wg=',
                        total: 50,
                        unallocated: 0,
                        vatEntries: [{ amount: 50, id: 1, percentage: 15, vatRateId: 1 }],
                        vatTypeId: null,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultCashReceiptQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Cash Receipts. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['CashReceipts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cashReceipts',
    describeRoute({
      operationId: 'CashReceipts_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Cash Receipt.',
      tags: ['CashReceipts'],
    }),
    validator('json', toStandardSchemaV1(CashReceiptDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashReceipts/batch',
    describeRoute({
      operationId: 'CashReceipts_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Cash Receipts.',
      tags: ['CashReceipts'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemCashReceiptDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cashReceipts/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: null,
                    acEntries: [
                      {
                        accountCode: '000',
                        analysisCategoryId: 1,
                        description: 'AnCat1',
                        id: 1,
                        value: 30,
                      },
                    ],
                    bookTranTypeId: 1,
                    customFields: [
                      { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
                    ],
                    customerId: null,
                    detailCollection: ['det_1', 'det_2', 'det_3'],
                    discount: 0,
                    entryDate: '2011-01-01T00:00:00',
                    id: 1,
                    ledger: 0,
                    note: 'note1',
                    plaidTransactionId: null,
                    procDate: '2011-01-05T00:00:00',
                    timestamp: '0OkTcBIe2wg=',
                    total: 50,
                    unallocated: 0,
                    vatEntries: [{ amount: 50, id: 1, percentage: 15, vatRateId: 1 }],
                    vatTypeId: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(CashReceiptDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Cash Receipt.',
      tags: ['CashReceipts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/cashReceipts/:id',
    describeRoute({
      operationId: 'CashReceipts_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Cash Receipt.',
      tags: ['CashReceipts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CashReceiptDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/cashReceipts/:id',
    describeRoute({
      operationId: 'CashReceipts_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Cash Receipt.',
      tags: ['CashReceipts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/categoryTypes',
    describeRoute({
      operationId: 'CategoryTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [{ description: 'Cash Receipts', id: 17 }],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultCategoryTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Category Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['CategoryTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/companySettings',
    describeRoute({
      operationId: 'CompanySettings_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    enableVOCRReporting: true,
                    id: 20164,
                    useAllocations: true,
                    value: '',
                    vocrSettingValue: false,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultCompanySettingDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company settings. Supports OData querying protocol.\r\nFiltering is forbidden.',
      tags: ['CompanySettings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/companySetupConfig',
    describeRoute({
      operationId: 'CompanySetupConfig_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CompanySetupConfigViewModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the company configuration settings.',
      tags: ['CompanySetupConfig'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/companySetupConfig/getCompanyOptions',
    describeRoute({
      operationId: 'CompanySetupConfig_GetCompanyOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompanyOptionDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the company option setting.',
      tags: ['CompanySetupConfig'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/companySetupConfig/getFinancialYear',
    describeRoute({
      operationId: 'CompanySetupConfig_GetFinancialYear',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FinancialYearDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the financial year.',
      tags: ['CompanySetupConfig'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers',
    describeRoute({
      operationId: 'Customers_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        accountName: '',
                        accountNumber: '12345678',
                        additionalEmails: ['email2@example.com', 'email2@example.com'],
                        address: ['Address Line 1', 'Address Line 2'],
                        authCode: 'VATEXCODE222',
                        bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
                        businessIdentifierCode: 'AIBI02',
                        code: '12345678',
                        contact: 'John Smith',
                        delivery: ['Delivery 1', 'Delivery 2'],
                        eFTReference: 'Reference',
                        email: 'customer@email.com',
                        fax: '1234567890',
                        id: 10589,
                        internationalBankAccountNumber: '1233432532',
                        mobile: '1234567890',
                        name: 'Customer Name 1',
                        ourCode: 'OURCODE111',
                        ownerTypeId: 1,
                        phone: '1234596970',
                        timestamp: 'r9UfcBIe2wg=',
                        vatAnalysisTypeId: 1,
                        vatReg: 'VATCODE0001',
                        vatType: 2,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultCustomerQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Customers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      tags: ['Customers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/customers',
    describeRoute({
      operationId: 'Customers_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Customer.',
      tags: ['Customers'],
    }),
    validator('json', toStandardSchemaV1(CustomerDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/batch',
    describeRoute({
      operationId: 'Customers_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Customers.',
      tags: ['Customers'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemCustomerDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomerDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        "Returns information about a single Customer. You may specify that Customer's ledger balance should be calculated.",
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/customers/:id',
    describeRoute({
      operationId: 'Customers_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Customer.',
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(CustomerDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/customers/:id',
    describeRoute({
      operationId: 'Customers_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Customer.',
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/accountTrans',
    describeRoute({
      operationId: 'Customers_GetAccountTrans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      bookTranId: 0,
                      bookTranTypeId: 0,
                      bookTransactionReference: 'O/Bal',
                      bookTypeDesc: 'Opening Balance',
                      credit: 0,
                      debit: 30,
                      id: 2,
                      procDate: '2012-12-31T00:00:00',
                    },
                    {
                      bookTranId: 0,
                      bookTranTypeId: 0,
                      bookTransactionReference: '0000001',
                      bookTypeDesc: 'Bank Payment',
                      credit: 0,
                      debit: 10,
                      id: 9,
                      procDate: '2012-12-31T00:00:00',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(AccountTranDtoSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of Customer's account transactions.",
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalance',
    describeRoute({
      operationId: 'Customers_GetOpeningBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    currentMonth: 10,
                    oneMonthOld: 20,
                    threeMonthsOld: 40,
                    twoMonthsOld: 30,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(OwnerOpeningBalanceInPeriodsDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/openingBalanceList',
    describeRoute({
      operationId: 'Customers_GetOpeningBalanceList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      entryDate: '2011-01-01T00:00:00',
                      id: 1,
                      procDate: '2011-02-01T00:00:00',
                      reference: 'O/Bal',
                      timestamp: 'IIYwcBIe2wg=',
                      total: 10,
                      totalVAT: 1.3,
                      unpaid: 0,
                      vatEntries: [{ amount: 8.7, vatRateId: 1 }],
                    },
                    {
                      entryDate: '2011-01-01T00:00:00',
                      id: 2,
                      procDate: '2011-02-01T00:00:00',
                      reference: 'O/Bal',
                      timestamp: 'IIYwcBIe2wg=',
                      total: 20,
                      totalVAT: 3.33,
                      unpaid: 0,
                      vatEntries: [{ amount: 16.77, vatRateId: 2 }],
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(OwnerOpeningBalanceDtoSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of Customer's opening balance transactions.",
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/customers/:itemId/quotes',
    describeRoute({
      operationId: 'Customers_GetQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(QuoteDtoSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of Customer's quotes.",
      tags: ['Customers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email/sendEmailStatement',
    describeRoute({
      operationId: 'Email_SendEmailStatement',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary:
        'Sends a Statement email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
      tags: ['Email'],
    }),
    validator('json', toStandardSchemaV1(EmailStatementDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email/sendQuote',
    describeRoute({
      operationId: 'Email_SendQuote',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary:
        'Sends a Quote email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
      tags: ['Email'],
    }),
    validator('json', toStandardSchemaV1(EmailQuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email/sendSalesInvoice',
    describeRoute({
      operationId: 'Email_SendSalesInvoice',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary:
        'Sends a Sales Invoice email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Sales Invoice Customer\'s address.',
      tags: ['Email'],
    }),
    validator('json', toStandardSchemaV1(SalesInvoiceEmailInfoDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ownerTypeGroups',
    describeRoute({
      operationId: 'OwnerTypeGroups_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 2,
                    Items: [
                      { description: 'Customer', id: 1 },
                      { description: 'Supplier', id: 2 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultOwnerTypeGroupDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Owner Type Groups. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['OwnerTypeGroups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ownerTypes',
    describeRoute({
      operationId: 'OwnerTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      { description: 'Prospect', id: 1, recordTypeGroupId: 1 },
                      { description: 'Customer', id: 2, recordTypeGroupId: 1 },
                      { description: 'Supplier', id: 3, recordTypeGroupId: 2 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultOwnerTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Owner Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['OwnerTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    describeRoute({
      operationId: 'Payments_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'C1',
                        acEntries: [],
                        bankAccountCode: 'B1',
                        bankAccountId: 1,
                        bookTranTypeId: 3,
                        customFields: [
                          { description: 'F1', id: 1, userDefinedFieldId: 1, value: 'f1' },
                          { description: 'F2', id: 2, userDefinedFieldId: 2, value: 'f2' },
                        ],
                        detailCollection: ['d1', 'd2'],
                        discount: 2,
                        entryDate: '2011-07-01T00:00:00',
                        id: 2,
                        note: '123',
                        plaidTransactionId: null,
                        procDate: '2011-08-08T00:00:00',
                        reference: '000002',
                        supplierId: 2,
                        timestamp: 'AJlDcBIe2wg=',
                        total: 155,
                        transferBankCode: '',
                        transferBankId: 1,
                        unallocated: 155,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultPaymentQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['Payments'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payments',
    describeRoute({
      operationId: 'Payments_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Payment.',
      tags: ['Payments'],
    }),
    validator('json', toStandardSchemaV1(PaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/batch',
    describeRoute({
      operationId: 'Payments_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Payments.',
      tags: ['Payments'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemPaymentDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'C1',
                    acEntries: [],
                    bankAccountCode: 'B1',
                    bankAccountId: 1,
                    bookTranTypeId: 3,
                    customFields: [
                      { description: 'F1', id: 1, userDefinedFieldId: 1, value: 'f1' },
                      { description: 'F2', id: 2, userDefinedFieldId: 2, value: 'f2' },
                    ],
                    detailCollection: ['d1', 'd2'],
                    discount: 2,
                    entryDate: '2011-07-01T00:00:00',
                    id: 2,
                    note: '123',
                    plaidTransactionId: null,
                    procDate: '2011-08-08T00:00:00',
                    reference: '000002',
                    supplierId: 2,
                    timestamp: 'CcBKcBIe2wg=',
                    total: 155,
                    transferBankCode: '',
                    transferBankId: 1,
                    unallocated: 155,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Payments.',
      tags: ['Payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/payments/:id',
    describeRoute({
      operationId: 'Payments_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Payment.',
      tags: ['Payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(PaymentDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/payments/:id',
    describeRoute({
      operationId: 'Payments_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Payment.',
      tags: ['Payments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/productTypes',
    describeRoute({
      operationId: 'ProductTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      { description: 'Prospect', id: 1, recordTypeGroupId: 1 },
                      { description: 'Customer', id: 2, recordTypeGroupId: 1 },
                      { description: 'Supplier', id: 3, recordTypeGroupId: 2 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultOwnerTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Product Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['ProductTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products',
    describeRoute({
      operationId: 'Products_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        details: ['det1', 'det2', 'det3'],
                        grossUnitPrice: false,
                        hasDefaultVatRate: false,
                        id: 9,
                        productTypeId: 0,
                        stockCode: 'PRO1',
                        timestamp: 'eiJNcBIe2wg=',
                        unitPrice: 100,
                        vatAnalysisTypeId: 1,
                        vatRateId: null,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultProductDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Products. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "stockCode" fields.',
      tags: ['Products'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/products',
    describeRoute({
      operationId: 'Products_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Product.',
      tags: ['Products'],
    }),
    validator('json', toStandardSchemaV1(ProductDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/batch',
    describeRoute({
      operationId: 'Products_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Products.',
      tags: ['Products'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemProductDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/products/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    details: ['det1', 'det2', 'det3'],
                    grossUnitPrice: false,
                    hasDefaultVatRate: false,
                    id: 9,
                    productTypeId: 0,
                    stockCode: 'PRO1',
                    timestamp: '6IRPcBIe2wg=',
                    unitPrice: 100,
                    vatAnalysisTypeId: 1,
                    vatRateId: null,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ProductDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Product.',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/products/:id',
    describeRoute({
      operationId: 'Products_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Product.',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ProductDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/products/:id',
    describeRoute({
      operationId: 'Products_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Product.',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/purchases',
    describeRoute({
      operationId: 'Purchases_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'SUP3',
                        acEntries: [
                          {
                            accountCode: 'PU03',
                            analysisCategoryId: 10441,
                            description: 'PUR 3',
                            id: 12518,
                            value: 90.91,
                          },
                        ],
                        bookTranTypeId: 4,
                        customFields: [],
                        detailCollection: [],
                        entryDate: '2016-06-01T00:00:00',
                        id: 13380,
                        isDiscrepancyAccepted: null,
                        netGoods: 0,
                        netServices: 0,
                        note: 'Supplier 3',
                        postponedAccounting: false,
                        procDate: '2016-06-24T00:00:00',
                        reference: '000001',
                        supplierId: 10173,
                        timestamp: 'tHBbcBIe2wg=',
                        total: 100,
                        totalNet: 90.91,
                        totalVAT: 9.09,
                        unallocated: 100,
                        unpaid: 100,
                        vatEntries: [
                          { amount: 90.91, id: 12267, percentage: 10, vatRateId: 10317 },
                        ],
                        vatTypeId: 1,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultPurchaseQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Purchases. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['Purchases'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/purchases',
    describeRoute({
      operationId: 'Purchases_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Purchase.',
      tags: ['Purchases'],
    }),
    validator('json', toStandardSchemaV1(PurchaseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/purchases/batch',
    describeRoute({
      operationId: 'Purchases_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Purchases.',
      tags: ['Purchases'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemPurchaseDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/purchases/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'SUP3',
                    acEntries: [
                      {
                        accountCode: 'PU03',
                        analysisCategoryId: 10441,
                        description: 'PUR 3',
                        id: 12518,
                        value: 90.91,
                      },
                    ],
                    bookTranTypeId: 4,
                    customFields: [],
                    detailCollection: [],
                    entryDate: '2016-06-01T00:00:00',
                    id: 13380,
                    isDiscrepancyAccepted: false,
                    netGoods: 0,
                    netServices: 0,
                    note: 'Supplier 3',
                    postponedAccounting: false,
                    procDate: '2016-06-24T00:00:00',
                    reference: '000001',
                    supplierId: 10173,
                    timestamp: 'eDVgcBIe2wg=',
                    total: 100,
                    totalNet: 90.91,
                    totalVAT: 9.09,
                    unallocated: 100,
                    unpaid: 100,
                    vatEntries: [{ amount: 90.91, id: 12267, percentage: 10, vatRateId: 10317 }],
                    vatTypeId: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PurchaseDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Purchases.',
      tags: ['Purchases'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/purchases/:id',
    describeRoute({
      operationId: 'Purchases_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Purchase.',
      tags: ['Purchases'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(PurchaseDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/purchases/:id',
    describeRoute({
      operationId: 'Purchases_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Purchase.',
      tags: ['Purchases'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quotes',
    describeRoute({
      operationId: 'Quote_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: null,
                        closedDate: null,
                        comments: 'Sample',
                        companyId: 40449,
                        customFields: null,
                        customerOwnerId: 70583,
                        customerOwnerName: 'Customer 1',
                        ddNumber: 'Sample',
                        deliveryList: null,
                        deliveryTo: null,
                        entryDate: '2017-01-01T00:00:00',
                        id: 1,
                        layoutType: 1,
                        note: null,
                        poNumber: 'Sample',
                        procDate: '2017-01-05T00:00:00',
                        productTrans: [
                          {
                            acEntries: [
                              {
                                accountCode: 'sample',
                                analysisCategoryId: 40888,
                                companyId: 40449,
                                id: 1,
                                quoteProductTranId: 40277,
                                value: 100,
                              },
                            ],
                            amount: 10,
                            companyId: 40449,
                            id: 40277,
                            percentage: 0,
                            productCode: 'PRO1',
                            productId: 20107,
                            quantity: 1,
                            tranNotes: ['Product'],
                            unitPrice: 100,
                            vatAmount: 10,
                            vatAnalysisTypeId: 0,
                            vatRateId: 30657,
                          },
                        ],
                        reference: '000032',
                        saleInvoiceId: 30044,
                        saleRepCode: null,
                        saleRepId: 75783,
                        timeStamp: 'QvpkcBIe2wg=',
                        total: 110,
                        totalNet: 100,
                        totalVat: 10,
                        vatTypeId: 1,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultQuoteDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Quotes.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
      tags: ['Quote'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes',
    describeRoute({
      operationId: 'Quote_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Quote.',
      tags: ['Quote'],
    }),
    validator('json', toStandardSchemaV1(QuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/batch',
    describeRoute({
      operationId: 'Quote_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Quote.',
      tags: ['Quote'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemQuoteDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/close/:id',
    describeRoute({
      operationId: 'Quote_Close',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Close a Quote.',
      tags: ['Quote'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/createQuoteWithGeneratingReference',
    describeRoute({
      operationId: 'Quote_Post_CreateQuoteWithGeneratingReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Quote with auto generating reference.',
      tags: ['Quote'],
    }),
    validator('json', toStandardSchemaV1(QuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/quotes/generateSaleInvoice',
    describeRoute({
      operationId: 'Quote_Post_GenerateSaleInvoice',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary:
        'Generate a sale invoice from a Quote.\r\nWhen sale invoice is empty, new sale invoice will be generated from Quote.',
      tags: ['Quote'],
    }),
    validator('json', toStandardSchemaV1(QuoteGeneratingInvoiceDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/reopen/:id',
    describeRoute({
      operationId: 'Quote_Reopen',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Reopen a Quote.',
      tags: ['Quote'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quotes/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: null,
                    closedDate: null,
                    comments: 'Sample',
                    companyId: 40449,
                    customFields: null,
                    customerOwnerId: 70583,
                    customerOwnerName: 'Customer 1',
                    ddNumber: 'Sample',
                    deliveryList: null,
                    deliveryTo: null,
                    entryDate: '2017-01-01T00:00:00',
                    id: 1,
                    layoutType: 1,
                    note: null,
                    poNumber: 'Sample',
                    procDate: '2017-01-05T00:00:00',
                    productTrans: [
                      {
                        acEntries: [
                          {
                            accountCode: 'sample',
                            analysisCategoryId: 40888,
                            companyId: 40449,
                            id: 1,
                            quoteProductTranId: 40277,
                            value: 100,
                          },
                        ],
                        amount: 10,
                        companyId: 40449,
                        id: 40277,
                        percentage: 0,
                        productCode: 'PRO1',
                        productId: 20107,
                        quantity: 1,
                        tranNotes: ['Product'],
                        unitPrice: 100,
                        vatAmount: 10,
                        vatAnalysisTypeId: 0,
                        vatRateId: 30657,
                      },
                    ],
                    reference: '000032',
                    saleInvoiceId: 30044,
                    saleRepCode: null,
                    saleRepId: 75783,
                    timeStamp: 'FSFscBIe2wg=',
                    total: 110,
                    totalNet: 100,
                    totalVat: 10,
                    vatTypeId: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Quote.',
      tags: ['Quote'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/quotes/:id',
    describeRoute({
      operationId: 'Quote_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Quote.',
      tags: ['Quote'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(QuoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/quotes/:id',
    describeRoute({
      operationId: 'Quote_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Quote.',
      tags: ['Quote'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sales',
    describeRoute({
      operationId: 'Sales_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'code',
                        acEntries: [
                          {
                            accountCode: '000',
                            analysisCategoryId: 1,
                            description: 'AnCat 1',
                            id: 1,
                            value: 20,
                          },
                          {
                            accountCode: '000',
                            analysisCategoryId: 1,
                            description: 'AnCat 2',
                            id: 2,
                            value: 10,
                          },
                        ],
                        bookTranTypeId: 6,
                        customFields: [
                          {
                            description: 'acudf_1',
                            id: 1,
                            userDefinedFieldId: 1,
                            value: 'acudfv_1',
                          },
                        ],
                        customerId: 1,
                        details: 'detail_1',
                        entryDate: '2011-01-01T00:00:00',
                        id: 1,
                        loType: '1',
                        note: 'note_1',
                        procDate: '2011-01-01T00:00:00',
                        reference: '000001',
                        timestamp: 'kqp1cBIe2wg=',
                        total: 82.5,
                        totalNet: 70,
                        totalVAT: 12.5,
                        unpaid: 12.5,
                        vatEntries: [
                          { amount: 30, id: 1, percentage: 15, vatRateId: 1 },
                          { amount: 40, id: 2, percentage: 20, vatRateId: 2 },
                        ],
                        vatTypeId: 1,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSalesQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Sales Entries, Sales Invoices and Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['Sales'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesCreditNotes',
    describeRoute({
      operationId: 'SalesCreditNotes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'CUS3',
                        bookTranTypeId: 7,
                        customFields: [
                          {
                            description: 'acudf_1',
                            id: 1,
                            userDefinedFieldId: 1,
                            value: 'acudfv_1',
                          },
                          {
                            description: 'acudf_2',
                            id: 2,
                            userDefinedFieldId: 1,
                            value: 'acudfv_2',
                          },
                        ],
                        customerId: 70585,
                        deliveryTo: ['dt_1', 'dt_2'],
                        details: 'detail_1',
                        entryDate: '2016-06-01T00:00:00',
                        id: 75813,
                        loType: '1',
                        netGoods: null,
                        netServices: null,
                        note: 'Customer 3',
                        ourReference: 'ddNumber_1',
                        procDate: '2016-06-24T00:00:00',
                        productTrans: [
                          {
                            acEntries: [
                              {
                                accountCode: 'SA02',
                                analysisCategoryId: 40889,
                                description: 'AnCat1',
                                id: 73455,
                                value: -200,
                              },
                            ],
                            amount: -220,
                            amountNet: -200,
                            id: 51820,
                            percentage: 10,
                            productCode: 'PRO2',
                            productId: 20108,
                            quantity: -1,
                            tranNotes: ['tn_1', 'tn_2'],
                            unitPrice: 200,
                            vat: -20,
                            vatAnalysisTypeId: 0,
                            vatRateId: 30657,
                          },
                        ],
                        quoteId: null,
                        reference: '000001',
                        saleRepCode: null,
                        saleRepId: 33110,
                        timestamp: '7l9/cBIe2wg=',
                        total: -220,
                        totalNet: -200,
                        totalVAT: -20,
                        unpaid: -220,
                        vatTypeId: 1,
                        yourReference: 'poNumber_1',
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSalesCreditNoteQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['SalesCreditNotes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesCreditNotes',
    describeRoute({
      operationId: 'SalesCreditNotes_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Sales Credit Note.',
      tags: ['SalesCreditNotes'],
    }),
    validator('json', toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesCreditNotes/batch',
    describeRoute({
      operationId: 'SalesCreditNotes_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Sales Credit Notes.',
      tags: ['SalesCreditNotes'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemSalesInvoiceCreditNoteDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesCreditNotes/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'CUS3',
                    bookTranTypeId: 7,
                    customFields: [
                      { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
                      { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
                    ],
                    customerId: 70585,
                    deliveryTo: ['dt_1', 'dt_2'],
                    details: 'detail_1',
                    entryDate: '2016-06-01T00:00:00',
                    id: 75813,
                    loType: '1',
                    netGoods: null,
                    netServices: null,
                    note: 'Customer 3',
                    ourReference: 'ddNumber_1',
                    procDate: '2016-06-24T00:00:00',
                    productTrans: [
                      {
                        acEntries: [
                          {
                            accountCode: 'SA02',
                            analysisCategoryId: 40889,
                            description: 'AnCat1',
                            id: 73455,
                            value: -200,
                          },
                        ],
                        amount: -220,
                        amountNet: -200,
                        id: 51820,
                        percentage: 10,
                        productCode: 'PRO2',
                        productId: 20108,
                        quantity: -1,
                        tranNotes: ['tn_1', 'tn_2'],
                        unitPrice: 200,
                        vat: -20,
                        vatAnalysisTypeId: 0,
                        vatRateId: 30657,
                      },
                    ],
                    quoteId: null,
                    reference: '000001',
                    saleRepCode: null,
                    saleRepId: 33110,
                    timestamp: 'ksKBcBIe2wg=',
                    total: -220,
                    totalNet: -200,
                    totalVAT: -20,
                    unpaid: -220,
                    vatTypeId: 1,
                    yourReference: 'poNumber_1',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Sales Credit Note.',
      tags: ['SalesCreditNotes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesCreditNotes/:id',
    describeRoute({
      operationId: 'SalesCreditNotes_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Sales Credit Note.',
      tags: ['SalesCreditNotes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesCreditNotes/:id',
    describeRoute({
      operationId: 'SalesCreditNotes_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Sales Credit Note.',
      tags: ['SalesCreditNotes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesEntries',
    describeRoute({
      operationId: 'SalesEntries_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'code',
                        acEntries: [
                          {
                            accountCode: 'SA01',
                            analysisCategoryId: 40888,
                            description: 'SAL 1',
                            id: 73450,
                            value: 636.36,
                          },
                        ],
                        bookTranTypeId: 5,
                        customFields: [
                          {
                            description: 'acudf_1',
                            id: 1,
                            userDefinedFieldId: 1,
                            value: 'acudfv_1',
                          },
                          {
                            description: 'acudf_2',
                            id: 2,
                            userDefinedFieldId: 1,
                            value: 'acudfv_2',
                          },
                        ],
                        customerId: 70583,
                        detailCollection: [],
                        details: 'detail_1',
                        entryDate: '2011-01-01T00:00:00',
                        id: 1,
                        netGoods: 0,
                        netServices: 0,
                        note: 'Customer 1',
                        procDate: '2011-01-01T00:00:00',
                        reference: '000001',
                        timestamp: '9ySEcBIe2wg=',
                        total: 700,
                        totalNet: 636.36,
                        totalVAT: 63.64,
                        unpaid: 0,
                        vatEntries: [
                          { amount: 636.36, id: 63649, percentage: 10, vatRateId: 30657 },
                        ],
                        vatTypeId: 1,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSalesEntryQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Sales Entries. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['SalesEntries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesEntries',
    describeRoute({
      operationId: 'SalesEntries_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Sales Entry.',
      tags: ['SalesEntries'],
    }),
    validator('json', toStandardSchemaV1(SalesEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesEntries/batch',
    describeRoute({
      operationId: 'SalesEntries_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Sales Entries.',
      tags: ['SalesEntries'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemSalesEntryDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesEntries/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'code',
                    acEntries: [
                      {
                        accountCode: 'SA01',
                        analysisCategoryId: 40888,
                        description: 'SAL 1',
                        id: 73450,
                        value: 636.36,
                      },
                    ],
                    bookTranTypeId: 5,
                    customFields: [
                      { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
                      { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
                    ],
                    customerId: 70583,
                    detailCollection: [],
                    details: 'detail_1',
                    entryDate: '2011-01-01T00:00:00',
                    id: 1,
                    netGoods: 0,
                    netServices: 0,
                    note: 'Customer 1',
                    procDate: '2011-01-01T00:00:00',
                    reference: '000001',
                    timestamp: 'wumIcBIe2wg=',
                    total: 700,
                    totalNet: 636.36,
                    totalVAT: 63.64,
                    unpaid: 0,
                    vatEntries: [{ amount: 636.36, id: 63649, percentage: 10, vatRateId: 30657 }],
                    vatTypeId: 1,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SalesEntryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Sales Entry.',
      tags: ['SalesEntries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesEntries/:id',
    describeRoute({
      operationId: 'SalesEntries_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Sales Entry.',
      tags: ['SalesEntries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SalesEntryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesEntries/:id',
    describeRoute({
      operationId: 'SalesEntries_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Sales Entry.',
      tags: ['SalesEntries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesInvoices',
    describeRoute({
      operationId: 'SalesInvoices_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        acCode: 'CUS3',
                        bookTranTypeId: 7,
                        customFields: [
                          {
                            description: 'acudf_1',
                            id: 1,
                            userDefinedFieldId: 1,
                            value: 'acudfv_1',
                          },
                          {
                            description: 'acudf_2',
                            id: 2,
                            userDefinedFieldId: 1,
                            value: 'acudfv_2',
                          },
                        ],
                        customerId: 70585,
                        deliveryTo: ['dt_1', 'dt_2'],
                        details: 'detail_1',
                        entryDate: '2016-06-01T00:00:00',
                        id: 75813,
                        loType: '1',
                        netGoods: null,
                        netServices: null,
                        note: 'Customer 3',
                        ourReference: 'ddNumber_1',
                        procDate: '2016-06-24T00:00:00',
                        productTrans: [
                          {
                            acEntries: [
                              {
                                accountCode: 'SA02',
                                analysisCategoryId: 40889,
                                description: 'AnCat1',
                                id: 73455,
                                value: -200,
                              },
                            ],
                            amount: -220,
                            amountNet: -200,
                            id: 51820,
                            percentage: 10,
                            productCode: 'PRO2',
                            productId: 20108,
                            quantity: -1,
                            tranNotes: ['tn_1', 'tn_2'],
                            unitPrice: 200,
                            vat: -20,
                            vatAnalysisTypeId: 0,
                            vatRateId: 30657,
                          },
                        ],
                        quoteId: null,
                        reference: '000001',
                        saleRepCode: null,
                        saleRepId: 33110,
                        timestamp: 'XUyLcBIe2wg=',
                        total: -220,
                        totalNet: -200,
                        totalVAT: -20,
                        unpaid: -220,
                        vatTypeId: 1,
                        yourReference: 'poNumber_1',
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSalesInvoiceQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Sales Invoices. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      tags: ['SalesInvoices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesInvoices',
    describeRoute({
      operationId: 'SalesInvoices_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Sales Invoice.',
      tags: ['SalesInvoices'],
    }),
    validator('json', toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesInvoices/batch',
    describeRoute({
      operationId: 'SalesInvoices_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Sales Invoices.',
      tags: ['SalesInvoices'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemSalesInvoiceCreditNoteDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    describeRoute({
      operationId: 'SalesInvoices_Post_CreateSaleInvoiceWithGeneratingReference',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Sale Invoice with auto generating reference.',
      tags: ['SalesInvoices'],
    }),
    validator('json', toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesInvoices/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    acCode: 'CUS3',
                    bookTranTypeId: 7,
                    customFields: [
                      { description: 'acudf_1', id: 1, userDefinedFieldId: 1, value: 'acudfv_1' },
                      { description: 'acudf_2', id: 2, userDefinedFieldId: 1, value: 'acudfv_2' },
                    ],
                    customerId: 70585,
                    deliveryTo: ['dt_1', 'dt_2'],
                    details: 'detail_1',
                    entryDate: '2016-06-01T00:00:00',
                    id: 75813,
                    loType: '1',
                    netGoods: null,
                    netServices: null,
                    note: 'Customer 3',
                    ourReference: 'ddNumber_1',
                    procDate: '2016-06-24T00:00:00',
                    productTrans: [
                      {
                        acEntries: [
                          {
                            accountCode: 'SA02',
                            analysisCategoryId: 40889,
                            description: 'AnCat1',
                            id: 73455,
                            value: -200,
                          },
                        ],
                        amount: -220,
                        amountNet: -200,
                        id: 51820,
                        percentage: 10,
                        productCode: 'PRO2',
                        productId: 20108,
                        quantity: -1,
                        tranNotes: ['tn_1', 'tn_2'],
                        unitPrice: 200,
                        vat: -20,
                        vatAnalysisTypeId: 0,
                        vatRateId: 30657,
                      },
                    ],
                    quoteId: null,
                    reference: '000001',
                    saleRepCode: null,
                    saleRepId: 33110,
                    timestamp: 'XUyLcBIe2wg=',
                    total: -220,
                    totalNet: -200,
                    totalVAT: -20,
                    unpaid: -220,
                    vatTypeId: 1,
                    yourReference: 'poNumber_1',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single Sales Invoice.',
      tags: ['SalesInvoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesInvoices/:id',
    describeRoute({
      operationId: 'SalesInvoices_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Sales Invoice.',
      tags: ['SalesInvoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SalesInvoiceCreditNoteDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesInvoices/:id',
    describeRoute({
      operationId: 'SalesInvoices_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Sales Invoice.',
      tags: ['SalesInvoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReps',
    describeRoute({
      operationId: 'SalesRep_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        code: 'SR0001',
                        companyId: 123456,
                        email: 'example@gmail.com',
                        id: 1,
                        name: 'Sales Rep 1',
                        phone: '1234567890',
                        timeStamp: '6RCQcBIe2wg=',
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSaleRepsDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s SaleRep.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
      tags: ['SalesRep'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/salesReps',
    describeRoute({
      operationId: 'SalesRep_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new SaleRep.',
      tags: ['SalesRep'],
    }),
    validator('json', toStandardSchemaV1(SaleRepsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesReps/batch',
    describeRoute({
      operationId: 'SalesRep_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Sale Rep.',
      tags: ['SalesRep'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemSaleRepsDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/salesReps/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SaleRepsDtoSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Returns information about a single SaleRep.',
      tags: ['SalesRep'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/salesReps/:id',
    describeRoute({
      operationId: 'SalesRep_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Sale Rep.',
      tags: ['SalesRep'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SaleRepsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/salesReps/:id',
    describeRoute({
      operationId: 'SalesRep_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Sale Rep.',
      tags: ['SalesRep'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers',
    describeRoute({
      operationId: 'Suppliers_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 1,
                    Items: [
                      {
                        accountName: 'Supplier Bank Acc',
                        accountNumber: '12345678',
                        additionalEmails: ['email2@example.com', 'email3@example.com'],
                        address: ['Address Line 1', 'Address Line 2'],
                        authCode: 'VATEXCODE222',
                        bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
                        businessIdentifierCode: null,
                        code: 'S001',
                        contact: 'John Smith',
                        eFTReference: 'Reference',
                        email: 'supplier@email.com',
                        fax: '1234567890',
                        id: 10589,
                        internationalBankAccountNumber: null,
                        mobile: '1234567890',
                        name: 'Supplier Name',
                        ourCode: 'OURCODE111',
                        ownerTypeId: 3,
                        phone: '1234596970',
                        postponedAccounting: false,
                        timestamp: 'aHOScBIe2wg=',
                        vatAnalysisTypeId: 1,
                        vatReg: 'VATCODE0001',
                        vatType: 2,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultSupplierQueryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Suppliers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      tags: ['Suppliers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/suppliers',
    describeRoute({
      operationId: 'Suppliers_Post',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Creates a new Supplier.',
      tags: ['Suppliers'],
    }),
    validator('json', toStandardSchemaV1(SupplierDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/batch',
    describeRoute({
      operationId: 'Suppliers_ProcessBatch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Processes a batch of Suppliers.',
      tags: ['Suppliers'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(BatchItemSupplierDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accountName: 'Supplier Bank Acc',
                    accountNumber: '12345678',
                    additionalEmails: ['email2@example.com', 'email3@example.com'],
                    address: ['Address Line 1', 'Address Line 2'],
                    authCode: 'VATEXCODE222',
                    bank: { branch: 'Bank', id: 1, name: 'bank Name', sortCode: 'B01' },
                    businessIdentifierCode: null,
                    code: 'S001',
                    contact: 'John Smith',
                    eFTReference: 'Reference',
                    email: 'supplier@email.com',
                    fax: '1234567890',
                    id: 10589,
                    internationalBankAccountNumber: null,
                    mobile: '1234567890',
                    name: 'Supplier Name',
                    ourCode: 'OURCODE111',
                    ownerTypeId: 3,
                    phone: '1234596970',
                    postponedAccounting: false,
                    timestamp: '4jeXcBIe2wg=',
                    vatAnalysisTypeId: 1,
                    vatReg: 'VATCODE0001',
                    vatType: 2,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SupplierDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        "Returns information about a single Supplier. You may specify that Supplier's ledger balance should be calculated.",
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/suppliers/:id',
    describeRoute({
      operationId: 'Suppliers_Put',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Updates an existing Supplier.',
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SupplierDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/suppliers/:id',
    describeRoute({
      operationId: 'Suppliers_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Removes an existing Supplier.',
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ timestamp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/accountTrans',
    describeRoute({
      operationId: 'Suppliers_GetAccountTrans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      bookTranId: 0,
                      bookTranTypeId: 0,
                      bookTransactionReference: 'O/Bal',
                      bookTypeDesc: 'Opening Balance',
                      credit: 0,
                      debit: 30,
                      id: 2,
                      procDate: '2012-12-31T00:00:00',
                    },
                    {
                      bookTranId: 0,
                      bookTranTypeId: 0,
                      bookTransactionReference: '0000001',
                      bookTypeDesc: 'Bank Payment',
                      credit: 0,
                      debit: 10,
                      id: 9,
                      procDate: '2012-12-31T00:00:00',
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(AccountTranDtoSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of Supplier's account transactions.",
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalance',
    describeRoute({
      operationId: 'Suppliers_GetOpeningBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    currentMonth: 10,
                    oneMonthOld: 20,
                    threeMonthsOld: 40,
                    twoMonthsOld: 30,
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(OwnerOpeningBalanceInPeriodsDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/suppliers/:itemId/openingBalanceList',
    describeRoute({
      operationId: 'Suppliers_GetOpeningBalanceList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      entryDate: '2011-01-01T00:00:00',
                      id: 1,
                      procDate: '2011-02-01T00:00:00',
                      reference: 'O/Bal',
                      timestamp: 'OJqZcBIe2wg=',
                      total: 10,
                      totalVAT: 1.3,
                      unpaid: 0,
                      vatEntries: [{ amount: 8.7, vatRateId: 1 }],
                    },
                    {
                      entryDate: '2011-01-01T00:00:00',
                      id: 2,
                      procDate: '2011-02-01T00:00:00',
                      reference: 'O/Bal',
                      timestamp: 'OJqZcBIe2wg=',
                      total: 20,
                      totalVAT: 3.33,
                      unpaid: 0,
                      vatEntries: [{ amount: 16.77, vatRateId: 2 }],
                    },
                  ],
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(OwnerOpeningBalanceDtoSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: "Returns a list of Supplier's opening balance transactions.",
      tags: ['Suppliers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/userDefinedFields',
    describeRoute({
      operationId: 'UserDefinedFields_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 5,
                    Items: [
                      { categoryTypeId: 19, description: 'acudf_1_1', id: 1, orderIndex: 1 },
                      { categoryTypeId: 19, description: 'acudf_1_2', id: 2, orderIndex: 2 },
                      { categoryTypeId: 19, description: 'acudf_1_3', id: 3, orderIndex: 3 },
                      { categoryTypeId: 17, description: 'acudf_3', id: 5, orderIndex: 1 },
                      { categoryTypeId: 20, description: 'acudf_2', id: 4, orderIndex: 1 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultUserDefinedFieldDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s User Defined Fields. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      tags: ['UserDefinedFields'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vatAnalysisTypes',
    describeRoute({
      operationId: 'VatAnalysisTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      { description: 'None', id: 0 },
                      { description: 'Goods', id: 1 },
                      { description: 'Services', id: 2 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultVatAnalysisTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Vat Analysis Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['VatAnalysisTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vatCategories',
    describeRoute({
      operationId: 'VatCategories_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 3,
                    Items: [
                      { description: 'Purchases For Resale', id: 1 },
                      { description: 'Purchases Not For Resale', id: 2 },
                      { description: 'Sales', id: 3 },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultVatCategoryDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Vat Categories. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['VatCategories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vatCategories/vatRates',
    describeRoute({
      operationId: 'VatCategories_ProcessVatRates',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'OK',
        },
      },
      summary: 'Process Vat Rates',
      tags: ['VatCategories'],
    }),
    validator('json', toStandardSchemaV1(Type.Array(VatRatesByVatCategoryDtoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vatRates',
    describeRoute({
      operationId: 'VatRates_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 4,
                    Items: [
                      {
                        id: 2,
                        isActive: true,
                        isDefault: false,
                        orderIndex: 2,
                        percentage: 20,
                        timestamp: null,
                        vatCategoryId: 3,
                      },
                      {
                        id: 3,
                        isActive: true,
                        isDefault: false,
                        orderIndex: 1,
                        percentage: 25,
                        timestamp: null,
                        vatCategoryId: 1,
                      },
                      {
                        id: 1,
                        isActive: true,
                        isDefault: true,
                        orderIndex: 1,
                        percentage: 15,
                        timestamp: null,
                        vatCategoryId: 3,
                      },
                      {
                        id: 4,
                        isActive: true,
                        isDefault: false,
                        orderIndex: 4,
                        percentage: 30,
                        timestamp: null,
                        vatCategoryId: 4,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultVatRateDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of company\'s Vat Rates. Supports OData querying protocol.\r\nFiltering is allowed by "vatCategoryId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      tags: ['VatRates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vatTypes',
    describeRoute({
      operationId: 'VatTypes_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    Count: 6,
                    Items: [
                      {
                        code: '',
                        description: 'Domestic',
                        id: 1,
                        isNotApplicable: false,
                        isOnlyZero: false,
                      },
                      {
                        code: 'E',
                        description: 'Other EU',
                        id: 2,
                        isNotApplicable: false,
                        isOnlyZero: false,
                      },
                      {
                        code: 'F',
                        description: 'Foreign - Non EU',
                        id: 3,
                        isNotApplicable: false,
                        isOnlyZero: false,
                      },
                      {
                        code: 'X',
                        description: 'VAT Exempt',
                        id: 4,
                        isNotApplicable: false,
                        isOnlyZero: true,
                      },
                      {
                        code: 'N',
                        description: 'Not Applicable',
                        id: 5,
                        isNotApplicable: true,
                        isOnlyZero: false,
                      },
                      {
                        code: 'R',
                        description: 'Reverse Charge',
                        id: 6,
                        isNotApplicable: false,
                        isOnlyZero: false,
                      },
                    ],
                    NextPageLink: '',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PageResultVatTypeDtoSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns a list of global Vat Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      tags: ['VatTypes'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
