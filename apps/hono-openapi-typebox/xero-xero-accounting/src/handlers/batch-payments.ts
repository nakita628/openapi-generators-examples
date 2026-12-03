import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchPaymentsSchema,
  BatchPaymentDeleteSchema,
  BatchPaymentDeleteByUrlParamSchema,
  HistoryRecordsSchema,
  _400ErrorResponse,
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

export const batchPaymentsHandler = new Hono()
  .get(
    '/BatchPayments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBatchPayments',
      summary: 'Retrieves either one or many batch payments for invoices',
      responses: {
        '200': {
          description:
            'Success - return response of type BatchPayments array of BatchPayment objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPaymentsSchema)),
              example: {
                Id: '6ab84949-4fe5-4788-a135-4d8f690d24d7',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550866184006)/',
                BatchPayments: [
                  {
                    Account: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      CurrencyCode: 'NZD',
                    },
                    Reference: 'Hello World',
                    BatchPaymentID: 'd0e9bbbf-5b8a-48b6-906a-035591fcb061',
                    DateString: '2017-11-28T00:00:00',
                    Date: '/Date(1511827200000+0000)/',
                    Payments: [
                      {
                        Invoice: {
                          InvoiceID: '0975dec2-0cf6-498d-9c9f-c6775b45c61d',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '97ec2ef8-f4d6-4de5-9f2a-385d41cdc2fc',
                        Amount: 200,
                        BankAmount: 200,
                      },
                      {
                        Invoice: {
                          InvoiceID: '600982d9-6605-4e11-afa1-d8dec2be7b52',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: 'e232795f-b919-4865-a754-12f6ae8402c0',
                        Amount: 200,
                        BankAmount: 200,
                      },
                      {
                        Invoice: {
                          InvoiceID: '99a2bd54-4ab1-413c-90bb-57f6464fe5d6',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: 'c2d571a5-38ff-4d37-9d43-dfadb4ad53ff',
                        Amount: 200,
                        BankAmount: 200,
                      },
                      {
                        Invoice: {
                          InvoiceID: 'c81942c8-bfc5-4c88-a21a-b892a4a8c1c5',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '0f3c18dc-49bd-47a4-a875-03c84a29978f',
                        Amount: 200,
                        BankAmount: 200,
                      },
                      {
                        Invoice: {
                          InvoiceID: '6c9a1d89-8319-42f6-87d6-7690e748af85',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '43541eed-f3ac-44ac-88cb-9fe1cb7ed8b8',
                        Amount: 200,
                        BankAmount: 200,
                      },
                    ],
                    Type: 'RECBATCH',
                    Status: 'AUTHORISED',
                    TotalAmount: 1000,
                    UpdatedDateUTC: '/Date(1511893792820+0000)/',
                    IsReconciled: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBatchPayment',
      summary: 'Creates one or many batch payments for invoices',
      responses: {
        '200': {
          description:
            'Success - return response of type BatchPayments array of BatchPayment objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPaymentsSchema)),
              example: {
                Id: '424745ed-6356-46ad-87d4-3585f9062fb4',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550865988111)/',
                BatchPayments: [
                  {
                    Account: {
                      AccountID: '5ec2f302-cd60-4f8b-a915-9229dd45e6fa',
                      CurrencyCode: 'NZD',
                    },
                    Reference: 'Foobar123',
                    BatchPaymentID: 'd318c343-208e-49fe-b04a-45642349bcf1',
                    DateString: '2019-02-22T00:00:00',
                    Date: '/Date(1550793600000+0000)/',
                    Payments: [
                      {
                        Invoice: {
                          InvoiceID: '3323652c-155e-433b-8a73-4dde7cfbf410',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: 'c05098fa-ae3c-4f00-80ec-0a9df07dedff',
                        Amount: 1,
                        BankAmount: 1,
                      },
                      {
                        Invoice: {
                          InvoiceID: 'e4abafb4-1f5b-4d9f-80b3-9a7b815bc302',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '96409489-2f7d-4804-9a6d-6b939b0e038a',
                        Amount: 1,
                        BankAmount: 1,
                      },
                      {
                        Invoice: {
                          InvoiceID: 'e6039672-b161-40cd-b07b-a0178e7186ad',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: 'd2796067-bf71-4f06-b386-81f1454fa866',
                        Amount: 1,
                        BankAmount: 1,
                      },
                    ],
                    Type: 'RECBATCH',
                    Status: 'AUTHORISED',
                    TotalAmount: 3,
                    UpdatedDateUTC: '/Date(1550865987783+0000)/',
                    IsReconciled: false,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          summarizeErrors: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchPaymentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteBatchPayment',
      summary: 'Updates a specific batch payment for invoices and credit notes',
      responses: {
        '200': {
          description:
            'Success - return response of type BatchPayments array for updated BatchPayment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPaymentsSchema)),
              example: {
                Id: 'ee23328c-4a8b-4ee7-8fb6-9796ffab9cb0',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1583945852489)/',
                BatchPayments: [
                  {
                    Account: {
                      AccountID: 'efb6e3a4-3156-4cee-bfe1-a282a3cc1d8f',
                      CurrencyCode: 'NZD',
                    },
                    BatchPaymentID: 'b649632e-2782-4c74-95a5-d994d7140ed9',
                    DateString: '2022-08-01T00:00:00',
                    Date: '/Date(1659312000000+0000)/',
                    Payments: [],
                    Type: 'PAYBATCH',
                    Status: 'DELETED',
                    TotalAmount: 18,
                    UpdatedDateUTC: '/Date(1659377631813+0000)/',
                    IsReconciled: false,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchPaymentDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBatchPayment',
      summary: 'Retrieves a specific batch payment using a unique batch payment Id',
      responses: {
        '200': {
          description:
            'Success - return response of type BatchPayments array with matching batch payment Id',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPaymentsSchema)),
              example: {
                Id: '6ab84949-4fe5-4788-a135-4d8f690d24d7',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550866184006)/',
                BatchPayments: [
                  {
                    Account: {
                      AccountID: '13918178-849a-4823-9a31-57b7eac713d7',
                      CurrencyCode: 'NZD',
                    },
                    Reference: 'ref',
                    BatchPaymentID: '44a1013e-4946-4a73-b207-dfe5424a5ea5',
                    DateString: '2018-10-03T00:00:00',
                    Date: '/Date(1538524800000+0000)/',
                    Payments: [
                      {
                        Invoice: {
                          InvoiceID: '5aa9451d-95d1-4f95-a966-bbab2573f71c',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: 'a22a64cb-364e-43fa-9a1f-bb2cd1f4adde',
                        Reference: 'ref/cheque',
                        Amount: 913.55,
                        BankAmount: 913.55,
                      },
                      {
                        Invoice: {
                          InvoiceID: '30a87092-31b5-4a2c-831e-327486533dd2',
                          CurrencyCode: 'AUD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '6e20be79-32d8-4ae1-978e-f76d9b245c02',
                        Amount: 495,
                        BankAmount: 540,
                      },
                      {
                        Invoice: {
                          InvoiceID: '86d6e00f-ef56-49f7-9a54-796ccd5ca057',
                          CurrencyCode: 'NZD',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                        PaymentID: '4ba761b8-5940-4a3f-bcdf-7775adb00332',
                        Amount: 3080,
                        BankAmount: 3080,
                      },
                    ],
                    Type: 'RECBATCH',
                    Status: 'AUTHORISED',
                    TotalAmount: 4533.55,
                    UpdatedDateUTC: '/Date(1538525239370+0000)/',
                    IsReconciled: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BatchPayments/:BatchPaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteBatchPaymentByUrlParam',
      summary: 'Updates a specific batch payment for invoices and credit notes',
      responses: {
        '200': {
          description:
            'Success - return response of type BatchPayments array for updated BatchPayment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BatchPaymentsSchema)),
              example: {
                Id: 'ee23328c-4a8b-4ee7-8fb6-9796ffab9cb0',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1583945852489)/',
                BatchPayments: [
                  {
                    Account: {
                      AccountID: 'efb6e3a4-3156-4cee-bfe1-a282a3cc1d8f',
                      CurrencyCode: 'NZD',
                    },
                    BatchPaymentID: 'b649632e-2782-4c74-95a5-d994d7140ed9',
                    DateString: '2022-08-01T00:00:00',
                    Date: '/Date(1659312000000+0000)/',
                    Payments: [],
                    Type: 'PAYBATCH',
                    Status: 'DELETED',
                    TotalAmount: 18,
                    UpdatedDateUTC: '/Date(1659377631813+0000)/',
                    IsReconciled: false,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchPaymentDeleteByUrlParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BatchPayments/:BatchPaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBatchPaymentHistory',
      summary: 'Retrieves history from a specific batch payment',
      responses: {
        '200': {
          description: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HistoryRecordsSchema)),
              example: {
                Id: 'c58e2f9c-baad-42a4-8bb7-f32b6f88fa04',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550898452503)/',
                HistoryRecords: [
                  {
                    Changes: 'Approved',
                    DateUTCString: '2017-11-28T18:29:52',
                    DateUTC: '/Date(1511893792813+0000)/',
                    User: 'Buzz Lightyear',
                    Details: '',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BatchPayments/:BatchPaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBatchPaymentHistoryRecord',
      summary: 'Creates a history record for a specific batch payment',
      responses: {
        '200': {
          description:
            'Success - return response of type HistoryRecords array of HistoryRecord objects',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HistoryRecordsSchema)),
              example: {
                Id: 'd7525479-3392-44c0-bb37-ff4a0b5df5bd',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550899400362)/',
                HistoryRecords: [
                  {
                    DateUTCString: '2019-02-23T05:23:20',
                    DateUTC: '/Date(1550899400362)/',
                    Details: 'Hello World',
                    ValidationErrors: [],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ BatchPaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(HistoryRecordsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
