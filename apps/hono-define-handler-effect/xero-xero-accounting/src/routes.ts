import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddressForOrganisationSchema = Schema.Struct({
  AddressType: Schema.optionalKey(
    Schema.Literals(['POBOX', 'STREET', 'DELIVERY']).annotate({
      description: 'define the type of address',
    }),
  ),
  AddressLine1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  City: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'max length = 50' }),
  ),
  Country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'max length = 50, [A-Z], [a-z] only' }),
  ),
  AttentionTo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/types' },
})

export type AddressForOrganisation = Schema.Schema.Type<typeof AddressForOrganisationSchema>

export const AddressSchema = Schema.Struct({
  AddressType: Schema.optionalKey(
    Schema.Literals(['POBOX', 'STREET']).annotate({ description: 'define the type of address' }),
  ),
  AddressLine1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  AddressLine4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'max length = 500' }),
  ),
  City: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'max length = 50' }),
  ),
  Country: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'max length = 50, [A-Z], [a-z] only' }),
  ),
  AttentionTo: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'max length = 255' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/types' },
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const PhoneSchema = Schema.Struct({
  PhoneType: Schema.optionalKey(Schema.Literals(['DEFAULT', 'DDI', 'MOBILE', 'FAX', 'OFFICE'])),
  PhoneNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'max length = 50' }),
  ),
  PhoneAreaCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'max length = 10' }),
  ),
  PhoneCountryCode: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'max length = 20' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/types' },
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const AccountTypeSchema = Schema.Literals([
  'BANK',
  'CURRENT',
  'CURRLIAB',
  'DEPRECIATN',
  'DIRECTCOSTS',
  'EQUITY',
  'EXPENSE',
  'FIXED',
  'INVENTORY',
  'LIABILITY',
  'NONCURRENT',
  'OTHERINCOME',
  'OVERHEADS',
  'PREPAYMENT',
  'REVENUE',
  'SALES',
  'TERMLIAB',
  'PAYG',
]).annotate({ description: 'See Account Types' })

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const CurrencyCodeSchema = Schema.Literals([
  'AED',
  'AFN',
  'ALL',
  'AMD',
  'ANG',
  'AOA',
  'ARS',
  'AUD',
  'AWG',
  'AZN',
  'BAM',
  'BBD',
  'BDT',
  'BGN',
  'BHD',
  'BIF',
  'BMD',
  'BND',
  'BOB',
  'BRL',
  'BSD',
  'BTN',
  'BWP',
  'BYN',
  'BYR',
  'BZD',
  'CAD',
  'CDF',
  'CHF',
  'CLF',
  'CLP',
  'CNY',
  'COP',
  'CRC',
  'CUC',
  'CUP',
  'CVE',
  'CZK',
  'DJF',
  'DKK',
  'DOP',
  'DZD',
  'EEK',
  'EGP',
  'ERN',
  'ETB',
  'EUR',
  'FJD',
  'FKP',
  'GBP',
  'GEL',
  'GHS',
  'GIP',
  'GMD',
  'GNF',
  'GTQ',
  'GYD',
  'HKD',
  'HNL',
  'HRK',
  'HTG',
  'HUF',
  'IDR',
  'ILS',
  'INR',
  'IQD',
  'IRR',
  'ISK',
  'JMD',
  'JOD',
  'JPY',
  'KES',
  'KGS',
  'KHR',
  'KMF',
  'KPW',
  'KRW',
  'KWD',
  'KYD',
  'KZT',
  'LAK',
  'LBP',
  'LKR',
  'LRD',
  'LSL',
  'LTL',
  'LVL',
  'LYD',
  'MAD',
  'MDL',
  'MGA',
  'MKD',
  'MMK',
  'MNT',
  'MOP',
  'MRO',
  'MRU',
  'MUR',
  'MVR',
  'MWK',
  'MXN',
  'MXV',
  'MYR',
  'MZN',
  'NAD',
  'NGN',
  'NIO',
  'NOK',
  'NPR',
  'NZD',
  'OMR',
  'PAB',
  'PEN',
  'PGK',
  'PHP',
  'PKR',
  'PLN',
  'PYG',
  'QAR',
  'RON',
  'RSD',
  'RUB',
  'RWF',
  'SAR',
  'SBD',
  'SCR',
  'SDG',
  'SEK',
  'SGD',
  'SHP',
  'SKK',
  'SLE',
  'SLL',
  'SOS',
  'SRD',
  'STD',
  'STN',
  'SVC',
  'SYP',
  'SZL',
  'THB',
  'TJS',
  'TMT',
  'TND',
  'TOP',
  'TRY',
  'TTD',
  'TWD',
  'TZS',
  'UAH',
  'UGX',
  'USD',
  'UYU',
  'UZS',
  'VEF',
  'VES',
  'VND',
  'VUV',
  'WST',
  'XAF',
  'XCD',
  'XOF',
  'XPF',
  'YER',
  'ZAR',
  'ZMW',
  'ZMK',
  'ZWD',
]).annotate({ description: '3 letter alpha code for the currency – see list of currency codes' })

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const ValidationErrorSchema = Schema.Struct({
  Message: Schema.optionalKey(Schema.String.annotate({ description: 'Validation error message' })),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type ValidationError = Schema.Schema.Type<typeof ValidationErrorSchema>

export const AccountSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
      jsonSchemaExamples: [4400],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ).annotate({
      description: 'Name of account (max length = 150)',
      jsonSchemaExamples: ['Food Sales'],
    }),
  ),
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  Type: Schema.optionalKey(AccountTypeSchema),
  BankAccountNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'For bank accounts only (Account Type BANK)' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
      description:
        'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
    }),
  ),
  BankAccountType: Schema.optionalKey(
    Schema.Literals(['BANK', 'CREDITCARD', 'PAYPAL', 'NONE', '']).annotate({
      description: 'For bank accounts only. See Bank Account types',
    }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  TaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from taxRates' }),
  ),
  EnablePaymentsToAccount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean – describes whether account can have payments applied to it',
    }),
  ),
  ShowInExpenseClaims: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean – describes whether account code is available for use with expense claims',
    }),
  ),
  Class: Schema.optionalKey(
    Schema.Literals(['ASSET', 'EQUITY', 'EXPENSE', 'LIABILITY', 'REVENUE']).annotate({
      description: 'See Account Class Types',
      readOnly: true,
    }),
  ),
  SystemAccount: Schema.optionalKey(
    Schema.Literals([
      'DEBTORS',
      'CREDITORS',
      'BANKCURRENCYGAIN',
      'GST',
      'GSTONIMPORTS',
      'HISTORICAL',
      'REALISEDCURRENCYGAIN',
      'RETAINEDEARNINGS',
      'ROUNDING',
      'TRACKINGTRANSFERS',
      'UNPAIDEXPCLM',
      'UNREALISEDCURRENCYGAIN',
      'WAGEPAYABLES',
      'CISASSETS',
      'CISASSET',
      'CISLABOUR',
      'CISLABOUREXPENSE',
      'CISLABOURINCOME',
      'CISLIABILITY',
      'CISMATERIALS',
      '',
    ]).annotate({
      description:
        'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
      readOnly: true,
    }),
  ),
  ReportingCode: Schema.optionalKey(Schema.String.annotate({ description: 'Shown if set' })),
  ReportingCodeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shown if set', readOnly: true }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if an account has an attachment (read only)',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  CreatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  AddToWatchlist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/accounts/' },
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Struct({
  Accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
})

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const AttachmentSchema = Schema.Struct({
  AttachmentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID for the file',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  FileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the file',
      jsonSchemaExamples: ['xero-dev.jpg'],
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the file on xero.com',
      jsonSchemaExamples: [
        'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
      ],
    }),
  ),
  MimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of file', jsonSchemaExamples: ['image/jpg'] }),
  ),
  ContentLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Length of the file content' }),
  ),
  IncludeOnline: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Include the file with the online invoice' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/attachments/' },
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AttachmentsSchema = Schema.Struct({
  Attachments: Schema.optionalKey(Schema.Array(AttachmentSchema)),
})

export type Attachments = Schema.Schema.Type<typeof AttachmentsSchema>

export const PaginationSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const ContactPersonSchema = Schema.Struct({
  FirstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name of person' })),
  LastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name of person' })),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of person' }),
  ),
  IncludeInEmails: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'boolean to indicate whether contact should be included on emails with invoices etc.',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' },
})

export type ContactPerson = Schema.Schema.Type<typeof ContactPersonSchema>

export const SalesTrackingCategorySchema = Schema.Struct({
  TrackingCategoryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default sales tracking category name for contacts',
    }),
  ),
  TrackingOptionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default purchase tracking category name for contacts',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/tracking-categories/',
  },
})

export type SalesTrackingCategory = Schema.Schema.Type<typeof SalesTrackingCategorySchema>

export const PaymentTermTypeSchema = Schema.Literals([
  'DAYSAFTERBILLDATE',
  'DAYSAFTERBILLMONTH',
  'OFCURRENTMONTH',
  'OFFOLLOWINGMONTH',
])

export type PaymentTermType = Schema.Schema.Type<typeof PaymentTermTypeSchema>

export const BillSchema = Schema.Struct({
  Day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of Month (0-31)' }),
  ),
  Type: Schema.optionalKey(PaymentTermTypeSchema),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
})

export type Bill = Schema.Schema.Type<typeof BillSchema>

export const PaymentTermSchema = Schema.Struct({
  Bills: Schema.optionalKey(BillSchema),
  Sales: Schema.optionalKey(BillSchema),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
})

export type PaymentTerm = Schema.Schema.Type<typeof PaymentTermSchema>

export const BrandingThemeSchema = Schema.Struct({
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of branding theme' })),
  LogoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location of the image file used as the logo on this branding theme',
    }),
  ),
  Type: Schema.optionalKey(Schema.Literal('INVOICE').annotate({ description: 'Always INVOICE' })),
  SortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer – ranked order of branding theme. The default branding theme has a value of 0',
    }),
  ),
  CreatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of creation date of branding theme',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
})

export type BrandingTheme = Schema.Schema.Type<typeof BrandingThemeSchema>

export const BatchPaymentDetailsSchema = Schema.Struct({
  BankAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bank account number for use with Batch Payments',
      jsonSchemaExamples: ['123-456-1111111'],
    }),
  ),
  BankAccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of bank for use with Batch Payments',
      jsonSchemaExamples: ['ACME Bank'],
    }),
  ),
  Details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
      jsonSchemaExamples: ['Hello World'],
    }),
  ),
  Code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      jsonSchemaExamples: ['ABC'],
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      jsonSchemaExamples: ['Foobar'],
    }),
  ),
}).annotate({
  description: 'Bank details for use on a batch payment stored with each contact',
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/Contact/' },
})

export type BatchPaymentDetails = Schema.Schema.Type<typeof BatchPaymentDetailsSchema>

export const AccountsReceivableSchema = Schema.Struct({
  Outstanding: Schema.optionalKey(Schema.Number),
  Overdue: Schema.optionalKey(Schema.Number),
})

export type AccountsReceivable = Schema.Schema.Type<typeof AccountsReceivableSchema>

export const AccountsPayableSchema = Schema.Struct({
  Outstanding: Schema.optionalKey(Schema.Number),
  Overdue: Schema.optionalKey(Schema.Number),
})

export type AccountsPayable = Schema.Schema.Type<typeof AccountsPayableSchema>

export const BalancesSchema = Schema.Struct({
  AccountsReceivable: Schema.optionalKey(AccountsReceivableSchema),
  AccountsPayable: Schema.optionalKey(AccountsPayableSchema),
}).annotate({
  description:
    'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
})

export type Balances = Schema.Schema.Type<typeof BalancesSchema>

type ContactType = {
  ContactID?: string
  MergedToContactID?: string
  ContactNumber?: string
  AccountNumber?: string
  ContactStatus?: 'ACTIVE' | 'ARCHIVED' | 'GDPRREQUEST'
  Name?: string
  FirstName?: string
  LastName?: string
  CompanyNumber?: string
  EmailAddress?: string
  ContactPersons?: readonly Schema.Schema.Type<typeof ContactPersonSchema>[]
  BankAccountDetails?: string
  TaxNumber?: string
  TaxNumberType?: 'SSN' | 'EIN' | 'ITIN' | 'ATIN'
  AccountsReceivableTaxType?: string
  AccountsPayableTaxType?: string
  Addresses?: readonly Schema.Schema.Type<typeof AddressSchema>[]
  Phones?: readonly Schema.Schema.Type<typeof PhoneSchema>[]
  IsSupplier?: boolean
  IsCustomer?: boolean
  SalesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'
  PurchasesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'
  DefaultCurrency?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  XeroNetworkKey?: string
  SalesDefaultAccountCode?: string
  PurchasesDefaultAccountCode?: string
  SalesTrackingCategories?: readonly Schema.Schema.Type<typeof SalesTrackingCategorySchema>[]
  PurchasesTrackingCategories?: readonly Schema.Schema.Type<typeof SalesTrackingCategorySchema>[]
  TrackingCategoryName?: string
  TrackingCategoryOption?: string
  PaymentTerms?: Schema.Schema.Type<typeof PaymentTermSchema>
  UpdatedDateUTC?: string
  ContactGroups?: readonly Schema.Schema.Type<typeof ContactGroupSchema>[]
  Website?: string
  BrandingTheme?: Schema.Schema.Type<typeof BrandingThemeSchema>
  BatchPayments?: Schema.Schema.Type<typeof BatchPaymentDetailsSchema>
  Discount?: number
  Balances?: Schema.Schema.Type<typeof BalancesSchema>
  Attachments?: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
  HasAttachments?: boolean
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  HasValidationErrors?: boolean
  StatusAttributeString?: string
}

export const ContactSchema: Schema.Codec<ContactType, unknown> = Schema.Struct({
  ContactID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  MergedToContactID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
    }),
  ),
  ContactNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
    }),
  ),
  AccountNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
    }),
  ),
  ContactStatus: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST']).annotate({
      description: 'Current status of a contact – see contact status types',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Full name of contact/organisation (max length = 255)' }),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'First name of contact person (max length = 255)' }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Last name of contact person (max length = 255)' }),
  ),
  CompanyNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Company registration number (max length = 50)' }),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Email address of contact person (umlauts not supported) (max length  = 255)',
    }),
  ),
  ContactPersons: Schema.optionalKey(
    Schema.Array(ContactPersonSchema).annotate({ description: 'See contact persons' }),
  ),
  BankAccountDetails: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bank account number of contact' }),
  ),
  TaxNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
    }),
  ),
  TaxNumberType: Schema.optionalKey(
    Schema.Literals(['SSN', 'EIN', 'ITIN', 'ATIN']).annotate({
      description:
        'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
    }),
  ),
  AccountsReceivableTaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from TaxRates' }),
  ),
  AccountsPayableTaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from TaxRates' }),
  ),
  Addresses: Schema.optionalKey(
    Schema.Array(AddressSchema).annotate({
      description: 'Store certain address types for a contact – see address types',
    }),
  ),
  Phones: Schema.optionalKey(
    Schema.Array(PhoneSchema).annotate({
      description: 'Store certain phone types for a contact – see phone types',
    }),
  ),
  IsSupplier: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
    }),
  ),
  IsCustomer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
    }),
  ),
  SalesDefaultLineAmountType: Schema.optionalKey(
    Schema.Literals(['INCLUSIVE', 'EXCLUSIVE', 'NONE']).annotate({
      description:
        'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    }),
  ),
  PurchasesDefaultLineAmountType: Schema.optionalKey(
    Schema.Literals(['INCLUSIVE', 'EXCLUSIVE', 'NONE']).annotate({
      description:
        'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    }),
  ),
  DefaultCurrency: Schema.optionalKey(CurrencyCodeSchema),
  XeroNetworkKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Store XeroNetworkKey for contacts.' }),
  ),
  SalesDefaultAccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default sales account code for contacts' }),
  ),
  PurchasesDefaultAccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The default purchases account code for contacts' }),
  ),
  SalesTrackingCategories: Schema.optionalKey(
    Schema.Array(SalesTrackingCategorySchema).annotate({
      description: 'The default sales tracking categories for contacts',
    }),
  ),
  PurchasesTrackingCategories: Schema.optionalKey(
    Schema.Array(SalesTrackingCategorySchema).annotate({
      description: 'The default purchases tracking categories for contacts',
    }),
  ),
  TrackingCategoryName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    }),
  ),
  TrackingCategoryOption: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    }),
  ),
  PaymentTerms: Schema.optionalKey(PaymentTermSchema),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to contact',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  ContactGroups: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ContactGroupSchema)).annotate({
      description: 'Displays which contact groups a contact is included in',
    }),
  ),
  Website: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Website address for contact (read only)',
      readOnly: true,
    }),
  ),
  BrandingTheme: Schema.optionalKey(BrandingThemeSchema),
  BatchPayments: Schema.optionalKey(BatchPaymentDetailsSchema),
  Discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The default discount rate for the contact (read only)',
      readOnly: true,
    }),
  ),
  Balances: Schema.optionalKey(BalancesSchema),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'A boolean to indicate if a contact has an attachment',
    jsonSchemaExamples: ['false'],
  }),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays validation errors returned from the API',
    }),
  ),
  HasValidationErrors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'A boolean to indicate if a contact has an validation errors',
    jsonSchemaExamples: ['false'],
  }),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of object' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' },
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

type ContactGroupType = {
  Name?: string
  Status?: 'ACTIVE' | 'DELETED'
  ContactGroupID?: string
  Contacts?: readonly Schema.Schema.Type<typeof ContactSchema>[]
}

export const ContactGroupSchema: Schema.Codec<ContactGroupType, unknown> = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Name of the contact group. Required when creating a new contact  group',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'DELETED']).annotate({
      description:
        'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
    }),
  ),
  ContactGroupID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    }),
  ),
  Contacts: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ContactSchema)).annotate({
      description:
        'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' },
})

export type ContactGroup = Schema.Schema.Type<typeof ContactGroupSchema>

export const LineItemItemSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'User defined item code (max length = 30)' }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The name of the item (max length = 50)' }),
  ),
  ItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an Item',
    }),
  ),
})

export type LineItemItem = Schema.Schema.Type<typeof LineItemItemSchema>

export const LineItemTrackingSchema = Schema.Struct({
  TrackingCategoryID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a tracking category',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  TrackingOptionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a tracking category option',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The name of the tracking category',
      jsonSchemaExamples: ['Region'],
    }),
  ),
  Option: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Tracking Options', jsonSchemaExamples: ['North'] }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
})

export type LineItemTracking = Schema.Schema.Type<typeof LineItemTrackingSchema>

export const TaxBreakdownComponentSchema = Schema.Struct({
  TaxComponentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique ID number of this component',
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      'SYSGST/USCOUNTRY',
      'SYSGST/USSTATE',
      'SYSGST/USCOUNTY',
      'SYSGST/USCITY',
      'SYSGST/USSPECIAL',
    ]).annotate({ description: 'The type of the jurisdiction' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the jurisdiction' })),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The percentage of the tax' }),
  ),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount of the tax' })),
  TaxableAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount that is taxable' }),
  ),
  NonTaxableAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount that is not taxable' }),
  ),
  ExemptAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount that is exempt' }),
  ),
  StateAssignedNo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state assigned number of the jurisdiction' }),
  ),
  JurisdictionRegion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name identifying the region within the country' }),
  ),
})

export type TaxBreakdownComponent = Schema.Schema.Type<typeof TaxBreakdownComponentSchema>

export const LineItemSchema = Schema.Struct({
  LineItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'LineItem unique ID',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
    }),
  ),
  Quantity: Schema.optionalKey(Schema.Number.annotate({ description: 'LineItem Quantity' })),
  UnitAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'LineItem Unit Amount' })),
  ItemCode: Schema.optionalKey(Schema.String.annotate({ description: 'See Items' })),
  AccountCode: Schema.optionalKey(Schema.String.annotate({ description: 'See Accounts' })),
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The associated account ID related to this line item',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  TaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from TaxRates' }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
    }),
  ),
  Item: Schema.optionalKey(LineItemItemSchema),
  LineAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
    }),
  ),
  Tracking: Schema.optionalKey(
    Schema.Array(LineItemTrackingSchema).annotate({
      description:
        'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
    }),
  ),
  DiscountRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
    }),
  ),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
    }),
  ),
  RepeatingInvoiceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Repeating Invoice',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  Taxability: Schema.optionalKey(
    Schema.Literals([
      'TAXABLE',
      'NON_TAXABLE',
      'EXEMPT',
      'PART_TAXABLE',
      'NOT_APPLICABLE',
    ]).annotate({ description: 'The type of taxability' }),
  ),
  SalesTaxCodeId: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The ID of the sales tax code' }),
  ),
  TaxBreakdown: Schema.optionalKey(
    Schema.Array(TaxBreakdownComponentSchema).annotate({
      description: 'An array of tax components defined for this line item',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
})

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const LineAmountTypesSchema = Schema.Literals(['Exclusive', 'Inclusive', 'NoTax']).annotate({
  description:
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
})

export type LineAmountTypes = Schema.Schema.Type<typeof LineAmountTypesSchema>

export const BankTransactionSchema = Schema.Struct({
  Type: Schema.Literals([
    'RECEIVE',
    'RECEIVE-OVERPAYMENT',
    'RECEIVE-PREPAYMENT',
    'SPEND',
    'SPEND-OVERPAYMENT',
    'SPEND-PREPAYMENT',
    'RECEIVE-TRANSFER',
    'SPEND-TRANSFER',
  ]).annotate({ description: 'See Bank Transaction Types' }),
  Contact: Schema.optionalKey(ContactSchema),
  LineItems: Schema.Array(LineItemSchema).annotate({ description: 'See LineItems' }),
  BankAccount: AccountSchema,
  IsReconciled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean to show if transaction is reconciled' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date of transaction – YYYY-MM-DD' }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
    }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL link to a source document – shown as “Go to App Name”',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'DELETED', 'VOIDED']).annotate({
      description: 'See Bank Transaction Status Codes',
    }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total of bank transaction excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total tax on bank transaction' }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total of bank transaction tax inclusive' }),
  ),
  BankTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for bank transaction',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  PrepaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
      readOnly: true,
    }),
  ),
  OverpaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate if a bank transaction has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/banktransactions/' },
})

export type BankTransaction = Schema.Schema.Type<typeof BankTransactionSchema>

export const BankTransactionsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  BankTransactions: Schema.optionalKey(Schema.Array(BankTransactionSchema)),
})

export type BankTransactions = Schema.Schema.Type<typeof BankTransactionsSchema>

export const TrackingReferenceSchema = Schema.Struct({
  TrackingCategoryID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for a tracking category',
  }),
  TrackingOptionID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for a tracking category option',
  }),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The name of the tracking category', readOnly: true }),
  ),
  Option: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Tracking Options', readOnly: true }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/tracking-categories/',
  },
})

export type TrackingReference = Schema.Schema.Type<typeof TrackingReferenceSchema>

export const BankTransferSchema = Schema.Struct({
  FromBankAccount: AccountSchema,
  ToBankAccount: AccountSchema,
  Amount: Schema.Number.annotate({ description: 'amount of the transaction' }),
  Date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date of the Transfer YYYY-MM-DD' }),
  ),
  BankTransferID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The identifier of the Bank Transfer',
      readOnly: true,
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The currency rate', readOnly: true }),
  ),
  FromBankTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Bank Transaction ID for the source account',
      readOnly: true,
    }),
  ),
  ToBankTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Bank Transaction ID for the destination account',
      readOnly: true,
    }),
  ),
  FromIsReconciled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'The Bank Transaction boolean to show if it is reconciled for the source account',
      jsonSchemaExamples: ['false'],
    },
  ),
  ToIsReconciled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'The Bank Transaction boolean to show if it is reconciled for the destination account',
    jsonSchemaExamples: ['false'],
  }),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reference for the transactions.' }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate if a Bank Transfer has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  CreatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of creation date of bank transfer',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'DELETED']).annotate({
      description:
        'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
      readOnly: true,
    }),
  ),
  FromTracking: Schema.optionalKey(
    Schema.Array(TrackingReferenceSchema).annotate({
      description:
        'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
    }),
  ),
  ToTracking: Schema.optionalKey(
    Schema.Array(TrackingReferenceSchema).annotate({
      description:
        'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
})

export type BankTransfer = Schema.Schema.Type<typeof BankTransferSchema>

export const BankTransfersSchema = Schema.Struct({
  BankTransfers: Schema.optionalKey(Schema.Array(BankTransferSchema)),
})

export type BankTransfers = Schema.Schema.Type<typeof BankTransfersSchema>

export const BankTransferDeleteSchema = Schema.Struct({
  BankTransferID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for a bank transfer',
  }),
  Status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DELETED'))).annotate({
    description: 'The status of the bank transfer.',
  }),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
})

export type BankTransferDelete = Schema.Schema.Type<typeof BankTransferDeleteSchema>

export const BankTransferDeleteByUrlParamSchema = Schema.Struct({
  Status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DELETED'))).annotate({
    description: 'The status of the bank transfer.',
  }),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
})

export type BankTransferDeleteByUrlParam = Schema.Schema.Type<
  typeof BankTransferDeleteByUrlParamSchema
>

export const BankTransfersDeleteSchema = Schema.Struct({
  BankTransfers: Schema.optionalKey(Schema.Array(BankTransferDeleteSchema)),
})

export type BankTransfersDelete = Schema.Schema.Type<typeof BankTransfersDeleteSchema>

export const InvoiceAddressSchema = Schema.Struct({
  InvoiceAddressType: Schema.optionalKey(
    Schema.Literals(['FROM', 'TO']).annotate({
      description: 'Indicates whether the address is defined as origin (FROM) or destination (TO)',
    }),
  ),
  AddressLine1: Schema.optionalKey(
    Schema.String.annotate({ description: 'First line of a physical address' }),
  ),
  AddressLine2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Second line of a physical address' }),
  ),
  AddressLine3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Third line of a physical address' }),
  ),
  AddressLine4: Schema.optionalKey(
    Schema.String.annotate({ description: 'Fourth line of a physical address' }),
  ),
  City: Schema.optionalKey(Schema.String.annotate({ description: 'City of a physical address' })),
  Region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region or state of a physical address' }),
  ),
  PostalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code of a physical address' }),
  ),
  Country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country of a physical address' }),
  ),
})

export type InvoiceAddress = Schema.Schema.Type<typeof InvoiceAddressSchema>

type BatchPaymentType = {
  Account?: Schema.Schema.Type<typeof AccountSchema>
  Reference?: string
  Particulars?: string
  Code?: string
  Details?: string
  Narrative?: string
  BatchPaymentID?: string
  DateString?: string
  Date?: string
  Amount?: number
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
  Type?: 'PAYBATCH' | 'RECBATCH'
  Status?: 'AUTHORISED' | 'DELETED'
  TotalAmount?: number
  UpdatedDateUTC?: string
  IsReconciled?: boolean
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
}

export const BatchPaymentSchema: Schema.Codec<BatchPaymentType, unknown> = Schema.Struct({
  Account: Schema.optionalKey(AccountSchema),
  Reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
    }),
  ),
  Particulars: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
    }),
  ),
  Code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 12, {
        expected: 'a string of at most 12 characters',
      }),
    ).annotate({
      description:
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
    }),
  ),
  Details: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    }),
  ),
  Narrative: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ).annotate({
      description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
    }),
  ),
  BatchPaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero generated unique identifier for the bank transaction (read-only)',
      readOnly: true,
    }),
  ),
  DateString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
    }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({
      description: 'An array of payments',
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['PAYBATCH', 'RECBATCH']).annotate({
      description: 'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
      readOnly: true,
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'DELETED']).annotate({
      description:
        'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
      readOnly: true,
    }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total of the payments that make up the batch (read-only)',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the payment',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  IsReconciled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Booelan that tells you if the batch payment has been reconciled (read-only)',
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' },
})

export type BatchPayment = Schema.Schema.Type<typeof BatchPaymentSchema>

type PaymentType = {
  Invoice?: Schema.Schema.Type<typeof InvoiceSchema>
  CreditNote?: Schema.Schema.Type<typeof CreditNoteSchema>
  Prepayment?: Schema.Schema.Type<typeof PrepaymentSchema>
  Overpayment?: Schema.Schema.Type<typeof OverpaymentSchema>
  InvoiceNumber?: string
  CreditNoteNumber?: string
  BatchPayment?: Schema.Schema.Type<typeof BatchPaymentSchema>
  Account?: Schema.Schema.Type<typeof AccountSchema>
  Code?: string
  Date?: string
  CurrencyRate?: number
  Amount?: number
  BankAmount?: number
  Reference?: string
  IsReconciled?: boolean
  Status?: 'AUTHORISED' | 'DELETED'
  PaymentType?:
    | 'ACCRECPAYMENT'
    | 'ACCPAYPAYMENT'
    | 'ARCREDITPAYMENT'
    | 'APCREDITPAYMENT'
    | 'AROVERPAYMENTPAYMENT'
    | 'ARPREPAYMENTPAYMENT'
    | 'APPREPAYMENTPAYMENT'
    | 'APOVERPAYMENTPAYMENT'
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  PaymentID?: string
  BatchPaymentID?: string
  BankAccountNumber?: string
  Particulars?: string
  Details?: string
  HasAccount?: boolean
  HasValidationErrors?: boolean
  StatusAttributeString?: string
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  Warnings?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
}

export const PaymentSchema: Schema.Codec<PaymentType, unknown> = Schema.Struct({
  Invoice: Schema.optionalKey(Schema.suspend(() => InvoiceSchema)),
  CreditNote: Schema.optionalKey(Schema.suspend(() => CreditNoteSchema)),
  Prepayment: Schema.optionalKey(Schema.suspend(() => PrepaymentSchema)),
  Overpayment: Schema.optionalKey(Schema.suspend(() => OverpaymentSchema)),
  InvoiceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    }),
  ),
  CreditNoteNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    }),
  ),
  BatchPayment: Schema.optionalKey(Schema.suspend(() => BatchPaymentSchema)),
  Account: Schema.optionalKey(AccountSchema),
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    }),
  ),
  Amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    }),
  ),
  BankAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of the payment in the currency of the bank account.',
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional description for the payment e.g. Direct Debit',
    }),
  ),
  IsReconciled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'DELETED']).annotate({
      description: 'The status of the payment.',
    }),
  ),
  PaymentType: Schema.optionalKey(
    Schema.Literals([
      'ACCRECPAYMENT',
      'ACCPAYPAYMENT',
      'ARCREDITPAYMENT',
      'APCREDITPAYMENT',
      'AROVERPAYMENTPAYMENT',
      'ARPREPAYMENTPAYMENT',
      'APPREPAYMENTPAYMENT',
      'APOVERPAYMENTPAYMENT',
    ]).annotate({ description: 'See Payment Types.', readOnly: true }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the payment',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTCString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
      jsonSchemaExamples: ['2019-11-14T18:10:38Z'],
      readOnly: true,
    }),
  ),
  PaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  BatchPaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Present if the payment was created as part of a batch.',
      jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
    }),
  ),
  BankAccountNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The suppliers bank account number the payment is being made to',
    }),
  ),
  Particulars: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The suppliers bank account number the payment is being made to',
    }),
  ),
  Details: Schema.optionalKey(
    Schema.String.annotate({
      description: "The information to appear on the supplier's bank account",
    }),
  ),
  HasAccount: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'A boolean to indicate if a contact has an validation errors',
    jsonSchemaExamples: ['false'],
  }),
  HasValidationErrors: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'A boolean to indicate if a contact has an validation errors',
    jsonSchemaExamples: ['false'],
  }),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' },
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

type InvoiceType = {
  Type?:
    | 'ACCPAY'
    | 'ACCPAYCREDIT'
    | 'APOVERPAYMENT'
    | 'APPREPAYMENT'
    | 'ACCREC'
    | 'ACCRECCREDIT'
    | 'AROVERPAYMENT'
    | 'ARPREPAYMENT'
  Contact?: Schema.Schema.Type<typeof ContactSchema>
  LineItems?: readonly Schema.Schema.Type<typeof LineItemSchema>[]
  Date?: string
  DueDate?: string
  LineAmountTypes?: Schema.Schema.Type<typeof LineAmountTypesSchema>
  InvoiceNumber?: string
  Reference?: string
  BrandingThemeID?: string
  Url?: string
  CurrencyCode?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  CurrencyRate?: number
  Status?: 'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'
  SentToContact?: boolean
  ExpectedPaymentDate?: string
  PlannedPaymentDate?: string
  CISDeduction?: number
  CISRate?: number
  SubTotal?: number
  TotalTax?: number
  Total?: number
  TotalDiscount?: number
  RoundingAmount?: number
  EnteredTotal?: number
  InvoiceID?: string
  RepeatingInvoiceID?: string
  HasAttachments?: boolean
  IsDiscounted?: boolean
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
  Prepayments?: readonly Schema.Schema.Type<typeof PrepaymentSchema>[]
  Overpayments?: readonly Schema.Schema.Type<typeof OverpaymentSchema>[]
  AmountDue?: number
  AmountPaid?: number
  FullyPaidOnDate?: string
  AmountCredited?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CreditNotes?: readonly Schema.Schema.Type<typeof CreditNoteSchema>[]
  Attachments?: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
  HasErrors?: boolean
  StatusAttributeString?: string
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  Warnings?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  InvoiceAddresses?: readonly Schema.Schema.Type<typeof InvoiceAddressSchema>[]
}

export const InvoiceSchema: Schema.Codec<InvoiceType, unknown> = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals([
      'ACCPAY',
      'ACCPAYCREDIT',
      'APOVERPAYMENT',
      'APPREPAYMENT',
      'ACCREC',
      'ACCRECCREDIT',
      'AROVERPAYMENT',
      'ARPREPAYMENT',
    ]).annotate({ description: 'See Invoice Types' }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See LineItems' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    }),
  ),
  DueDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date invoice is due – YYYY-MM-DD' }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  InvoiceNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'ACCREC only – additional reference number' }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See BrandingThemes' }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED']).annotate({
      description: 'See Invoice Status Codes',
    }),
  ),
  SentToContact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    }),
  ),
  ExpectedPaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
    }),
  ),
  PlannedPaymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shown on bills (Accounts Payable) when this has been set',
    }),
  ),
  CISDeduction: Schema.optionalKey(
    Schema.Number.annotate({ description: 'CIS deduction for UK contractors', readOnly: true }),
  ),
  CISRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'CIS Deduction rate for the organisation',
      readOnly: true,
    }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    }),
  ),
  TotalDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of discounts applied on the invoice line items',
      readOnly: true,
    }),
  ),
  RoundingAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    }),
  ),
  EnteredTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    }),
  ),
  InvoiceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for invoice',
    }),
  ),
  RepeatingInvoiceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for repeating invoices',
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if an invoice has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  IsDiscounted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'boolean to indicate if an invoice has a discount',
      readOnly: true,
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({
      description: 'See Payments',
      readOnly: true,
    }),
  ),
  Prepayments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PrepaymentSchema)).annotate({
      description: 'See Prepayments',
      readOnly: true,
    }),
  ),
  Overpayments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => OverpaymentSchema)).annotate({
      description: 'See Overpayments',
      readOnly: true,
    }),
  ),
  AmountDue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Amount remaining to be paid on invoice',
      readOnly: true,
    }),
  ),
  AmountPaid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Sum of payments received for invoice', readOnly: true }),
  ),
  FullyPaidOnDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the invoice was fully paid. Only returned on fully paid invoices',
      readOnly: true,
    }),
  ),
  AmountCredited: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sum of all credit notes, over-payments and pre-payments applied to invoice',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the invoice',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTCString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
      jsonSchemaExamples: ['2019-11-14T18:10:38Z'],
      readOnly: true,
    }),
  ),
  CreditNotes: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => CreditNoteSchema)).annotate({
      description: 'Details of credit notes that have been applied to an invoice',
      readOnly: true,
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
  HasErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'A boolean to indicate if a invoice has an validation errors',
    jsonSchemaExamples: ['false'],
  }),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  InvoiceAddresses: Schema.optionalKey(
    Schema.Array(InvoiceAddressSchema).annotate({
      description: 'An array of addresses used to auto calculate sales tax',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' },
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

type PrepaymentType = {
  Type?: 'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'
  Contact?: Schema.Schema.Type<typeof ContactSchema>
  Date?: string
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: Schema.Schema.Type<typeof LineAmountTypesSchema>
  LineItems?: readonly Schema.Schema.Type<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  Reference?: string
  InvoiceNumber?: string
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  PrepaymentID?: string
  BrandingThemeID?: string
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: readonly Schema.Schema.Type<typeof AllocationSchema>[]
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
  AppliedAmount?: number
  HasAttachments?: boolean
  Attachments?: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
}

export const PrepaymentSchema: Schema.Codec<PrepaymentType, unknown> = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals([
      'RECEIVE-PREPAYMENT',
      'SPEND-PREPAYMENT',
      'ARPREPAYMENT',
      'APPREPAYMENT',
    ]).annotate({ description: 'See Prepayment Types' }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  Date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the prepayment is created YYYY-MM-DD' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'PAID', 'VOIDED']).annotate({
      description: 'See Prepayment Status Codes',
    }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See Prepayment Line Items' }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The subtotal of the prepayment excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total tax on the prepayment' }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total of the prepayment(subtotal + total tax)' }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({
      description: "Returns Invoice number field. Reference field isn't available.",
      readOnly: true,
    }),
  ),
  InvoiceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns Invoice number for prepayment receive document only.',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the prepayment',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTCString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
      jsonSchemaExamples: ['2019-11-14T18:10:38Z'],
      readOnly: true,
    }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  PrepaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier',
    }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier of the branding template applied to a receive prepayment',
      readOnly: true,
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    }),
  ),
  RemainingCredit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The remaining credit balance on the prepayment' }),
  ),
  Allocations: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => AllocationSchema)).annotate({
      description: 'See Allocations',
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({ description: 'See Payments' }),
  ),
  AppliedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of applied to an invoice',
      jsonSchemaExamples: [2],
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if a prepayment has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'See Attachments' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' },
})

export type Prepayment = Schema.Schema.Type<typeof PrepaymentSchema>

type AllocationType = {
  AllocationID?: string
  Invoice: Schema.Schema.Type<typeof InvoiceSchema>
  Overpayment?: Schema.Schema.Type<typeof OverpaymentSchema>
  Prepayment?: Schema.Schema.Type<typeof PrepaymentSchema>
  CreditNote?: Schema.Schema.Type<typeof CreditNoteSchema>
  Amount: number
  Date: string
  IsDeleted?: boolean
  StatusAttributeString?: string
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
}

export const AllocationSchema: Schema.Codec<AllocationType, unknown> = Schema.Struct({
  AllocationID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier',
    }),
  ),
  Invoice: Schema.suspend(() => InvoiceSchema),
  Overpayment: Schema.optionalKey(Schema.suspend(() => OverpaymentSchema)),
  Prepayment: Schema.optionalKey(Schema.suspend(() => PrepaymentSchema)),
  CreditNote: Schema.optionalKey(Schema.suspend(() => CreditNoteSchema)),
  Amount: Schema.Number.annotate({ description: 'the amount being applied to the invoice' }),
  Date: Schema.String.annotate({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
  IsDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A flag that returns true when the allocation is succesfully deleted',
      readOnly: true,
    }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' },
})

export type Allocation = Schema.Schema.Type<typeof AllocationSchema>

type OverpaymentType = {
  Type?: 'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'
  Contact?: Schema.Schema.Type<typeof ContactSchema>
  Date?: string
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: Schema.Schema.Type<typeof LineAmountTypesSchema>
  LineItems?: readonly Schema.Schema.Type<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  OverpaymentID?: string
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: readonly Schema.Schema.Type<typeof AllocationSchema>[]
  AppliedAmount?: number
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
  HasAttachments?: boolean
  Reference?: string
  Attachments?: readonly Schema.Schema.Type<typeof AttachmentSchema>[]
}

export const OverpaymentSchema: Schema.Codec<OverpaymentType, unknown> = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(['RECEIVE-OVERPAYMENT', 'SPEND-OVERPAYMENT', 'AROVERPAYMENT']).annotate({
      description: 'See Overpayment Types',
    }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  Date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the overpayment is created YYYY-MM-DD' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['AUTHORISED', 'PAID', 'VOIDED']).annotate({
      description: 'See Overpayment Status Codes',
    }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See Overpayment Line Items' }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The subtotal of the overpayment excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total tax on the overpayment' }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total of the overpayment (subtotal + total tax)' }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the overpayment',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTCString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
      jsonSchemaExamples: ['2019-11-14T18:10:38Z'],
      readOnly: true,
    }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  OverpaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier',
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    }),
  ),
  RemainingCredit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The remaining credit balance on the overpayment' }),
  ),
  Allocations: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => AllocationSchema)).annotate({
      description: 'See Allocations',
    }),
  ),
  AppliedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of applied to an invoice',
      jsonSchemaExamples: [2],
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({ description: 'See Payments' }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if a overpayment has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  Reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional description for Overpayment',
      jsonSchemaExamples: ['Ref for payment'],
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'See Attachments' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' },
})

export type Overpayment = Schema.Schema.Type<typeof OverpaymentSchema>

type CreditNoteType = {
  Type?: 'ACCPAYCREDIT' | 'ACCRECCREDIT'
  Contact?: Schema.Schema.Type<typeof ContactSchema>
  Date?: string
  DueDate?: string
  Status?: 'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: Schema.Schema.Type<typeof LineAmountTypesSchema>
  LineItems?: readonly Schema.Schema.Type<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  CISDeduction?: number
  CISRate?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: Schema.Schema.Type<typeof CurrencyCodeSchema>
  FullyPaidOnDate?: string
  CreditNoteID?: string
  CreditNoteNumber?: string
  Reference?: string
  SentToContact?: boolean
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: readonly Schema.Schema.Type<typeof AllocationSchema>[]
  AppliedAmount?: number
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
  BrandingThemeID?: string
  StatusAttributeString?: string
  HasAttachments?: boolean
  HasErrors?: boolean
  ValidationErrors?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  Warnings?: readonly Schema.Schema.Type<typeof ValidationErrorSchema>[]
  InvoiceAddresses?: readonly Schema.Schema.Type<typeof InvoiceAddressSchema>[]
}

export const CreditNoteSchema: Schema.Codec<CreditNoteType, unknown> = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(['ACCPAYCREDIT', 'ACCRECCREDIT']).annotate({
      description: 'See Credit Note Types',
    }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    }),
  ),
  DueDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date invoice is due – YYYY-MM-DD' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED']).annotate({
      description: 'See Credit Note Status Codes',
    }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See Invoice Line Items' }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The subtotal of the credit note excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total tax on the credit note' }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total of the Credit Note(subtotal + total tax)' }),
  ),
  CISDeduction: Schema.optionalKey(
    Schema.Number.annotate({ description: 'CIS deduction for UK contractors', readOnly: true }),
  ),
  CISRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'CIS Deduction rate for the organisation',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to the credit note',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  UpdatedDateUTCString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
      jsonSchemaExamples: ['2019-11-14T18:10:38Z'],
      readOnly: true,
    }),
  ),
  CurrencyCode: Schema.optionalKey(
    CurrencyCodeSchema.annotate({ description: 'The specified currency code' }),
  ),
  FullyPaidOnDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date when credit note was fully paid(UTC format)' }),
  ),
  CreditNoteID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier',
    }),
  ),
  CreditNoteNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'ACCRECCREDIT only – additional reference number' }),
  ),
  SentToContact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    }),
  ),
  RemainingCredit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The remaining credit balance on the Credit Note' }),
  ),
  Allocations: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => AllocationSchema)).annotate({
      description: 'See Allocations',
    }),
  ),
  AppliedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount of applied to an invoice',
      jsonSchemaExamples: [2],
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({ description: 'See Payments' }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See BrandingThemes' }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if a credit note has an attachment',
    jsonSchemaExamples: ['false'],
  }),
  HasErrors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'A boolean to indicate if a credit note has an validation errors',
    jsonSchemaExamples: ['false'],
  }),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  InvoiceAddresses: Schema.optionalKey(
    Schema.Array(InvoiceAddressSchema).annotate({
      description: 'An array of addresses used to auto calculate sales tax',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' },
})

export type CreditNote = Schema.Schema.Type<typeof CreditNoteSchema>

export const BatchPaymentsSchema = Schema.Struct({
  BatchPayments: Schema.optionalKey(Schema.Array(BatchPaymentSchema)),
})

export type BatchPayments = Schema.Schema.Type<typeof BatchPaymentsSchema>

export const BatchPaymentDeleteSchema = Schema.Struct({
  BatchPaymentID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero generated unique identifier for the bank transaction (read-only)',
  }),
  Status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DELETED'))).annotate({
    description: 'The status of the batch payment.',
  }),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/accounting/batchpayments',
  },
})

export type BatchPaymentDelete = Schema.Schema.Type<typeof BatchPaymentDeleteSchema>

export const BatchPaymentDeleteByUrlParamSchema = Schema.Struct({
  Status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DELETED'))).annotate({
    description: 'The status of the batch payment.',
  }),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/accounting/batchpayments',
  },
})

export type BatchPaymentDeleteByUrlParam = Schema.Schema.Type<
  typeof BatchPaymentDeleteByUrlParamSchema
>

export const BrandingThemesSchema = Schema.Struct({
  BrandingThemes: Schema.optionalKey(Schema.Array(BrandingThemeSchema)),
})

export type BrandingThemes = Schema.Schema.Type<typeof BrandingThemesSchema>

export const PaymentServiceSchema = Schema.Struct({
  PaymentServiceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  PaymentServiceName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of payment service' }),
  ),
  PaymentServiceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The custom payment URL' }),
  ),
  PayNowText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
    }),
  ),
  PaymentServiceType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This will always be CUSTOM for payment services created via the API.',
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
})

export type PaymentService = Schema.Schema.Type<typeof PaymentServiceSchema>

export const PaymentServicesSchema = Schema.Struct({
  PaymentServices: Schema.optionalKey(Schema.Array(PaymentServiceSchema)),
})

export type PaymentServices = Schema.Schema.Type<typeof PaymentServicesSchema>

export const ContactsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
})

export type Contacts = Schema.Schema.Type<typeof ContactsSchema>

export const BudgetBalanceSchema = Schema.Struct({
  Period: Schema.optionalKey(
    Schema.String.annotate({ description: 'Period the amount applies to (e.g. “2019-08”)' }),
  ),
  Amount: Schema.optionalKey(Schema.Number.annotate({ description: 'LineItem Quantity' })),
})

export type BudgetBalance = Schema.Schema.Type<typeof BudgetBalanceSchema>

export const BudgetLineSchema = Schema.Struct({
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See Accounts' }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [90] }),
  ),
  BudgetBalances: Schema.optionalKey(Schema.Array(BudgetBalanceSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' },
})

export type BudgetLine = Schema.Schema.Type<typeof BudgetLineSchema>

export const TrackingOptionSchema = Schema.Struct({
  TrackingOptionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
      description: 'The status of a tracking option',
    }),
  ),
  TrackingCategoryID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/tracking-categories/',
  },
})

export type TrackingOption = Schema.Schema.Type<typeof TrackingOptionSchema>

export const TrackingCategorySchema = Schema.Struct({
  TrackingCategoryID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    }),
  ),
  TrackingOptionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The name of the tracking category e.g. Department, Region (max length = 100)',
    }),
  ),
  Option: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The option name of the tracking option e.g. East, West (max length = 100)',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
      description: 'The status of a tracking category',
    }),
  ),
  Options: Schema.optionalKey(
    Schema.Array(TrackingOptionSchema).annotate({ description: 'See Tracking Options' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/tracking-categories/',
  },
})

export type TrackingCategory = Schema.Schema.Type<typeof TrackingCategorySchema>

export const BudgetSchema = Schema.Struct({
  BudgetID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  CreatedIn: Schema.optionalKey(
    Schema.Literals(['XERO_ANALYTICS', 'BUDGETS_MANAGER']).annotate({
      description: 'The tool used to create the budget',
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['OVERALL', 'TRACKING']).annotate({
      description: 'Type of Budget. OVERALL or TRACKING',
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The Budget description' }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of last update to budget',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  BudgetLines: Schema.optionalKey(Schema.Array(BudgetLineSchema)),
  Tracking: Schema.optionalKey(Schema.Array(TrackingCategorySchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' },
})

export type Budget = Schema.Schema.Type<typeof BudgetSchema>

export const BudgetsSchema = Schema.Struct({
  Budgets: Schema.optionalKey(Schema.Array(BudgetSchema)),
})

export type Budgets = Schema.Schema.Type<typeof BudgetsSchema>

export const CISSettingSchema = Schema.Struct({
  CISEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean that describes if the contact is a CIS Subcontractor',
    }),
  ),
  Rate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' },
})

export type CISSetting = Schema.Schema.Type<typeof CISSettingSchema>

export const CISSettingsSchema = Schema.Struct({
  CISSettings: Schema.optionalKey(Schema.Array(CISSettingSchema)),
})

export type CISSettings = Schema.Schema.Type<typeof CISSettingsSchema>

export const CISOrgSettingSchema = Schema.Struct({
  CISContractorEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'true or false - Boolean that describes if the organisation is a CIS Contractor',
    }),
  ),
  CISSubContractorEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true or false - Boolean that describes if the organisation is a CIS SubContractor',
    }),
  ),
  Rate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'CIS Deduction rate for the organisation',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/organisation' },
})

export type CISOrgSetting = Schema.Schema.Type<typeof CISOrgSettingSchema>

export const CISOrgSettingsSchema = Schema.Struct({
  CISSettings: Schema.optionalKey(Schema.Array(CISOrgSettingSchema)),
})

export type CISOrgSettings = Schema.Schema.Type<typeof CISOrgSettingsSchema>

export const ContactGroupsSchema = Schema.Struct({
  ContactGroups: Schema.optionalKey(Schema.Array(ContactGroupSchema)),
})

export type ContactGroups = Schema.Schema.Type<typeof ContactGroupsSchema>

export const RequestEmptySchema = Schema.Struct({
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Need at least one field to create an empty JSON payload',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/invoice/' },
})

export type RequestEmpty = Schema.Schema.Type<typeof RequestEmptySchema>

export const CreditNotesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  CreditNotes: Schema.optionalKey(Schema.Array(CreditNoteSchema)),
})

export type CreditNotes = Schema.Schema.Type<typeof CreditNotesSchema>

export const AllocationsSchema = Schema.Struct({
  Allocations: Schema.optionalKey(Schema.Array(AllocationSchema)),
})

export type Allocations = Schema.Schema.Type<typeof AllocationsSchema>

export const CurrencySchema = Schema.Struct({
  Code: Schema.optionalKey(CurrencyCodeSchema),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Name of Currency' })),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/currencies/' },
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CurrenciesSchema = Schema.Struct({
  Currencies: Schema.optionalKey(Schema.Array(CurrencySchema)),
})

export type Currencies = Schema.Schema.Type<typeof CurrenciesSchema>

export const ExternalLinkSchema = Schema.Struct({
  LinkType: Schema.optionalKey(
    Schema.Literals(['Facebook', 'GooglePlus', 'LinkedIn', 'Twitter', 'Website']).annotate({
      description: 'See External link types',
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for service e.g. http://twitter.com/xeroapi' }),
  ),
  Description: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
})

export type ExternalLink = Schema.Schema.Type<typeof ExternalLinkSchema>

export const EmployeeSchema = Schema.Struct({
  EmployeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST', 'DELETED']).annotate({
      description: 'Current status of an employee – see contact status types',
    }),
  ),
  FirstName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'First name of an employee (max length = 255)' }),
  ),
  LastName: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Last name of an employee (max length = 255)' }),
  ),
  ExternalLink: Schema.optionalKey(ExternalLinkSchema),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/Date(1573755038314)/'], readOnly: true }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string to indicate if a invoice status',
      jsonSchemaExamples: ['ERROR'],
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/employees/' },
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployeesSchema = Schema.Struct({
  Employees: Schema.optionalKey(Schema.Array(EmployeeSchema)),
})

export type Employees = Schema.Schema.Type<typeof EmployeesSchema>

export const UserSchema = Schema.Struct({
  UserID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of user' }),
  ),
  FirstName: Schema.optionalKey(Schema.String.annotate({ description: 'First name of user' })),
  LastName: Schema.optionalKey(Schema.String.annotate({ description: 'Last name of user' })),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp of last change to user',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  IsSubscriber: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean to indicate if user is the subscriber' }),
  ),
  OrganisationRole: Schema.optionalKey(
    Schema.Literals([
      'READONLY',
      'INVOICEONLY',
      'STANDARD',
      'FINANCIALADVISER',
      'MANAGEDCLIENT',
      'CASHBOOKCLIENT',
      'UNKNOWN',
      'REMOVED',
    ]).annotate({
      description:
        'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/users/' },
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ReceiptSchema = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of receipt – YYYY-MM-DD' })),
  Contact: Schema.optionalKey(ContactSchema),
  LineItems: Schema.optionalKey(Schema.Array(LineItemSchema)),
  User: Schema.optionalKey(UserSchema),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional reference number' }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total of receipt excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(Schema.Number.annotate({ description: 'Total tax on receipt' })),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of receipt tax inclusive (i.e. SubTotal + TotalTax)',
    }),
  ),
  ReceiptID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for receipt',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'DECLINED', 'VOIDED']).annotate({
      description: 'Current status of receipt – see status types',
    }),
  ),
  ReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Xero generated sequence number for receipt in current claim for a given user',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if a receipt has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
      readOnly: true,
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/receipts/' },
})

export type Receipt = Schema.Schema.Type<typeof ReceiptSchema>

export const ExpenseClaimSchema = Schema.Struct({
  ExpenseClaimID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for an expense claim',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['SUBMITTED', 'AUTHORISED', 'PAID', 'VOIDED', 'DELETED']).annotate({
      description: 'Current status of an expense claim – see status types',
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(PaymentSchema).annotate({ description: 'See Payments' }),
  ),
  User: Schema.optionalKey(UserSchema),
  Receipts: Schema.optionalKey(Schema.Array(ReceiptSchema)),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total of an expense claim being paid',
      readOnly: true,
    }),
  ),
  AmountDue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount due to be paid for an expense claim',
      readOnly: true,
    }),
  ),
  AmountPaid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount still to pay for an expense claim',
      readOnly: true,
    }),
  ),
  PaymentDueDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date when the expense claim is due to be paid YYYY-MM-DD',
      readOnly: true,
    }),
  ),
  ReportingDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date the expense claim will be reported in Xero YYYY-MM-DD',
      readOnly: true,
    }),
  ),
  ReceiptID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/expense-claims/' },
})

export type ExpenseClaim = Schema.Schema.Type<typeof ExpenseClaimSchema>

export const ExpenseClaimsSchema = Schema.Struct({
  ExpenseClaims: Schema.optionalKey(Schema.Array(ExpenseClaimSchema)),
})

export type ExpenseClaims = Schema.Schema.Type<typeof ExpenseClaimsSchema>

export const HistoryRecordSchema = Schema.Struct({
  Details: Schema.optionalKey(Schema.String.annotate({ description: 'details' })),
  Changes: Schema.optionalKey(Schema.String.annotate({ description: 'Name of branding theme' })),
  User: Schema.optionalKey(Schema.String.annotate({ description: 'has a value of 0' })),
  DateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UTC timestamp of creation date of branding theme',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'https://developer.xero.com/documentation/api/history-and-notes' },
})

export type HistoryRecord = Schema.Schema.Type<typeof HistoryRecordSchema>

export const HistoryRecordsSchema = Schema.Struct({
  HistoryRecords: Schema.optionalKey(Schema.Array(HistoryRecordSchema)),
})

export type HistoryRecords = Schema.Schema.Type<typeof HistoryRecordsSchema>

export const InvoicesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Invoices: Schema.optionalKey(Schema.Array(InvoiceSchema)),
})

export type Invoices = Schema.Schema.Type<typeof InvoicesSchema>

export const OnlineInvoiceSchema = Schema.Struct({
  OnlineInvoiceUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'the URL to an online invoice' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' },
})

export type OnlineInvoice = Schema.Schema.Type<typeof OnlineInvoiceSchema>

export const OnlineInvoicesSchema = Schema.Struct({
  OnlineInvoices: Schema.optionalKey(Schema.Array(OnlineInvoiceSchema)),
})

export type OnlineInvoices = Schema.Schema.Type<typeof OnlineInvoicesSchema>

export const InvoiceReminderSchema = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'setting for on or off' })),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/invoice-reminders/' },
})

export type InvoiceReminder = Schema.Schema.Type<typeof InvoiceReminderSchema>

export const InvoiceRemindersSchema = Schema.Struct({
  InvoiceReminders: Schema.optionalKey(Schema.Array(InvoiceReminderSchema)),
})

export type InvoiceReminders = Schema.Schema.Type<typeof InvoiceRemindersSchema>

export const PurchaseSchema = Schema.Struct({
  UnitPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
    }),
  ),
  COGSAccountCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
    }),
  ),
  TaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from TaxRates' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/items/' },
})

export type Purchase = Schema.Schema.Type<typeof PurchaseSchema>

export const ItemSchema = Schema.Struct({
  Code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'User defined item code (max length = 30)' }),
  InventoryAssetAccountCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The name of the item (max length = 50)' }),
  ),
  IsSold: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
    }),
  ),
  IsPurchased: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The sales description of the item (max length = 4000)' }),
  ),
  PurchaseDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'The purchase description of the item (max length = 4000)' }),
  ),
  PurchaseDetails: Schema.optionalKey(PurchaseSchema),
  SalesDetails: Schema.optionalKey(PurchaseSchema),
  IsTrackedAsInventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
    }),
  ),
  TotalCostPool: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The value of the item on hand. Calculated using average cost accounting.',
    }),
  ),
  QuantityOnHand: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
    }),
  ),
  QuantityAvailable: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
      readOnly: true,
    }),
  ),
  QuantityOnBackOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
      readOnly: true,
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date in UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  ItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for an Item',
    }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status of object' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/items/' },
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemsSchema = Schema.Struct({ Items: Schema.optionalKey(Schema.Array(ItemSchema)) })

export type Items = Schema.Schema.Type<typeof ItemsSchema>

export const JournalLineSchema = Schema.Struct({
  JournalLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for Journal',
      jsonSchemaExamples: ['7be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
    }),
  ),
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'See Accounts',
      jsonSchemaExamples: ['ceef66a5-a545-413b-9312-78a53caadbc4'],
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [90] }),
  ),
  AccountType: Schema.optionalKey(AccountTypeSchema),
  AccountName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'See AccountCodes',
      jsonSchemaExamples: ['Checking Account'],
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description from the source transaction line item. Only returned if populated.',
      jsonSchemaExamples: ['My business checking account'],
    }),
  ),
  NetAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
      jsonSchemaExamples: [4130.98],
    }),
  ),
  GrossAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Gross amount of journal line (NetAmount + TaxAmount).',
      jsonSchemaExamples: [4130.98],
    }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total tax on a journal line',
      jsonSchemaExamples: [0],
      readOnly: true,
    }),
  ),
  TaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from taxRates' }),
  ),
  TaxName: Schema.optionalKey(
    Schema.String.annotate({ description: 'see TaxRates', jsonSchemaExamples: ['Tax Exempt'] }),
  ),
  TrackingCategories: Schema.optionalKey(
    Schema.Array(TrackingCategorySchema).annotate({
      description:
        'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/journals#JournalLines',
  },
})

export type JournalLine = Schema.Schema.Type<typeof JournalLineSchema>

export const JournalSchema = Schema.Struct({
  JournalID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Xero identifier' }),
  ),
  JournalDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the journal was posted' }),
  ),
  JournalNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Xero generated journal number' }),
  ),
  CreatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Created date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'reference field for additional indetifying information',
    }),
  ),
  SourceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The identifier for the source transaction (e.g. InvoiceID)',
    }),
  ),
  SourceType: Schema.optionalKey(
    Schema.Literals([
      'ACCREC',
      'ACCPAY',
      'ACCRECCREDIT',
      'ACCPAYCREDIT',
      'ACCRECPAYMENT',
      'ACCPAYPAYMENT',
      'ARCREDITPAYMENT',
      'APCREDITPAYMENT',
      'CASHREC',
      'CASHPAID',
      'TRANSFER',
      'ARPREPAYMENT',
      'APPREPAYMENT',
      'AROVERPAYMENT',
      'APOVERPAYMENT',
      'EXPCLAIM',
      'EXPPAYMENT',
      'MANJOURNAL',
      'PAYSLIP',
      'WAGEPAYABLE',
      'INTEGRATEDPAYROLLPE',
      'INTEGRATEDPAYROLLPT',
      'EXTERNALSPENDMONEY',
      'INTEGRATEDPAYROLLPTPAYMENT',
      'INTEGRATEDPAYROLLCN',
    ]).annotate({
      description: 'The journal source type. The type of transaction that created the journal',
    }),
  ),
  JournalLines: Schema.optionalKey(
    Schema.Array(JournalLineSchema).annotate({ description: 'See JournalLines' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/journals/' },
})

export type Journal = Schema.Schema.Type<typeof JournalSchema>

export const JournalsSchema = Schema.Struct({
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Journals: Schema.optionalKey(Schema.Array(JournalSchema)),
})

export type Journals = Schema.Schema.Type<typeof JournalsSchema>

export const LinkedTransactionSchema = Schema.Struct({
  SourceTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
    }),
  ),
  SourceLineItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The line item identifier from the source transaction.',
    }),
  ),
  ContactID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
    }),
  ),
  TargetTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
    }),
  ),
  TargetLineItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
    }),
  ),
  LinkedTransactionID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['APPROVED', 'DRAFT', 'ONDRAFT', 'BILLED', 'VOIDED']).annotate({
      description:
        'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literal('BILLABLEEXPENSE').annotate({
      description: 'This will always be BILLABLEEXPENSE. More types may be added in future.',
    }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last modified date in UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  SourceTransactionTypeCode: Schema.optionalKey(
    Schema.Literals(['ACCPAY', 'SPEND']).annotate({
      description:
        'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/linked-transactions/',
  },
})

export type LinkedTransaction = Schema.Schema.Type<typeof LinkedTransactionSchema>

export const LinkedTransactionsSchema = Schema.Struct({
  LinkedTransactions: Schema.optionalKey(Schema.Array(LinkedTransactionSchema)),
})

export type LinkedTransactions = Schema.Schema.Type<typeof LinkedTransactionsSchema>

export const ManualJournalLineSchema = Schema.Struct({
  LineAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'total for line. Debits are positive, credits are negative value',
      jsonSchemaExamples: [-2569],
    }),
  ),
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'See Accounts', jsonSchemaExamples: [720] }),
  ),
  AccountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See Accounts' }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description for journal line',
      jsonSchemaExamples: ['Coded incorrectly Office Equipment should be Computer Equipment'],
    }),
  ),
  TaxType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax type from TaxRates' }),
  ),
  Tracking: Schema.optionalKey(
    Schema.Array(TrackingCategorySchema).annotate({
      description:
        'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
    }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The calculated tax amount based on the TaxType and LineAmount',
      jsonSchemaExamples: [0],
    }),
  ),
  IsBlank: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is the line blank', jsonSchemaExamples: [false] }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
})

export type ManualJournalLine = Schema.Schema.Type<typeof ManualJournalLineSchema>

export const ManualJournalSchema = Schema.Struct({
  Narration: Schema.String.annotate({ description: 'Description of journal being posted' }),
  JournalLines: Schema.optionalKey(
    Schema.Array(ManualJournalLineSchema).annotate({ description: 'See JournalLines' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date journal was posted – YYYY-MM-DD' }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'POSTED', 'DELETED', 'VOIDED', 'ARCHIVED']).annotate({
      description: 'See Manual Journal Status Codes',
    }),
  ),
  Url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Url link to a source document – shown as “Go to [appName]” in the Xero app',
    }),
  ),
  ShowOnCashBasisReports: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean – default is true if not specified' }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate if a manual journal has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  ManualJournalID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Manual Journal',
    }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string to indicate if a invoice status',
      jsonSchemaExamples: ['ERROR'],
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
})

export type ManualJournal = Schema.Schema.Type<typeof ManualJournalSchema>

export const ManualJournalsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  ManualJournals: Schema.optionalKey(Schema.Array(ManualJournalSchema)),
})

export type ManualJournals = Schema.Schema.Type<typeof ManualJournalsSchema>

export const ActionSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the actions for this organisation',
      jsonSchemaExamples: ['UseMulticurrency'],
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ALLOWED', 'NOT-ALLOWED']).annotate({
      description: 'Status of the action for this organisation',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ActionsSchema = Schema.Struct({
  Actions: Schema.optionalKey(Schema.Array(ActionSchema)),
})

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const CountryCodeSchema = Schema.Literals([
  'AD',
  'AE',
  'AF',
  'AG',
  'AI',
  'AL',
  'AM',
  'AN',
  'AO',
  'AQ',
  'AR',
  'AS',
  'AT',
  'AU',
  'AW',
  'AZ',
  'BA',
  'BB',
  'BD',
  'BE',
  'BF',
  'BG',
  'BH',
  'BI',
  'BJ',
  'BL',
  'BM',
  'BN',
  'BO',
  'BR',
  'BS',
  'BT',
  'BW',
  'BY',
  'BZ',
  'CA',
  'CC',
  'CD',
  'CF',
  'CG',
  'CH',
  'CI',
  'CK',
  'CL',
  'CM',
  'CN',
  'CO',
  'CR',
  'CU',
  'CV',
  'CW',
  'CX',
  'CY',
  'CZ',
  'DE',
  'DJ',
  'DK',
  'DM',
  'DO',
  'DZ',
  'EC',
  'EE',
  'EG',
  'EH',
  'ER',
  'ES',
  'ET',
  'FI',
  'FJ',
  'FK',
  'FM',
  'FO',
  'FR',
  'GA',
  'GB',
  'GD',
  'GE',
  'GG',
  'GH',
  'GI',
  'GL',
  'GM',
  'GN',
  'GQ',
  'GR',
  'GT',
  'GU',
  'GW',
  'GY',
  'HK',
  'HN',
  'HR',
  'HT',
  'HU',
  'ID',
  'IE',
  'IL',
  'IM',
  'IN',
  'IO',
  'IQ',
  'IR',
  'IS',
  'IT',
  'JE',
  'JM',
  'JO',
  'JP',
  'KE',
  'KG',
  'KH',
  'KI',
  'KM',
  'KN',
  'KP',
  'KR',
  'KW',
  'KY',
  'KZ',
  'LA',
  'LB',
  'LC',
  'LI',
  'LK',
  'LR',
  'LS',
  'LT',
  'LU',
  'LV',
  'LY',
  'MA',
  'MC',
  'MD',
  'ME',
  'MF',
  'MG',
  'MH',
  'MK',
  'ML',
  'MM',
  'MN',
  'MO',
  'MP',
  'MR',
  'MS',
  'MT',
  'MU',
  'MV',
  'MW',
  'MX',
  'MY',
  'MZ',
  'NA',
  'NC',
  'NE',
  'NG',
  'NI',
  'NL',
  'NO',
  'NP',
  'NR',
  'NU',
  'NZ',
  'OM',
  'PA',
  'PE',
  'PF',
  'PG',
  'PH',
  'PK',
  'PL',
  'PM',
  'PN',
  'PR',
  'PS',
  'PT',
  'PW',
  'PY',
  'QA',
  'RE',
  'RO',
  'RS',
  'RU',
  'RW',
  'SA',
  'SB',
  'SC',
  'SD',
  'SE',
  'SG',
  'SH',
  'SI',
  'SJ',
  'SK',
  'SL',
  'SM',
  'SN',
  'SO',
  'SR',
  'SS',
  'ST',
  'SV',
  'SX',
  'SY',
  'SZ',
  'TC',
  'TD',
  'TG',
  'TH',
  'TJ',
  'TK',
  'TL',
  'TM',
  'TN',
  'TO',
  'TR',
  'TT',
  'TV',
  'TW',
  'TZ',
  'UA',
  'UG',
  'US',
  'UY',
  'UZ',
  'VA',
  'VC',
  'VE',
  'VG',
  'VI',
  'VN',
  'VU',
  'WF',
  'WS',
  'XK',
  'YE',
  'YT',
  'ZA',
  'ZM',
  'ZW',
])

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const TimeZoneSchema = Schema.Literals([
  'AFGHANISTANSTANDARDTIME',
  'ALASKANSTANDARDTIME',
  'ALEUTIANSTANDARDTIME',
  'ALTAISTANDARDTIME',
  'ARABIANSTANDARDTIME',
  'ARABICSTANDARDTIME',
  'ARABSTANDARDTIME',
  'ARGENTINASTANDARDTIME',
  'ASTRAKHANSTANDARDTIME',
  'ATLANTICSTANDARDTIME',
  'AUSCENTRALSTANDARDTIME',
  'AUSCENTRALWSTANDARDTIME',
  'AUSEASTERNSTANDARDTIME',
  'AZERBAIJANSTANDARDTIME',
  'AZORESSTANDARDTIME',
  'BAHIASTANDARDTIME',
  'BANGLADESHSTANDARDTIME',
  'BELARUSSTANDARDTIME',
  'BOUGAINVILLESTANDARDTIME',
  'CANADACENTRALSTANDARDTIME',
  'CAPEVERDESTANDARDTIME',
  'CAUCASUSSTANDARDTIME',
  'CENAUSTRALIASTANDARDTIME',
  'CENTRALAMERICASTANDARDTIME',
  'CENTRALASIASTANDARDTIME',
  'CENTRALBRAZILIANSTANDARDTIME',
  'CENTRALEUROPEANSTANDARDTIME',
  'CENTRALEUROPESTANDARDTIME',
  'CENTRALPACIFICSTANDARDTIME',
  'CENTRALSTANDARDTIME',
  'CENTRALSTANDARDTIME(MEXICO)',
  'CHATHAMISLANDSSTANDARDTIME',
  'CHINASTANDARDTIME',
  'CUBASTANDARDTIME',
  'DATELINESTANDARDTIME',
  'EAFRICASTANDARDTIME',
  'EASTERISLANDSTANDARDTIME',
  'EASTERNSTANDARDTIME',
  'EASTERNSTANDARDTIME(MEXICO)',
  'EAUSTRALIASTANDARDTIME',
  'EEUROPESTANDARDTIME',
  'EGYPTSTANDARDTIME',
  'EKATERINBURGSTANDARDTIME',
  'ESOUTHAMERICASTANDARDTIME',
  'FIJISTANDARDTIME',
  'FLESTANDARDTIME',
  'GEORGIANSTANDARDTIME',
  'GMTSTANDARDTIME',
  'GREENLANDSTANDARDTIME',
  'GREENWICHSTANDARDTIME',
  'GTBSTANDARDTIME',
  'HAITISTANDARDTIME',
  'HAWAIIANSTANDARDTIME',
  'INDIASTANDARDTIME',
  'IRANSTANDARDTIME',
  'ISRAELSTANDARDTIME',
  'JORDANSTANDARDTIME',
  'KALININGRADSTANDARDTIME',
  'KAMCHATKASTANDARDTIME',
  'KOREASTANDARDTIME',
  'LIBYASTANDARDTIME',
  'LINEISLANDSSTANDARDTIME',
  'LORDHOWESTANDARDTIME',
  'MAGADANSTANDARDTIME',
  'MAGALLANESSTANDARDTIME',
  'MARQUESASSTANDARDTIME',
  'MAURITIUSSTANDARDTIME',
  'MIDATLANTICSTANDARDTIME',
  'MIDDLEEASTSTANDARDTIME',
  'MONTEVIDEOSTANDARDTIME',
  'MOROCCOSTANDARDTIME',
  'MOUNTAINSTANDARDTIME',
  'MOUNTAINSTANDARDTIME(MEXICO)',
  'MYANMARSTANDARDTIME',
  'NAMIBIASTANDARDTIME',
  'NCENTRALASIASTANDARDTIME',
  'NEPALSTANDARDTIME',
  'NEWFOUNDLANDSTANDARDTIME',
  'NEWZEALANDSTANDARDTIME',
  'NORFOLKSTANDARDTIME',
  'NORTHASIAEASTSTANDARDTIME',
  'NORTHASIASTANDARDTIME',
  'NORTHKOREASTANDARDTIME',
  'OMSKSTANDARDTIME',
  'PACIFICSASTANDARDTIME',
  'PACIFICSTANDARDTIME',
  'PACIFICSTANDARDTIME(MEXICO)',
  'PAKISTANSTANDARDTIME',
  'PARAGUAYSTANDARDTIME',
  'QYZYLORDASTANDARDTIME',
  'ROMANCESTANDARDTIME',
  'RUSSIANSTANDARDTIME',
  'RUSSIATIMEZONE10',
  'RUSSIATIMEZONE11',
  'RUSSIATIMEZONE3',
  'SAEASTERNSTANDARDTIME',
  'SAINTPIERRESTANDARDTIME',
  'SAKHALINSTANDARDTIME',
  'SAMOASTANDARDTIME',
  'SAOTOMESTANDARDTIME',
  'SAPACIFICSTANDARDTIME',
  'SARATOVSTANDARDTIME',
  'SAWESTERNSTANDARDTIME',
  'SEASIASTANDARDTIME',
  'SINGAPORESTANDARDTIME',
  'SOUTHAFRICASTANDARDTIME',
  'SOUTHSUDANSTANDARDTIME',
  'SRILANKASTANDARDTIME',
  'SUDANSTANDARDTIME',
  'SYRIASTANDARDTIME',
  'TAIPEISTANDARDTIME',
  'TASMANIASTANDARDTIME',
  'TOCANTINSSTANDARDTIME',
  'TOKYOSTANDARDTIME',
  'TOMSKSTANDARDTIME',
  'TONGASTANDARDTIME',
  'TRANSBAIKALSTANDARDTIME',
  'TURKEYSTANDARDTIME',
  'TURKSANDCAICOSSTANDARDTIME',
  'ULAANBAATARSTANDARDTIME',
  'USEASTERNSTANDARDTIME',
  'USMOUNTAINSTANDARDTIME',
  'UTC',
  'UTC+12',
  'UTC+13',
  'UTC02',
  'UTC08',
  'UTC09',
  'UTC11',
  'VENEZUELASTANDARDTIME',
  'VLADIVOSTOKSTANDARDTIME',
  'VOLGOGRADSTANDARDTIME',
  'WAUSTRALIASTANDARDTIME',
  'WCENTRALAFRICASTANDARDTIME',
  'WESTASIASTANDARDTIME',
  'WESTBANKSTANDARDTIME',
  'WESTPACIFICSTANDARDTIME',
  'WEUROPESTANDARDTIME',
  'WMONGOLIASTANDARDTIME',
  'YAKUTSKSTANDARDTIME',
  'YUKONSTANDARDTIME',
]).annotate({ description: 'Timezone specifications' })

export type TimeZone = Schema.Schema.Type<typeof TimeZoneSchema>

export const OrganisationSchema = Schema.Struct({
  OrganisationID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique Xero identifier',
      jsonSchemaExamples: ['8be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
    }),
  ),
  APIKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display a unique key used for Xero-to-Xero transactions',
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of organisation shown in Xero' }),
  ),
  LegalName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organisation name shown on Reports' }),
  ),
  PaysTax: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
    }),
  ),
  Version: Schema.optionalKey(
    Schema.Literals([
      'AU',
      'NZ',
      'GLOBAL',
      'UK',
      'US',
      'AUONRAMP',
      'NZONRAMP',
      'GLOBALONRAMP',
      'UKONRAMP',
      'USONRAMP',
    ]).annotate({ description: 'See Version Types' }),
  ),
  OrganisationType: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNTING_PRACTICE',
      'COMPANY',
      'CHARITY',
      'CLUB_OR_SOCIETY',
      'INDIVIDUAL',
      'LOOK_THROUGH_COMPANY',
      'NOT_FOR_PROFIT',
      'PARTNERSHIP',
      'S_CORPORATION',
      'SELF_MANAGED_SUPERANNUATION_FUND',
      'SOLE_TRADER',
      'SUPERANNUATION_FUND',
      'TRUST',
      'PERSONAL',
      'SINGLEMEMBERLLC',
      'CCORPORATIONLLC',
      'PARTNERSHIPLLC',
      'SCORPORATIONLLC',
      'LLC',
      'NOTLLC',
      'UNSPECIFIED',
    ]).annotate({ description: 'Organisation Type' }),
  ),
  BaseCurrency: Schema.optionalKey(CurrencyCodeSchema),
  CountryCode: Schema.optionalKey(CountryCodeSchema),
  IsDemoCompany: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to describe if organisation is a demo company.',
    }),
  ),
  OrganisationStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will be set to ACTIVE if you can connect to organisation via the Xero API',
    }),
  ),
  RegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shows for New Zealand, Australian and UK organisations',
    }),
  ),
  EmployerIdentificationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shown if set. US Only.' }),
  ),
  TaxNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
    }),
  ),
  FinancialYearEndDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Calendar day e.g. 0-31' }),
  ),
  FinancialYearEndMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Calendar Month e.g. 1-12' }),
  ),
  SalesTaxBasis: Schema.optionalKey(
    Schema.Literals([
      'PAYMENTS',
      'INVOICE',
      'NONE',
      'CASH',
      'ACCRUAL',
      'FLATRATECASH',
      'FLATRATEACCRUAL',
      'ACCRUALS',
    ]).annotate({ description: 'The accounting basis used for tax returns. See Sales Tax Basis' }),
  ),
  SalesTaxPeriod: Schema.optionalKey(
    Schema.Literals([
      'MONTHLY',
      'QUARTERLY1',
      'QUARTERLY2',
      'QUARTERLY3',
      'ANNUALLY',
      'ONEMONTHS',
      'TWOMONTHS',
      'SIXMONTHS',
      '1MONTHLY',
      '2MONTHLY',
      '3MONTHLY',
      '6MONTHLY',
      'QUARTERLY',
      'YEARLY',
      'NONE',
    ]).annotate({
      description: 'The frequency with which tax returns are processed. See Sales Tax Period',
    }),
  ),
  DefaultSalesTax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default for LineAmountTypes on sales transactions',
    }),
  ),
  DefaultPurchasesTax: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The default for LineAmountTypes on purchase transactions',
    }),
  ),
  PeriodLockDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shown if set. See lock dates' }),
  ),
  EndOfYearLockDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shown if set. See lock dates' }),
  ),
  CreatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when the organisation was created in Xero',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Timezone: Schema.optionalKey(TimeZoneSchema),
  OrganisationEntityType: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNTING_PRACTICE',
      'COMPANY',
      'CHARITY',
      'CLUB_OR_SOCIETY',
      'INDIVIDUAL',
      'LOOK_THROUGH_COMPANY',
      'NOT_FOR_PROFIT',
      'PARTNERSHIP',
      'S_CORPORATION',
      'SELF_MANAGED_SUPERANNUATION_FUND',
      'SOLE_TRADER',
      'SUPERANNUATION_FUND',
      'TRUST',
      'PERSONAL',
      'SINGLEMEMBERLLC',
      'CCORPORATIONLLC',
      'PARTNERSHIPLLC',
      'SCORPORATIONLLC',
      'LLC',
      'NOTLLC',
      'UNSPECIFIED',
    ]).annotate({ description: 'Organisation Entity Type' }),
  ),
  ShortCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the organisation. Potential uses.',
    }),
  ),
  Class: Schema.optionalKey(
    Schema.Literals([
      'DEMO',
      'TRIAL',
      'STARTER',
      'STANDARD',
      'PREMIUM',
      'PREMIUM_20',
      'PREMIUM_50',
      'PREMIUM_100',
      'LEDGER',
      'GST_CASHBOOK',
      'NON_GST_CASHBOOK',
      'ULTIMATE',
      'LITE',
      'ULTIMATE_10',
      'ULTIMATE_20',
      'ULTIMATE_50',
      'ULTIMATE_100',
      'IGNITE',
      'GROW',
      'COMPREHENSIVE',
      'SIMPLE',
      'BASICLITE',
      'ULTRA',
    ]).annotate({
      description:
        'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
    }),
  ),
  Edition: Schema.optionalKey(
    Schema.Literals(['BUSINESS', 'PARTNER']).annotate({
      description:
        'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
    }),
  ),
  LineOfBusiness: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of business type as defined in Organisation settings',
    }),
  ),
  Addresses: Schema.optionalKey(
    Schema.Array(AddressForOrganisationSchema).annotate({
      description: 'Address details for organisation – see Addresses',
    }),
  ),
  Phones: Schema.optionalKey(
    Schema.Array(PhoneSchema).annotate({
      description: 'Phones details for organisation – see Phones',
    }),
  ),
  ExternalLinks: Schema.optionalKey(
    Schema.Array(ExternalLinkSchema).annotate({
      description:
        'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
    }),
  ),
  PaymentTerms: Schema.optionalKey(PaymentTermSchema),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
})

export type Organisation = Schema.Schema.Type<typeof OrganisationSchema>

export const OrganisationsSchema = Schema.Struct({
  Organisations: Schema.optionalKey(Schema.Array(OrganisationSchema)),
})

export type Organisations = Schema.Schema.Type<typeof OrganisationsSchema>

export const OverpaymentsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Overpayments: Schema.optionalKey(Schema.Array(OverpaymentSchema)),
})

export type Overpayments = Schema.Schema.Type<typeof OverpaymentsSchema>

export const PaymentsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Payments: Schema.optionalKey(Schema.Array(PaymentSchema)),
})

export type Payments = Schema.Schema.Type<typeof PaymentsSchema>

export const PaymentDeleteSchema = Schema.Struct({
  Status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DELETED'))).annotate({
    description: 'The status of the payment.',
  }),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' },
})

export type PaymentDelete = Schema.Schema.Type<typeof PaymentDeleteSchema>

export const PrepaymentsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Prepayments: Schema.optionalKey(Schema.Array(PrepaymentSchema)),
})

export type Prepayments = Schema.Schema.Type<typeof PrepaymentsSchema>

export const PurchaseOrderSchema = Schema.Struct({
  Contact: Schema.optionalKey(ContactSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See LineItems' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    }),
  ),
  DeliveryDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the goods are to be delivered – YYYY-MM-DD' }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  PurchaseOrderNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
    }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional reference number' }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See BrandingThemes' }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']).annotate({
      description: 'See Purchase Order Status Codes',
    }),
  ),
  SentToContact: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
    }),
  ),
  DeliveryAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The address the goods are to be delivered to' }),
  ),
  AttentionTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The person that the delivery is going to' }),
  ),
  Telephone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number for the person accepting the delivery',
    }),
  ),
  DeliveryInstructions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A free text feild for instructions (500 characters max)',
    }),
  ),
  ExpectedArrivalDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the goods are expected to arrive.' }),
  ),
  PurchaseOrderID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for purchase order',
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
    }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of purchase order excluding taxes',
      readOnly: true,
    }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total tax on purchase order', readOnly: true }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)',
      readOnly: true,
    }),
  ),
  TotalDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of discounts applied on the purchase order line items',
      readOnly: true,
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'boolean to indicate if a purchase order has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/purchase-orders/' },
})

export type PurchaseOrder = Schema.Schema.Type<typeof PurchaseOrderSchema>

export const PurchaseOrdersSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  Warnings: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of warning messages from the API',
    }),
  ),
  PurchaseOrders: Schema.optionalKey(Schema.Array(PurchaseOrderSchema)),
})

export type PurchaseOrders = Schema.Schema.Type<typeof PurchaseOrdersSchema>

export const QuoteStatusCodesSchema = Schema.Literals([
  'DRAFT',
  'SENT',
  'DECLINED',
  'ACCEPTED',
  'INVOICED',
  'DELETED',
]).annotate({ description: 'The status of the quote.' })

export type QuoteStatusCodes = Schema.Schema.Type<typeof QuoteStatusCodesSchema>

export const QuoteLineAmountTypesSchema = Schema.Literals([
  'EXCLUSIVE',
  'INCLUSIVE',
  'NOTAX',
]).annotate({
  description:
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
})

export type QuoteLineAmountTypes = Schema.Schema.Type<typeof QuoteLineAmountTypesSchema>

export const QuoteSchema = Schema.Struct({
  QuoteID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'QuoteID GUID is automatically generated and is returned after create or GET.',
    }),
  ),
  QuoteNumber: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Unique alpha numeric code identifying a quote (Max Length = 255)' }),
  ),
  Reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'Additional reference number' }),
  ),
  Terms: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({ description: 'Terms of the quote' }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See LineItems' }),
  ),
  Date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    }),
  ),
  DateString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the quote was issued (YYYY-MM-DD)' }),
  ),
  ExpiryDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the quote expires – YYYY-MM-DD.' }),
  ),
  ExpiryDateString: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the quote expires – YYYY-MM-DD.' }),
  ),
  Status: Schema.optionalKey(QuoteStatusCodesSchema),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The currency rate for a multicurrency quote' }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total of quote excluding taxes.', readOnly: true }),
  ),
  TotalTax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total tax on quote', readOnly: true }),
  ),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
      readOnly: true,
    }),
  ),
  TotalDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of discounts applied on the quote line items',
      readOnly: true,
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Title text for the quote' }),
  ),
  Summary: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({ description: 'Summary text for the quote' }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See BrandingThemes' }),
  ),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last modified date UTC format',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  LineAmountTypes: Schema.optionalKey(
    QuoteLineAmountTypesSchema.annotate({ description: 'See Quote Line Amount Types' }),
  ),
  StatusAttributeString: Schema.optionalKey(
    Schema.String.annotate({ description: 'A string to indicate if a invoice status' }),
  ),
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Displays array of validation error messages from the API',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/Quotes/' },
})

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QuotesSchema = Schema.Struct({ Quotes: Schema.optionalKey(Schema.Array(QuoteSchema)) })

export type Quotes = Schema.Schema.Type<typeof QuotesSchema>

export const ReceiptsSchema = Schema.Struct({
  Receipts: Schema.optionalKey(Schema.Array(ReceiptSchema)),
})

export type Receipts = Schema.Schema.Type<typeof ReceiptsSchema>

export const ScheduleSchema = Schema.Struct({
  Period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)',
    }),
  ),
  Unit: Schema.optionalKey(
    Schema.Literals(['WEEKLY', 'MONTHLY']).annotate({
      description: 'One of the following - WEEKLY or MONTHLY',
    }),
  ),
  DueDate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
    }),
  ),
  DueDateType: Schema.optionalKey(
    Schema.Literals([
      'DAYSAFTERBILLDATE',
      'DAYSAFTERBILLMONTH',
      'DAYSAFTERINVOICEDATE',
      'DAYSAFTERINVOICEMONTH',
      'OFCURRENTMONTH',
      'OFFOLLOWINGMONTH',
    ]).annotate({ description: 'the payment terms' }),
  ),
  StartDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
    }),
  ),
  NextScheduledDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The calendar date of the next invoice in the schedule to be generated',
    }),
  ),
  EndDate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Invoice end date – only returned if the template has an end date set',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/repeating-invoices/',
  },
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const RepeatingInvoiceSchema = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(['ACCPAY', 'ACCREC']).annotate({ description: 'See Invoice Types' }),
  ),
  Contact: Schema.optionalKey(ContactSchema),
  Schedule: Schema.optionalKey(ScheduleSchema),
  LineItems: Schema.optionalKey(
    Schema.Array(LineItemSchema).annotate({ description: 'See LineItems' }),
  ),
  LineAmountTypes: Schema.optionalKey(LineAmountTypesSchema),
  Reference: Schema.optionalKey(
    Schema.String.annotate({ description: 'ACCREC only – additional reference number' }),
  ),
  BrandingThemeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'See BrandingThemes' }),
  ),
  CurrencyCode: Schema.optionalKey(CurrencyCodeSchema),
  Status: Schema.optionalKey(
    Schema.Literals(['DRAFT', 'AUTHORISED', 'DELETED']).annotate({
      description: 'One of the following - DRAFT or AUTHORISED – See Invoice Status Codes',
    }),
  ),
  SubTotal: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total of invoice excluding taxes' }),
  ),
  TotalTax: Schema.optionalKey(Schema.Number.annotate({ description: 'Total tax on invoice' })),
  Total: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)',
    }),
  ),
  RepeatingInvoiceID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for repeating invoice template',
    }),
  ),
  ID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero generated unique identifier for repeating invoice template',
    }),
  ),
  HasAttachments: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate if an invoice has an attachment',
    jsonSchemaExamples: ['false'],
    readOnly: true,
  }),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Displays array of attachments from the API',
    }),
  ),
  ApprovedForSending: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Boolean to indicate whether the invoice has been approved for sending',
    jsonSchemaExamples: ['false'],
  }),
  SendCopy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: "Boolean to indicate whether a copy is sent to sender's email",
    jsonSchemaExamples: ['false'],
  }),
  MarkAsSent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate whether the invoice in the Xero app displays as "sent"',
    jsonSchemaExamples: ['false'],
  }),
  IncludePDF: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean to indicate whether to include PDF attachment',
    jsonSchemaExamples: ['false'],
  }),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'http://developer.xero.com/documentation/api/repeating-invoices/',
  },
})

export type RepeatingInvoice = Schema.Schema.Type<typeof RepeatingInvoiceSchema>

export const RepeatingInvoicesSchema = Schema.Struct({
  RepeatingInvoices: Schema.optionalKey(Schema.Array(RepeatingInvoiceSchema)),
})

export type RepeatingInvoices = Schema.Schema.Type<typeof RepeatingInvoicesSchema>

export const RowTypeSchema = Schema.Literals(['Header', 'Section', 'Row', 'SummaryRow'])

export type RowType = Schema.Schema.Type<typeof RowTypeSchema>

export const ReportAttributeSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' },
})

export type ReportAttribute = Schema.Schema.Type<typeof ReportAttributeSchema>

export const ReportCellSchema = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Attributes: Schema.optionalKey(Schema.Array(ReportAttributeSchema)),
})

export type ReportCell = Schema.Schema.Type<typeof ReportCellSchema>

export const ReportRowSchema = Schema.Struct({
  RowType: Schema.optionalKey(RowTypeSchema),
  Title: Schema.optionalKey(Schema.String),
  Cells: Schema.optionalKey(Schema.Array(ReportCellSchema)),
})

export type ReportRow = Schema.Schema.Type<typeof ReportRowSchema>

export const ReportRowsSchema = Schema.Struct({
  RowType: Schema.optionalKey(RowTypeSchema),
  Title: Schema.optionalKey(Schema.String),
  Cells: Schema.optionalKey(Schema.Array(ReportCellSchema)),
  Rows: Schema.optionalKey(Schema.Array(ReportRowSchema)),
})

export type ReportRows = Schema.Schema.Type<typeof ReportRowsSchema>

export const ReportFieldsSchema = Schema.Struct({
  FieldID: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
})

export type ReportFields = Schema.Schema.Type<typeof ReportFieldsSchema>

export const ReportWithRowSchema = Schema.Struct({
  ReportID: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the Report' })),
  ReportName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the report' })),
  ReportTitle: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the report' })),
  ReportType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of report (BalanceSheet,ProfitLoss, etc)' }),
  ),
  ReportTitles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
    }),
  ),
  ReportDate: Schema.optionalKey(Schema.String.annotate({ description: 'Date of report' })),
  Rows: Schema.optionalKey(Schema.Array(ReportRowsSchema)),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Updated Date',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Fields: Schema.optionalKey(Schema.Array(ReportFieldsSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' },
})

export type ReportWithRow = Schema.Schema.Type<typeof ReportWithRowSchema>

export const ReportWithRowsSchema = Schema.Struct({
  Reports: Schema.optionalKey(Schema.Array(ReportWithRowSchema)),
})

export type ReportWithRows = Schema.Schema.Type<typeof ReportWithRowsSchema>

export const TenNinetyNineContactSchema = Schema.Struct({
  Box1: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 1 on 1099 Form' })),
  Box2: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 2 on 1099 Form' })),
  Box3: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 3 on 1099 Form' })),
  Box4: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 4 on 1099 Form' })),
  Box5: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 5 on 1099 Form' })),
  Box6: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 6 on 1099 Form' })),
  Box7: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 7 on 1099 Form' })),
  Box8: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 8 on 1099 Form' })),
  Box9: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 9 on 1099 Form' })),
  Box10: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 10 on 1099 Form' })),
  Box11: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 11 on 1099 Form' })),
  Box13: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 13 on 1099 Form' })),
  Box14: Schema.optionalKey(Schema.Number.annotate({ description: 'Box 14 on 1099 Form' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Contact name on 1099 Form' })),
  FederalTaxIDType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact Fed Tax ID type' }),
  ),
  City: Schema.optionalKey(Schema.String.annotate({ description: 'Contact city on 1099 Form' })),
  Zip: Schema.optionalKey(Schema.String.annotate({ description: 'Contact zip on 1099 Form' })),
  State: Schema.optionalKey(Schema.String.annotate({ description: 'Contact State on 1099 Form' })),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Contact email on 1099 Form' })),
  StreetAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact address on 1099 Form' }),
  ),
  TaxID: Schema.optionalKey(Schema.String.annotate({ description: 'Contact tax id on 1099 Form' })),
  ContactId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'Contact contact id' }),
  ),
  LegalName: Schema.optionalKey(Schema.String.annotate({ description: 'Contact legal name' })),
  BusinessName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contact business name' }),
  ),
  FederalTaxClassification: Schema.optionalKey(
    Schema.Literals([
      'SOLE_PROPRIETOR',
      'PARTNERSHIP',
      'TRUST_OR_ESTATE',
      'NONPROFIT',
      'C_CORP',
      'S_CORP',
      'OTHER',
    ]).annotate({ description: 'Contact federal tax classification' }),
  ),
})

export type TenNinetyNineContact = Schema.Schema.Type<typeof TenNinetyNineContactSchema>

export const ReportSchema = Schema.Struct({
  ReportName: Schema.optionalKey(Schema.String.annotate({ description: 'See Prepayment Types' })),
  ReportType: Schema.optionalKey(
    Schema.Literal('AgedPayablesByContact').annotate({ description: 'See Prepayment Types' }),
  ),
  ReportTitle: Schema.optionalKey(Schema.String.annotate({ description: 'See Prepayment Types' })),
  ReportDate: Schema.optionalKey(Schema.String.annotate({ description: 'Date of report' })),
  UpdatedDateUTC: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Updated Date',
      jsonSchemaExamples: ['/Date(1573755038314)/'],
      readOnly: true,
    }),
  ),
  Contacts: Schema.optionalKey(Schema.Array(TenNinetyNineContactSchema)),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' },
})

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportsSchema = Schema.Struct({
  Reports: Schema.optionalKey(Schema.Array(ReportSchema)),
})

export type Reports = Schema.Schema.Type<typeof ReportsSchema>

export const TaxComponentSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of Tax Component' })),
  Rate: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax Rate (up to 4dp)' })),
  IsCompound: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Boolean to describe if Tax rate is compounded.' }),
  ),
  IsNonRecoverable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' },
})

export type TaxComponent = Schema.Schema.Type<typeof TaxComponentSchema>

export const TaxRateSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of tax rate' })),
  TaxType: Schema.optionalKey(Schema.String.annotate({ description: 'The tax type' })),
  TaxComponents: Schema.optionalKey(
    Schema.Array(TaxComponentSchema).annotate({ description: 'See TaxComponents' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'DELETED', 'ARCHIVED', 'PENDING']).annotate({
      description: 'See Status Codes',
    }),
  ),
  ReportTaxType: Schema.optionalKey(
    Schema.Literals([
      'AVALARA',
      'BASEXCLUDED',
      'CAPITALSALESOUTPUT',
      'CAPITALEXPENSESINPUT',
      'ECOUTPUT',
      'ECOUTPUTSERVICES',
      'ECINPUT',
      'ECACQUISITIONS',
      'EXEMPTEXPENSES',
      'EXEMPTINPUT',
      'EXEMPTOUTPUT',
      'GSTONIMPORTS',
      'INPUT',
      'INPUTTAXED',
      'MOSSSALES',
      'NONE',
      'NONEOUTPUT',
      'OUTPUT',
      'PURCHASESINPUT',
      'SALESOUTPUT',
      'EXEMPTCAPITAL',
      'EXEMPTEXPORT',
      'CAPITALEXINPUT',
      'GSTONCAPIMPORTS',
      'GSTONCAPITALIMPORTS',
      'REVERSECHARGES',
      'PAYMENTS',
      'INVOICE',
      'CASH',
      'ACCRUAL',
      'FLATRATECASH',
      'FLATRATEACCRUAL',
      'ACCRUALS',
      'TXCA',
      'SRCAS',
      'DSOUTPUT',
      'BLINPUT2',
      'EPINPUT',
      'IMINPUT2',
      'MEINPUT',
      'IGDSINPUT2',
      'ESN33OUTPUT',
      'OPINPUT',
      'OSOUTPUT',
      'TXN33INPUT',
      'TXESSINPUT',
      'TXREINPUT',
      'TXPETINPUT',
      'NRINPUT',
      'ES33OUTPUT',
      'ZERORATEDINPUT',
      'ZERORATEDOUTPUT',
      'DRCHARGESUPPLY',
      'DRCHARGE',
      'CAPINPUT',
      'CAPIMPORTS',
      'IMINPUT',
      'INPUT2',
      'CIUINPUT',
      'SRINPUT',
      'OUTPUT2',
      'SROUTPUT',
      'CAPOUTPUT',
      'SROUTPUT2',
      'CIUOUTPUT',
      'ZROUTPUT',
      'ZREXPORT',
      'ACC28PLUS',
      'ACCUPTO28',
      'OTHEROUTPUT',
      'SHOUTPUT',
      'ZRINPUT',
      'BADDEBT',
      'OTHERINPUT',
      'BADDEBTRELIEF',
      'IGDSINPUT3',
      'SROVR',
      'TOURISTREFUND',
      'TXRCN33',
      'TXRCRE',
      'TXRCESS',
      'TXRCTS',
      'CAPEXINPUT',
      'UNDEFINED',
      'CAPEXOUTPUT',
      'ZEROEXPOUTPUT',
      'GOODSIMPORT',
      'NONEINPUT',
      'NOTREPORTED',
      'SROVRRS',
      'SROVRLVG',
      'SRLVG',
      'IM',
      'IMESS',
      'IMN33',
      'IMRE',
      'BADDEBTRECOVERY',
      'USSALESTAX',
      'BLINPUT3',
    ]).annotate({ description: 'See ReportTaxTypes' }),
  ),
  CanApplyToAssets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
      readOnly: true,
    }),
  ),
  CanApplyToEquity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
      readOnly: true,
    }),
  ),
  CanApplyToExpenses: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
      readOnly: true,
    }),
  ),
  CanApplyToLiabilities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
      readOnly: true,
    }),
  ),
  CanApplyToRevenue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
      readOnly: true,
    }),
  ),
  DisplayTaxRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Tax Rate (decimal to 4dp) e.g 12.5000',
      readOnly: true,
    }),
  ),
  EffectiveRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Effective Tax Rate (decimal to 4dp) e.g 12.5000',
      readOnly: true,
    }),
  ),
}).annotate({
  jsonSchemaExternalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' },
})

export type TaxRate = Schema.Schema.Type<typeof TaxRateSchema>

export const TaxRatesSchema = Schema.Struct({
  TaxRates: Schema.optionalKey(Schema.Array(TaxRateSchema)),
})

export type TaxRates = Schema.Schema.Type<typeof TaxRatesSchema>

export const TaxTypeSchema = Schema.Literals([
  'OUTPUT',
  'INPUT',
  'CAPEXINPUT',
  'EXEMPTEXPORT',
  'EXEMPTEXPENSES',
  'EXEMPTCAPITAL',
  'EXEMPTOUTPUT',
  'INPUTTAXED',
  'BASEXCLUDED',
  'GSTONCAPIMPORTS',
  'GSTONIMPORTS',
  'NONE',
  'INPUT2',
  'ZERORATED',
  'OUTPUT2',
  'CAPEXINPUT2',
  'CAPEXOUTPUT',
  'CAPEXOUTPUT2',
  'CAPEXSRINPUT',
  'CAPEXSROUTPUT',
  'ECACQUISITIONS',
  'ECZRINPUT',
  'ECZROUTPUT',
  'ECZROUTPUTSERVICES',
  'EXEMPTINPUT',
  'REVERSECHARGES',
  'RRINPUT',
  'RROUTPUT',
  'SRINPUT',
  'SROUTPUT',
  'ZERORATEDINPUT',
  'ZERORATEDOUTPUT',
  'BLINPUT',
  'DSOUTPUT',
  'EPINPUT',
  'ES33OUTPUT',
  'ESN33OUTPUT',
  'IGDSINPUT2',
  'IMINPUT2',
  'MEINPUT',
  'NRINPUT',
  'OPINPUT',
  'OSOUTPUT',
  'TXESSINPUT',
  'TXN33INPUT',
  'TXPETINPUT',
  'TXREINPUT',
  'INPUT3',
  'INPUT4',
  'OUTPUT3',
  'OUTPUT4',
  'SROUTPUT2',
  'TXCA',
  'SRCAS',
  'BLINPUT2',
  'DRCHARGESUPPLY20',
  'DRCHARGE20',
  'DRCHARGESUPPLY5',
  'DRCHARGE5',
  'BADDEBTRELIEF',
  'IGDSINPUT3',
  'SROVR',
  'TOURISTREFUND',
  'TXRCN33',
  'TXRCRE',
  'TXRCESS',
  'TXRCTS',
  'OUTPUTY23',
  'DSOUTPUTY23',
  'INPUTY23',
  'IMINPUT2Y23',
  'IGDSINPUT2Y23',
  'TXPETINPUTY23',
  'TXESSINPUTY23',
  'TXN33INPUTY23',
  'TXREINPUTY23',
  'TXCAY23',
  'BADDEBTRELIEFY23',
  'IGDSINPUT3Y23',
  'SROVRRSY23',
  'SROVRLVGY23',
  'SRLVGY23',
  'TXRCN33Y23',
  'TXRCREY23',
  'TXRCESSY23',
  'TXRCTSY23',
  'IM',
  'IMY23',
  'IMESS',
  'IMESSY23',
  'IMN33',
  'IMN33Y23',
  'IMRE',
  'IMREY23',
  'BADDEBTRECOVERY',
  'BADDEBTRECOVERYY23',
  'OUTPUTY24',
  'DSOUTPUTY24',
  'INPUTY24',
  'IGDSINPUT2Y24',
  'TXPETINPUTY24',
  'TXESSINPUTY24',
  'TXN33INPUTY24',
  'TXREINPUTY24',
  'TXCAY24',
  'BADDEBTRELIEFY24',
  'IGDSINPUT3Y24',
  'SROVRRSY24',
  'SROVRLVGY24',
  'SRLVGY24',
  'TXRCTSY24',
  'TXRCESSY24',
  'TXRCN33Y24',
  'TXRCREY24',
  'IMY24',
  'IMESSY24',
  'IMN33Y24',
  'IMREY24',
  'BADDEBTRECOVERYY24',
  'OSOUTPUT2',
  'BLINPUT3',
  'BLINPUT3Y23',
  'BLINPUT3Y24',
]).annotate({ description: 'See Tax Types – can only be used on update calls' })

export type TaxType = Schema.Schema.Type<typeof TaxTypeSchema>

export const ConversionDateSchema = Schema.Struct({
  Month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The month the organisation starts using Xero. Value is an integer between 1 and 12',
      jsonSchemaExamples: [1],
    }),
  ),
  Year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The year the organisation starts using Xero. Value is an integer greater than 2006',
      jsonSchemaExamples: [2020],
    }),
  ),
}).annotate({ description: 'The date when the organisation starts using Xero' })

export type ConversionDate = Schema.Schema.Type<typeof ConversionDateSchema>

export const BalanceDetailsSchema = Schema.Struct({
  Balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The opening balances of the account. Debits are positive, credits are negative values',
    }),
  ),
  CurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the balance (Not required for base currency)',
    }),
  ),
  CurrencyRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
    }),
  ),
}).annotate({ description: 'An array to specify multiple currency balances of an account' })

export type BalanceDetails = Schema.Schema.Type<typeof BalanceDetailsSchema>

export const ConversionBalancesSchema = Schema.Struct({
  AccountCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account code for a account' }),
  ),
  Balance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The opening balances of the account. Debits are positive, credits are negative values',
    }),
  ),
  BalanceDetails: Schema.optionalKey(Schema.Array(BalanceDetailsSchema)),
}).annotate({
  description: 'Balance supplied for each account that has a value as at the conversion date.',
})

export type ConversionBalances = Schema.Schema.Type<typeof ConversionBalancesSchema>

export const SetupSchema = Schema.Struct({
  ConversionDate: Schema.optionalKey(ConversionDateSchema),
  ConversionBalances: Schema.optionalKey(
    Schema.Array(ConversionBalancesSchema).annotate({
      description: 'Balance supplied for each account that has a value as at the conversion date.',
    }),
  ),
  Accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api-guides/conversions',
  },
})

export type Setup = Schema.Schema.Type<typeof SetupSchema>

export const ImportSummaryAccountsSchema = Schema.Struct({
  Total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of accounts in the org',
    }),
  ),
  New: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of new accounts created',
    }),
  ),
  Updated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of accounts updated',
    }),
  ),
  Deleted: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of accounts deleted',
    }),
  ),
  Locked: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of locked accounts',
    }),
  ),
  System: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of system accounts',
    }),
  ),
  Errored: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of accounts that had an error',
    }),
  ),
  Present: Schema.optionalKey(Schema.Boolean),
  NewOrUpdated: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of new or updated accounts',
    }),
  ),
}).annotate({ description: 'A summary of the accounts changes' })

export type ImportSummaryAccounts = Schema.Schema.Type<typeof ImportSummaryAccountsSchema>

export const ImportSummaryOrganisationSchema = Schema.Struct({
  Present: Schema.optionalKey(Schema.Boolean),
})

export type ImportSummaryOrganisation = Schema.Schema.Type<typeof ImportSummaryOrganisationSchema>

export const ImportSummarySchema = Schema.Struct({
  Accounts: Schema.optionalKey(ImportSummaryAccountsSchema),
  Organisation: Schema.optionalKey(ImportSummaryOrganisationSchema),
}).annotate({
  description: 'A summary of the import from setup endpoint',
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api-guides/conversions',
  },
})

export type ImportSummary = Schema.Schema.Type<typeof ImportSummarySchema>

export const ImportSummaryObjectSchema = Schema.Struct({
  ImportSummary: Schema.optionalKey(ImportSummarySchema),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api-guides/conversions',
  },
})

export type ImportSummaryObject = Schema.Schema.Type<typeof ImportSummaryObjectSchema>

export const TrackingCategoriesSchema = Schema.Struct({
  TrackingCategories: Schema.optionalKey(Schema.Array(TrackingCategorySchema)),
})

export type TrackingCategories = Schema.Schema.Type<typeof TrackingCategoriesSchema>

export const TrackingOptionsSchema = Schema.Struct({
  Options: Schema.optionalKey(Schema.Array(TrackingOptionSchema)),
})

export type TrackingOptions = Schema.Schema.Type<typeof TrackingOptionsSchema>

export const UsersSchema = Schema.Struct({ Users: Schema.optionalKey(Schema.Array(UserSchema)) })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const ElementSchema = Schema.Struct({
  ValidationErrors: Schema.optionalKey(
    Schema.Array(ValidationErrorSchema).annotate({
      description: 'Array of Validation Error message',
    }),
  ),
  BatchPaymentID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID for batch payment object with validation error',
    }),
  ),
  BankTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  CreditNoteID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ContactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  InvoiceID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ItemID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  PurchaseOrderID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type Element = Schema.Schema.Type<typeof ElementSchema>

export const ErrorSchema = Schema.Struct({
  ErrorNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Exception number' }),
  ),
  Type: Schema.optionalKey(Schema.String.annotate({ description: 'Exception type' })),
  Message: Schema.optionalKey(Schema.String.annotate({ description: 'Exception message' })),
  Elements: Schema.optionalKey(
    Schema.Array(ElementSchema).annotate({ description: 'Array of Elements of validation Errors' }),
  ),
}).annotate({
  jsonSchemaExternalDocs: {
    url: 'https://developer.xero.com/documentation/api/http-response-codes',
  },
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const SummarizeErrorsParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const UnitdpParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const IfModifiedSinceParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const IdempotencyKeyParamsSchema = Schema.String
export const AllowBackordersParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const IncludeOnlineParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const SummaryOnlyParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const SearchTermParamsSchema = Schema.String
export const FromDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const ToDateParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const AccountIDParamsSchema = Schema.String.check(Schema.isUUID())
export const AllocationIDParamsSchema = Schema.String.check(Schema.isUUID())
export const AttachmentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ContentTypeParamsSchema = Schema.String
export const FileNameParamsSchema = Schema.String
export const BatchPaymentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const BankTransactionIDParamsSchema = Schema.String.check(Schema.isUUID())
export const BankTransferIDParamsSchema = Schema.String.check(Schema.isUUID())
export const BrandingThemeIDParamsSchema = Schema.String.check(Schema.isUUID())
export const BudgetIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ContactIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ContactGroupIDParamsSchema = Schema.String.check(Schema.isUUID())
export const CreditNoteIDParamsSchema = Schema.String.check(Schema.isUUID())
export const EmployeeIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ExpenseClaimIDParamsSchema = Schema.String.check(Schema.isUUID())
export const InvoiceIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ItemIDParamsSchema = Schema.String.check(Schema.isUUID())
export const JournalIDParamsSchema = Schema.String.check(Schema.isUUID())
export const JournalNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LinkedTransactionIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ManualJournalIDParamsSchema = Schema.String.check(Schema.isUUID())
export const OrganisationIDParamsSchema = Schema.String.check(Schema.isUUID())
export const OverpaymentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const PaymentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const PrepaymentIDParamsSchema = Schema.String.check(Schema.isUUID())
export const PurchaseOrderIDParamsSchema = Schema.String.check(Schema.isUUID())
export const QuoteIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ReceiptIDParamsSchema = Schema.String.check(Schema.isUUID())
export const RepeatingInvoiceIDParamsSchema = Schema.String.check(Schema.isUUID())
export const TrackingCategoryIDParamsSchema = Schema.String.check(Schema.isUUID())
export const TrackingOptionIDParamsSchema = Schema.String.check(Schema.isUUID())
export const UserIDParamsSchema = Schema.String.check(Schema.isUUID())
export const TaxTypeParamsSchema = Schema.String

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description: 'For more information',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        email: 'Grant read-only access to your email',
        openid: 'Grant read-only access to your open id',
        profile: 'your profile information',
        'accounting.attachments': 'Grant read-write access to attachments',
        'accounting.attachments.read': 'Grant read-only access to attachments',
        'accounting.budgets.read': 'Grant read-only access to read budgets',
        'accounting.contacts': 'Grant read-write access to contacts and contact groups',
        'accounting.contacts.read': 'Grant read-only access to contacts and contact groups',
        'accounting.journals.read': 'Grant read-only access to journals',
        'accounting.reports.read': 'Grant read-only access to accounting reports',
        'accounting.reports.tenninetynine.read': 'Grant read-only access to 1099 reports',
        'accounting.settings': 'Grant read-write access to organisation and account settings',
        'accounting.settings.read': 'Grant read-only access to organisation and account settings',
        'accounting.transactions':
          'Grant read-write access to bank transactions, credit notes, invoices, repeating invoices',
        'accounting.transactions.read': 'Grant read-only access to invoices',
        paymentservices: 'Grant read-write access to payment services',
      },
    },
  },
}

export const HistoryRecordsRequestBody = {
  required: true,
  description: 'HistoryRecords containing an array of HistoryRecord objects in body of request',
  content: {
    'application/json': {
      schema: HistoryRecordsSchema,
      example: { HistoryRecords: [{ Details: 'Hello World' }] },
    },
  },
}

export const _400ErrorResponse = {
  description: 'A failed request due to validation error',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const HistoryRecordCreatedResponse = {
  description: 'Success - return response of type HistoryRecords array of HistoryRecord objects',
  content: {
    'application/json': {
      schema: HistoryRecordsSchema,
      example: {
        Id: 'd7525479-3392-44c0-bb37-ff4a0b5df5bd',
        Status: 'OK',
        ProviderName: 'Xero API Partner',
        DateTimeUTC: '/Date(1550899400362)/',
        HistoryRecords: [
          {
            DateUTCString: '2019-02-23T05:23:20',
            DateUTC: '/Date(1550899400362)/',
            Details: 'Hello World',
            ValidationErrors: [],
          },
        ],
      },
    },
  },
}
export const HistoryRetrievedResponse = {
  description: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  content: {
    'application/json': {
      schema: HistoryRecordsSchema,
      example: {
        Id: 'cd54cc7b-b721-4207-b11d-7d13c7902f91',
        Status: 'OK',
        ProviderName: 'Xero API Partner',
        DateTimeUTC: '/Date(1551311321819)/',
        HistoryRecords: [
          {
            Changes: 'Attached a file',
            DateUTCString: '2018-11-08T15:01:21',
            DateUTC: '/Date(1541689281470+0000)/',
            User: 'System Generated',
            Details: 'Attached the file sample2.jpg through the Xero API using Xero API Partner',
          },
          {
            Changes: 'Credit Applied',
            DateUTCString: '2016-10-17T20:46:01',
            DateUTC: '/Date(1476737161173+0000)/',
            User: 'System Generated',
            Details:
              'Bank transfer from Business Wells Fargo to My Savings on November 12, 2016 for 20.00.',
          },
        ],
      },
    },
  },
}

export const getAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const putAccountsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountSchema),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const getAccountsAccountIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const postAccountsAccountIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountsSchema),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const deleteAccountsAccountIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const getAccountsAccountIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getAccountsAccountIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      AccountID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ AccountID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getBatchPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BatchPaymentsSchema),
})

export const putBatchPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchPaymentsSchema),
  response: Schema.toStandardSchemaV1(BatchPaymentsSchema),
})

export const postBatchPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchPaymentDeleteSchema),
  response: Schema.toStandardSchemaV1(BatchPaymentsSchema),
})

export const getBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BatchPaymentsSchema),
})

export const postBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchPaymentDeleteByUrlParamSchema),
  response: Schema.toStandardSchemaV1(BatchPaymentsSchema),
})

export const getBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BatchPaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getBankTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      References: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BankTransactionsSchema),
})

export const putBankTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionsSchema),
  response: Schema.toStandardSchemaV1(BankTransactionsSchema),
})

export const postBankTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionsSchema),
  response: Schema.toStandardSchemaV1(BankTransactionsSchema),
})

export const getBankTransactionsBankTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BankTransactionsSchema),
})

export const postBankTransactionsBankTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransactionsSchema),
  response: Schema.toStandardSchemaV1(BankTransactionsSchema),
})

export const getBankTransactionsBankTransactionIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransactionID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransactionID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransactionID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransactionID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getBankTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(BankTransfersSchema),
})

export const putBankTransfersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransfersSchema),
  response: Schema.toStandardSchemaV1(BankTransfersSchema),
})

export const postBankTransfersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransfersDeleteSchema),
  response: Schema.toStandardSchemaV1(BankTransfersSchema),
})

export const getBankTransfersBankTransferIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BankTransfersSchema),
})

export const postBankTransfersBankTransferIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BankTransferDeleteByUrlParamSchema),
  response: Schema.toStandardSchemaV1(BankTransfersSchema),
})

export const getBankTransfersBankTransferIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransferID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransferID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransferID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      BankTransferID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BankTransferID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getBrandingThemesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BrandingThemesSchema),
})

export const getBrandingThemesBrandingThemeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BrandingThemesSchema),
})

export const getBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentServicesSchema),
})

export const postBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BrandingThemeID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentServicesSchema),
  response: Schema.toStandardSchemaV1(PaymentServicesSchema),
})

export const getBudgetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      IDs: Schema.optionalKey(Schema.String),
      DateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      DateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BudgetsSchema),
})

export const getBudgetsBudgetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ BudgetID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      DateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      DateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BudgetsSchema),
})

export const getContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      IDs: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const putContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactsSchema),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const postContactsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactsSchema),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const getContactsContactNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ContactNumber: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const getContactsContactIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const postContactsContactIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactsSchema),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const getContactsContactIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getContactsContactIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ContactID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getContactsContactIDCISSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CISSettingsSchema),
})

export const getContactsContactIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putContactsContactIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getContactGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ContactGroupsSchema),
})

export const putContactGroupsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactGroupsSchema),
  response: Schema.toStandardSchemaV1(ContactGroupsSchema),
})

export const getContactGroupsContactGroupIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ContactGroupsSchema),
})

export const postContactGroupsContactGroupIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactGroupsSchema),
  response: Schema.toStandardSchemaV1(ContactGroupsSchema),
})

export const putContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ContactsSchema),
  response: Schema.toStandardSchemaV1(ContactsSchema),
})

export const deleteContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ContactGroupID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const deleteContactGroupsContactGroupIDContactsContactIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ContactGroupID: Schema.String.check(Schema.isUUID()),
      ContactID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getCreditNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(CreditNotesSchema),
})

export const putCreditNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditNotesSchema),
  response: Schema.toStandardSchemaV1(CreditNotesSchema),
})

export const postCreditNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditNotesSchema),
  response: Schema.toStandardSchemaV1(CreditNotesSchema),
})

export const getCreditNotesCreditNoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CreditNotesSchema),
})

export const postCreditNotesCreditNoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditNotesSchema),
  response: Schema.toStandardSchemaV1(CreditNotesSchema),
})

export const getCreditNotesCreditNoteIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      CreditNoteID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getCreditNotesCreditNoteIDPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const putCreditNotesCreditNoteIDAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AllocationsSchema),
  response: Schema.toStandardSchemaV1(AllocationsSchema),
})

export const deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      CreditNoteID: Schema.String.check(Schema.isUUID()),
      AllocationID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AllocationSchema),
})

export const getCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ CreditNoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getCurrenciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CurrenciesSchema),
})

export const putCurrenciesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CurrencySchema),
  response: Schema.toStandardSchemaV1(CurrenciesSchema),
})

export const getExpenseClaimsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
})

export const putExpenseClaimsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
  response: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
})

export const getExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
})

export const postExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
  response: Schema.toStandardSchemaV1(ExpenseClaimsSchema),
})

export const getExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ExpenseClaimID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      IDs: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const putInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoicesSchema),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const postInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoicesSchema),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const getInvoicesInvoiceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const postInvoicesInvoiceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoicesSchema),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const getInvoicesInvoiceIDPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getInvoicesInvoiceIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getInvoicesInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      InvoiceID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getInvoicesInvoiceIDOnlineInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(OnlineInvoicesSchema),
})

export const postInvoicesInvoiceIDEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RequestEmptySchema),
})

export const getInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ InvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getInvoiceRemindersSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(InvoiceRemindersSchema),
})

export const getItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ItemsSchema),
})

export const putItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItemsSchema),
  response: Schema.toStandardSchemaV1(ItemsSchema),
})

export const postItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItemsSchema),
  response: Schema.toStandardSchemaV1(ItemsSchema),
})

export const getItemsItemIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ItemsSchema),
})

export const postItemsItemIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ItemsSchema),
  response: Schema.toStandardSchemaV1(ItemsSchema),
})

export const deleteItemsItemIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getItemsItemIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putItemsItemIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ItemID: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getJournalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
      paymentsOnly: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(JournalsSchema),
})

export const getJournalsJournalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ JournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(JournalsSchema),
})

export const getJournalsJournalNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      JournalNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(JournalsSchema),
})

export const getLinkedTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
      LinkedTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      SourceTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ContactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      Status: Schema.optionalKey(Schema.String),
      TargetTransactionID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LinkedTransactionsSchema),
})

export const putLinkedTransactionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LinkedTransactionSchema),
  response: Schema.toStandardSchemaV1(LinkedTransactionsSchema),
})

export const getLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ LinkedTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LinkedTransactionsSchema),
})

export const postLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ LinkedTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LinkedTransactionsSchema),
  response: Schema.toStandardSchemaV1(LinkedTransactionsSchema),
})

export const deleteLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ LinkedTransactionID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getManualJournalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ManualJournalsSchema),
})

export const putManualJournalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManualJournalsSchema),
  response: Schema.toStandardSchemaV1(ManualJournalsSchema),
})

export const postManualJournalsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManualJournalsSchema),
  response: Schema.toStandardSchemaV1(ManualJournalsSchema),
})

export const getManualJournalsManualJournalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ManualJournalsSchema),
})

export const postManualJournalsManualJournalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ManualJournalsSchema),
  response: Schema.toStandardSchemaV1(ManualJournalsSchema),
})

export const getManualJournalsManualJournalIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ManualJournalID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ManualJournalID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ManualJournalID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ManualJournalID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ManualJournalID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getOrganisationHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(OrganisationsSchema),
})

export const getOrganisationActionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ActionsSchema),
})

export const getOrganisationOrganisationIDCISSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ OrganisationID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(CISOrgSettingsSchema),
})

export const getOverpaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      References: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(OverpaymentsSchema),
})

export const getOverpaymentsOverpaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(OverpaymentsSchema),
})

export const putOverpaymentsOverpaymentIDAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AllocationsSchema),
  response: Schema.toStandardSchemaV1(AllocationsSchema),
})

export const deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      OverpaymentID: Schema.String.check(Schema.isUUID()),
      AllocationID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AllocationSchema),
})

export const getOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ OverpaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const putPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentsSchema),
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const postPaymentsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentSchema),
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const getPaymentsPaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const postPaymentsPaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentDeleteSchema),
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const getPaymentsPaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putPaymentsPaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getPaymentServicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentServicesSchema),
})

export const putPaymentServicesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentServicesSchema),
  response: Schema.toStandardSchemaV1(PaymentServicesSchema),
})

export const getPrepaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
      InvoiceNumbers: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      References: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(PrepaymentsSchema),
})

export const getPrepaymentsPrepaymentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PrepaymentsSchema),
})

export const putPrepaymentsPrepaymentIDAllocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AllocationsSchema),
  response: Schema.toStandardSchemaV1(AllocationsSchema),
})

export const deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PrepaymentID: Schema.String.check(Schema.isUUID()),
      AllocationID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AllocationSchema),
})

export const getPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PrepaymentID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getPurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const putPurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const postPurchaseOrdersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const getPurchaseOrdersPurchaseOrderIDPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const postPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const getPurchaseOrdersPurchaseOrderNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PurchaseOrderNumber: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PurchaseOrdersSchema),
})

export const getPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PurchaseOrderID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PurchaseOrderID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PurchaseOrderID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PurchaseOrderID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      PurchaseOrderID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(QuotesSchema),
})

export const putQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotesSchema),
  response: Schema.toStandardSchemaV1(QuotesSchema),
})

export const postQuotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotesSchema),
  response: Schema.toStandardSchemaV1(QuotesSchema),
})

export const getQuotesQuoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(QuotesSchema),
})

export const postQuotesQuoteIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotesSchema),
  response: Schema.toStandardSchemaV1(QuotesSchema),
})

export const getQuotesQuoteIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putQuotesQuoteIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getQuotesQuoteIDPdfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
})

export const getQuotesQuoteIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getQuotesQuoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      QuoteID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ QuoteID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getReceiptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ReceiptsSchema),
})

export const putReceiptsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceiptsSchema),
  response: Schema.toStandardSchemaV1(ReceiptsSchema),
})

export const getReceiptsReceiptIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReceiptsSchema),
})

export const postReceiptsReceiptIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReceiptsSchema),
  response: Schema.toStandardSchemaV1(ReceiptsSchema),
})

export const getReceiptsReceiptIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getReceiptsReceiptIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ReceiptID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()), FileName: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getReceiptsReceiptIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putReceiptsReceiptIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReceiptID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getRepeatingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
})

export const putRepeatingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
  response: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
})

export const postRepeatingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
  response: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
})

export const getRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
})

export const postRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
  response: Schema.toStandardSchemaV1(RepeatingInvoicesSchema),
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
      AttachmentID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'xero-tenant-id': Schema.String, contenttype: Schema.String }),
  ),
})

export const putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      RepeatingInvoiceID: Schema.String.check(Schema.isUUID()),
      FileName: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentsSchema),
})

export const getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ RepeatingInvoiceID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HistoryRecordsSchema),
  response: Schema.toStandardSchemaV1(HistoryRecordsSchema),
})

export const getReportsTenNinetyNineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ reportYear: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportsSchema),
})

export const getReportsAgedPayablesByContactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.check(Schema.isUUID()),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsAgedReceivablesByContactHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      contactId: Schema.String.check(Schema.isUUID()),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsBalanceSheetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: Schema.optionalKey(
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
      timeframe: Schema.optionalKey(Schema.Literals(['MONTH', 'QUARTER', 'YEAR'])),
      trackingOptionID1: Schema.optionalKey(Schema.String),
      trackingOptionID2: Schema.optionalKey(Schema.String),
      standardLayout: Schema.optionalKey(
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
      paymentsOnly: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsBankSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsReportIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ReportID: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsBudgetSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: Schema.optionalKey(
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
      timeframe: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsExecutiveSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsProfitAndLossHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      periods: Schema.optionalKey(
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
      timeframe: Schema.optionalKey(Schema.Literals(['MONTH', 'QUARTER', 'YEAR'])),
      trackingCategoryID: Schema.optionalKey(Schema.String),
      trackingCategoryID2: Schema.optionalKey(Schema.String),
      trackingOptionID: Schema.optionalKey(Schema.String),
      trackingOptionID2: Schema.optionalKey(Schema.String),
      standardLayout: Schema.optionalKey(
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
      paymentsOnly: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const getReportsTrialBalanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      paymentsOnly: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReportWithRowsSchema),
})

export const postSetupHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetupSchema),
  response: Schema.toStandardSchemaV1(ImportSummaryObjectSchema),
})

export const getTaxRatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TaxRatesSchema),
})

export const putTaxRatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRatesSchema),
  response: Schema.toStandardSchemaV1(TaxRatesSchema),
})

export const postTaxRatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRatesSchema),
  response: Schema.toStandardSchemaV1(TaxRatesSchema),
})

export const getTaxRatesTaxTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ TaxType: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TaxRatesSchema),
})

export const getTrackingCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})

export const putTrackingCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TrackingCategorySchema),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})

export const getTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})

export const postTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TrackingCategorySchema),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})

export const deleteTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})

export const putTrackingCategoriesTrackingCategoryIDOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TrackingOptionSchema),
  response: Schema.toStandardSchemaV1(TrackingOptionsSchema),
})

export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        TrackingCategoryID: Schema.String.check(Schema.isUUID()),
        TrackingOptionID: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'xero-tenant-id': Schema.String,
        'idempotency-key': Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(TrackingOptionSchema),
    response: Schema.toStandardSchemaV1(TrackingOptionsSchema),
  },
)

export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        TrackingCategoryID: Schema.String.check(Schema.isUUID()),
        TrackingOptionID: Schema.String.check(Schema.isUUID()),
      }),
    ),
    header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    response: Schema.toStandardSchemaV1(TrackingOptionsSchema),
  })

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      where: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(UsersSchema),
})

export const getUsersUserIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ UserID: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(UsersSchema),
})
