import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(PrepaymentsSchema)),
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
          unitdp: Type.Optional(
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
          InvoiceNumbers: Type.Optional(Type.Array(Type.String())),
          References: Type.Optional(Type.Array(Type.String())),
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
              schema: resolver(toStandardSchemaV1(PrepaymentsSchema)),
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
      toStandardSchemaV1(Type.Object({ PrepaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(AllocationsSchema)),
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
      toStandardSchemaV1(Type.Object({ PrepaymentID: Type.String({ format: 'uuid' }) })),
    ),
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
    validator('json', toStandardSchemaV1(AllocationsSchema)),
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
              schema: resolver(toStandardSchemaV1(AllocationSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          PrepaymentID: Type.String({ format: 'uuid' }),
          AllocationID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ PrepaymentID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example:
                ' { "ErrorNumber": 10, "Type": "ValidationException", "Message": "A validation exception occurred", "Elements": [ { "DateUTCString": "2019-03-14T00:15:35", "DateUTC": "/Date(1552522535440)/", "Details": "Hello World", "ValidationErrors": [ { "Message": "The document with the supplied id was not found for this endpoint." } ] } ] }',
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PrepaymentID: Type.String({ format: 'uuid' }) })),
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
