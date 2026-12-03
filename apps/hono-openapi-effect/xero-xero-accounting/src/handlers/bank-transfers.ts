import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  BankTransfersSchema,
  BankTransferDeleteByUrlParamSchema,
  BankTransfersDeleteSchema,
  HistoryRecordsSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const bankTransfersHandler = new Hono()
  .get(
    '/BankTransfers',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransfers',
      summary: 'Retrieves all bank transfers',
      responses: {
        '200': {
          description: 'Success - return response of BankTransfers array of 0 to N BankTransfer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankTransfersSchema)),
              example: {
                Id: 'dfc0d130-9007-4a98-a5ef-6f01700f18e2',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551311318988)/',
                BankTransfers: [
                  {
                    BankTransferID: '6221458a-ef7a-4d5f-9b1c-1b96ce03833c',
                    CreatedDateUTCString: '2016-10-17T20:46:01',
                    CreatedDateUTC: '/Date(1476737161140+0000)/',
                    DateString: '2016-11-12T21:10:00',
                    Date: '/Date(1478985000000+0000)/',
                    Status: 'AUTHORISED',
                    FromBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Name: 'Business Wells Fargo',
                    },
                    ToBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Name: 'My Savings',
                    },
                    Amount: 20,
                    FromBankTransactionID: 'a3eca480-bc04-4292-9bbd-5c57b8ba12b4',
                    ToBankTransactionID: '4ca13f40-f3a0-4530-a442-a600f5696118',
                    FromIsReconciled: true,
                    ToIsReconciled: true,
                    Reference: 'Sub 098801',
                    HasAttachments: true,
                    FromTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: 'cd0a4b7e-3c6b-4b3c-8e2a-1f2d3c4b5a69',
                        Name: 'Region',
                        Option: 'North',
                      },
                    ],
                    ToTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: '9f8e7d6c-5b4a-3c2d-1e0f-a9b8c7d6e5f4',
                        Name: 'Region',
                        Option: 'South',
                      },
                    ],
                  },
                  {
                    BankTransferID: '9f0153d5-617c-4903-887b-3875807aa27a',
                    CreatedDateUTCString: '2016-10-21T23:28:42',
                    CreatedDateUTC: '/Date(1477092522333+0000)/',
                    DateString: '2016-10-19T20:10:00',
                    Date: '/Date(1476907800000+0000)/',
                    Status: 'AUTHORISED',
                    FromBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Name: 'Business Wells Fargo',
                    },
                    ToBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Name: 'My Savings',
                    },
                    Amount: 20,
                    FromBankTransactionID: 'cb74287e-5682-4973-b354-93e2c7a836d3',
                    ToBankTransactionID: '4c48ba6c-f318-4405-aee6-b5efa2c70f55',
                    FromIsReconciled: false,
                    ToIsReconciled: false,
                    Reference: 'Sub 098801',
                    HasAttachments: false,
                    FromTracking: [],
                    ToTracking: [],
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
          includeDeleted: Schema.optionalKey(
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
    '/BankTransfers',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransfer',
      summary: 'Creates a bank transfer',
      responses: {
        '200': {
          description: 'Success - return response of BankTransfers array of one BankTransfer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankTransfersSchema)),
              example: {
                Id: 'ae767b68-affd-4e17-bac0-83eaf1854dcd',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551311317475)/',
                BankTransfers: [
                  {
                    BankTransferID: '76eea4b6-f026-464c-b6f3-5fb39a196145',
                    DateString: '2019-02-27T00:00:00',
                    Date: '/Date(1551225600000+0000)/',
                    Status: 'AUTHORISED',
                    FromBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Code: '090',
                      Name: 'My Savings',
                    },
                    ToBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Amount: 50,
                    FromBankTransactionID: 'e4059952-5acb-4a56-b076-53fad85f2930',
                    ToBankTransactionID: '88e4ac17-293b-4e5a-8d8b-3ce3a0b1ee17',
                    FromIsReconciled: true,
                    ToIsReconciled: true,
                    Reference: 'Sub 098801',
                    CurrencyRate: 1,
                    FromTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: 'cd0a4b7e-3c6b-4b3c-8e2a-1f2d3c4b5a69',
                        Name: 'Region',
                        Option: 'North',
                      },
                    ],
                    ToTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: '9f8e7d6c-5b4a-3c2d-1e0f-a9b8c7d6e5f4',
                        Name: 'Region',
                        Option: 'South',
                      },
                    ],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(BankTransfersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteBankTransfers',
      summary: 'Deletes one or more bank transfers',
      responses: {
        '200': {
          description: 'Success - return response of BankTransfers array of deleted BankTransfer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankTransfersSchema)),
              example: {
                Id: 'dfc0d130-9007-4a98-a5ef-6f01700f18e2',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551311318988)/',
                BankTransfers: [
                  {
                    BankTransferID: '6221458a-ef7a-4d5f-9b1c-1b96ce03833c',
                    Status: 'DELETED',
                    FromBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Name: 'Business Wells Fargo',
                    },
                    ToBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Name: 'My Savings',
                    },
                    Amount: 20,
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
    validator('json', Schema.toStandardSchemaV1(BankTransfersDeleteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransfer',
      summary: 'Retrieves specific bank transfers by using a unique bank transfer Id',
      responses: {
        '200': {
          description: 'Success - return response of BankTransfers array with one BankTransfer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankTransfersSchema)),
              example: {
                Id: '1a5fa46d-5ece-4ef2-89b1-77c293b5d833',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551311320368)/',
                BankTransfers: [
                  {
                    BankTransferID: '6221458a-ef7a-4d5f-9b1c-1b96ce03833c',
                    CreatedDateUTCString: '2016-10-17T20:46:01',
                    CreatedDateUTC: '/Date(1476737161140+0000)/',
                    DateString: '2016-11-12T21:10:00',
                    Date: '/Date(1478985000000+0000)/',
                    Status: 'AUTHORISED',
                    FromBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    ToBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Code: '090',
                      Name: 'My Savings',
                    },
                    Amount: 20,
                    FromBankTransactionID: 'a3eca480-bc04-4292-9bbd-5c57b8ba12b4',
                    ToBankTransactionID: '4ca13f40-f3a0-4530-a442-a600f5696118',
                    FromIsReconciled: false,
                    ToIsReconciled: false,
                    Reference: 'Sub 098801',
                    CurrencyRate: 1,
                    HasAttachments: true,
                    FromTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: 'cd0a4b7e-3c6b-4b3c-8e2a-1f2d3c4b5a69',
                        Name: 'Region',
                        Option: 'North',
                      },
                    ],
                    ToTracking: [
                      {
                        TrackingCategoryID: 'e2f2f732-e92a-4f3a-9c4d-ee4da0182a13',
                        TrackingOptionID: '9f8e7d6c-5b4a-3c2d-1e0f-a9b8c7d6e5f4',
                        Name: 'Region',
                        Option: 'South',
                      },
                    ],
                    Attachments: [
                      {
                        AttachmentID: 'e05a6fd8-0e47-47a9-9799-b809c8267260',
                        FileName: 'HelloWorld.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/banktransfer/6221458a-ef7a-4d5f-9b1c-1b96ce03833c/Attachments/HelloWorld.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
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
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransfers/:BankTransferID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteBankTransfer',
      summary: 'Deletes a specific bank transfer',
      responses: {
        '200': {
          description:
            'Success - return response of BankTransfers array with one deleted BankTransfer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BankTransfersSchema)),
              example: {
                Id: '1a5fa46d-5ece-4ef2-89b1-77c293b5d833',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551311320368)/',
                BankTransfers: [
                  {
                    BankTransferID: '6221458a-ef7a-4d5f-9b1c-1b96ce03833c',
                    Status: 'DELETED',
                    FromBankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    ToBankAccount: {
                      AccountID: '7e5e243b-9fcd-4aef-8e3a-c70be1e39bfa',
                      Code: '090',
                      Name: 'My Savings',
                    },
                    Amount: 20,
                    Reference: 'Sub 098801',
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
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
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
    validator('json', Schema.toStandardSchemaV1(BankTransferDeleteByUrlParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransferAttachments',
      summary: 'Retrieves attachments from a specific bank transfer',
      responses: {
        '200': {
          description:
            'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '5cb6b587-7b02-46b6-97fe-d8ad8f20321b',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551397557272)/',
                Attachments: [
                  {
                    AttachmentID: 'e05a6fd8-0e47-47a9-9799-b809c8267260',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransfers/6221458a-ef7a-4d5f-9b1c-1b96ce03833c/Attachments/HelloWorld.jpg',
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
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransfers/:BankTransferID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransferAttachmentById',
      summary:
        'Retrieves a specific attachment from a specific bank transfer using a unique attachment ID',
      responses: {
        '200': {
          description:
            'Success - return response of binary data from the Attachment to a Bank Transfer',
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
          BankTransferID: Schema.String.check(Schema.isUUID()),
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
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransferAttachmentByFileName',
      summary: 'Retrieves a specific attachment on a specific bank transfer by file name',
      responses: {
        '200': {
          description:
            'Success - return response of binary data from the Attachment to a Bank Transfer',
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
          BankTransferID: Schema.String.check(Schema.isUUID()),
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
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransferAttachmentByFileName',
      responses: {
        '200': {
          description:
            'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'b73ba149-76a9-4e7c-a5c6-b9230022f416',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551397998372)/',
                Attachments: [
                  {
                    AttachmentID: '9478be4c-c707-48c1-b4a7-83d8eaf442b5',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransfers/6221458a-ef7a-4d5f-9b1c-1b96ce03833c/Attachments/sample5.jpg',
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
          BankTransferID: Schema.String.check(Schema.isUUID()),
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
    '/BankTransfers/:BankTransferID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateBankTransferAttachmentByFileName',
      responses: {
        '200': {
          description:
            'Success - return response of Attachments array of 0 to N Attachment for a Bank Transfer',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'c7810140-19c2-4ff7-b3ec-b7e95ce7becf',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551398138226)/',
                Attachments: [
                  {
                    AttachmentID: '0851935c-c4c5-4de8-9247-ce22efde6f82',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransfers/6221458a-ef7a-4d5f-9b1c-1b96ce03833c/Attachments/sample5.jpg',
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
          BankTransferID: Schema.String.check(Schema.isUUID()),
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
    '/BankTransfers/:BankTransferID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransferHistory',
      summary: 'Retrieves history from a specific bank transfer using a unique bank transfer Id',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransfers/:BankTransferID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransferHistoryRecord',
      summary: 'Creates a history record for a specific bank transfer',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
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
