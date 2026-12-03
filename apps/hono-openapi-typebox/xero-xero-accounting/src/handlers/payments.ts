import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HistoryRecordsSchema,
  PaymentsSchema,
  PaymentDeleteSchema,
  PaymentSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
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

export const paymentsHandler = new Hono()
  .get(
    '/Payments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPayments',
      summary: 'Retrieves payments for invoices and credit notes',
      responses: {
        '200': {
          description: 'Success - return response of type Payments array for all Payments',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentsSchema)),
              example: {
                Id: '9f310473-e1b5-4704-a25c-eec653deb596',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552431874205)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                Payments: [
                  {
                    PaymentID: '99ea7f6b-c513-4066-bc27-b7c65dcd76c2',
                    BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                    BatchPayment: {
                      Account: { AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942' },
                      BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                      Date: '/Date(1552521600000+0000)/',
                      Type: 'RECBATCH',
                      Status: 'AUTHORISED',
                      TotalAmount: '50.00',
                      UpdatedDateUTC: '/Date(1541176592690+0000)/',
                      IsReconciled: 'false',
                    },
                    Date: '/Date(1543449600000+0000)/',
                    BankAmount: 46,
                    Amount: 46,
                    Reference: '',
                    CurrencyRate: 1,
                    PaymentType: 'ACCRECPAYMENT',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1541176592690+0000)/',
                    UpdatedDateUTCString: '2018-11-02T16:36:32Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: { AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942', Code: '970' },
                    Invoice: {
                      Type: 'ACCREC',
                      InvoiceID: '046d8a6d-1ae1-4b4d-9340-5601bdf41b87',
                      InvoiceNumber: 'INV-0002',
                      Payments: [],
                      CreditNotes: [],
                      Prepayments: [],
                      Overpayments: [],
                      HasErrors: false,
                      IsDiscounted: false,
                      Contact: {
                        ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                        ContactNumber: '',
                        Name: 'Barney Rubble-83203',
                        Addresses: [],
                        Phones: [],
                        ContactGroups: [],
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      LineItems: [],
                      CurrencyCode: 'NZD',
                    },
                    HasValidationErrors: false,
                  },
                  {
                    PaymentID: '6b037c9b-2e5d-4905-84d3-eabfb3438242',
                    Date: '/Date(1552521600000+0000)/',
                    BankAmount: 2,
                    Amount: 2,
                    Reference: 'Too much',
                    CurrencyRate: 1,
                    PaymentType: 'ARCREDITPAYMENT',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1551812346173+0000)/',
                    UpdatedDateUTCString: '2019-03-05T18:59:06Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: { AccountID: '136ebd08-60ea-4592-8982-be92c153b53a', Code: '980' },
                    Invoice: {
                      Type: 'ACCRECCREDIT',
                      InvoiceID: '249f15fa-f2a7-4acc-8769-0984103f2225',
                      InvoiceNumber: 'CN-0005',
                      Payments: [],
                      CreditNotes: [],
                      Prepayments: [],
                      Overpayments: [],
                      HasErrors: false,
                      IsDiscounted: false,
                      Contact: {
                        ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                        ContactNumber: '',
                        Name: 'Liam Gallagher',
                        Addresses: [],
                        Phones: [],
                        ContactGroups: [],
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      LineItems: [],
                      CurrencyCode: 'NZD',
                    },
                    HasValidationErrors: false,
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
        Type.Object({
          where: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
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
    '/Payments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPayments',
      summary: 'Creates multiple payments for invoices or credit notes',
      responses: {
        '200': {
          description: 'Success - return response of type Payments array for newly created Payment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentsSchema)),
              example: {
                Id: '83b5715a-6a77-4c16-b5b8-2da08b5fde44',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552432238716)/',
                Payments: [
                  {
                    PaymentID: '61ed71fc-01bf-4eb8-8419-8a18789ff45f',
                    Date: '/Date(1552348800000+0000)/',
                    BankAmount: 1,
                    Amount: 1,
                    CurrencyRate: 1,
                    PaymentType: 'ACCRECPAYMENT',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1552432238623+0000)/',
                    UpdatedDateUTCString: '2019-03-12T23:10:38Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: {
                      AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942',
                      Code: '970',
                      Name: 'Owner A Funds Introduced',
                    },
                    Invoice: {
                      Type: 'ACCREC',
                      InvoiceID: 'c7c37b83-ac95-45ea-88ba-8ad83a5f22fe',
                      InvoiceNumber: 'INV-0004',
                      Reference: '',
                      Prepayments: [],
                      Overpayments: [],
                      AmountDue: 229,
                      AmountPaid: 1,
                      SentToContact: false,
                      CurrencyRate: 1,
                      HasErrors: false,
                      IsDiscounted: false,
                      Contact: {
                        ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                        Name: 'Barney Rubble-83203',
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      DateString: '2018-10-10T00:00:00',
                      Date: '/Date(1539129600000+0000)/',
                      DueDateString: '2018-10-18T00:00:00',
                      DueDate: '/Date(1539820800000+0000)/',
                      Status: 'AUTHORISED',
                      LineAmountTypes: 'Exclusive',
                      LineItems: [
                        {
                          Description: 'boo',
                          UnitAmount: 200,
                          TaxType: 'OUTPUT2',
                          TaxAmount: 30,
                          LineAmount: 200,
                          AccountCode: '200',
                          Tracking: [],
                          Quantity: 1,
                          LineItemID: '173dfdb9-43b5-4bd2-ae25-9419e662a3a7',
                          ValidationErrors: [],
                        },
                      ],
                      SubTotal: 200,
                      TotalTax: 30,
                      Total: 230,
                      UpdatedDateUTC: '/Date(1552432238623+0000)/',
                      UpdatedDateUTCString: '2019-03-12T23:10:38Z',
                      CurrencyCode: 'NZD',
                    },
                    HasValidationErrors: true,
                    ValidationErrors: [
                      { Message: 'Payment amount exceeds the amount outstanding on this document' },
                    ],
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
    validator('json', toStandardSchemaV1(PaymentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPayment',
      summary: 'Creates a single payment for invoice or credit notes',
      responses: {
        '200': {
          description: 'Success - return response of type Payments array for newly created Payment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentsSchema)),
              example: {
                Id: '83b5715a-6a77-4c16-b5b8-2da08b5fde44',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552432238716)/',
                Payments: [
                  {
                    PaymentID: '61ed71fc-01bf-4eb8-8419-8a18789ff45f',
                    Date: '/Date(1552348800000+0000)/',
                    BankAmount: 1,
                    Amount: 1,
                    CurrencyRate: 1,
                    PaymentType: 'ACCRECPAYMENT',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1552432238623+0000)/',
                    UpdatedDateUTCString: '2019-03-12T23:10:38Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: {
                      AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942',
                      Code: '970',
                      Name: 'Owner A Funds Introduced',
                    },
                    Invoice: {
                      Type: 'ACCREC',
                      InvoiceID: 'c7c37b83-ac95-45ea-88ba-8ad83a5f22fe',
                      InvoiceNumber: 'INV-0004',
                      Reference: '',
                      Prepayments: [],
                      Overpayments: [],
                      AmountDue: 229,
                      AmountPaid: 1,
                      SentToContact: false,
                      CurrencyRate: 1,
                      HasErrors: false,
                      IsDiscounted: false,
                      Contact: {
                        ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                        Name: 'Barney Rubble-83203',
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      DateString: '2018-10-10T00:00:00',
                      Date: '/Date(1539129600000+0000)/',
                      DueDateString: '2018-10-18T00:00:00',
                      DueDate: '/Date(1539820800000+0000)/',
                      Status: 'AUTHORISED',
                      LineAmountTypes: 'Exclusive',
                      LineItems: [
                        {
                          Description: 'boo',
                          UnitAmount: 200,
                          TaxType: 'OUTPUT2',
                          TaxAmount: 30,
                          LineAmount: 200,
                          AccountCode: '200',
                          Tracking: [],
                          Quantity: 1,
                          LineItemID: '173dfdb9-43b5-4bd2-ae25-9419e662a3a7',
                          ValidationErrors: [],
                        },
                      ],
                      SubTotal: 200,
                      TotalTax: 30,
                      Total: 230,
                      UpdatedDateUTC: '/Date(1552432238623+0000)/',
                      UpdatedDateUTCString: '2019-03-12T23:10:38Z',
                      CurrencyCode: 'NZD',
                    },
                    HasValidationErrors: true,
                    ValidationErrors: [
                      { Message: 'Payment amount exceeds the amount outstanding on this document' },
                    ],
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
    validator('json', toStandardSchemaV1(PaymentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Payments/:PaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPayment',
      summary:
        'Retrieves a specific payment for invoices and credit notes using a unique payment Id',
      responses: {
        '200': {
          description: 'Success - return response of type Payments array for specified Payment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentsSchema)),
              example: {
                Id: '4876f9ee-3a17-47d8-8c1b-84377c8f2998',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552431874852)/',
                Payments: [
                  {
                    PaymentID: '99ea7f6b-c513-4066-bc27-b7c65dcd76c2',
                    BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                    BatchPayment: {
                      Account: { AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942' },
                      BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                      Date: '/Date(1543449600000+0000)/',
                      Type: 'RECBATCH',
                      Status: 'AUTHORISED',
                      TotalAmount: '50.00',
                      UpdatedDateUTC: '/Date(1541176592690+0000)/',
                      IsReconciled: 'false',
                    },
                    Date: '/Date(1543449600000+0000)/',
                    BankAmount: 46,
                    Amount: 46,
                    CurrencyRate: 1,
                    PaymentType: 'ACCRECPAYMENT',
                    Status: 'AUTHORISED',
                    UpdatedDateUTC: '/Date(1541176592690+0000)/',
                    UpdatedDateUTCString: '2018-11-02T16:36:32Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: {
                      AccountID: '5690f1e8-1d02-4893-90c2-ee1a69eff942',
                      Code: '970',
                      Name: 'Owner A Funds Introduced',
                    },
                    Invoice: {
                      Type: 'ACCREC',
                      InvoiceID: '046d8a6d-1ae1-4b4d-9340-5601bdf41b87',
                      InvoiceNumber: 'INV-0002',
                      Reference: 'Red Fish, Blue Fish',
                      Payments: [
                        {
                          PaymentID: '99ea7f6b-c513-4066-bc27-b7c65dcd76c2',
                          Date: '/Date(1543449600000+0000)/',
                          Amount: 46,
                          CurrencyRate: 1,
                          HasAccount: false,
                          HasValidationErrors: false,
                        },
                      ],
                      Prepayments: [],
                      Overpayments: [],
                      AmountDue: 0,
                      AmountPaid: 46,
                      SentToContact: true,
                      CurrencyRate: 1,
                      HasErrors: false,
                      IsDiscounted: false,
                      Contact: {
                        ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                        Name: 'Barney Rubble-83203',
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      DateString: '2018-10-20T00:00:00',
                      Date: '/Date(1539993600000+0000)/',
                      DueDateString: '2018-12-30T00:00:00',
                      DueDate: '/Date(1546128000000+0000)/',
                      Status: 'PAID',
                      LineAmountTypes: 'Exclusive',
                      LineItems: [
                        {
                          Description: 'Acme Tires',
                          UnitAmount: 20,
                          TaxType: 'OUTPUT2',
                          TaxAmount: 6,
                          LineAmount: 40,
                          AccountCode: '200',
                          Tracking: [],
                          Quantity: 2,
                          LineItemID: '878d1688-a905-4866-ae91-5a772c2540c7',
                          ValidationErrors: [],
                        },
                      ],
                      SubTotal: 40,
                      TotalTax: 6,
                      Total: 46,
                      UpdatedDateUTC: '/Date(1541176592690+0000)/',
                      UpdatedDateUTCString: '2018-11-02T16:36:32Z',
                      CurrencyCode: 'NZD',
                      FullyPaidOnDate: '/Date(1543449600000+0000)/',
                    },
                    HasValidationErrors: false,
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
      toStandardSchemaV1(Type.Object({ PaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payments/:PaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deletePayment',
      summary: 'Updates a specific payment for invoices and credit notes',
      responses: {
        '200': {
          description: 'Success - return response of type Payments array for updated Payment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentsSchema)),
              example: {
                Id: 'ee23328c-4a8b-4ee7-8fb6-9796ffab9cb0',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1583945852489)/',
                Payments: [
                  {
                    PaymentID: 'c94c996b-1ab3-4ff3-ad19-1cdc77f30817',
                    Date: '/Date(1567382400000+0000)/',
                    BankAmount: 2,
                    Amount: 2,
                    Reference: 'foobar',
                    CurrencyRate: 1,
                    PaymentType: 'APCREDITPAYMENT',
                    Status: 'DELETED',
                    UpdatedDateUTC: '/Date(1583945852373+0000)/',
                    UpdatedDateUTCString: '2020-03-11T16:57:32Z',
                    HasAccount: true,
                    IsReconciled: false,
                    Account: {
                      AccountID: '57f261f0-e32d-4a7f-be82-22cd992c6367',
                      Code: '033',
                      Name: 'Checking account',
                    },
                    Invoice: {
                      Type: 'ACCPAYCREDIT',
                      InvoiceID: 'dba68ebc-c05a-4e2d-b97d-964349e5b8d6',
                      InvoiceNumber: '',
                      Reference: '',
                      Prepayments: [],
                      Overpayments: [],
                      AmountDue: 22,
                      AmountPaid: 0,
                      SentToContact: false,
                      CurrencyRate: 1,
                      IsDiscounted: false,
                      HasErrors: false,
                      Contact: {
                        ContactID: '216830cb-9a68-487e-928b-c1a7ccc4fc81',
                        Name: 'FooBar73005',
                        ContactPersons: [],
                        HasValidationErrors: false,
                      },
                      DateString: '2017-01-02T00:00:00',
                      Date: '/Date(1483315200000+0000)/',
                      Status: 'AUTHORISED',
                      LineAmountTypes: 'Exclusive',
                      LineItems: [
                        {
                          Description: 'Sample Item72716',
                          UnitAmount: 20,
                          TaxType: 'INPUT',
                          TaxAmount: 2,
                          LineAmount: 20,
                          AccountCode: '400',
                          Tracking: [],
                          Quantity: 1,
                          ValidationErrors: [],
                        },
                      ],
                      SubTotal: 20,
                      TotalTax: 2,
                      Total: 22,
                      UpdatedDateUTC: '/Date(1583945852363+0000)/',
                      UpdatedDateUTCString: '2020-03-11T16:57:32Z',
                      CurrencyCode: 'AUD',
                    },
                    HasValidationErrors: false,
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
      toStandardSchemaV1(Type.Object({ PaymentID: Type.String({ format: 'uuid' }) })),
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
    validator('json', toStandardSchemaV1(PaymentDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Payments/:PaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPaymentHistory',
      summary: 'Retrieves history records of a specific payment',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Payments/:PaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPaymentHistory',
      summary: 'Creates a history record for a specific payment',
      responses: {
        '200': HistoryRecordCreatedResponse,
        '400': {
          description:
            'A failed request due to validation error - API is not able to create HistoryRecord for Payments',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    DateUTCString: '2019-03-12T22:30:13',
                    DateUTC: '/Date(1552429813667)/',
                    Details: 'Hello World',
                    ValidationErrors: [
                      {
                        Message:
                          'The document with the supplied id was not found for this endpoint.',
                      },
                    ],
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
      toStandardSchemaV1(Type.Object({ PaymentID: Type.String({ format: 'uuid' }) })),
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
