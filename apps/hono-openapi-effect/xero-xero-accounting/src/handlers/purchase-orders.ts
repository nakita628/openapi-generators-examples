import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  HistoryRecordsSchema,
  PurchaseOrdersSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const purchaseOrdersHandler = new Hono()
  .get(
    '/PurchaseOrders',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrders',
      summary: 'Retrieves purchase orders',
      responses: {
        '200': {
          description: 'Success - return response of type PurchaseOrder array of all PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: '66910bfc-15cc-4692-bd4c-cc8f671e653c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552523977238)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                PurchaseOrders: [
                  {
                    PurchaseOrderID: 'f9627f0d-b715-4039-bb6a-96dc3eae5ec5',
                    PurchaseOrderNumber: 'PO-0001',
                    DateString: '2019-03-12T00:00:00',
                    Date: '/Date(1552348800000+0000)/',
                    AttentionTo: 'Jimmy',
                    HasErrors: false,
                    IsDiscounted: false,
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      Addresses: [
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
                    Status: 'DELETED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxAmount: 0,
                        LineAmount: 20,
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '0f7b54b8-bfa4-4c5d-9c22-73dbd5796e54',
                      },
                    ],
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1552522703443+0000)/',
                    HasAttachments: false,
                  },
                  {
                    PurchaseOrderID: '6afa2e02-c514-4964-ab89-b5c0179b8c50',
                    PurchaseOrderNumber: 'PO-0002',
                    DateString: '2019-03-12T00:00:00',
                    Date: '/Date(1552348800000+0000)/',
                    AttentionTo: 'Jimmy',
                    HasErrors: false,
                    IsDiscounted: false,
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      Addresses: [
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
                    Status: 'DELETED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxAmount: 0,
                        LineAmount: 20,
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '3e4ec232-32b9-491b-84dd-48fb9aa8916f',
                      },
                    ],
                    SubTotal: 20,
                    TotalTax: 0,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1552522834733+0000)/',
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
          Status: Schema.optionalKey(
            Schema.Literals(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']),
          ),
          DateFrom: Schema.optionalKey(Schema.String),
          DateTo: Schema.optionalKey(Schema.String),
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
    '/PurchaseOrders',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPurchaseOrders',
      summary: 'Creates one or more purchase orders',
      responses: {
        '200': {
          description:
            'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: 'aa2f9d23-fd76-4bee-9600-30c0f0f34036',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552522946173)/',
                PurchaseOrders: [
                  {
                    PurchaseOrderID: '56204648-8fbe-46f8-b09c-2125f7939533',
                    PurchaseOrderNumber: 'PO-0004',
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    HasErrors: false,
                    IsDiscounted: false,
                    TotalDiscount: 0,
                    SentToContact: false,
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        null,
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
                        null,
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
                      ContactGroups: [
                        {
                          ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                          Name: 'Oasis',
                          Status: 'ACTIVE',
                          Contacts: [],
                          HasValidationErrors: false,
                        },
                      ],
                      IsSupplier: true,
                      IsCustomer: true,
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 3,
                        LineAmount: 20,
                        AccountCode: '710',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '792b7e40-b9f2-47f0-8624-b09f4b0166dd',
                      },
                    ],
                    SubTotal: 20,
                    TotalTax: 3,
                    Total: 23,
                    UpdatedDateUTC: '/Date(1552522946077+0000)/',
                    StatusAttributeString: 'ERROR',
                    Warnings: [
                      {
                        Message:
                          'Only AUTHORISED and BILLED purchase orders may have SentToContact updated.',
                      },
                    ],
                    ValidationErrors: [{ Message: 'Order number must be unique' }],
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
    validator('json', Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PurchaseOrders',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreatePurchaseOrders',
      summary: 'Updates or creates one or more purchase orders',
      responses: {
        '200': {
          description:
            'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: 'aa2f9d23-fd76-4bee-9600-30c0f0f34036',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552522946173)/',
                PurchaseOrders: [
                  {
                    PurchaseOrderID: '56204648-8fbe-46f8-b09c-2125f7939533',
                    PurchaseOrderNumber: 'PO-0004',
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    HasErrors: false,
                    IsDiscounted: false,
                    TotalDiscount: 0,
                    SentToContact: false,
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        null,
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
                        null,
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
                      ContactGroups: [
                        {
                          ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                          Name: 'Oasis',
                          Status: 'ACTIVE',
                          Contacts: [],
                          HasValidationErrors: false,
                        },
                      ],
                      IsSupplier: true,
                      IsCustomer: true,
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 3,
                        LineAmount: 20,
                        AccountCode: '710',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '792b7e40-b9f2-47f0-8624-b09f4b0166dd',
                      },
                    ],
                    SubTotal: 20,
                    TotalTax: 3,
                    Total: 23,
                    UpdatedDateUTC: '/Date(1552522946077+0000)/',
                    StatusAttributeString: 'ERROR',
                    Warnings: [
                      {
                        Message:
                          'Only AUTHORISED and BILLED purchase orders may have SentToContact updated.',
                      },
                    ],
                    ValidationErrors: [{ Message: 'Order number must be unique' }],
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
    validator('json', Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/pdf',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderAsPdf',
      summary: 'Retrieves specific purchase order as PDF files using a unique purchase order Id',
      responses: {
        '200': {
          description:
            'Success - return response of byte array pdf version of specified Purchase Orders',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrder',
      summary: 'Retrieves a specific purchase order using a unique purchase order Id',
      responses: {
        '200': {
          description:
            'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: '53a8c7a5-92e8-475b-a037-acf7c55c3afd',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553626110950)/',
                PurchaseOrders: [
                  {
                    PurchaseOrderID: '15369a9f-17b6-4235-83c4-0029256d1c37',
                    PurchaseOrderNumber: 'PO-0006',
                    DateString: '2019-03-26T00:00:00',
                    Date: '/Date(1553558400000+0000)/',
                    DeliveryDateString: '2019-03-28T00:00:00',
                    DeliveryDate: '/Date(1553731200000+0000)/',
                    DeliveryAddress: '101 Grafton Road\nRoseneath\nWellington\n6011\nNew Zealand',
                    AttentionTo: 'CEO',
                    Telephone: '64 123-2222',
                    DeliveryInstructions: 'Drop off at front  door',
                    HasErrors: false,
                    IsDiscounted: true,
                    TotalDiscount: 250,
                    SentToContact: false,
                    Reference: 'foobar',
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        null,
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
                        null,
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
                      ContactGroups: [
                        {
                          ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                          Name: 'Oasis',
                          Status: 'ACTIVE',
                          Contacts: [],
                          HasValidationErrors: false,
                        },
                      ],
                      IsSupplier: true,
                      IsCustomer: true,
                      DefaultCurrency: 'NZD',
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    BrandingThemeID: '414d4a87-46d6-4cfc-ab42-4e29d22e5076',
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        ItemCode: '123',
                        Description: 'Brand new Fender Strats',
                        UnitAmount: 2500,
                        TaxType: 'INPUT2',
                        TaxAmount: 337.5,
                        LineAmount: 2250,
                        AccountCode: '630',
                        Tracking: [
                          {
                            Name: 'Simpsons',
                            Option: 'Homer',
                            TrackingCategoryID: '6a68adde-f210-4465-b0a9-0d8cc6f50762',
                            TrackingOptionID: '94faf12f-f65c-4331-8004-b0b7c5a2da23',
                          },
                        ],
                        Quantity: 1,
                        DiscountRate: 10,
                        LineItemID: '8a9d3eca-e052-43bc-9b87-221d0648c045',
                      },
                    ],
                    SubTotal: 2250,
                    TotalTax: 337.5,
                    Total: 2587.5,
                    UpdatedDateUTC: '/Date(1553626029823+0000)/',
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '7d94ccdc-ef7b-4806-87ac-8442f25e593b',
                        FileName: 'HelloWorld.png',
                        Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/15369a9f-17b6-4235-83c4-0029256d1c37/Attachments/HelloWorld.png',
                        MimeType: 'image/png',
                        ContentLength: 76091,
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
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PurchaseOrders/:PurchaseOrderID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updatePurchaseOrder',
      summary: 'Updates a specific purchase order',
      responses: {
        '200': {
          description:
            'Success - return response of type PurchaseOrder array for updated PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: '0e9bb3f8-d68b-4bb2-a54d-7da240a4f51a',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552523976885)/',
                PurchaseOrders: [
                  {
                    PurchaseOrderID: 'f9fc1120-c937-489e-84bc-e822190cfe9c',
                    PurchaseOrderNumber: 'PO-0005',
                    DateString: '2019-03-13T00:00:00',
                    Date: '/Date(1552435200000+0000)/',
                    AttentionTo: 'Jimmy',
                    HasErrors: false,
                    IsDiscounted: false,
                    TotalDiscount: 0,
                    SentToContact: false,
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        null,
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
                        null,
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
                      ContactGroups: [
                        {
                          ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                          Name: 'Oasis',
                          Status: 'ACTIVE',
                          Contacts: [],
                          HasValidationErrors: false,
                        },
                      ],
                      IsSupplier: true,
                      IsCustomer: true,
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'INPUT2',
                        TaxAmount: 3,
                        LineAmount: 20,
                        AccountCode: '710',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: 'd1d9b2cd-c9f2-4445-8d98-0b8096cf4dae',
                      },
                    ],
                    SubTotal: 20,
                    TotalTax: 3,
                    Total: 23,
                    UpdatedDateUTC: '/Date(1552523976853+0000)/',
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
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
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
    validator('json', Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderNumber',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderByNumber',
      summary: 'Retrieves a specific purchase order using purchase order number',
      responses: {
        '200': {
          description:
            'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PurchaseOrdersSchema)),
              example: {
                Id: '53a8c7a5-92e8-475b-a037-acf7c55c3afd',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1553626110950)/',
                PurchaseOrders: [
                  {
                    PurchaseOrderID: '15369a9f-17b6-4235-83c4-0029256d1c37',
                    PurchaseOrderNumber: 'PO-0006',
                    DateString: '2019-03-26T00:00:00',
                    Date: '/Date(1553558400000+0000)/',
                    DeliveryDateString: '2019-03-28T00:00:00',
                    DeliveryDate: '/Date(1553731200000+0000)/',
                    DeliveryAddress: '101 Grafton Road\nRoseneath\nWellington\n6011\nNew Zealand',
                    AttentionTo: 'CEO',
                    Telephone: '64 123-2222',
                    DeliveryInstructions: 'Drop off at front  door',
                    HasErrors: false,
                    IsDiscounted: true,
                    TotalDiscount: 250,
                    SentToContact: false,
                    Reference: 'foobar',
                    Type: 'PURCHASEORDER',
                    CurrencyRate: 1,
                    CurrencyCode: 'NZD',
                    Contact: {
                      ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                      ContactStatus: 'ACTIVE',
                      Name: 'Liam Gallagher',
                      FirstName: 'Liam',
                      LastName: 'Gallagher',
                      EmailAddress: 'liam@rockstar.com',
                      BankAccountDetails: '',
                      Addresses: [
                        null,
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
                        null,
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
                      ContactGroups: [
                        {
                          ContactGroupID: '17b44ed7-4389-4162-91cb-3dd5766e4e22',
                          Name: 'Oasis',
                          Status: 'ACTIVE',
                          Contacts: [],
                          HasValidationErrors: false,
                        },
                      ],
                      IsSupplier: true,
                      IsCustomer: true,
                      DefaultCurrency: 'NZD',
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    BrandingThemeID: '414d4a87-46d6-4cfc-ab42-4e29d22e5076',
                    Status: 'DRAFT',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        ItemCode: '123',
                        Description: 'Brand new Fender Strats',
                        UnitAmount: 2500,
                        TaxType: 'INPUT2',
                        TaxAmount: 337.5,
                        LineAmount: 2250,
                        AccountCode: '630',
                        Tracking: [
                          {
                            Name: 'Simpsons',
                            Option: 'Homer',
                            TrackingCategoryID: '6a68adde-f210-4465-b0a9-0d8cc6f50762',
                            TrackingOptionID: '94faf12f-f65c-4331-8004-b0b7c5a2da23',
                          },
                        ],
                        Quantity: 1,
                        DiscountRate: 10,
                        LineItemID: '8a9d3eca-e052-43bc-9b87-221d0648c045',
                      },
                    ],
                    SubTotal: 2250,
                    TotalTax: 337.5,
                    Total: 2587.5,
                    UpdatedDateUTC: '/Date(1553626029823+0000)/',
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '7d94ccdc-ef7b-4806-87ac-8442f25e593b',
                        FileName: 'HelloWorld.png',
                        Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/15369a9f-17b6-4235-83c4-0029256d1c37/Attachments/HelloWorld.png',
                        MimeType: 'image/png',
                        ContentLength: 76091,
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
      Schema.toStandardSchemaV1(Schema.Struct({ PurchaseOrderNumber: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderHistory',
      summary: 'Retrieves history for a specific purchase order',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PurchaseOrders/:PurchaseOrderID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createPurchaseOrderHistory',
      summary: 'Creates a history record for a specific purchase orders',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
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
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderAttachments',
      summary: 'Retrieves attachments for a specific purchase order',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Purchase Orders',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'dfc29f55-8ddd-4921-a82c-bcc0798d207f',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1602100184437)/',
                Attachments: [
                  {
                    AttachmentID: 'dce4eaa7-c8a9-4867-9434-95832b427d3b',
                    FileName: 'xero-dev1.png',
                    Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/93369c9b-c481-4e21-aaab-bb19e9a26efe/Attachments/2D_2.png',
                    MimeType: 'image/png',
                    ContentLength: 98715,
                  },
                  {
                    AttachmentID: 'e58bd37b-e47f-451a-a42c-f946ef229c3e',
                    FileName: 'xero-dev2.png',
                    Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/93369c9b-c481-4e21-aaab-bb19e9a26efe/Attachments/2D.png',
                    MimeType: 'image/png',
                    ContentLength: 82529,
                  },
                  {
                    AttachmentID: 'c8faa564-223f-45e4-a5a1-94430a5b52c1',
                    FileName: 'xero-dev3.png',
                    Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/93369c9b-c481-4e21-aaab-bb19e9a26efe/Attachments/Screen%20Shot%202020-09-12%20at%204.31.14%20pm.png',
                    MimeType: 'image/png',
                    ContentLength: 146384,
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
        Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderAttachmentById',
      summary:
        'Retrieves specific attachment for a specific purchase order using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Account as binary data',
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
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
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
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getPurchaseOrderAttachmentByFileName',
      summary: 'Retrieves a specific attachment for a specific purchase order by filename',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Purchase Order as binary data',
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
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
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
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createPurchaseOrderAttachmentByFileName',
      summary: 'Creates attachment for a specific purchase order',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'c728a4a4-179e-4bbd-a2d5-63e7f9ceba92',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1602099934723)/',
                Attachments: [
                  {
                    AttachmentID: 'e58bd37b-e47f-451a-a42c-f946ef229c3e',
                    FileName: 'xero-dev.png',
                    Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/93369c9b-c481-4e21-aaab-bb19e9a26efe/Attachments/2D.png',
                    MimeType: 'image/png',
                    ContentLength: 82529,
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
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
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
    '/PurchaseOrders/:PurchaseOrderID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updatePurchaseOrderAttachmentByFileName',
      summary: 'Updates a specific attachment for a specific purchase order by filename',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'aeff9be0-54c2-45dd-8e3d-aa4f8af0fbd7',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1602100086197)/',
                Attachments: [
                  {
                    AttachmentID: 'dce4eaa7-c8a9-4867-9434-95832b427d3b',
                    FileName: 'xero-dev.png',
                    Url: 'https://api.xero.com/api.xro/2.0/PurchaseOrders/93369c9b-c481-4e21-aaab-bb19e9a26efe/Attachments/2D_2.png',
                    MimeType: 'image/png',
                    ContentLength: 98715,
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
        Schema.Struct({
          PurchaseOrderID: Schema.String.check(Schema.isUUID()),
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
