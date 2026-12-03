import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordsSchema,
  QuotesSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const quotesHandler = new Hono()
  .get(
    '/Quotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuotes',
      summary: 'Retrieves sales quotes',
      responses: {
        '200': {
          description: 'Success - return response of type quotes array with all quotes',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotesSchema)),
              example: {
                Id: 'bb583e7e-9b6b-471e-88da-4cbfcfad7a57',
                Status: 'OK',
                ProviderName: 'Adams OAuth2 App',
                DateTimeUTC: '/Date(1571876635477)/',
                Quotes: [
                  {
                    QuoteID: 'be59294f-2a9c-4cee-8c64-0f0ddbc1883a',
                    QuoteNumber: 'QU-0001',
                    Reference: 'REF-123',
                    Terms: 'Not valid after the expiry date',
                    Contact: { ContactID: '060816db-0ed7-44de-ab58-8fee9316fcd5', Name: 'Adam' },
                    LineItems: [
                      {
                        LineItemID: 'ccf5e45c-73b6-4659-83e8-520f4c6126fd',
                        AccountCode: '200',
                        Description: 'Fish out of Water',
                        UnitAmount: 19.95,
                        DiscountRate: 10,
                        LineAmount: 17.96,
                        ItemCode: 'BOOK',
                        Quantity: 1,
                        TaxAmount: 2.69,
                        TaxType: 'OUTPUT2',
                        Tracking: [
                          {
                            TrackingCategoryID: '351953c4-8127-4009-88c3-f9cd8c9cbe9f',
                            TrackingOptionID: 'ce205173-7387-4651-9726-2cf4c5405ba2',
                            Name: 'Region',
                            Option: 'Eastside',
                          },
                        ],
                      },
                    ],
                    Date: '/Date(1571875200000)/',
                    DateString: '2019-10-24T00:00:00',
                    ExpiryDate: '/Date(1571961600000)/',
                    ExpiryDateString: '2019-10-25T00:00:00',
                    Status: 'ACCEPTED',
                    CurrencyRate: 0.937053,
                    CurrencyCode: 'AUD',
                    SubTotal: 17.96,
                    TotalTax: 2.69,
                    Total: 20.65,
                    TotalDiscount: 1.99,
                    Title: 'Your Quote',
                    Summary: 'Please buy this',
                    BrandingThemeID: '4c82c365-35cb-467f-bb11-dce1f2f2f67c',
                    UpdatedDateUTC: '/Date(1571869373890)/',
                    LineAmountTypes: 'EXCLUSIVE',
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
          DateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          DateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ExpiryDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ExpiryDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          ContactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          Status: Schema.optionalKey(Schema.String),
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
          order: Schema.optionalKey(Schema.String),
          QuoteNumber: Schema.optionalKey(Schema.String),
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
  .put(
    '/Quotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createQuotes',
      summary: 'Create one or more quotes',
      responses: {
        '200': {
          description:
            'Success - return response of type Quotes with array with newly created Quote',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotesSchema)),
              example: {
                SummarizeErrors: false,
                Id: '29571f5a-bf73-4bb6-9de5-86be44e6bf2e',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1580607782916)/',
                Quotes: [
                  {
                    QuoteID: '60031d53-6488-4321-9cbd-c1db6dbf9ba4',
                    QuoteNumber: 'QU-0008',
                    Terms: '',
                    Contact: {
                      ContactID: '6a65f055-b0e0-471a-a933-d1ffdd89393f',
                      Name: 'John Smith-82160',
                      EmailAddress: '',
                    },
                    LineItems: [
                      {
                        LineItemID: '26995857-0eea-45fb-b46c-f8ea896ec46e',
                        AccountCode: '12775',
                        Description: 'Foobar',
                        UnitAmount: 20,
                        LineAmount: 20,
                        ItemCode: '',
                        Quantity: 1,
                        TaxAmount: 0,
                        Tracking: [],
                      },
                    ],
                    Date: '/Date(1580515200000)/',
                    DateString: '2020-02-01T00:00:00',
                    Status: 'DRAFT',
                    CurrencyRate: 1,
                    CurrencyCode: 'USD',
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1580607782913)/',
                    LineAmountTypes: 'EXCLUSIVE',
                    StatusAttributeString: 'OK',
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
    validator('json', Schema.toStandardSchemaV1(QuotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateQuotes',
      summary: 'Updates or creates one or more quotes',
      responses: {
        '200': {
          description:
            'Success - return response of type Quotes array with updated or created Quote',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotesSchema)),
              example: {
                SummarizeErrors: false,
                Id: 'b425754f-0512-481d-827b-c8958db7667e',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1580607783833)/',
                Quotes: [
                  {
                    QuoteID: 'fd53e0b7-4d24-4c20-be85-043a62ea5847',
                    QuoteNumber: 'QU-0009',
                    Terms: '',
                    Contact: {
                      ContactID: '6a65f055-b0e0-471a-a933-d1ffdd89393f',
                      Name: 'John Smith-82160',
                      EmailAddress: '',
                    },
                    LineItems: [
                      {
                        LineItemID: '898c7fd6-0d94-4ac0-ace8-87e350a042de',
                        AccountCode: '12775',
                        Description: 'Foobar',
                        UnitAmount: 20,
                        LineAmount: 20,
                        ItemCode: '',
                        Quantity: 1,
                        TaxAmount: 0,
                        Tracking: [],
                      },
                    ],
                    Date: '/Date(1580515200000)/',
                    DateString: '2020-02-01T00:00:00',
                    Status: 'DRAFT',
                    CurrencyRate: 1,
                    CurrencyCode: 'USD',
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1580607783467)/',
                    LineAmountTypes: 'EXCLUSIVE',
                    StatusAttributeString: 'OK',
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
    validator('json', Schema.toStandardSchemaV1(QuotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuote',
      summary: 'Retrieves a specific quote using a unique quote Id',
      responses: {
        '200': {
          description: 'Success - return response of type Quotes array with specified Quote',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotesSchema)),
              example: {
                SummarizeErrors: true,
                Id: 'e3626c45-77f1-4ab0-ba9b-3593c7bcd25c',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1580607864786)/',
                Quotes: [
                  {
                    QuoteID: '1f90e77a-7b88-4462-874f-1aa675be8fef',
                    QuoteNumber: 'QU-0007',
                    Reference: 'MyQuote',
                    Terms: 'These are my terms',
                    Contact: {
                      ContactID: '4bc3ecb2-8e2a-4267-a171-0e0ce7e5ac2a',
                      Name: 'ABC Limited',
                      EmailAddress: 'john.smith@gmail.com',
                      FirstName: 'John',
                      LastName: 'Smith',
                    },
                    LineItems: [
                      {
                        LineItemID: '09b47d9f-f78d-4bab-b226-957f55bfb1b5',
                        AccountCode: '400',
                        Description: 'Half day training - Microsoft Office',
                        UnitAmount: 500,
                        LineAmount: 500,
                        ItemCode: 'Train-MS',
                        Quantity: 1,
                        TaxAmount: 0,
                        TaxType: 'NONE',
                        Tracking: [
                          {
                            TrackingCategoryID: '9bd3f506-6d91-4625-81f0-0f9147f099f4',
                            TrackingOptionID: 'd30e2a0d-ae6f-4806-88ca-d8ebdba2af73',
                            Name: 'Avengers',
                            Option: 'IronMan',
                          },
                        ],
                      },
                    ],
                    Date: '/Date(1580515200000)/',
                    DateString: '2020-02-01T00:00:00',
                    ExpiryDate: '/Date(1581724800000)/',
                    ExpiryDateString: '2020-02-15T00:00:00',
                    Status: 'DRAFT',
                    CurrencyRate: 1.54715,
                    CurrencyCode: 'NZD',
                    SubTotal: 500,
                    TotalTax: 0,
                    Total: 500,
                    TotalDiscount: 0,
                    Title: '',
                    Summary: '',
                    BrandingThemeID: '324587a9-7eed-46c0-ad64-fa941a1b5b3e',
                    UpdatedDateUTC: '/Date(1580607757040)/',
                    LineAmountTypes: 'EXCLUSIVE',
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
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes/:QuoteID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateQuote',
      summary: 'Updates a specific quote',
      responses: {
        '200': {
          description: 'Success - return response of type Quotes array with updated Quote',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QuotesSchema)),
              example: {
                SummarizeErrors: true,
                Id: 'be4f43a7-ef02-497a-96c2-fc0bc047a82a',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1580605644385)/',
                Quotes: [
                  {
                    QuoteID: '8ce6b14c-ef87-4f45-93f0-853137c6d0e1',
                    QuoteNumber: 'QU-0008',
                    Reference: 'I am an update',
                    Terms: '',
                    Contact: {
                      ContactID: '8ed7dd03-4e6a-4078-a807-c5309abfec52',
                      Name: 'Orlena Greenville 35',
                      EmailAddress: '',
                    },
                    LineItems: [
                      {
                        LineItemID: 'be69f44e-9c72-4fcd-9152-0174867cce49',
                        AccountCode: '12775',
                        Description: 'Foobar',
                        UnitAmount: 20,
                        LineAmount: 20,
                        ItemCode: '',
                        Quantity: 1,
                        TaxAmount: 0,
                        Tracking: [],
                      },
                    ],
                    Date: '/Date(1580515200000)/',
                    DateString: '2020-02-01T00:00:00',
                    Status: 'DRAFT',
                    CurrencyRate: 1,
                    CurrencyCode: 'USD',
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1580605644360)/',
                    LineAmountTypes: 'EXCLUSIVE',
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
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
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
    validator('json', Schema.toStandardSchemaV1(QuotesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuoteHistory',
      summary: 'Retrieves history records of a specific quote',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Quotes/:QuoteID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createQuoteHistory',
      summary: 'Creates a history record for a specific quote',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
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
  .get(
    '/Quotes/:QuoteID/pdf',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuoteAsPdf',
      summary: 'Retrieves a specific quote as a PDF file using a unique quote Id',
      responses: {
        '200': {
          description: 'Success - return response of byte array pdf version of specified Quotes',
          content: {
            'application/pdf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuoteAttachments',
      summary: 'Retrieves attachments for a specific quote',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '439c1573-3cd8-4697-a9f6-81fa651ee8f3',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550852630329)/',
                Attachments: [
                  {
                    AttachmentID: '52a643be-cd5c-489f-9778-53a9fd337756',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Quotes/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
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
      Schema.toStandardSchemaV1(Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuoteAttachmentById',
      summary: 'Retrieves a specific attachment from a specific quote using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Quote as binary data',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          QuoteID: Schema.String.check(Schema.isUUID()),
          AttachmentID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Quotes/:QuoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getQuoteAttachmentByFileName',
      summary: 'Retrieves a specific attachment from a specific quote by filename',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Quote as binary data',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Quotes/:QuoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createQuoteAttachmentByFileName',
      summary: 'Creates attachment for a specific quote',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '724cdff5-bcd1-4c5c-977e-e864c24258e0',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550856817769)/',
                Attachments: [
                  {
                    AttachmentID: 'ab95b276-9dce-4925-9077-439818ba270f',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Quotes/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Quotes/:QuoteID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateQuoteAttachmentByFileName',
      summary: 'Updates a specific attachment from a specific quote by filename',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'c8d6413a-1da2-4faa-9848-21f60443e906',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550859714477)/',
                Attachments: [
                  {
                    AttachmentID: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Quotes/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    (c) => { throw new Error('Not implemented') },
  )
