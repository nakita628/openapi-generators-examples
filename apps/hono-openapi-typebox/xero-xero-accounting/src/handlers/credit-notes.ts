import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentsSchema,
  CreditNotesSchema,
  AllocationsSchema,
  AllocationSchema,
  HistoryRecordsSchema,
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

export const creditNotesHandler = new Hono()
  .get(
    '/CreditNotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNotes',
      summary: 'Retrieves any credit notes',
      responses: {
        '200': {
          description: 'Success - return response of type Credit Notes array of CreditNote',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesSchema)),
              example: {
                Id: '306379b0-3d75-4c77-953a-be08fa0efae8',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551812506620)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                CreditNotes: [
                  {
                    CreditNoteID: '249f15fa-f2a7-4acc-8769-0984103f2225',
                    CreditNoteNumber: 'CN-0005',
                    Payments: [
                      {
                        PaymentID: '6b037c9b-2e5d-4905-84d3-eabfb3438242',
                        Date: '/Date(1552521600000+0000)/',
                        Amount: 2,
                        Reference: 'Too much',
                        CurrencyRate: 1,
                        HasAccount: false,
                        HasValidationErrors: false,
                      },
                    ],
                    ID: '249f15fa-f2a7-4acc-8769-0984103f2225',
                    CurrencyRate: 1,
                    Type: 'ACCRECCREDIT',
                    Reference: 'US Tour',
                    RemainingCredit: 32.5,
                    Allocations: [],
                    HasAttachments: true,
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-05T00:00:00',
                    Date: '/Date(1551744000000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 30,
                    TotalTax: 4.5,
                    Total: 34.5,
                    UpdatedDateUTC: '/Date(1551812346157+0000)/',
                    UpdatedDateUTCString: '2019-03-05T18:59:06Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    CreditNoteID: 'f8021bd2-9a6a-4c19-8477-163da0b9290f',
                    CreditNoteNumber: '',
                    Payments: [],
                    ID: 'f8021bd2-9a6a-4c19-8477-163da0b9290f',
                    CurrencyRate: 1,
                    Type: 'ACCPAYCREDIT',
                    Reference: '',
                    RemainingCredit: 46,
                    Allocations: [],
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
                    DateString: '2019-01-05T00:00:00',
                    Date: '/Date(1546646400000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 40,
                    TotalTax: 6,
                    Total: 46,
                    UpdatedDateUTC: '/Date(1551812506153+0000)/',
                    UpdatedDateUTCString: '2019-03-05T19:01:46Z',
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
    '/CreditNotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createCreditNotes',
      summary: 'Creates a new credit note',
      responses: {
        '200': {
          description:
            'Success - return response of type Credit Notes array of newly created CreditNote',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesSchema)),
              example: {
                Id: '5e57a661-42da-4a19-96a0-00405a0e946d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551812702713)/',
                CreditNotes: [
                  {
                    CreditNoteID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CreditNoteNumber: '',
                    Payments: [],
                    ID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CurrencyRate: 1,
                    Type: 'ACCPAYCREDIT',
                    Reference: '',
                    RemainingCredit: 46,
                    Allocations: [],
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
                    DateString: '2019-01-05T00:00:00',
                    Date: '/Date(1546646400000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 6,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 6,
                    Total: 46,
                    UpdatedDateUTC: '/Date(1551812702650+0000)/',
                    UpdatedDateUTCString: '2019-03-05T19:05:02Z',
                    CurrencyCode: 'NZD',
                    StatusAttributeString: 'OK',
                    ValidationErrors: [
                      {
                        Message:
                          'An existing Credit Note with the specified CreditNoteID could not be found',
                      },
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
    validator('json', toStandardSchemaV1(CreditNotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateCreditNotes',
      summary: 'Updates or creates one or more credit notes',
      responses: {
        '200': {
          description:
            'Success - return response of type Credit Notes array of newly created CreditNote',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesSchema)),
              example: {
                Id: '5e57a661-42da-4a19-96a0-00405a0e946d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551812702713)/',
                CreditNotes: [
                  {
                    CreditNoteID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CreditNoteNumber: '',
                    Payments: [],
                    ID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CurrencyRate: 1,
                    Type: 'ACCPAYCREDIT',
                    Reference: '',
                    SentToContact: true,
                    RemainingCredit: 46,
                    Allocations: [],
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
                    DateString: '2019-01-05T00:00:00',
                    Date: '/Date(1546646400000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 6,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 6,
                    Total: 46,
                    UpdatedDateUTC: '/Date(1551812702650+0000)/',
                    UpdatedDateUTCString: '2019-03-05T19:05:02Z',
                    CurrencyCode: 'NZD',
                    StatusAttributeString: 'OK',
                    ValidationErrors: [
                      {
                        Message:
                          'An existing Credit Note with the specified CreditNoteID could not be found',
                      },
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
    validator('json', toStandardSchemaV1(CreditNotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNote',
      summary: 'Retrieves a specific credit note using a unique credit note Id',
      responses: {
        '200': {
          description:
            'Success - return response of type Credit Notes array with a unique CreditNote',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesSchema)),
              example: {
                Id: 'dd5c5da7-08ab-486a-ac34-aea295f1614b',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551812703811)/',
                CreditNotes: [
                  {
                    CreditNoteID: '249f15fa-f2a7-4acc-8769-0984103f2225',
                    CreditNoteNumber: 'CN-0005',
                    Payments: [
                      {
                        PaymentID: '6b037c9b-2e5d-4905-84d3-eabfb3438242',
                        Date: '/Date(1552521600000+0000)/',
                        Amount: 2,
                        Reference: 'Too much',
                        CurrencyRate: 1,
                        HasAccount: false,
                        HasValidationErrors: false,
                      },
                    ],
                    ID: '249f15fa-f2a7-4acc-8769-0984103f2225',
                    CurrencyRate: 1,
                    Type: 'ACCRECCREDIT',
                    Reference: 'US Tour',
                    RemainingCredit: 32.5,
                    Allocations: [],
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '9b9c9b62-069e-4f5a-a172-183195f084bb',
                        FileName: 'Screen Shot 2019-03-04 at 9.00.06 AM.png',
                        Url: 'https://api.xero.com/api.xro/2.0/creditnotes/249f15fa-f2a7-4acc-8769-0984103f2225/Attachments/Screen%20Shot%202019-03-04%20at%209.00.06%20AM.png',
                        MimeType: 'image/png',
                        ContentLength: 82334,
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
                    DateString: '2019-03-05T00:00:00',
                    Date: '/Date(1551744000000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Mic Stand',
                        UnitAmount: 30,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 4.5,
                        LineAmount: 30,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 30,
                    TotalTax: 4.5,
                    Total: 34.5,
                    UpdatedDateUTC: '/Date(1551812346157+0000)/',
                    UpdatedDateUTCString: '2019-03-05T18:59:06Z',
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
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes/:CreditNoteID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateCreditNote',
      summary: 'Updates a specific credit note',
      responses: {
        '200': {
          description:
            'Success - return response of type Credit Notes array with updated CreditNote',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreditNotesSchema)),
              example: {
                Id: 'db2f7659-6044-418d-a4c6-d4b93eba4e1e',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551812704253)/',
                CreditNotes: [
                  {
                    CreditNoteID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CreditNoteNumber: '',
                    Payments: [],
                    ID: 'f9256f04-5a99-4680-acb9-6b4639cc439a',
                    CurrencyRate: 1,
                    Type: 'ACCPAYCREDIT',
                    Reference: 'HelloWorld',
                    RemainingCredit: 46,
                    Allocations: [],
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
                    DateString: '2019-01-05T00:00:00',
                    Date: '/Date(1546646400000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 6,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 6,
                    Total: 46,
                    UpdatedDateUTC: '/Date(1551812704223+0000)/',
                    UpdatedDateUTCString: '2019-03-05T19:05:04Z',
                    CurrencyCode: 'NZD',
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
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
    validator('json', toStandardSchemaV1(CreditNotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNoteAttachments',
      summary: 'Retrieves attachments for a specific credit notes',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with all Attachment for specific Credit Note',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '2bb15054-3868-4f85-a9c6-0402ec8c1201',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551822670731)/',
                Attachments: [
                  {
                    AttachmentID: 'b7eb1fc9-a0f9-4e8e-9373-6689f5350832',
                    FileName: 'HelloWorld.png',
                    Url: 'https://api.xero.com/api.xro/2.0/CreditNotes/249f15fa-f2a7-4acc-8769-0984103f2225/Attachments/HelloWorld.png',
                    MimeType: 'image/png',
                    ContentLength: 76091,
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
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNoteAttachmentById',
      summary:
        'Retrieves a specific attachment from a specific credit note using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Credit Note as binary data',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          CreditNoteID: Type.String({ format: 'uuid' }),
          AttachmentID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNoteAttachmentByFileName',
      summary: 'Retrieves a specific attachment on a specific credit note by file name',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Credit Note as binary data',
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'xero-tenant-id': Type.String(), contenttype: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createCreditNoteAttachmentByFileName',
      summary: 'Creates an attachment for a specific credit note',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with newly created Attachment for specific Credit Note',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '22a8d402-5dea-40ed-9d01-26896429f649',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551822953320)/',
                Attachments: [
                  {
                    AttachmentID: '91bbae3f-5de5-4e3d-875f-8662f25897bd',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/CreditNotes/249f15fa-f2a7-4acc-8769-0984103f2225/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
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
      toStandardSchemaV1(
        Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          IncludeOnline: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/CreditNotes/:CreditNoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateCreditNoteAttachmentByFileName',
      summary: 'Updates attachments on a specific credit note by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with updated Attachment for specific Credit Note',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '27253066-8c4d-4e34-a251-7a749b72de40',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551828247939)/',
                Attachments: [
                  {
                    AttachmentID: '103e49f1-e47c-4b4d-b5e8-77d9d00fa70a',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/CreditNotes/249f15fa-f2a7-4acc-8769-0984103f2225/Attachments/HelloWorld.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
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
      toStandardSchemaV1(
        Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }), FileName: Type.String() }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/pdf',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNoteAsPdf',
      summary: 'Retrieves credit notes as PDF files',
      responses: {
        '200': {
          description:
            'Success - return response of binary data from the Attachment to a Credit Note',
          content: { 'application/pdf': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/Allocations',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createCreditNoteAllocation',
      summary: 'Creates allocation for a specific credit note',
      responses: {
        '200': {
          description:
            'Success - return response of type Allocations array with newly created Allocation for specific Credit Note',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AllocationsSchema)),
              example: {
                Id: '73452751-6eaa-4bcb-86f5-4c013316f4cf',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551828543255)/',
                Allocations: [
                  {
                    Amount: 1,
                    Date: '/Date(1551744000000+0000)/',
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
                    CreditNote: {
                      CreditNoteID: '7be578f5-63af-45c8-9b00-dcc4732baf0b',
                      ID: '7be578f5-63af-45c8-9b00-dcc4732baf0b',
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
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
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
    '/CreditNotes/:CreditNoteID/Allocations/:AllocationID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteCreditNoteAllocations',
      summary: 'Deletes an Allocation from a Credit Note',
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
          CreditNoteID: Type.String({ format: 'uuid' }),
          AllocationID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/CreditNotes/:CreditNoteID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getCreditNoteHistory',
      summary: 'Retrieves history records of a specific credit note',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/CreditNotes/:CreditNoteID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createCreditNoteHistory',
      summary: 'Retrieves history records of a specific credit note',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ CreditNoteID: Type.String({ format: 'uuid' }) })),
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
