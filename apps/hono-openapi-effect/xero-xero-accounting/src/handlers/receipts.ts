import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordsSchema,
  ReceiptsSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const receiptsHandler = new Hono()
  .get(
    '/Receipts',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceipts',
      summary: 'Retrieves draft expense claim receipts for any user',
      responses: {
        '200': {
          description: 'Success - return response of type Receipts array for all Receipt',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptsSchema)),
              example: {
                Id: '078b2a2c-902f-4154-8739-357ece5982e5',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552524584695)/',
                Receipts: [
                  {
                    ReceiptID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    ReceiptNumber: 1,
                    Status: 'DRAFT',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      FirstName: 'API ',
                      LastName: 'Team',
                      ValidationErrors: [],
                      Warnings: [],
                    },
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      Name: 'Liam Gallagher',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      Attachments: [],
                      HasValidationErrors: false,
                      ValidationErrors: [],
                      Warnings: [],
                    },
                    Date: '/Date(1552435200000+0000)/',
                    UpdatedDateUTC: '/Date(1552524583983+0000)/',
                    Reference: '',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    ID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    HasAttachments: false,
                    Attachments: [],
                    ValidationErrors: [],
                    Warnings: [],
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
    '/Receipts',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createReceipt',
      summary: 'Creates draft expense claim receipts for any user',
      responses: {
        '200': {
          description: 'Success - return response of type Receipts array for newly created Receipt',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptsSchema)),
              example: {
                Id: '35898898-5361-4b42-b6ca-9d2c584fc53d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552524583429)/',
                Receipts: [
                  {
                    ReceiptID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    ReceiptNumber: 1,
                    Status: 'DRAFT',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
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
                    Date: '/Date(1552521600000+0000)/',
                    UpdatedDateUTC: '/Date(1552524583367+0000)/',
                    Reference: '',
                    LineAmountTypes: 'NoTax',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    ID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    HasAttachments: false,
                    ValidationErrors: [
                      { Message: 'A valid user should be identified using the UserID.' },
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
    validator('json', Schema.toStandardSchemaV1(ReceiptsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceipt',
      summary: 'Retrieves a specific draft expense claim receipt by using a unique receipt Id',
      responses: {
        '200': {
          description: 'Success - return response of type Receipts array for a specified Receipt',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptsSchema)),
              example: {
                Id: '2c99af06-d278-4580-8c8c-463c806af5b6',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553800357225)/',
                Receipts: [
                  {
                    ReceiptID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    ReceiptNumber: 1,
                    Status: 'DRAFT',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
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
                      UpdatedDateUTC: '/Date(1553672800957+0000)/',
                      ContactGroups: [],
                      DefaultCurrency: 'NZD',
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Date: '/Date(1552435200000+0000)/',
                    UpdatedDateUTC: '/Date(1552524583983+0000)/',
                    Reference: 'Foobar',
                    LineAmountTypes: 'NoTax',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                        DiscountEnteredAsPercent: true,
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    ID: 'a44fd147-af4e-4fe8-a09a-55332df74162',
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: 'e02a84f6-b83a-4983-b3b9-35cd8880c7bc',
                        FileName: 'HelloWorld.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/receipts/a44fd147-af4e-4fe8-a09a-55332df74162/Attachments/HelloWorld.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                      {
                        AttachmentID: '3451e34c-66a6-42b0-91e2-88618bdc169b',
                        FileName: 'foobar.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/receipts/a44fd147-af4e-4fe8-a09a-55332df74162/Attachments/foobar.jpg',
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
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Receipts/:ReceiptID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateReceipt',
      summary: 'Updates a specific draft expense claim receipts',
      responses: {
        '200': {
          description: 'Success - return response of type Receipts array for updated Receipt',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReceiptsSchema)),
              example: {
                Id: '05b76bf7-4734-4633-a399-7d569a6a25c6',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552675557052)/',
                Receipts: [
                  {
                    ReceiptID: 'e3686fdc-c661-4581-b9df-cbb20782ea66',
                    ReceiptNumber: 2,
                    Status: 'DRAFT',
                    User: {
                      UserID: 'd1164823-0ac1-41ad-987b-b4e30fe0b273',
                      EmailAddress: 'api@xero.com',
                      FirstName: 'API ',
                      LastName: 'Team',
                      UpdatedDateUTC: '/Date(1511957179217+0000)/',
                      IsSubscriber: true,
                      OrganisationRole: 'FINANCIALADVISER',
                    },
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
                    Date: '/Date(1552694400000+0000)/',
                    UpdatedDateUTC: '/Date(1552675556927+0000)/',
                    Reference: 'Foobar',
                    LineAmountTypes: 'NoTax',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 40,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 2,
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    ID: 'e3686fdc-c661-4581-b9df-cbb20782ea66',
                    HasAttachments: false,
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
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
    validator('json', Schema.toStandardSchemaV1(ReceiptsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceiptAttachments',
      summary: 'Retrieves attachments for a specific expense claim receipt',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array of Attachments for a specified Receipt',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'd379c04d-d3aa-4034-95b8-af69a449bd78',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552686430436)/',
                Attachments: [
                  {
                    AttachmentID: '11e5ca6b-d38c-42ab-a29f-c1710d171aa1',
                    FileName: 'giphy.gif',
                    Url: 'https://api.xero.com/api.xro/2.0/Receipts/7923c00d-163d-404c-a608-af3de333db29/Attachments/giphy.gif',
                    MimeType: 'image/gif',
                    ContentLength: 495727,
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
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Receipts/:ReceiptID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceiptAttachmentById',
      summary:
        'Retrieves a specific attachments from a specific expense claim receipts by using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Receipt as binary data',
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
          ReceiptID: Schema.String.check(Schema.isUUID()),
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
    '/Receipts/:ReceiptID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceiptAttachmentByFileName',
      summary:
        'Retrieves a specific attachment from a specific expense claim receipts by file name',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Receipt as binary data',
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
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Receipts/:ReceiptID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createReceiptAttachmentByFileName',
      summary: 'Creates an attachment on a specific expense claim receipts by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with newly created Attachment for a specified Receipt',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '01c9a720-b1f1-4477-8de8-ff46d945fd1d',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552686599884)/',
                Attachments: [
                  {
                    AttachmentID: '3451e34c-66a6-42b0-91e2-88618bdc169b',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Receipts/a44fd147-af4e-4fe8-a09a-55332df74162/Attachments/foobar.jpg',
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
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Receipts/:ReceiptID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateReceiptAttachmentByFileName',
      summary: 'Updates a specific attachment on a specific expense claim receipts by file name',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with updated Attachment for a specified Receipt',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'aeca1ea8-8fd9-4757-96a6-397dc4957a69',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552686602761)/',
                Attachments: [
                  {
                    AttachmentID: 'e02a84f6-b83a-4983-b3b9-35cd8880c7bc',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Receipts/a44fd147-af4e-4fe8-a09a-55332df74162/Attachments/HelloWorld.jpg',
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
        Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Receipts/:ReceiptID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getReceiptHistory',
      summary: 'Retrieves a history record for a specific receipt',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Receipts/:ReceiptID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createReceiptHistory',
      summary: 'Creates a history record for a specific receipt',
      responses: {
        '200': HistoryRecordCreatedResponse,
        '400': {
          description:
            'Unsupported - return response incorrect exception, API is not able to create HistoryRecord for Receipts',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    DateUTCString: '2019-03-15T21:51:50',
                    DateUTC: '/Date(1552686710791)/',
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
      Schema.toStandardSchemaV1(Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) })),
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
