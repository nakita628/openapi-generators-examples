import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  RequestEmptySchema,
  HistoryRecordsSchema,
  InvoicesSchema,
  OnlineInvoicesSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const invoicesHandler = new Hono()
  .get(
    '/Invoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoices',
      summary: 'Retrieves sales invoices or purchase bills',
      responses: {
        '200': {
          description: 'Success - return response of type Invoices array with all Invoices',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoicesSchema)),
              example: {
                Id: '900c500b-e83c-4ce2-902a-b8ba04751748',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552326816230)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                Invoices: [
                  {
                    Type: 'ACCREC',
                    InvoiceID: 'd4956132-ed94-4dd7-9eaa-aa22dfdf06f2',
                    InvoiceNumber: 'INV-0001',
                    Reference: 'Red Fish, Blue Fish',
                    Payments: [],
                    CreditNotes: [],
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 0,
                    AmountPaid: 0,
                    AmountCredited: 0,
                    SentToContact: true,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
                    HasAttachments: false,
                    RepeatingInvoiceID: '428c0d75-909f-4b04-8403-a48dc27283b0',
                    Contact: {
                      ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                      Name: 'Barney Rubble-83203',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2018-10-20T00:00:00',
                    Date: '/Date(1539993600000+0000)/',
                    DueDateString: '2018-12-30T00:00:00',
                    DueDate: '/Date(1546128000000+0000)/',
                    Status: 'VOIDED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    UpdatedDateUTC: '/Date(1541176290160+0000)/',
                    UpdatedDateUTCString: '2018-11-02T16:31:30Z',
                    CurrencyCode: 'NZD',
                  },
                  {
                    Type: 'ACCREC',
                    InvoiceID: '046d8a6d-1ae1-4b4d-9340-5601bdf41b87',
                    InvoiceNumber: 'INV-0002',
                    Reference: 'Red Fish, Blue Fish',
                    Payments: [
                      {
                        PaymentID: '99ea7f6b-c513-4066-bc27-b7c65dcd76c2',
                        Date: '/Date(1543449600000+0000)/',
                        Amount: 46,
                        CurrencyRate: 1,
                        HasAccount: false,
                        HasValidationErrors: false,
                      },
                    ],
                    CreditNotes: [],
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 0,
                    AmountPaid: 46,
                    AmountCredited: 0,
                    SentToContact: true,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
                    HasAttachments: false,
                    Contact: {
                      ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                      Name: 'Barney Rubble-83203',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2018-10-20T00:00:00',
                    Date: '/Date(1539993600000+0000)/',
                    DueDateString: '2018-12-30T00:00:00',
                    DueDate: '/Date(1546128000000+0000)/',
                    Status: 'PAID',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 40,
                    TotalTax: 6,
                    Total: 46,
                    UpdatedDateUTC: '/Date(1541176592690+0000)/',
                    UpdatedDateUTCString: '2018-11-02T16:36:32Z',
                    CurrencyCode: 'NZD',
                    FullyPaidOnDate: '/Date(1543449600000+0000)/',
                  },
                  {
                    Type: 'ACCREC',
                    InvoiceID: '7ef31b20-de17-4312-8382-412f869b1510',
                    InvoiceNumber: 'INV-0003',
                    Reference: '',
                    Payments: [],
                    CreditNotes: [],
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 115,
                    AmountPaid: 0,
                    AmountCredited: 0,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
                    HasAttachments: false,
                    Contact: {
                      ContactID: 'a3675fc4-f8dd-4f03-ba5b-f1870566bcd7',
                      Name: 'Barney Rubble-83203',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2018-11-02T00:00:00',
                    Date: '/Date(1541116800000+0000)/',
                    DueDateString: '2018-11-07T00:00:00',
                    DueDate: '/Date(1541548800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 100,
                    TotalTax: 15,
                    Total: 115,
                    UpdatedDateUTC: '/Date(1541176648927+0000)/',
                    UpdatedDateUTCString: '2018-11-02T16:37:28Z',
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
          IDs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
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
          ContactIDs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          Statuses: Schema.optionalKey(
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
          includeArchived: Schema.optionalKey(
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
          createdByMyApp: Schema.optionalKey(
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
          summaryOnly: Schema.String.check(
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
          searchTerm: Schema.optionalKey(Schema.String),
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
    '/Invoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createInvoices',
      summary: 'Creates one or more sales invoices or purchase bills',
      responses: {
        '200': {
          description:
            'Success - return response of type Invoices array with newly created Invoice',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoicesSchema)),
              example: {
                Id: 'ccece84a-075c-4fcd-9073-149d4f7a91cf',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552327126164)/',
                Invoices: [
                  {
                    Type: 'ACCREC',
                    InvoiceID: 'ed255415-e141-4150-aab7-89c3bbbb851c',
                    InvoiceNumber: 'INV-0007',
                    Reference: 'Website Design',
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 40,
                    AmountPaid: 0,
                    SentToContact: false,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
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
                      ContactPersons: [
                        {
                          FirstName: 'Debbie',
                          LastName: 'Gwyther',
                          EmailAddress: 'debbie@rockstar.com',
                          IncludeInEmails: false,
                        },
                      ],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-11T00:00:00',
                    Date: '/Date(1552262400000+0000)/',
                    DueDateString: '2018-12-10T00:00:00',
                    DueDate: '/Date(1544400000000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Acme Tires',
                        UnitAmount: 20,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 40,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 2,
                        LineItemID: '5f7a612b-fdcc-4d33-90fa-a9f6bc6db32f',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    UpdatedDateUTC: '/Date(1552327126117+0000)/',
                    UpdatedDateUTCString: '2019-03-11T17:58:46Z',
                    CurrencyCode: 'NZD',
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
          allowBackorders: Schema.optionalKey(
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
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Invoices',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateInvoices',
      summary: 'Updates or creates one or more sales invoices or purchase bills',
      responses: {
        '200': {
          description:
            'Success - return response of type Invoices array with newly created Invoice',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoicesSchema)),
              example: {
                Id: 'ccece84a-075c-4fcd-9073-149d4f7a91cf',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552327126164)/',
                Invoices: [
                  {
                    Type: 'ACCREC',
                    InvoiceID: 'ed255415-e141-4150-aab7-89c3bbbb851c',
                    InvoiceNumber: 'INV-0007',
                    Reference: 'Website Design',
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 40,
                    AmountPaid: 0,
                    SentToContact: false,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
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
                      ContactPersons: [
                        {
                          FirstName: 'Debbie',
                          LastName: 'Gwyther',
                          EmailAddress: 'debbie@rockstar.com',
                          IncludeInEmails: false,
                        },
                      ],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-11T00:00:00',
                    Date: '/Date(1552262400000+0000)/',
                    DueDateString: '2018-12-10T00:00:00',
                    DueDate: '/Date(1544400000000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Acme Tires',
                        UnitAmount: 20,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 40,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 2,
                        LineItemID: '5f7a612b-fdcc-4d33-90fa-a9f6bc6db32f',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 40,
                    TotalTax: 0,
                    Total: 40,
                    UpdatedDateUTC: '/Date(1552327126117+0000)/',
                    UpdatedDateUTCString: '2019-03-11T17:58:46Z',
                    CurrencyCode: 'NZD',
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
          allowBackorders: Schema.optionalKey(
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
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Invoices/:InvoiceID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoice',
      summary: 'Retrieves a specific sales invoice or purchase bill using a unique invoice Id',
      responses: {
        '200': {
          description: 'Success - return response of type Invoices array with specified Invoices',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoicesSchema)),
              example: {
                Id: '516f400a-b764-4c88-831b-12d2b210fa24',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551981658323)/',
                Invoices: [
                  {
                    Type: 'ACCREC',
                    InvoiceID: 'a03ffcd2-5d91-4c7e-b483-318584e9e439',
                    InvoiceNumber: 'INV-0006',
                    Reference: 'Tour',
                    Payments: [
                      {
                        PaymentID: '38928000-e9a0-420c-8884-f624bab2a351',
                        Date: '/Date(1552953600000+0000)/',
                        Amount: 148062.76,
                        Reference: 'Yahoo',
                        CurrencyRate: 1,
                        HasAccount: false,
                        HasValidationErrors: false,
                      },
                    ],
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 0,
                    AmountPaid: 148062.76,
                    SentToContact: false,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '3a2fe7e0-fac7-4ea2-afb2-31cedaabd294',
                        FileName: 'helo-heros.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/Invoices/a03ffcd2-5d91-4c7e-b483-318584e9e439/Attachments/helo-heros.jpg',
                        MimeType: 'image/jpeg',
                        ContentLength: 2878711,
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
                      ContactPersons: [
                        {
                          FirstName: 'Debbie',
                          LastName: 'Gwyther',
                          EmailAddress: 'debbie@rockstar.com',
                          IncludeInEmails: false,
                        },
                      ],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-07T00:00:00',
                    Date: '/Date(1551916800000+0000)/',
                    DueDateString: '2019-03-13T00:00:00',
                    DueDate: '/Date(1552435200000+0000)/',
                    Status: 'PAID',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        ItemCode: '123',
                        Description: 'Guitars Fender Strat',
                        UnitAmount: 148062.76,
                        TaxType: 'NONE',
                        TaxAmount: 0,
                        LineAmount: 148062.76,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: 'b18f39d9-7739-4246-9288-72afe939d2d5',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 148062.76,
                    TotalTax: 0,
                    Total: 148062.76,
                    UpdatedDateUTC: '/Date(1551981568133+0000)/',
                    UpdatedDateUTCString: '2019-03-07T17:59:28Z',
                    CurrencyCode: 'NZD',
                    FullyPaidOnDate: '/Date(1552953600000+0000)/',
                    StatusAttributeString: 'ERROR',
                    ValidationErrors: [{ Message: 'Invoice # must be unique.' }],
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
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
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
    '/Invoices/:InvoiceID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateInvoice',
      summary: 'Updates a specific sales invoices or purchase bills',
      responses: {
        '200': {
          description: 'Success - return response of type Invoices array with updated Invoice',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoicesSchema)),
              example: {
                Id: 'bd83b60e-9d16-4a3b-9f59-0a2d0ccd35f2',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552329729002)/',
                Invoices: [
                  {
                    Type: 'ACCREC',
                    InvoiceID: '4074292c-09b3-456d-84e7-add864c6c39b',
                    InvoiceNumber: 'INV-0008',
                    Reference: 'My the Force be With You',
                    Prepayments: [],
                    Overpayments: [],
                    AmountDue: 575,
                    AmountPaid: 0,
                    SentToContact: false,
                    CurrencyRate: 1,
                    HasErrors: false,
                    IsDiscounted: false,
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
                      IsSupplier: false,
                      IsCustomer: true,
                      DefaultCurrency: 'NZD',
                      SalesTrackingCategories: [],
                      PurchasesTrackingCategories: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-03-11T00:00:00',
                    Date: '/Date(1552262400000+0000)/',
                    DueDateString: '2019-03-12T00:00:00',
                    DueDate: '/Date(1552348800000+0000)/',
                    Status: 'SUBMITTED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'Light Saber',
                        UnitAmount: 500,
                        TaxType: 'OUTPUT2',
                        TaxAmount: 75,
                        LineAmount: 500,
                        AccountCode: '200',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '6de1bf9f-de95-4c47-9287-37305db758c9',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 500,
                    TotalTax: 75,
                    Total: 575,
                    UpdatedDateUTC: '/Date(1552329728987+0000)/',
                    UpdatedDateUTCString: '2019-03-11T18:42:08Z',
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
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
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
          allowBackorders: Schema.optionalKey(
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
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoicesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Invoices/:InvoiceID/pdf',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoiceAsPdf',
      summary: 'Retrieves invoices or purchase bills as PDF files',
      responses: {
        '200': {
          description: 'Success - return response of byte array pdf version of specified Invoices',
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
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Invoices/:InvoiceID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoiceAttachments',
      summary: 'Retrieves attachments for a specific invoice or purchase bill',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array of Attachments for specified Invoices',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '7e357a45-69f5-4e8f-8d7b-15da8ef50aab',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552330258523)/',
                Attachments: [
                  {
                    AttachmentID: '9808ad7f-c8d4-41cf-995e-bc29cb76fd2c',
                    FileName: 'foobar.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Invoices/4074292c-09b3-456d-84e7-add864c6c39b/Attachments/foobar.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                  {
                    AttachmentID: '5a500c1a-5a02-48de-939e-1d234fd170d4',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Invoices/4074292c-09b3-456d-84e7-add864c6c39b/Attachments/sample5.jpg',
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
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Invoices/:InvoiceID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoiceAttachmentById',
      summary:
        'Retrieves a specific attachment from a specific invoices or purchase bills by using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Invoice as binary data',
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
          InvoiceID: Schema.String.check(Schema.isUUID()),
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
    '/Invoices/:InvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoiceAttachmentByFileName',
      summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Invoice as binary data',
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
        Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Invoices/:InvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createInvoiceAttachmentByFileName',
      summary: 'Creates an attachment for a specific invoice or purchase bill by filename',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with newly created Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '971fbd18-c850-453a-825f-63f2fee096ee',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552330001318)/',
                Attachments: [
                  {
                    AttachmentID: '5a500c1a-5a02-48de-939e-1d234fd170d4',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Invoices/4074292c-09b3-456d-84e7-add864c6c39b/Attachments/sample5.jpg',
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
        Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IncludeOnline: Schema.String.check(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Invoices/:InvoiceID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateInvoiceAttachmentByFileName',
      summary: 'Updates an attachment from a specific invoices or purchase bill by filename',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with updated Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'acd7d618-5fef-4d45-849c-a339ea31a973',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552330524005)/',
                Attachments: [
                  {
                    AttachmentID: '08085449-fda3-45f4-a685-ff44c8a29ee3',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Invoices/4074292c-09b3-456d-84e7-add864c6c39b/Attachments/HelloWorld.jpg',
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
        Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Invoices/:InvoiceID/OnlineInvoice',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getOnlineInvoice',
      summary: 'Retrieves a URL to an online invoice',
      responses: {
        '200': {
          description:
            'Success - return response of type OnlineInvoice array with one OnlineInvoice',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OnlineInvoicesSchema)),
              example: {
                Id: 'd20705fb-fe1c-4366-835b-98de7474da3c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552331100745)/',
                OnlineInvoices: [
                  {
                    OnlineInvoiceUrl:
                      'https://in.xero.com/bCWCCfytGdTXoJam9HENWlQt07G6zcDaj4gQojHu',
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
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Invoices/:InvoiceID/Email',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'emailInvoice',
      summary: 'Sends a copy of a specific invoice to related contact via email',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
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
    validator('json', Schema.toStandardSchemaV1(RequestEmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Invoices/:InvoiceID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getInvoiceHistory',
      summary: 'Retrieves history records for a specific invoice',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Invoices/:InvoiceID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createInvoiceHistory',
      summary: 'Creates a history record for a specific invoice',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) })),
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
