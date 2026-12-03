import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllocationsSchema,
  AllocationSchema,
  HistoryRecordsSchema,
  OverpaymentsSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const overpaymentsHandler = new Hono()
  .get(
    '/Overpayments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getOverpayments',
      summary: 'Retrieves overpayments',
      responses: {
        '200': {
          description: 'Success - return response of type Overpayments array with all Overpayments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverpaymentsSchema)),
              example: {
                Id: 'c0ce675e-e5bc-4b2a-a20e-76a9eaedf89d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552428951416)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 5 },
                Overpayments: [
                  {
                    OverpaymentID: '098b4dcb-5622-4699-87f8-9d40c4ccceb3',
                    ID: '098b4dcb-5622-4699-87f8-9d40c4ccceb3',
                    Type: 'SPEND-OVERPAYMENT',
                    Reference: 'Reference for payment1',
                    RemainingCredit: 500,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: false,
                    Contact: {
                      ContactID: 'af3ffcc1-c578-4658-82f3-5d8d458cc7af',
                      Name: 'Daddy Warbucks',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-12T00:00:00',
                    Date: '/Date(1552348800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 500,
                    TotalTax: 0,
                    Total: 500,
                    UpdatedDateUTC: '/Date(1552428535123+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:08:55Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    OverpaymentID: '2a8bda49-8908-473b-8bcf-1f90990460eb',
                    ID: '2a8bda49-8908-473b-8bcf-1f90990460eb',
                    Type: 'RECEIVE-OVERPAYMENT',
                    Reference: 'Reference for payment2',
                    RemainingCredit: 20,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: false,
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1552428568250+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:09:28Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    OverpaymentID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                    ID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                    Type: 'SPEND-OVERPAYMENT',
                    Reference: 'Reference for payment3',
                    RemainingCredit: 3000,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: false,
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-12T00:00:00',
                    Date: '/Date(1552348800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 3000,
                    TotalTax: 0,
                    Total: 3000,
                    UpdatedDateUTC: '/Date(1552428781527+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:13:01Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    OverpaymentID: '0859adbc-ea00-40cd-a877-258cf8644975',
                    ID: '0859adbc-ea00-40cd-a877-258cf8644975',
                    Type: 'RECEIVE-OVERPAYMENT',
                    Reference: 'Reference for payment4',
                    RemainingCredit: 20,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: false,
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1552428842190+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:14:02Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    OverpaymentID: '687b877f-634a-415d-92b2-74e62977de30',
                    ID: '687b877f-634a-415d-92b2-74e62977de30',
                    Type: 'RECEIVE-OVERPAYMENT',
                    Reference: 'Reference for payment5',
                    RemainingCredit: 20,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: false,
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1552428950730+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:15:50Z',
                    CurrencyCode: 'NZD',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          unitdp: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          References: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'if-modified-since': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Overpayments/:OverpaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getOverpayment',
      summary: 'Retrieves a specific overpayment using a unique overpayment Id',
      responses: {
        '200': {
          description:
            'Success - return response of type Overpayments array with specified Overpayments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OverpaymentsSchema)),
              example: {
                Id: '46c9e8e2-9410-4e75-9297-f0ca8fa76c32',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553278835158)/',
                Overpayments: [
                  {
                    OverpaymentID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                    ID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                    CurrencyRate: 1,
                    Type: 'SPEND-OVERPAYMENT',
                    Reference: 'Reference for payment',
                    RemainingCredit: 2999,
                    Allocations: [
                      {
                        Amount: 1,
                        Date: '/Date(1552348800000+0000)/',
                        Invoice: {
                          InvoiceID: 'c45720a1-ade3-4a38-a064-d15489be6841',
                          InvoiceNumber: '',
                          Payments: [],
                          CreditNotes: [],
                          Prepayments: [],
                          Overpayments: [],
                          HasErrors: false,
                          IsDiscounted: false,
                          LineItems: [],
                        },
                      },
                    ],
                    Payments: [],
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '247dd942-5245-47a7-adb1-4d9ea075b431',
                        FileName: 'giphy.gif',
                        Url: 'https://api.xero.com/api.xro/2.0/banktransaction/ed7f6041-c915-4667-bd1d-54c48e92161e/Attachments/giphy.gif',
                        MimeType: 'image/gif',
                        ContentLength: 495727,
                      },
                    ],
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                          AttentionTo: '',
                        },
                        {
                          AddressType: 'POBOX',
                          City: 'Anytown',
                          Region: 'NY',
                          PostalCode: '10101',
                          Country: 'USA',
                          AttentionTo: '',
                        },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '222-2222',
                          PhoneAreaCode: '212',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'DDI',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'FAX',
                          PhoneNumber: '333-2233',
                          PhoneAreaCode: '212',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '444-3433',
                          PhoneAreaCode: '212',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1551747281053+0000)/',
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-12T00:00:00',
                    Date: '/Date(1552348800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [
                      {
                        Description: 'Broken TV deposit',
                        UnitAmount: 3000,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 3000,
                        AccountCode: '800',
                        Tracking: [],
                        Quantity: 1,
                        DiscountEnteredAsPercent: true,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 3000,
                    TotalTax: 0,
                    Total: 3000,
                    UpdatedDateUTC: '/Date(1552428952890+0000)/',
                    UpdatedDateUTCString: '2019-03-12T22:15:52Z',
                    CurrencyCode: 'NZD',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Overpayments/:OverpaymentID/Allocations',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createOverpaymentAllocations',
      summary: 'Creates a single allocation for a specific overpayment',
      responses: {
        '200': {
          description:
            'Success - return response of type Allocations array with all Allocation for Overpayments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationsSchema)),
              example: {
                Id: '3b7f7be2-384a-4703-bcfb-c56e9116c914',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552428952968)/',
                Allocations: [
                  {
                    Amount: 1,
                    Date: '/Date(1552348800000+0000)/',
                    Invoice: {
                      InvoiceID: 'c45720a1-ade3-4a38-a064-d15489be6841',
                      Payments: [],
                      CreditNotes: [],
                      Prepayments: [],
                      Overpayments: [],
                      HasErrors: false,
                      IsDiscounted: false,
                      LineItems: [],
                      ValidationErrors: [],
                    },
                    Overpayment: {
                      OverpaymentID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                      ID: 'ed7f6041-c915-4667-bd1d-54c48e92161e',
                      LineItems: [],
                    },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          summarizeErrors: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AllocationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Overpayments/:OverpaymentID/Allocations/:AllocationID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteOverpaymentAllocations',
      summary: 'Deletes an Allocation from an overpayment',
      responses: {
        '200': {
          description:
            'Success - return response of type Allocation with the isDeleted flag as true',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationSchema)),
              example: {
                AllocationId: '2bb15054-3868-4f85-a9c6-0402ec8c1201',
                Date: '/Date(1551822670731)/',
                Invoice: [{ InvoiceID: 'b7eb1fc9-a0f9-4e8e-9373-6689f5350832' }],
                IsDeleted: true,
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OverpaymentID: Schema.String.check(Schema.isUUID()),
          AllocationID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Overpayments/:OverpaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getOverpaymentHistory',
      summary: 'Retrieves history records of a specific overpayment',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Overpayments/:OverpaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createOverpaymentHistory',
      summary: 'Creates a history record for a specific overpayment',
      responses: {
        '200': HistoryRecordCreatedResponse,
        '400': {
          description:
            'A failed request due to validation error - API is not able to create HistoryRecord for Overpayments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HistoryRecordsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
