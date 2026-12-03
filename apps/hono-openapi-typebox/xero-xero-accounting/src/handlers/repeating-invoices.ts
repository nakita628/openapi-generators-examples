import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttachmentsSchema,
  HistoryRecordsSchema,
  RepeatingInvoicesSchema,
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

export const repeatingInvoicesHandler = new Hono()
  .get(
    '/RepeatingInvoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoices',
      summary: 'Retrieves repeating invoices',
      responses: {
        '200': {
          description:
            'Success - return response of type Repeating Invoices array for all Repeating Invoice',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepeatingInvoicesSchema)),
              example: {
                Id: 'b336833d-a3a8-4a67-ab4c-6280b3ad87b0',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805183228)/',
                RepeatingInvoices: [
                  {
                    Schedule: {
                      Period: 1,
                      Unit: 'MONTHLY',
                      DueDate: 10,
                      DueDateType: 'OFFOLLOWINGMONTH',
                      StartDate: '/Date(1555286400000+0000)/',
                      EndDate: '/Date(1569801600000+0000)/',
                      NextScheduledDate: '/Date(1555286400000+0000)/',
                    },
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Type: 'ACCREC',
                    Reference: '[Week]',
                    HasAttachments: true,
                    ApprovedForSending: false,
                    SendCopy: false,
                    MarkAsSent: false,
                    IncludePDF: false,
                    ID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 5000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 750,
                        LineAmount: 5000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '13a8353c-d2af-4d5b-920c-438449f08900',
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 5000,
                    TotalTax: 750,
                    Total: 5750,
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
        Type.Object({ where: Type.Optional(Type.String()), order: Type.Optional(Type.String()) }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createRepeatingInvoices',
      summary: 'Creates one or more repeating invoice templates',
      responses: {
        '200': {
          description:
            'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepeatingInvoicesSchema)),
              example: {
                Id: 'b336833d-a3a8-4a67-ab4c-6280b3ad87b0',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805183228)/',
                RepeatingInvoices: [
                  {
                    Schedule: {
                      Period: 1,
                      Unit: 'MONTHLY',
                      DueDate: 10,
                      DueDateType: 'OFFOLLOWINGMONTH',
                      StartDate: '/Date(1555286400000+0000)/',
                      EndDate: '/Date(1569801600000+0000)/',
                      NextScheduledDate: '/Date(1555286400000+0000)/',
                    },
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Type: 'ACCREC',
                    Reference: '[Week]',
                    HasAttachments: true,
                    ApprovedForSending: false,
                    SendCopy: false,
                    MarkAsSent: false,
                    IncludePDF: false,
                    ID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 5000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 750,
                        LineAmount: 5000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '13a8353c-d2af-4d5b-920c-438449f08900',
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 5000,
                    TotalTax: 750,
                    Total: 5750,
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
    validator('json', toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateRepeatingInvoices',
      summary: 'Creates or deletes one or more repeating invoice templates',
      responses: {
        '200': {
          description:
            'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepeatingInvoicesSchema)),
              example: {
                Id: 'b336833d-a3a8-4a67-ab4c-6280b3ad87b0',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805183228)/',
                RepeatingInvoices: [
                  {
                    Schedule: {
                      Period: 1,
                      Unit: 'MONTHLY',
                      DueDate: 10,
                      DueDateType: 'OFFOLLOWINGMONTH',
                      StartDate: '/Date(1555286400000+0000)/',
                      EndDate: '/Date(1569801600000+0000)/',
                      NextScheduledDate: '/Date(1555286400000+0000)/',
                    },
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Type: 'ACCREC',
                    Reference: '[Week]',
                    HasAttachments: true,
                    ApprovedForSending: false,
                    SendCopy: false,
                    MarkAsSent: false,
                    IncludePDF: false,
                    ID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 5000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 750,
                        LineAmount: 5000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '13a8353c-d2af-4d5b-920c-438449f08900',
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 5000,
                    TotalTax: 750,
                    Total: 5750,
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
    validator('json', toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoice',
      summary: 'Retrieves a specific repeating invoice by using a unique repeating invoice Id',
      responses: {
        '200': {
          description:
            'Success - return response of type Repeating Invoices array with a specified Repeating Invoice',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepeatingInvoicesSchema)),
              example: {
                Id: 'd9ac3755-7b81-4e3a-bef0-fa8a4f171442',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805184820)/',
                RepeatingInvoices: [
                  {
                    Schedule: {
                      Period: 1,
                      Unit: 'MONTHLY',
                      DueDate: 10,
                      DueDateType: 'OFFOLLOWINGMONTH',
                      StartDate: '/Date(1555286400000+0000)/',
                      EndDate: '/Date(1569801600000+0000)/',
                      NextScheduledDate: '/Date(1555286400000+0000)/',
                    },
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Type: 'ACCREC',
                    Reference: '[Week]',
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '2a488b0f-3966-4b6e-a7e1-b6d3286351f2',
                        FileName: 'HelloWorld.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/Invoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/HelloWorld.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                      {
                        AttachmentID: '48294e40-bfd2-4027-a365-f034383cb7aa',
                        FileName: 'foobar.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/Invoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/foobar.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                      {
                        AttachmentID: '528e978a-87b8-44c4-9465-9456ec2f7ee6',
                        FileName: 'helo-heros.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/Invoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/helo-heros.jpg',
                        MimeType: 'image/jpeg',
                        ContentLength: 2878711,
                      },
                    ],
                    ID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 5000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 750,
                        LineAmount: 5000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '13a8353c-d2af-4d5b-920c-438449f08900',
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 5000,
                    TotalTax: 750,
                    Total: 5750,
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
      toStandardSchemaV1(Type.Object({ RepeatingInvoiceID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateRepeatingInvoice',
      summary: 'Deletes a specific repeating invoice template',
      responses: {
        '200': {
          description:
            'Success - return response of type RepeatingInvoices array with deleted Invoice',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepeatingInvoicesSchema)),
              example: {
                Id: 'b336833d-a3a8-4a67-ab4c-6280b3ad87b0',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805183228)/',
                RepeatingInvoices: [
                  {
                    Schedule: {
                      Period: 1,
                      Unit: 'MONTHLY',
                      DueDate: 10,
                      DueDateType: 'OFFOLLOWINGMONTH',
                      StartDate: '/Date(1555286400000+0000)/',
                      EndDate: '/Date(1569801600000+0000)/',
                      NextScheduledDate: '/Date(1555286400000+0000)/',
                    },
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Type: 'ACCREC',
                    Reference: '[Week]',
                    HasAttachments: true,
                    ApprovedForSending: false,
                    SendCopy: false,
                    MarkAsSent: false,
                    IncludePDF: false,
                    ID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'DELETED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 5000,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 750,
                        LineAmount: 5000,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '13a8353c-d2af-4d5b-920c-438449f08900',
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 5000,
                    TotalTax: 750,
                    Total: 5750,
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
      toStandardSchemaV1(Type.Object({ RepeatingInvoiceID: Type.String({ format: 'uuid' }) })),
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
    validator('json', toStandardSchemaV1(RepeatingInvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoiceAttachments',
      summary: 'Retrieves attachments from a specific repeating invoice',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with all Attachments for a specified Repeating Invoice',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'b88b807b-3087-474b-a4f9-d8f1b4f5a899',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805762049)/',
                Attachments: [
                  {
                    AttachmentID: '2a488b0f-3966-4b6e-a7e1-b6d3286351f2',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/RepeatingInvoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/HelloWorld.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                  {
                    AttachmentID: '48294e40-bfd2-4027-a365-f034383cb7aa',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/RepeatingInvoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/foobar.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                  {
                    AttachmentID: '528e978a-87b8-44c4-9465-9456ec2f7ee6',
                    FileName: 'helo-heros.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/RepeatingInvoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/helo-heros.jpg',
                    MimeType: 'image/jpeg',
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
      toStandardSchemaV1(Type.Object({ RepeatingInvoiceID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoiceAttachmentById',
      summary: 'Retrieves a specific attachment from a specific repeating invoice',
      responses: {
        '200': {
          description:
            'Success - return response of attachment for Repeating Invoice as binary data',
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
          RepeatingInvoiceID: Type.String({ format: 'uuid' }),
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
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoiceAttachmentByFileName',
      summary: 'Retrieves a specific attachment from a specific repeating invoices by file name',
      responses: {
        '200': {
          description:
            'Success - return response of attachment for Repeating Invoice as binary data',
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
          RepeatingInvoiceID: Type.String({ format: 'uuid' }),
          FileName: Type.String(),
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
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createRepeatingInvoiceAttachmentByFileName',
      summary: 'Creates an attachment from a specific repeating invoices by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with updated Attachment for a specified Repeating Invoice',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '219de8c0-ee70-48af-a000-594eba14b417',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805866696)/',
                Attachments: [
                  {
                    AttachmentID: 'e078e56c-9a2b-4f6c-a1fa-5d19b0dab611',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/RepeatingInvoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/foobar.jpg',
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
        Type.Object({
          RepeatingInvoiceID: Type.String({ format: 'uuid' }),
          FileName: Type.String(),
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
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateRepeatingInvoiceAttachmentByFileName',
      summary: 'Updates a specific attachment from a specific repeating invoices by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with specified Attachment for a specified Repeating Invoice',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '61b24d5c-4d6e-468f-9de1-abbc234b239a',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553805873362)/',
                Attachments: [
                  {
                    AttachmentID: 'd086d5f4-9c3d-4edc-a87e-906248eeb652',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/RepeatingInvoices/428c0d75-909f-4b04-8403-a48dc27283b0/Attachments/HelloWorld.jpg',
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
        Type.Object({
          RepeatingInvoiceID: Type.String({ format: 'uuid' }),
          FileName: Type.String(),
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
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getRepeatingInvoiceHistory',
      summary: 'Retrieves history record for a specific repeating invoice',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ RepeatingInvoiceID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createRepeatingInvoiceHistory',
      summary: 'Creates a  history record for a specific repeating invoice',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ RepeatingInvoiceID: Type.String({ format: 'uuid' }) })),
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
