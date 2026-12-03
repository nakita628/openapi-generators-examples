import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttachmentsSchema,
  ContactsSchema,
  CISSettingsSchema,
  HistoryRecordsSchema,
  ErrorSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/Contacts',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContacts',
      summary: 'Retrieves all contacts in a Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type Contacts array with 0 to N Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: '04e93d48-e72f-4775-b7dd-15a041fab972',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399323399)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                Contacts: [
                  {
                    ContactID: '5cc8cf28-567e-4d43-b287-687cfcaec47c',
                    ContactStatus: 'ACTIVE',
                    Name: 'Katherine Warren',
                    FirstName: 'Katherine',
                    LastName: 'Warren',
                    CompanyNumber: 'NumberBusiness1234',
                    EmailAddress: 'kat.warren@clampett.com',
                    BankAccountDetails: '',
                    TaxNumber: '',
                    TaxNumbeType: '',
                    Addresses: [
                      { AddressType: 'STREET', City: '', Region: '', PostalCode: '', Country: '' },
                      {
                        AddressType: 'POBOX',
                        AddressLine1: '',
                        AddressLine2: '',
                        AddressLine3: '',
                        AddressLine4: '',
                        City: 'Palo Alto',
                        Region: 'CA',
                        PostalCode: '94020',
                        Country: 'United States',
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'DDI',
                        PhoneNumber: '',
                        PhoneAreaCode: '',
                        PhoneCountryCode: '',
                      },
                      {
                        PhoneType: 'DEFAULT',
                        PhoneNumber: '847-1294',
                        PhoneAreaCode: '(626)',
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
                    UpdatedDateUTC: '/Date(1503348544227+0000)/',
                    ContactGroups: [],
                    IsSupplier: true,
                    IsCustomer: true,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    Balances: {
                      AccountsReceivable: { Outstanding: 760, Overdue: 920 },
                      AccountsPayable: { Outstanding: 231.6, Overdue: 360 },
                    },
                    ContactPersons: [],
                    HasAttachments: false,
                    HasValidationErrors: false,
                  },
                  {
                    ContactID: '3ec601ad-eddc-4ccb-a8ac-736e88293b1b',
                    ContactStatus: 'ACTIVE',
                    Name: 'Lisa Parker',
                    FirstName: 'Lisa',
                    LastName: 'Parker',
                    EmailAddress: 'lparker@parkerandco.com',
                    BankAccountDetails: '',
                    TaxNumber: '',
                    TaxNumbeType: '',
                    Addresses: [
                      { AddressType: 'STREET', City: '', Region: '', PostalCode: '', Country: '' },
                      {
                        AddressType: 'POBOX',
                        AddressLine1: '',
                        AddressLine2: '',
                        AddressLine3: '',
                        AddressLine4: '',
                        City: 'Anchorage',
                        Region: 'AK',
                        PostalCode: '99501',
                        Country: 'United States',
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'DDI',
                        PhoneNumber: '',
                        PhoneAreaCode: '',
                        PhoneCountryCode: '',
                      },
                      {
                        PhoneType: 'DEFAULT',
                        PhoneNumber: '266-3583',
                        PhoneAreaCode: '(510)',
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
                    UpdatedDateUTC: '/Date(1503348546760+0000)/',
                    ContactGroups: [],
                    IsSupplier: false,
                    IsCustomer: false,
                    ContactPersons: [],
                    HasAttachments: false,
                    HasValidationErrors: false,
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
          searchTerm: Schema.optionalKey(Schema.String),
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
    '/Contacts',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'createContacts',
      summary: 'Creates multiple contacts (bulk) in a Xero organisation',
      responses: {
        '200': {
          description:
            'Success - return response of type Contacts array with newly created Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: 'e997d6d7-6dad-4458-beb8-d9c1bf7f2edf',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399321121)/',
                Contacts: [
                  {
                    ContactID: '3ff6d40c-af9a-40a3-89ce-3c1556a25591',
                    ContactStatus: 'ACTIVE',
                    CompanyNumber: 'NumberBusiness1234',
                    Name: 'Foo9987',
                    EmailAddress: 'sid32476@blah.com',
                    BankAccountDetails: '',
                    Addresses: [
                      { AddressType: 'STREET', City: '', Region: '', PostalCode: '', Country: '' },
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
                        PhoneNumber: '555-1212',
                        PhoneAreaCode: '415',
                        PhoneCountryCode: '',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1551399321043+0000)/',
                    ContactGroups: [],
                    IsSupplier: false,
                    IsCustomer: false,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    SalesTrackingCategories: [],
                    PurchasesTrackingCategories: [],
                    PaymentTerms: {
                      Bills: { Day: 15, Type: 'OFCURRENTMONTH' },
                      Sales: { Day: 10, Type: 'DAYSAFTERBILLMONTH' },
                    },
                    ContactPersons: [],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    ContactID: '00000000-0000-0000-0000-000000000000',
                    AccountNumber: '12345-ABCD',
                    Name: 'Buzz Lightyear',
                    EmailAddress: 'buzzlightyear@email.com',
                    AccountsReceivableTaxType: 'NONE',
                    AccountsPayableTaxType: 'INPUT',
                    Addresses: [
                      {
                        AddressType: 'STREET',
                        AddressLine1: '101 Green St',
                        AddressLine2: '5th floor',
                        City: 'San Francisco',
                        Region: 'CA',
                        PostalCode: '94041',
                        Country: 'US',
                        AttentionTo: 'Rod Drury',
                        ValidationErrors: [],
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'MOBILE',
                        PhoneNumber: '555-1212',
                        PhoneAreaCode: '415',
                        ValidationErrors: [],
                      },
                    ],
                    ContactGroups: [],
                    PaymentTerms: {
                      Bills: { Day: 15, Type: 'OFCURRENTMONTH', ValidationErrors: [] },
                      Sales: { Day: 10, Type: 'DAYSAFTERBILLMONTH', ValidationErrors: [] },
                    },
                    ContactPersons: [],
                    HasValidationErrors: true,
                    ValidationErrors: [
                      {
                        Message:
                          'The contact name Buzz Lightyear is already assigned to another contact. The contact name must be unique across all active contacts.',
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
    validator('json', Schema.toStandardSchemaV1(ContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Contacts',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateContacts',
      summary: 'Updates or creates one or more contacts in a Xero organisation',
      responses: {
        '200': {
          description:
            'Success - return response of type Contacts array with newly created Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: 'e997d6d7-6dad-4458-beb8-d9c1bf7f2edf',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399321121)/',
                Contacts: [
                  {
                    ContactID: '00000000-0000-0000-0000-000000000000',
                    ContactStatus: 'ACTIVE',
                    Name: 'Bruce Banner',
                    CompanyNumber: 'NumberBusiness1234',
                    EmailAddress: 'bruce@banner.com',
                    BankAccountDetails: '',
                    Addresses: [
                      { AddressType: 'STREET', City: '', Region: '', PostalCode: '', Country: '' },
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
                        PhoneNumber: '555-1212',
                        PhoneAreaCode: '415',
                        PhoneCountryCode: '',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1551399321043+0000)/',
                    ContactGroups: [],
                    IsSupplier: false,
                    IsCustomer: false,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    SalesTrackingCategories: [],
                    PurchasesTrackingCategories: [],
                    PaymentTerms: {
                      Bills: { Day: 15, Type: 'OFCURRENTMONTH' },
                      Sales: { Day: 10, Type: 'DAYSAFTERBILLMONTH' },
                    },
                    ContactPersons: [],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    ContactID: '00000000-0000-0000-0000-000000000000',
                    AccountNumber: '12345-ABCD',
                    Name: 'Buzz Lightyear',
                    EmailAddress: 'buzzlightyear@email.com',
                    AccountsReceivableTaxType: 'NONE',
                    AccountsPayableTaxType: 'INPUT',
                    Addresses: [
                      {
                        AddressType: 'STREET',
                        AddressLine1: '101 Green St',
                        AddressLine2: '5th floor',
                        City: 'San Francisco',
                        Region: 'CA',
                        PostalCode: '94041',
                        Country: 'US',
                        AttentionTo: 'Rod Drury',
                        ValidationErrors: [],
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'MOBILE',
                        PhoneNumber: '555-1212',
                        PhoneAreaCode: '415',
                        ValidationErrors: [],
                      },
                    ],
                    ContactGroups: [],
                    PaymentTerms: {
                      Bills: { Day: 15, Type: 'OFCURRENTMONTH', ValidationErrors: [] },
                      Sales: { Day: 10, Type: 'DAYSAFTERBILLMONTH', ValidationErrors: [] },
                    },
                    ContactPersons: [],
                    HasValidationErrors: true,
                    ValidationErrors: [
                      {
                        Message:
                          'The contact name Buzz Lightyear is already assigned to another contact. The contact name must be unique across all active contacts.',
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
    validator('json', Schema.toStandardSchemaV1(ContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactNumber',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactByContactNumber',
      summary: 'Retrieves a specific contact by contact number in a Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type Contacts array with a unique Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: '5c83b115-a6e8-4f2a-877f-ba63d009235b',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551462703288)/',
                Contacts: [
                  {
                    ContactID: '8138a266-fb42-49b2-a104-014b7045753d',
                    ContactNumber: 'SB2',
                    AccountNumber: '1234567',
                    ContactStatus: 'ACTIVE',
                    Name: 'Acme Parts Co.',
                    FirstName: 'Blake',
                    LastName: 'Kohler',
                    CompanyNumber: 'NumberBusiness1234',
                    EmailAddress: 'bk@krave.co',
                    BankAccountDetails: '12334567',
                    TaxNumber: '123-22-3456',
                    AccountsReceivableTaxType: 'TAX003',
                    AccountsPayableTaxType: 'TAX022',
                    Addresses: [
                      {
                        AddressType: 'STREET',
                        AddressLine1: '123 Fake Street',
                        City: 'Vancouver',
                        Region: 'British Columbia',
                        PostalCode: 'V6B 2T4',
                        Country: '',
                        AttentionTo: '',
                      },
                      {
                        AddressType: 'POBOX',
                        AddressLine1: '1234 Fake Street',
                        City: 'Vancouver',
                        Region: 'British Columbia',
                        PostalCode: 'V6B 2T4',
                        Country: '',
                        AttentionTo: 'Blake',
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'DDI',
                        PhoneNumber: '489-44493',
                        PhoneAreaCode: '345',
                        PhoneCountryCode: '4',
                      },
                      {
                        PhoneType: 'DEFAULT',
                        PhoneNumber: '408-0914',
                        PhoneAreaCode: '604',
                        PhoneCountryCode: '1',
                      },
                      {
                        PhoneType: 'FAX',
                        PhoneNumber: '123-9933',
                        PhoneAreaCode: '123',
                        PhoneCountryCode: '2',
                      },
                      {
                        PhoneType: 'MOBILE',
                        PhoneNumber: '999-44',
                        PhoneAreaCode: '234',
                        PhoneCountryCode: '3',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1551459777193+0000)/',
                    ContactGroups: [],
                    IsSupplier: true,
                    IsCustomer: true,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    DefaultCurrency: 'USD',
                    Discount: 13,
                    Website: 'http://www.google.com',
                    BrandingTheme: {
                      BrandingThemeID: 'dabc7637-62c1-4941-8a6e-ee44fa5090e7',
                      Name: 'Standard',
                    },
                    PurchasesDefaultAccountCode: '660',
                    SalesDefaultAccountCode: '002',
                    BatchPayments: {
                      BankAccountNumber: '12334567',
                      BankAccountName: 'Citi Bank',
                      Details: 'biz checking',
                      Code: '',
                      Reference: '',
                    },
                    Balances: {
                      AccountsReceivable: { Outstanding: 118.9, Overdue: 136.9 },
                      AccountsPayable: { Outstanding: -43.6, Overdue: 40 },
                    },
                    PaymentTerms: {
                      Bills: { Day: 12, Type: 'OFFOLLOWINGMONTH' },
                      Sales: { Day: 14, Type: 'OFCURRENTMONTH' },
                    },
                    ContactPersons: [
                      {
                        FirstName: 'Sue',
                        LastName: 'Johnson',
                        EmailAddress: 'sue.johnson@krave.com',
                        IncludeInEmails: true,
                      },
                    ],
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '04e0a3e3-b116-456a-9f32-9706f0d33afa',
                        FileName: 'sample5.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/contact/8138a266-fb42-49b2-a104-014b7045753d/Attachments/sample5.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                    ],
                    HasValidationErrors: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ContactNumber: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContact',
      summary: 'Retrieves a specific contacts in a Xero organisation using a unique contact Id',
      responses: {
        '200': {
          description: 'Success - return response of type Contacts array with a unique Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: '5c83b115-a6e8-4f2a-877f-ba63d009235b',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551462703288)/',
                Contacts: [
                  {
                    ContactID: '8138a266-fb42-49b2-a104-014b7045753d',
                    ContactNumber: 'SB2',
                    AccountNumber: '1234567',
                    ContactStatus: 'ACTIVE',
                    Name: 'Acme Parts Co.',
                    FirstName: 'Blake',
                    LastName: 'Kohler',
                    CompanyNumber: 'NumberBusiness1234',
                    EmailAddress: 'bk@krave.co',
                    BankAccountDetails: '12334567',
                    TaxNumber: '123-22-3456',
                    AccountsReceivableTaxType: 'TAX003',
                    AccountsPayableTaxType: 'TAX022',
                    Addresses: [
                      {
                        AddressType: 'STREET',
                        AddressLine1: '123 Fake Street',
                        City: 'Vancouver',
                        Region: 'British Columbia',
                        PostalCode: 'V6B 2T4',
                        Country: '',
                        AttentionTo: '',
                      },
                      {
                        AddressType: 'POBOX',
                        AddressLine1: '1234 Fake Street',
                        City: 'Vancouver',
                        Region: 'British Columbia',
                        PostalCode: 'V6B 2T4',
                        Country: '',
                        AttentionTo: 'Blake',
                      },
                    ],
                    Phones: [
                      {
                        PhoneType: 'DDI',
                        PhoneNumber: '489-44493',
                        PhoneAreaCode: '345',
                        PhoneCountryCode: '4',
                      },
                      {
                        PhoneType: 'DEFAULT',
                        PhoneNumber: '408-0914',
                        PhoneAreaCode: '604',
                        PhoneCountryCode: '1',
                      },
                      {
                        PhoneType: 'FAX',
                        PhoneNumber: '123-9933',
                        PhoneAreaCode: '123',
                        PhoneCountryCode: '2',
                      },
                      {
                        PhoneType: 'MOBILE',
                        PhoneNumber: '999-44',
                        PhoneAreaCode: '234',
                        PhoneCountryCode: '3',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1551459777193+0000)/',
                    ContactGroups: [],
                    IsSupplier: true,
                    IsCustomer: true,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    DefaultCurrency: 'USD',
                    Discount: 13,
                    Website: 'http://www.google.com',
                    BrandingTheme: {
                      BrandingThemeID: 'dabc7637-62c1-4941-8a6e-ee44fa5090e7',
                      Name: 'Standard',
                    },
                    PurchasesDefaultAccountCode: '660',
                    SalesDefaultAccountCode: '002',
                    BatchPayments: {
                      BankAccountNumber: '12334567',
                      BankAccountName: 'Citi Bank',
                      Details: 'biz checking',
                      Code: '',
                      Reference: '',
                    },
                    Balances: {
                      AccountsReceivable: { Outstanding: 118.9, Overdue: 136.9 },
                      AccountsPayable: { Outstanding: -43.6, Overdue: 40 },
                    },
                    PaymentTerms: {
                      Bills: { Day: 12, Type: 'OFFOLLOWINGMONTH' },
                      Sales: { Day: 14, Type: 'OFCURRENTMONTH' },
                    },
                    ContactPersons: [
                      {
                        FirstName: 'Sue',
                        LastName: 'Johnson',
                        EmailAddress: 'sue.johnson@krave.com',
                        IncludeInEmails: true,
                      },
                    ],
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '04e0a3e3-b116-456a-9f32-9706f0d33afa',
                        FileName: 'sample5.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/contact/8138a266-fb42-49b2-a104-014b7045753d/Attachments/sample5.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                    ],
                    HasValidationErrors: false,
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
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Contacts/:ContactID',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'updateContact',
      summary: 'Updates a specific contact in a Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type Contacts array with an updated Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsSchema)),
              example: {
                Id: '4166b727-c3f0-4881-acd0-d4f7c0e8fcda',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551400031795)/',
                Contacts: [
                  {
                    ContactID: 'd5be01fb-b09f-4c3a-9c67-e10c2a03412c',
                    ContactStatus: 'ACTIVE',
                    Name: 'FooBar',
                    EmailAddress: 'sid30680@blah.com',
                    BankAccountDetails: '',
                    Addresses: [
                      { AddressType: 'STREET', City: '', Region: '', PostalCode: '', Country: '' },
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
                        PhoneNumber: '555-1212',
                        PhoneAreaCode: '415',
                        PhoneCountryCode: '',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1551400031763+0000)/',
                    ContactGroups: [],
                    IsSupplier: false,
                    IsCustomer: false,
                    SalesDefaultLineAmountType: 'INCLUSIVE',
                    PurchasesDefaultLineAmountType: 'INCLUSIVE',
                    SalesTrackingCategories: [],
                    PurchasesTrackingCategories: [],
                    PaymentTerms: {
                      Bills: { Day: 15, Type: 'OFCURRENTMONTH' },
                      Sales: { Day: 10, Type: 'DAYSAFTERBILLMONTH' },
                    },
                    ContactPersons: [],
                    HasValidationErrors: false,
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
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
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
    validator('json', Schema.toStandardSchemaV1(ContactsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactAttachments',
      summary: 'Retrieves attachments for a specific contact in a Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array with 0 to N Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '0f63b631-a205-496d-b1d2-e6b13a9b497b',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551483890413)/',
                Attachments: [
                  {
                    AttachmentID: '04e0a3e3-b116-456a-9f32-9706f0d33afa',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Contacts/8138a266-fb42-49b2-a104-014b7045753d/Attachments/sample5.jpg',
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
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactAttachmentById',
      summary:
        'Retrieves a specific attachment from a specific contact using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Contact as binary data',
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
          ContactID: Schema.String.check(Schema.isUUID()),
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
    '/Contacts/:ContactID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactAttachmentByFileName',
      summary: 'Retrieves a specific attachment from a specific contact by file name',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Contact as binary data',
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
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Contacts/:ContactID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createContactAttachmentByFileName',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with an newly created Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: 'a5eddf71-86aa-42f5-99e2-0aaf9caf96b6',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551484292734)/',
                Attachments: [
                  {
                    AttachmentID: '27e37b01-6996-4ebe-836c-95fd472ad674',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Contacts/8138a266-fb42-49b2-a104-014b7045753d/Attachments/sample5.jpg',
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
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Contacts/:ContactID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateContactAttachmentByFileName',
      responses: {
        '200': {
          description:
            'Success - return response of type Attachments array with an updated Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AttachmentsSchema)),
              example: {
                Id: '8543ae1a-297c-49b8-bf91-47decac452d5',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1551485146555)/',
                Attachments: [
                  {
                    AttachmentID: '8b537c1b-bbb5-47fd-857e-370c369dda7c',
                    FileName: 'HelloWorld.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Contacts/8138a266-fb42-49b2-a104-014b7045753d/Attachments/HelloWorld.jpg',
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
        Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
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
    '/Contacts/:ContactID/CISSettings',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactCISSettings',
      summary: 'Retrieves CIS settings for a specific contact in a Xero organisation',
      responses: {
        '200': {
          description: 'Success - return response of type CISSettings for a specific Contact',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CISSettingsSchema)),
              example: {
                CISSetting: [
                  { CISContractorEnabled: true, CISSubContractorEnabled: true, Rate: 100 },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Contacts/:ContactID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts', 'accounting.contacts.read'] }],
      tags: ['Accounting'],
      operationId: 'getContactHistory',
      summary: 'Retrieves history records for a specific contact',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Contacts/:ContactID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.contacts'] }],
      tags: ['Accounting'],
      operationId: 'createContactHistory',
      summary: 'Creates a new history record for a specific contact',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) })),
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
