import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordsSchema,
  ManualJournalsSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const manualJournalsHandler = new Hono()
  .get(
    '/ManualJournals',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournals',
      summary: 'Retrieves manual journals',
      responses: {
        '200': {
          description:
            'Success - return response of type ManualJournals array with a all ManualJournals',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualJournalsSchema)),
              example: {
                Id: '8a508ec1-b578-48bf-97df-020c918fbf7d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552357217359)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                ManualJournals: [
                  {
                    Date: '/Date(1553126400000+0000)/',
                    Status: 'POSTED',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552357188083+0000)/',
                    ManualJournalID: '0b159335-606b-485f-b51b-97b3b32bad32',
                    Narration: "Reversal: These aren''t the droids you are looking for",
                    JournalLines: [],
                    ShowOnCashBasisReports: true,
                    HasAttachments: false,
                  },
                  {
                    Date: '/Date(1552348800000+0000)/',
                    Status: 'POSTED',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552357188147+0000)/',
                    ManualJournalID: '99cb8353-ce73-4a5d-8e0d-8b0edf86cfc4',
                    Narration: "These aren''t the droids you are looking for",
                    JournalLines: [],
                    ShowOnCashBasisReports: true,
                    HasAttachments: true,
                  },
                  {
                    Date: '/Date(1552262400000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552357216843+0000)/',
                    ManualJournalID: 'ecb6b362-c78f-462a-a229-a66abf115e92',
                    Narration: 'Foo bar',
                    JournalLines: [],
                    ShowOnCashBasisReports: true,
                    HasAttachments: false,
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
    '/ManualJournals',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createManualJournals',
      summary: 'Creates one or more manual journals',
      responses: {
        '200': {
          description:
            'Success - return response of type ManualJournals array with newly created ManualJournal',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualJournalsSchema)),
              example: {
                Id: '45dfa608-0fcb-4f30-a377-c82cd348569c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552595972952)/',
                ManualJournals: [
                  {
                    Date: '/Date(1552521600000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552595972920+0000)/',
                    ManualJournalID: 'd312dd5e-a53e-46d1-9d51-c569ef4570b7',
                    Narration: 'Foo bar',
                    JournalLines: [
                      {
                        Description: 'Hello there',
                        TaxType: 'NONE',
                        LineAmount: 100,
                        AccountCode: '400',
                        Tracking: [],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                      {
                        Description: 'Goodbye',
                        TaxType: 'NONE',
                        LineAmount: -100,
                        AccountCode: '400',
                        Tracking: [
                          {
                            Name: 'Simpsons',
                            Option: 'Bart',
                            TrackingCategoryID: '6a68adde-f210-4465-b0a9-0d8cc6f50762',
                            TrackingOptionID: 'dc54c220-0140-495a-b925-3246adc0075f',
                          },
                        ],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                    ],
                    ShowOnCashBasisReports: true,
                    Warnings: [
                      {
                        Message:
                          "Account code ''476'' has been removed as it does not match a recognised account.",
                      },
                    ],
                    ValidationErrors: [
                      { Message: 'The total debits (100.00) must equal total credits (-10.00)' },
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
    validator('json', Schema.toStandardSchemaV1(ManualJournalsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ManualJournals',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateManualJournals',
      summary: 'Updates or creates a single manual journal',
      responses: {
        '200': {
          description:
            'Success - return response of type ManualJournals array with newly created ManualJournal',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualJournalsSchema)),
              example: {
                Id: '45dfa608-0fcb-4f30-a377-c82cd348569c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552595972952)/',
                ManualJournals: [
                  {
                    Date: '/Date(1552521600000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552595972920+0000)/',
                    ManualJournalID: 'd312dd5e-a53e-46d1-9d51-c569ef4570b7',
                    Narration: 'Foo bar',
                    JournalLines: [
                      {
                        Description: 'Hello there',
                        TaxType: 'NONE',
                        LineAmount: 100,
                        AccountCode: '400',
                        Tracking: [],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                      {
                        Description: 'Goodbye',
                        TaxType: 'NONE',
                        LineAmount: -100,
                        AccountCode: '400',
                        Tracking: [
                          {
                            Name: 'Simpsons',
                            Option: 'Bart',
                            TrackingCategoryID: '6a68adde-f210-4465-b0a9-0d8cc6f50762',
                            TrackingOptionID: 'dc54c220-0140-495a-b925-3246adc0075f',
                          },
                        ],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                    ],
                    ShowOnCashBasisReports: true,
                    Warnings: [
                      {
                        Message:
                          "Account code ''476'' has been removed as it does not match a recognised account.",
                      },
                    ],
                    ValidationErrors: [
                      { Message: 'The total debits (100.00) must equal total credits (-10.00)' },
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
    validator('json', Schema.toStandardSchemaV1(ManualJournalsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournal',
      summary: 'Retrieves a specific manual journal',
      responses: {
        '200': {
          description:
            'Success - return response of type ManualJournals array with a specified ManualJournals',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualJournalsSchema)),
              example: {
                Id: '7321fc21-1a13-4f40-ae47-df59cff5676d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552399859139)/',
                ManualJournals: [
                  {
                    Date: '/Date(1552348800000+0000)/',
                    Status: 'POSTED',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552357188147+0000)/',
                    ManualJournalID: '99cb8353-ce73-4a5d-8e0d-8b0edf86cfc4',
                    Narration: "These aren''t the droids you are looking for",
                    JournalLines: [
                      {
                        Description: "These aren''t the droids you are looking for",
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 100,
                        AccountCode: '429',
                        Tracking: [],
                        AccountID: '160bad11-c1b7-4c7e-8903-dca925d78721',
                        IsBlank: false,
                      },
                      {
                        Description: 'Yes the are',
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: -100,
                        AccountCode: '200',
                        Tracking: [],
                        AccountID: 'e0a5d892-9f9f-44f0-a153-5cb7db125170',
                        IsBlank: false,
                      },
                    ],
                    ShowOnCashBasisReports: true,
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '166ca8f8-8bc6-4780-8466-a0e474d586ea',
                        FileName: 'giphy.gif',
                        Url: 'https://api.xero.com/api.xro/2.0/manualjournal/99cb8353-ce73-4a5d-8e0d-8b0edf86cfc4/Attachments/giphy.gif',
                        MimeType: 'image/gif',
                        ContentLength: 495727,
                      },
                      {
                        AttachmentID: '5e5036f9-b1e0-4c5d-a93f-61900137e40b',
                        FileName: 'ridehistory.pdf',
                        Url: 'https://api.xero.com/api.xro/2.0/manualjournal/99cb8353-ce73-4a5d-8e0d-8b0edf86cfc4/Attachments/ridehistory.pdf',
                        MimeType: 'application/pdf',
                        ContentLength: 4423,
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
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ManualJournals/:ManualJournalID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateManualJournal',
      summary: 'Updates a specific manual journal',
      responses: {
        '200': {
          description:
            'Success - return response of type ManualJournals array with an updated ManualJournal',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ManualJournalsSchema)),
              example: {
                Id: 'b694559c-686c-4047-b657-661ba6c0dd1f',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552357736850)/',
                ManualJournals: [
                  {
                    Date: '/Date(1552262400000+0000)/',
                    Status: 'DRAFT',
                    LineAmountTypes: 'NoTax',
                    UpdatedDateUTC: '/Date(1552357736820+0000)/',
                    ManualJournalID: '07eac261-78ef-47a0-a0eb-a57b74137877',
                    Narration: 'Hello Xero',
                    JournalLines: [
                      {
                        Description: 'Hello there',
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 100,
                        AccountCode: '400',
                        Tracking: [],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                      {
                        Description: 'Goodbye',
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: -100,
                        AccountCode: '400',
                        Tracking: [],
                        AccountID: 'c4f29c22-28c2-4a13-9eab-ecbbd641ffdf',
                        IsBlank: false,
                      },
                    ],
                    ShowOnCashBasisReports: true,
                    HasAttachments: false,
                    Attachments: [],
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
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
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
    validator('json', Schema.toStandardSchemaV1(ManualJournalsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournalAttachments',
      summary: 'Retrieves attachment for a specific manual journal',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with all Attachments for a ManualJournals',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '5fa4b3ef-7945-45a7-9bab-10e830673dfb',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552404121471)/',
                Attachments: [
                  {
                    AttachmentID: '16e86f32-3e25-4209-8662-c0dfd91b654c',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/ManualJournals/0b159335-606b-485f-b51b-97b3b32bad32/Attachments/HelloWorld.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                  {
                    AttachmentID: 'ff7c439e-a057-4807-ac2c-b558d7df7511',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/ManualJournals/0b159335-606b-485f-b51b-97b3b32bad32/Attachments/foobar.jpg',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournalAttachmentById',
      summary:
        'Allows you to retrieve a specific attachment from a specific manual journal using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Manual Journal as binary data',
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
          ManualJournalID: Schema.String.check(Schema.isUUID()),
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
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournalAttachmentByFileName',
      summary: 'Retrieves a specific attachment from a specific manual journal by file name',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Manual Journal as binary data',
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
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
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
  .put(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createManualJournalAttachmentByFileName',
      summary: 'Creates a specific attachment for a specific manual journal by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with a newly created Attachment for a ManualJournals',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'a864994c-e7d7-4dee-b5ca-0a729fde2f39',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552400898428)/',
                Attachments: [
                  {
                    AttachmentID: '47ac97ff-d4f9-48a0-8a8e-49fae29129e7',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/ManualJournals/0b159335-606b-485f-b51b-97b3b32bad32/Attachments/foobar.jpg',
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
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ManualJournals/:ManualJournalID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateManualJournalAttachmentByFileName',
      summary: 'Updates a specific attachment from a specific manual journal by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with an update Attachment for a ManualJournals',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'e1cb9deb-a8f0-477f-b4d1-cf0c6c39e080',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552401039306)/',
                Attachments: [
                  {
                    AttachmentID: '16e86f32-3e25-4209-8662-c0dfd91b654c',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/ManualJournals/0b159335-606b-485f-b51b-97b3b32bad32/Attachments/HelloWorld.jpg',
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
        Schema.Struct({
          ManualJournalID: Schema.String.check(Schema.isUUID()),
          FileName: Schema.String,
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ManualJournals/:ManualJournalID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getManualJournalsHistory',
      summary: 'Retrieves history for a specific manual journal',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ManualJournals/:ManualJournalID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createManualJournalHistoryRecord',
      summary: 'Creates a history record for a specific manual journal',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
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
