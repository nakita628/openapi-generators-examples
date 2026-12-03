import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AllocationsSchema,
  AllocationSchema,
  HistoryRecordsSchema,
  PrepaymentsSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const prepaymentsHandler = new Hono()
  .get(
    '/Prepayments',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPrepayments',
      summary: 'Retrieves prepayments',
      responses: {
        '200': {
          description: 'Success - return response of type Prepayments array for all Prepayment',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaymentsSchema)),
              example: {
                Id: 'd7a9ca0c-6159-4c26-ad2e-715440c50b7d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552489227595)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                Prepayments: [
                  {
                    PrepaymentID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
                    ID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
                    Type: 'RECEIVE-PREPAYMENT',
                    Reference: 'INV-0011',
                    InvoiceNumber: 'INV-0011',
                    RemainingCredit: 3450,
                    Allocations: [],
                    Payments: [],
                    HasAttachments: true,
                    Contact: {
                      ContactID: 'be392c72-c121-4f83-9512-03ac71e54c20',
                      Name: 'Luke Skywalker',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 3000,
                    TotalTax: 450,
                    Total: 3450,
                    UpdatedDateUTC: '/Date(1552489187730+0000)/',
                    UpdatedDateUTCString: '2019-03-13T14:59:47Z',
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
          InvoiceNumbers: Schema.optionalKey(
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
    '/Prepayments/:PrepaymentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPrepayment',
      summary: 'Allows you to retrieve a specified prepayments',
      responses: {
        '200': {
          description:
            'Success - return response of type Prepayments array for a specified Prepayment',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PrepaymentsSchema)),
              example: {
                Id: '18e5f578-ef28-4096-a7aa-d06d65574b99',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553540376847)/',
                Prepayments: [
                  {
                    PrepaymentID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
                    ID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
                    CurrencyRate: 1,
                    Type: 'RECEIVE-PREPAYMENT',
                    BrandingThemeID: '414d4a87-46d6-4cfc-ab42-4e29d22e5076',
                    Reference: 'INV-0011',
                    InvoiceNumber: 'INV-0011',
                    RemainingCredit: 3449,
                    Allocations: [
                      {
                        Amount: 1,
                        Date: '/Date(1552435200000+0000)/',
                        Invoice: {
                          InvoiceID: 'c7c37b83-ac95-45ea-88ba-8ad83a5f22fe',
                          InvoiceNumber: 'INV-0004',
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
                        AttachmentID: '2ca06aa0-3629-474a-9401-553d4b7fa9b0',
                        FileName: 'giphy.gif',
                        Url: 'https://api.xero.com/api.xro/2.0/banktransaction/ce0cddef-cf5a-4e59-b638-f225679115a7/Attachments/giphy.gif',
                        MimeType: 'image/gif',
                        ContentLength: 495727,
                      },
                    ],
                    Contact: {
                      ContactID: 'be392c72-c121-4f83-9512-03ac71e54c20',
                      ContactStatus: 'ACTIVE',
                      Name: 'Luke Skywalker',
                      EmailAddress: '',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                        },
                        { AddressType: 'POBOX', City: '', Region: '', PostalCode: '', Country: '' },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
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
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1552329691573+0000)/',
                      ContactGroups: [],
                      DefaultCurrency: 'NZD',
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Light Speeder',
                        UnitAmount: 3000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 450,
                        LineAmount: 3000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        DiscountEnteredAsPercent: true,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 3000,
                    TotalTax: 450,
                    Total: 3450,
                    UpdatedDateUTC: '/Date(1552522424850+0000)/',
                    UpdatedDateUTCString: '2019-03-14T00:13:44Z',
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
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Prepayments/:PrepaymentID/Allocations',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPrepaymentAllocations',
      summary: 'Allows you to create an Allocation for prepayments',
      responses: {
        '200': {
          description:
            'Success - return response of type Allocations array of Allocation for all Prepayment',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AllocationsSchema)),
              example: {
                Id: 'd4758808-d14d-45d5-851a-52787ae5739a',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552522424927)/',
                Allocations: [
                  {
                    Amount: 1,
                    Date: '/Date(1552435200000+0000)/',
                    Invoice: {
                      InvoiceID: 'c7c37b83-ac95-45ea-88ba-8ad83a5f22fe',
                      Payments: [],
                      CreditNotes: [],
                      Prepayments: [],
                      Overpayments: [],
                      HasErrors: false,
                      IsDiscounted: false,
                      LineItems: [],
                      ValidationErrors: [],
                    },
                    Prepayment: {
                      PrepaymentID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
                      ID: 'ce0cddef-cf5a-4e59-b638-f225679115a7',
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
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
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
    '/Prepayments/:PrepaymentID/Allocations/:AllocationID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deletePrepaymentAllocations',
      summary: 'Deletes an Allocation from a Prepayment',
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
          PrepaymentID: Schema.String.check(Schema.isUUID()),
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
    '/Prepayments/:PrepaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPrepaymentHistory',
      summary: 'Retrieves history record for a specific prepayment',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Prepayments/:PrepaymentID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPrepaymentHistory',
      summary: 'Creates a history record for a specific prepayment',
      responses: {
        '200': HistoryRecordCreatedResponse,
        '400': {
          description:
            'Unsupported - return response incorrect exception, API is not able to create HistoryRecord for Expense Claims',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example:
                ' { "ErrorNumber": 10, "Type": "ValidationException", "Message": "A validation exception occurred", "Elements": [ { "DateUTCString": "2019-03-14T00:15:35", "DateUTC": "/Date(1552522535440)/", "Details": "Hello World", "ValidationErrors": [ { "Message": "The document with the supplied id was not found for this endpoint." } ] } ] }',
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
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
