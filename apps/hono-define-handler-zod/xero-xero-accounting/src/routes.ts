import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddressForOrganisationSchema = z
  .object({
    AddressType: z
      .enum(['POBOX', 'STREET', 'DELIVERY'])
      .meta({ description: 'define the type of address' })
      .exactOptional(),
    AddressLine1: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine2: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine3: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine4: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    City: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
    Region: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
    PostalCode: z.string().max(50).meta({ description: 'max length = 50' }).exactOptional(),
    Country: z
      .string()
      .max(50)
      .meta({ description: 'max length = 50, [A-Z], [a-z] only' })
      .exactOptional(),
    AttentionTo: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } })

export type AddressForOrganisation = z.infer<typeof AddressForOrganisationSchema>

export const AddressSchema = z
  .object({
    AddressType: z
      .enum(['POBOX', 'STREET'])
      .meta({ description: 'define the type of address' })
      .exactOptional(),
    AddressLine1: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine2: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine3: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    AddressLine4: z.string().max(500).meta({ description: 'max length = 500' }).exactOptional(),
    City: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
    Region: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
    PostalCode: z.string().max(50).meta({ description: 'max length = 50' }).exactOptional(),
    Country: z
      .string()
      .max(50)
      .meta({ description: 'max length = 50, [A-Z], [a-z] only' })
      .exactOptional(),
    AttentionTo: z.string().max(255).meta({ description: 'max length = 255' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } })

export type Address = z.infer<typeof AddressSchema>

export const PhoneSchema = z
  .object({
    PhoneType: z.enum(['DEFAULT', 'DDI', 'MOBILE', 'FAX', 'OFFICE']).exactOptional(),
    PhoneNumber: z.string().max(50).meta({ description: 'max length = 50' }).exactOptional(),
    PhoneAreaCode: z.string().max(10).meta({ description: 'max length = 10' }).exactOptional(),
    PhoneCountryCode: z.string().max(20).meta({ description: 'max length = 20' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } })

export type Phone = z.infer<typeof PhoneSchema>

export const AccountTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'See Account Types' })

export type AccountType = z.infer<typeof AccountTypeSchema>

export const CurrencyCodeSchema = z
  .enum([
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
  ])
  .meta({ description: '3 letter alpha code for the currency – see list of currency codes' })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const ValidationErrorSchema = z
  .object({ Message: z.string().meta({ description: 'Validation error message' }).exactOptional() })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const AccountSchema = z
  .object({
    Code: z
      .string()
      .meta({
        description:
          'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
        examples: [4400],
      })
      .exactOptional(),
    Name: z
      .string()
      .max(150)
      .meta({ description: 'Name of account (max length = 150)', examples: ['Food Sales'] })
      .exactOptional(),
    AccountID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    Type: AccountTypeSchema.exactOptional(),
    BankAccountNumber: z
      .string()
      .meta({ description: 'For bank accounts only (Account Type BANK)' })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
      .meta({
        description:
          'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({
        description:
          'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
      })
      .exactOptional(),
    BankAccountType: z
      .enum(['BANK', 'CREDITCARD', 'PAYPAL', 'NONE', ''])
      .meta({ description: 'For bank accounts only. See Bank Account types' })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type from taxRates' }).exactOptional(),
    EnablePaymentsToAccount: z
      .boolean()
      .meta({ description: 'Boolean – describes whether account can have payments applied to it' })
      .exactOptional(),
    ShowInExpenseClaims: z
      .boolean()
      .meta({
        description:
          'Boolean – describes whether account code is available for use with expense claims',
      })
      .exactOptional(),
    Class: z
      .enum(['ASSET', 'EQUITY', 'EXPENSE', 'LIABILITY', 'REVENUE'])
      .meta({ description: 'See Account Class Types', readOnly: true })
      .exactOptional(),
    SystemAccount: z
      .enum([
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
      ])
      .meta({
        description:
          'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
        readOnly: true,
      })
      .exactOptional(),
    ReportingCode: z.string().meta({ description: 'Shown if set' }).exactOptional(),
    ReportingCodeName: z
      .string()
      .meta({ description: 'Shown if set', readOnly: true })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if an account has an attachment (read only)',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    CreatedDateUTC: z
      .string()
      .meta({
        description:
          'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    AddToWatchlist: z
      .boolean()
      .meta({
        description:
          'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/accounts/' } })

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z.object({ Accounts: z.array(AccountSchema).exactOptional() })

export type Accounts = z.infer<typeof AccountsSchema>

export const AttachmentSchema = z
  .object({
    AttachmentID: z
      .uuid()
      .meta({
        description: 'Unique ID for the file',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    FileName: z
      .string()
      .meta({ description: 'Name of the file', examples: ['xero-dev.jpg'] })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description: 'URL to the file on xero.com',
        examples: [
          'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
        ],
      })
      .exactOptional(),
    MimeType: z
      .string()
      .meta({ description: 'Type of file', examples: ['image/jpg'] })
      .exactOptional(),
    ContentLength: z.int().meta({ description: 'Length of the file content' }).exactOptional(),
    IncludeOnline: z
      .boolean()
      .meta({ description: 'Include the file with the online invoice' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/attachments/' } })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentsSchema = z.object({
  Attachments: z.array(AttachmentSchema).exactOptional(),
})

export type Attachments = z.infer<typeof AttachmentsSchema>

export const PaginationSchema = z.object({
  page: z.int().exactOptional(),
  pageSize: z.int().exactOptional(),
  pageCount: z.int().exactOptional(),
  itemCount: z.int().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const ContactPersonSchema = z
  .object({
    FirstName: z.string().meta({ description: 'First name of person' }).exactOptional(),
    LastName: z.string().meta({ description: 'Last name of person' }).exactOptional(),
    EmailAddress: z.string().meta({ description: 'Email address of person' }).exactOptional(),
    IncludeInEmails: z
      .boolean()
      .meta({
        description:
          'boolean to indicate whether contact should be included on emails with invoices etc.',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } })

export type ContactPerson = z.infer<typeof ContactPersonSchema>

export const SalesTrackingCategorySchema = z
  .object({
    TrackingCategoryName: z
      .string()
      .meta({ description: 'The default sales tracking category name for contacts' })
      .exactOptional(),
    TrackingOptionName: z
      .string()
      .meta({ description: 'The default purchase tracking category name for contacts' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  })

export type SalesTrackingCategory = z.infer<typeof SalesTrackingCategorySchema>

export const PaymentTermTypeSchema = z.enum([
  'DAYSAFTERBILLDATE',
  'DAYSAFTERBILLMONTH',
  'OFCURRENTMONTH',
  'OFFOLLOWINGMONTH',
])

export type PaymentTermType = z.infer<typeof PaymentTermTypeSchema>

export const BillSchema = z
  .object({
    Day: z.int().meta({ description: 'Day of Month (0-31)' }).exactOptional(),
    Type: PaymentTermTypeSchema.exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } })

export type Bill = z.infer<typeof BillSchema>

export const PaymentTermSchema = z
  .object({ Bills: BillSchema.exactOptional(), Sales: BillSchema.exactOptional() })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } })

export type PaymentTerm = z.infer<typeof PaymentTermSchema>

export const BrandingThemeSchema = z
  .object({
    BrandingThemeID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of branding theme' }).exactOptional(),
    LogoUrl: z
      .string()
      .meta({
        description: 'The location of the image file used as the logo on this branding theme',
      })
      .exactOptional(),
    Type: z.literal('INVOICE').meta({ description: 'Always INVOICE' }).exactOptional(),
    SortOrder: z
      .int()
      .meta({
        description:
          'Integer – ranked order of branding theme. The default branding theme has a value of 0',
      })
      .exactOptional(),
    CreatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of creation date of branding theme',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' } })

export type BrandingTheme = z.infer<typeof BrandingThemeSchema>

export const BatchPaymentDetailsSchema = z
  .object({
    BankAccountNumber: z
      .string()
      .meta({
        description: 'Bank account number for use with Batch Payments',
        examples: ['123-456-1111111'],
      })
      .exactOptional(),
    BankAccountName: z
      .string()
      .meta({ description: 'Name of bank for use with Batch Payments', examples: ['ACME Bank'] })
      .exactOptional(),
    Details: z
      .string()
      .meta({
        description:
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
        examples: ['Hello World'],
      })
      .exactOptional(),
    Code: z
      .string()
      .max(12)
      .meta({
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        examples: ['ABC'],
      })
      .exactOptional(),
    Reference: z
      .string()
      .max(12)
      .meta({
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        examples: ['Foobar'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Bank details for use on a batch payment stored with each contact',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/Contact/' },
  })

export type BatchPaymentDetails = z.infer<typeof BatchPaymentDetailsSchema>

export const AccountsReceivableSchema = z.object({
  Outstanding: z.number().exactOptional(),
  Overdue: z.number().exactOptional(),
})

export type AccountsReceivable = z.infer<typeof AccountsReceivableSchema>

export const AccountsPayableSchema = z.object({
  Outstanding: z.number().exactOptional(),
  Overdue: z.number().exactOptional(),
})

export type AccountsPayable = z.infer<typeof AccountsPayableSchema>

export const BalancesSchema = z
  .object({
    AccountsReceivable: AccountsReceivableSchema.exactOptional(),
    AccountsPayable: AccountsPayableSchema.exactOptional(),
  })
  .meta({
    description:
      'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
  })

export type Balances = z.infer<typeof BalancesSchema>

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
  ContactPersons?: z.infer<typeof ContactPersonSchema>[]
  BankAccountDetails?: string
  TaxNumber?: string
  TaxNumberType?: 'SSN' | 'EIN' | 'ITIN' | 'ATIN'
  AccountsReceivableTaxType?: string
  AccountsPayableTaxType?: string
  Addresses?: z.infer<typeof AddressSchema>[]
  Phones?: z.infer<typeof PhoneSchema>[]
  IsSupplier?: boolean
  IsCustomer?: boolean
  SalesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'
  PurchasesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'
  DefaultCurrency?: z.infer<typeof CurrencyCodeSchema>
  XeroNetworkKey?: string
  SalesDefaultAccountCode?: string
  PurchasesDefaultAccountCode?: string
  SalesTrackingCategories?: z.infer<typeof SalesTrackingCategorySchema>[]
  PurchasesTrackingCategories?: z.infer<typeof SalesTrackingCategorySchema>[]
  TrackingCategoryName?: string
  TrackingCategoryOption?: string
  PaymentTerms?: z.infer<typeof PaymentTermSchema>
  UpdatedDateUTC?: string
  ContactGroups?: z.infer<typeof ContactGroupSchema>[]
  Website?: string
  BrandingTheme?: z.infer<typeof BrandingThemeSchema>
  BatchPayments?: z.infer<typeof BatchPaymentDetailsSchema>
  Discount?: number
  Balances?: z.infer<typeof BalancesSchema>
  Attachments?: z.infer<typeof AttachmentSchema>[]
  HasAttachments?: boolean
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
  HasValidationErrors?: boolean
  StatusAttributeString?: string
}

export const ContactSchema: z.ZodType<ContactType> = z
  .object({
    ContactID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    MergedToContactID: z
      .uuid()
      .meta({
        description:
          'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
      })
      .exactOptional(),
    ContactNumber: z
      .string()
      .max(50)
      .meta({
        description:
          'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
      })
      .exactOptional(),
    AccountNumber: z
      .string()
      .max(50)
      .meta({
        description:
          'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
      })
      .exactOptional(),
    ContactStatus: z
      .enum(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST'])
      .meta({ description: 'Current status of a contact – see contact status types' })
      .exactOptional(),
    Name: z
      .string()
      .max(255)
      .meta({ description: 'Full name of contact/organisation (max length = 255)' })
      .exactOptional(),
    FirstName: z
      .string()
      .max(255)
      .meta({ description: 'First name of contact person (max length = 255)' })
      .exactOptional(),
    LastName: z
      .string()
      .max(255)
      .meta({ description: 'Last name of contact person (max length = 255)' })
      .exactOptional(),
    CompanyNumber: z
      .string()
      .max(50)
      .meta({ description: 'Company registration number (max length = 50)' })
      .exactOptional(),
    EmailAddress: z
      .string()
      .max(255)
      .meta({
        description: 'Email address of contact person (umlauts not supported) (max length  = 255)',
      })
      .exactOptional(),
    ContactPersons: z
      .array(ContactPersonSchema)
      .meta({ description: 'See contact persons' })
      .exactOptional(),
    BankAccountDetails: z
      .string()
      .meta({ description: 'Bank account number of contact' })
      .exactOptional(),
    TaxNumber: z
      .string()
      .max(50)
      .meta({
        description:
          'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
      })
      .exactOptional(),
    TaxNumberType: z
      .enum(['SSN', 'EIN', 'ITIN', 'ATIN'])
      .meta({
        description:
          'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
      })
      .exactOptional(),
    AccountsReceivableTaxType: z
      .string()
      .meta({ description: 'The tax type from TaxRates' })
      .exactOptional(),
    AccountsPayableTaxType: z
      .string()
      .meta({ description: 'The tax type from TaxRates' })
      .exactOptional(),
    Addresses: z
      .array(AddressSchema)
      .meta({ description: 'Store certain address types for a contact – see address types' })
      .exactOptional(),
    Phones: z
      .array(PhoneSchema)
      .meta({ description: 'Store certain phone types for a contact – see phone types' })
      .exactOptional(),
    IsSupplier: z
      .boolean()
      .meta({
        description:
          'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
      })
      .exactOptional(),
    IsCustomer: z
      .boolean()
      .meta({
        description:
          'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
      })
      .exactOptional(),
    SalesDefaultLineAmountType: z
      .enum(['INCLUSIVE', 'EXCLUSIVE', 'NONE'])
      .meta({
        description:
          'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
      })
      .exactOptional(),
    PurchasesDefaultLineAmountType: z
      .enum(['INCLUSIVE', 'EXCLUSIVE', 'NONE'])
      .meta({
        description:
          'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
      })
      .exactOptional(),
    DefaultCurrency: CurrencyCodeSchema.exactOptional(),
    XeroNetworkKey: z
      .string()
      .meta({ description: 'Store XeroNetworkKey for contacts.' })
      .exactOptional(),
    SalesDefaultAccountCode: z
      .string()
      .meta({ description: 'The default sales account code for contacts' })
      .exactOptional(),
    PurchasesDefaultAccountCode: z
      .string()
      .meta({ description: 'The default purchases account code for contacts' })
      .exactOptional(),
    SalesTrackingCategories: z
      .array(SalesTrackingCategorySchema)
      .meta({ description: 'The default sales tracking categories for contacts' })
      .exactOptional(),
    PurchasesTrackingCategories: z
      .array(SalesTrackingCategorySchema)
      .meta({ description: 'The default purchases tracking categories for contacts' })
      .exactOptional(),
    TrackingCategoryName: z
      .string()
      .meta({
        description:
          'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
      })
      .exactOptional(),
    TrackingCategoryOption: z
      .string()
      .meta({
        description:
          'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
      })
      .exactOptional(),
    PaymentTerms: PaymentTermSchema.exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to contact',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    ContactGroups: z
      .array(z.lazy(() => ContactGroupSchema))
      .meta({ description: 'Displays which contact groups a contact is included in' })
      .exactOptional(),
    Website: z
      .string()
      .meta({ description: 'Website address for contact (read only)', readOnly: true })
      .exactOptional(),
    BrandingTheme: BrandingThemeSchema.exactOptional(),
    BatchPayments: BatchPaymentDetailsSchema.exactOptional(),
    Discount: z
      .number()
      .meta({
        description: 'The default discount rate for the contact (read only)',
        readOnly: true,
      })
      .exactOptional(),
    Balances: BalancesSchema.exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a contact has an attachment',
        examples: ['false'],
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays validation errors returned from the API' })
      .exactOptional(),
    HasValidationErrors: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a contact has an validation errors',
        examples: ['false'],
      })
      .exactOptional(),
    StatusAttributeString: z.string().meta({ description: 'Status of object' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } })

export type Contact = z.infer<typeof ContactSchema>

type ContactGroupType = {
  Name?: string
  Status?: 'ACTIVE' | 'DELETED'
  ContactGroupID?: string
  Contacts?: z.infer<typeof ContactSchema>[]
}

export const ContactGroupSchema: z.ZodType<ContactGroupType> = z
  .object({
    Name: z
      .string()
      .meta({
        description: 'The Name of the contact group. Required when creating a new contact  group',
      })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'DELETED'])
      .meta({
        description:
          'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
      })
      .exactOptional(),
    ContactGroupID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      })
      .exactOptional(),
    Contacts: z
      .array(z.lazy(() => ContactSchema))
      .meta({
        description:
          'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' } })

export type ContactGroup = z.infer<typeof ContactGroupSchema>

export const LineItemItemSchema = z.object({
  Code: z
    .string()
    .max(30)
    .meta({ description: 'User defined item code (max length = 30)' })
    .exactOptional(),
  Name: z
    .string()
    .max(50)
    .meta({ description: 'The name of the item (max length = 50)' })
    .exactOptional(),
  ItemID: z.uuid().meta({ description: 'The Xero identifier for an Item' }).exactOptional(),
})

export type LineItemItem = z.infer<typeof LineItemItemSchema>

export const LineItemTrackingSchema = z
  .object({
    TrackingCategoryID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for a tracking category',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    TrackingOptionID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for a tracking category option',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    Name: z
      .string()
      .max(100)
      .meta({ description: 'The name of the tracking category', examples: ['Region'] })
      .exactOptional(),
    Option: z
      .string()
      .meta({ description: 'See Tracking Options', examples: ['North'] })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' } })

export type LineItemTracking = z.infer<typeof LineItemTrackingSchema>

export const TaxBreakdownComponentSchema = z.object({
  TaxComponentId: z
    .uuid()
    .meta({ description: 'The unique ID number of this component' })
    .exactOptional(),
  Type: z
    .enum([
      'SYSGST/USCOUNTRY',
      'SYSGST/USSTATE',
      'SYSGST/USCOUNTY',
      'SYSGST/USCITY',
      'SYSGST/USSPECIAL',
    ])
    .meta({ description: 'The type of the jurisdiction' })
    .exactOptional(),
  Name: z.string().meta({ description: 'The name of the jurisdiction' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'The percentage of the tax' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'The amount of the tax' }).exactOptional(),
  TaxableAmount: z.number().meta({ description: 'The amount that is taxable' }).exactOptional(),
  NonTaxableAmount: z
    .number()
    .meta({ description: 'The amount that is not taxable' })
    .exactOptional(),
  ExemptAmount: z.number().meta({ description: 'The amount that is exempt' }).exactOptional(),
  StateAssignedNo: z
    .string()
    .meta({ description: 'The state assigned number of the jurisdiction' })
    .exactOptional(),
  JurisdictionRegion: z
    .string()
    .meta({ description: 'Name identifying the region within the country' })
    .exactOptional(),
})

export type TaxBreakdownComponent = z.infer<typeof TaxBreakdownComponentSchema>

export const LineItemSchema = z
  .object({
    LineItemID: z
      .uuid()
      .meta({
        description: 'LineItem unique ID',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    Description: z
      .string()
      .meta({
        description:
          'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
      })
      .exactOptional(),
    Quantity: z.number().meta({ description: 'LineItem Quantity' }).exactOptional(),
    UnitAmount: z.number().meta({ description: 'LineItem Unit Amount' }).exactOptional(),
    ItemCode: z.string().meta({ description: 'See Items' }).exactOptional(),
    AccountCode: z.string().meta({ description: 'See Accounts' }).exactOptional(),
    AccountID: z
      .uuid()
      .meta({
        description: 'The associated account ID related to this line item',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type from TaxRates' }).exactOptional(),
    TaxAmount: z
      .number()
      .meta({
        description:
          'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
      })
      .exactOptional(),
    Item: LineItemItemSchema.exactOptional(),
    LineAmount: z
      .number()
      .meta({
        description:
          'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
      })
      .exactOptional(),
    Tracking: z
      .array(LineItemTrackingSchema)
      .meta({
        description:
          'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
      })
      .exactOptional(),
    DiscountRate: z
      .number()
      .meta({
        description:
          'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
      })
      .exactOptional(),
    DiscountAmount: z
      .number()
      .meta({
        description:
          'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
      })
      .exactOptional(),
    RepeatingInvoiceID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for a Repeating Invoice',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    Taxability: z
      .enum(['TAXABLE', 'NON_TAXABLE', 'EXEMPT', 'PART_TAXABLE', 'NOT_APPLICABLE'])
      .meta({ description: 'The type of taxability' })
      .exactOptional(),
    SalesTaxCodeId: z
      .number()
      .meta({ description: 'The ID of the sales tax code' })
      .exactOptional(),
    TaxBreakdown: z
      .array(TaxBreakdownComponentSchema)
      .meta({ description: 'An array of tax components defined for this line item' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' } })

export type LineItem = z.infer<typeof LineItemSchema>

export const LineAmountTypesSchema = z
  .enum(['Exclusive', 'Inclusive', 'NoTax'])
  .meta({
    description:
      'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  })

export type LineAmountTypes = z.infer<typeof LineAmountTypesSchema>

export const BankTransactionSchema = z
  .object({
    Type: z
      .enum([
        'RECEIVE',
        'RECEIVE-OVERPAYMENT',
        'RECEIVE-PREPAYMENT',
        'SPEND',
        'SPEND-OVERPAYMENT',
        'SPEND-PREPAYMENT',
        'RECEIVE-TRANSFER',
        'SPEND-TRANSFER',
      ])
      .meta({ description: 'See Bank Transaction Types' }),
    Contact: ContactSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).meta({ description: 'See LineItems' }),
    BankAccount: AccountSchema,
    IsReconciled: z
      .boolean()
      .meta({ description: 'Boolean to show if transaction is reconciled' })
      .exactOptional(),
    Date: z.string().meta({ description: 'Date of transaction – YYYY-MM-DD' }).exactOptional(),
    Reference: z
      .string()
      .meta({
        description:
          'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
      })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({ description: 'URL link to a source document – shown as “Go to App Name”' })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'DELETED', 'VOIDED'])
      .meta({ description: 'See Bank Transaction Status Codes' })
      .exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'Total of bank transaction excluding taxes' })
      .exactOptional(),
    TotalTax: z.number().meta({ description: 'Total tax on bank transaction' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'Total of bank transaction tax inclusive' })
      .exactOptional(),
    BankTransactionID: z
      .uuid()
      .meta({
        description: 'Xero generated unique identifier for bank transaction',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    PrepaymentID: z
      .uuid()
      .meta({
        description:
          'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
        examples: ['00000000-0000-0000-0000-000000000000'],
        readOnly: true,
      })
      .exactOptional(),
    OverpaymentID: z
      .uuid()
      .meta({
        description:
          'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
        examples: ['00000000-0000-0000-0000-000000000000'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate if a bank transaction has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/banktransactions/' } })

export type BankTransaction = z.infer<typeof BankTransactionSchema>

export const BankTransactionsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  BankTransactions: z.array(BankTransactionSchema).exactOptional(),
})

export type BankTransactions = z.infer<typeof BankTransactionsSchema>

export const TrackingReferenceSchema = z
  .object({
    TrackingCategoryID: z
      .uuid()
      .meta({ description: 'The Xero identifier for a tracking category' }),
    TrackingOptionID: z
      .uuid()
      .meta({ description: 'The Xero identifier for a tracking category option' }),
    Name: z
      .string()
      .max(100)
      .meta({ description: 'The name of the tracking category', readOnly: true })
      .exactOptional(),
    Option: z
      .string()
      .meta({ description: 'See Tracking Options', readOnly: true })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  })

export type TrackingReference = z.infer<typeof TrackingReferenceSchema>

export const BankTransferSchema = z
  .object({
    FromBankAccount: AccountSchema,
    ToBankAccount: AccountSchema,
    Amount: z.number().meta({ description: 'amount of the transaction' }),
    Date: z.string().meta({ description: 'The date of the Transfer YYYY-MM-DD' }).exactOptional(),
    BankTransferID: z
      .uuid()
      .meta({ description: 'The identifier of the Bank Transfer', readOnly: true })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({ description: 'The currency rate', readOnly: true })
      .exactOptional(),
    FromBankTransactionID: z
      .uuid()
      .meta({ description: 'The Bank Transaction ID for the source account', readOnly: true })
      .exactOptional(),
    ToBankTransactionID: z
      .uuid()
      .meta({ description: 'The Bank Transaction ID for the destination account', readOnly: true })
      .exactOptional(),
    FromIsReconciled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The Bank Transaction boolean to show if it is reconciled for the source account',
        examples: ['false'],
      })
      .exactOptional(),
    ToIsReconciled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'The Bank Transaction boolean to show if it is reconciled for the destination account',
        examples: ['false'],
      })
      .exactOptional(),
    Reference: z.string().meta({ description: 'Reference for the transactions.' }).exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate if a Bank Transfer has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    CreatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of creation date of bank transfer',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'DELETED'])
      .meta({
        description:
          'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
        readOnly: true,
      })
      .exactOptional(),
    FromTracking: z
      .array(TrackingReferenceSchema)
      .meta({
        description:
          'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      })
      .exactOptional(),
    ToTracking: z
      .array(TrackingReferenceSchema)
      .meta({
        description:
          'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } })

export type BankTransfer = z.infer<typeof BankTransferSchema>

export const BankTransfersSchema = z.object({
  BankTransfers: z.array(BankTransferSchema).exactOptional(),
})

export type BankTransfers = z.infer<typeof BankTransfersSchema>

export const BankTransferDeleteSchema = z
  .object({
    BankTransferID: z.uuid().meta({ description: 'The Xero identifier for a bank transfer' }),
    Status: z.string().default('DELETED').meta({ description: 'The status of the bank transfer.' }),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } })

export type BankTransferDelete = z.infer<typeof BankTransferDeleteSchema>

export const BankTransferDeleteByUrlParamSchema = z
  .object({
    Status: z.string().default('DELETED').meta({ description: 'The status of the bank transfer.' }),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } })

export type BankTransferDeleteByUrlParam = z.infer<typeof BankTransferDeleteByUrlParamSchema>

export const BankTransfersDeleteSchema = z.object({
  BankTransfers: z.array(BankTransferDeleteSchema).exactOptional(),
})

export type BankTransfersDelete = z.infer<typeof BankTransfersDeleteSchema>

export const InvoiceAddressSchema = z.object({
  InvoiceAddressType: z
    .enum(['FROM', 'TO'])
    .meta({
      description: 'Indicates whether the address is defined as origin (FROM) or destination (TO)',
    })
    .exactOptional(),
  AddressLine1: z
    .string()
    .meta({ description: 'First line of a physical address' })
    .exactOptional(),
  AddressLine2: z
    .string()
    .meta({ description: 'Second line of a physical address' })
    .exactOptional(),
  AddressLine3: z
    .string()
    .meta({ description: 'Third line of a physical address' })
    .exactOptional(),
  AddressLine4: z
    .string()
    .meta({ description: 'Fourth line of a physical address' })
    .exactOptional(),
  City: z.string().meta({ description: 'City of a physical address' }).exactOptional(),
  Region: z.string().meta({ description: 'Region or state of a physical address' }).exactOptional(),
  PostalCode: z.string().meta({ description: 'Postal code of a physical address' }).exactOptional(),
  Country: z.string().meta({ description: 'Country of a physical address' }).exactOptional(),
})

export type InvoiceAddress = z.infer<typeof InvoiceAddressSchema>

type BatchPaymentType = {
  Account?: z.infer<typeof AccountSchema>
  Reference?: string
  Particulars?: string
  Code?: string
  Details?: string
  Narrative?: string
  BatchPaymentID?: string
  DateString?: string
  Date?: string
  Amount?: number
  Payments?: z.infer<typeof PaymentSchema>[]
  Type?: 'PAYBATCH' | 'RECBATCH'
  Status?: 'AUTHORISED' | 'DELETED'
  TotalAmount?: number
  UpdatedDateUTC?: string
  IsReconciled?: boolean
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
}

export const BatchPaymentSchema: z.ZodType<BatchPaymentType> = z
  .object({
    Account: AccountSchema.exactOptional(),
    Reference: z
      .string()
      .max(255)
      .meta({
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      })
      .exactOptional(),
    Particulars: z
      .string()
      .max(12)
      .meta({
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      })
      .exactOptional(),
    Code: z
      .string()
      .max(12)
      .meta({
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      })
      .exactOptional(),
    Details: z
      .string()
      .meta({
        description:
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
      })
      .exactOptional(),
    Narrative: z
      .string()
      .max(18)
      .meta({ description: '(UK Only) Only shows on the statement line in Xero. Max length =18' })
      .exactOptional(),
    BatchPaymentID: z
      .uuid()
      .meta({
        description: 'The Xero generated unique identifier for the bank transaction (read-only)',
        readOnly: true,
      })
      .exactOptional(),
    DateString: z
      .string()
      .meta({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' })
      .exactOptional(),
    Date: z
      .string()
      .meta({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' })
      .exactOptional(),
    Amount: z
      .number()
      .meta({
        description:
          'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
      })
      .exactOptional(),
    Payments: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: 'An array of payments' })
      .exactOptional(),
    Type: z
      .enum(['PAYBATCH', 'RECBATCH'])
      .meta({
        description:
          'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
        readOnly: true,
      })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'DELETED'])
      .meta({
        description:
          'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
        readOnly: true,
      })
      .exactOptional(),
    TotalAmount: z
      .number()
      .meta({
        description: 'The total of the payments that make up the batch (read-only)',
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the payment',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    IsReconciled: z
      .boolean()
      .meta({
        description: 'Booelan that tells you if the batch payment has been reconciled (read-only)',
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } })

export type BatchPayment = z.infer<typeof BatchPaymentSchema>

type PaymentType = {
  Invoice?: z.infer<typeof InvoiceSchema>
  CreditNote?: z.infer<typeof CreditNoteSchema>
  Prepayment?: z.infer<typeof PrepaymentSchema>
  Overpayment?: z.infer<typeof OverpaymentSchema>
  InvoiceNumber?: string
  CreditNoteNumber?: string
  BatchPayment?: z.infer<typeof BatchPaymentSchema>
  Account?: z.infer<typeof AccountSchema>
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
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
  Warnings?: z.infer<typeof ValidationErrorSchema>[]
}

export const PaymentSchema: z.ZodType<PaymentType> = z
  .object({
    Invoice: z.lazy(() => InvoiceSchema).exactOptional(),
    CreditNote: z.lazy(() => CreditNoteSchema).exactOptional(),
    Prepayment: z.lazy(() => PrepaymentSchema).exactOptional(),
    Overpayment: z.lazy(() => OverpaymentSchema).exactOptional(),
    InvoiceNumber: z
      .string()
      .meta({
        description: 'Number of invoice or credit note you are applying payment to e.g.INV-4003',
      })
      .exactOptional(),
    CreditNoteNumber: z
      .string()
      .meta({
        description: 'Number of invoice or credit note you are applying payment to e.g. INV-4003',
      })
      .exactOptional(),
    BatchPayment: z.lazy(() => BatchPaymentSchema).exactOptional(),
    Account: AccountSchema.exactOptional(),
    Code: z
      .string()
      .meta({
        description:
          'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
      })
      .exactOptional(),
    Date: z
      .string()
      .meta({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
      })
      .exactOptional(),
    Amount: z
      .number()
      .meta({
        description:
          'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
      })
      .exactOptional(),
    BankAmount: z
      .number()
      .meta({ description: 'The amount of the payment in the currency of the bank account.' })
      .exactOptional(),
    Reference: z
      .string()
      .meta({ description: 'An optional description for the payment e.g. Direct Debit' })
      .exactOptional(),
    IsReconciled: z
      .boolean()
      .meta({
        description:
          'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
      })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'DELETED'])
      .meta({ description: 'The status of the payment.' })
      .exactOptional(),
    PaymentType: z
      .enum([
        'ACCRECPAYMENT',
        'ACCPAYPAYMENT',
        'ARCREDITPAYMENT',
        'APCREDITPAYMENT',
        'AROVERPAYMENTPAYMENT',
        'ARPREPAYMENTPAYMENT',
        'APPREPAYMENTPAYMENT',
        'APOVERPAYMENTPAYMENT',
      ])
      .meta({ description: 'See Payment Types.', readOnly: true })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the payment',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTCString: z
      .string()
      .meta({
        description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
        examples: ['2019-11-14T18:10:38Z'],
        readOnly: true,
      })
      .exactOptional(),
    PaymentID: z
      .uuid()
      .meta({
        description: 'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    BatchPaymentID: z
      .uuid()
      .meta({
        description: 'Present if the payment was created as part of a batch.',
        examples: ['00000000-0000-0000-0000-000000000000'],
      })
      .exactOptional(),
    BankAccountNumber: z
      .string()
      .meta({ description: 'The suppliers bank account number the payment is being made to' })
      .exactOptional(),
    Particulars: z
      .string()
      .meta({ description: 'The suppliers bank account number the payment is being made to' })
      .exactOptional(),
    Details: z
      .string()
      .meta({ description: "The information to appear on the supplier's bank account" })
      .exactOptional(),
    HasAccount: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a contact has an validation errors',
        examples: ['false'],
      })
      .exactOptional(),
    HasValidationErrors: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a contact has an validation errors',
        examples: ['false'],
      })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } })

export type Payment = z.infer<typeof PaymentSchema>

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
  Contact?: z.infer<typeof ContactSchema>
  LineItems?: z.infer<typeof LineItemSchema>[]
  Date?: string
  DueDate?: string
  LineAmountTypes?: z.infer<typeof LineAmountTypesSchema>
  InvoiceNumber?: string
  Reference?: string
  BrandingThemeID?: string
  Url?: string
  CurrencyCode?: z.infer<typeof CurrencyCodeSchema>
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
  Payments?: z.infer<typeof PaymentSchema>[]
  Prepayments?: z.infer<typeof PrepaymentSchema>[]
  Overpayments?: z.infer<typeof OverpaymentSchema>[]
  AmountDue?: number
  AmountPaid?: number
  FullyPaidOnDate?: string
  AmountCredited?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CreditNotes?: z.infer<typeof CreditNoteSchema>[]
  Attachments?: z.infer<typeof AttachmentSchema>[]
  HasErrors?: boolean
  StatusAttributeString?: string
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
  Warnings?: z.infer<typeof ValidationErrorSchema>[]
  InvoiceAddresses?: z.infer<typeof InvoiceAddressSchema>[]
}

export const InvoiceSchema: z.ZodType<InvoiceType> = z
  .object({
    Type: z
      .enum([
        'ACCPAY',
        'ACCPAYCREDIT',
        'APOVERPAYMENT',
        'APPREPAYMENT',
        'ACCREC',
        'ACCRECCREDIT',
        'AROVERPAYMENT',
        'ARPREPAYMENT',
      ])
      .meta({ description: 'See Invoice Types' })
      .exactOptional(),
    Contact: ContactSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).meta({ description: 'See LineItems' }).exactOptional(),
    Date: z
      .string()
      .meta({
        description:
          'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
      })
      .exactOptional(),
    DueDate: z.string().meta({ description: 'Date invoice is due – YYYY-MM-DD' }).exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    InvoiceNumber: z
      .string()
      .max(255)
      .meta({
        description:
          'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      })
      .exactOptional(),
    Reference: z
      .string()
      .meta({ description: 'ACCREC only – additional reference number' })
      .exactOptional(),
    BrandingThemeID: z.uuid().meta({ description: 'See BrandingThemes' }).exactOptional(),
    Url: z
      .string()
      .meta({
        description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
      })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
      })
      .exactOptional(),
    Status: z
      .enum(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED'])
      .meta({ description: 'See Invoice Status Codes' })
      .exactOptional(),
    SentToContact: z
      .boolean()
      .meta({
        description:
          'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
      })
      .exactOptional(),
    ExpectedPaymentDate: z
      .string()
      .meta({ description: 'Shown on sales invoices (Accounts Receivable) when this has been set' })
      .exactOptional(),
    PlannedPaymentDate: z
      .string()
      .meta({ description: 'Shown on bills (Accounts Payable) when this has been set' })
      .exactOptional(),
    CISDeduction: z
      .number()
      .meta({ description: 'CIS deduction for UK contractors', readOnly: true })
      .exactOptional(),
    CISRate: z
      .number()
      .meta({ description: 'CIS Deduction rate for the organisation', readOnly: true })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({
        description:
          "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
      })
      .exactOptional(),
    TotalTax: z
      .number()
      .meta({
        description:
          "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
      })
      .exactOptional(),
    Total: z
      .number()
      .meta({
        description:
          "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
      })
      .exactOptional(),
    TotalDiscount: z
      .number()
      .meta({ description: 'Total of discounts applied on the invoice line items', readOnly: true })
      .exactOptional(),
    RoundingAmount: z
      .number()
      .meta({
        description:
          'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
      })
      .exactOptional(),
    EnteredTotal: z
      .number()
      .meta({
        description:
          'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
      })
      .exactOptional(),
    InvoiceID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for invoice' })
      .exactOptional(),
    RepeatingInvoiceID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for repeating invoices' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if an invoice has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    IsDiscounted: z
      .boolean()
      .meta({ description: 'boolean to indicate if an invoice has a discount', readOnly: true })
      .exactOptional(),
    Payments: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: 'See Payments', readOnly: true })
      .exactOptional(),
    Prepayments: z
      .array(z.lazy(() => PrepaymentSchema))
      .meta({ description: 'See Prepayments', readOnly: true })
      .exactOptional(),
    Overpayments: z
      .array(z.lazy(() => OverpaymentSchema))
      .meta({ description: 'See Overpayments', readOnly: true })
      .exactOptional(),
    AmountDue: z
      .number()
      .meta({ description: 'Amount remaining to be paid on invoice', readOnly: true })
      .exactOptional(),
    AmountPaid: z
      .number()
      .meta({ description: 'Sum of payments received for invoice', readOnly: true })
      .exactOptional(),
    FullyPaidOnDate: z
      .string()
      .meta({
        description: 'The date the invoice was fully paid. Only returned on fully paid invoices',
        readOnly: true,
      })
      .exactOptional(),
    AmountCredited: z
      .number()
      .meta({
        description: 'Sum of all credit notes, over-payments and pre-payments applied to invoice',
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the invoice',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTCString: z
      .string()
      .meta({
        description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
        examples: ['2019-11-14T18:10:38Z'],
        readOnly: true,
      })
      .exactOptional(),
    CreditNotes: z
      .array(z.lazy(() => CreditNoteSchema))
      .meta({
        description: 'Details of credit notes that have been applied to an invoice',
        readOnly: true,
      })
      .exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
    HasErrors: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a invoice has an validation errors',
        examples: ['false'],
      })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
    InvoiceAddresses: z
      .array(InvoiceAddressSchema)
      .meta({ description: 'An array of addresses used to auto calculate sales tax' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } })

export type Invoice = z.infer<typeof InvoiceSchema>

type PrepaymentType = {
  Type?: 'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'
  Contact?: z.infer<typeof ContactSchema>
  Date?: string
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: z.infer<typeof LineAmountTypesSchema>
  LineItems?: z.infer<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  Reference?: string
  InvoiceNumber?: string
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: z.infer<typeof CurrencyCodeSchema>
  PrepaymentID?: string
  BrandingThemeID?: string
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: z.infer<typeof AllocationSchema>[]
  Payments?: z.infer<typeof PaymentSchema>[]
  AppliedAmount?: number
  HasAttachments?: boolean
  Attachments?: z.infer<typeof AttachmentSchema>[]
}

export const PrepaymentSchema: z.ZodType<PrepaymentType> = z
  .object({
    Type: z
      .enum(['RECEIVE-PREPAYMENT', 'SPEND-PREPAYMENT', 'ARPREPAYMENT', 'APPREPAYMENT'])
      .meta({ description: 'See Prepayment Types' })
      .exactOptional(),
    Contact: ContactSchema.exactOptional(),
    Date: z
      .string()
      .meta({ description: 'The date the prepayment is created YYYY-MM-DD' })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'PAID', 'VOIDED'])
      .meta({ description: 'See Prepayment Status Codes' })
      .exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    LineItems: z
      .array(LineItemSchema)
      .meta({ description: 'See Prepayment Line Items' })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'The subtotal of the prepayment excluding taxes' })
      .exactOptional(),
    TotalTax: z.number().meta({ description: 'The total tax on the prepayment' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'The total of the prepayment(subtotal + total tax)' })
      .exactOptional(),
    Reference: z
      .string()
      .meta({
        description: "Returns Invoice number field. Reference field isn't available.",
        readOnly: true,
      })
      .exactOptional(),
    InvoiceNumber: z
      .string()
      .meta({
        description: 'Returns Invoice number for prepayment receive document only.',
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the prepayment',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTCString: z
      .string()
      .meta({
        description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
        examples: ['2019-11-14T18:10:38Z'],
        readOnly: true,
      })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    PrepaymentID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier' })
      .exactOptional(),
    BrandingThemeID: z
      .uuid()
      .meta({
        description:
          'The unique identifier of the branding template applied to a receive prepayment',
        readOnly: true,
      })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
      })
      .exactOptional(),
    RemainingCredit: z
      .number()
      .meta({ description: 'The remaining credit balance on the prepayment' })
      .exactOptional(),
    Allocations: z
      .array(z.lazy(() => AllocationSchema))
      .meta({ description: 'See Allocations' })
      .exactOptional(),
    Payments: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: 'See Payments' })
      .exactOptional(),
    AppliedAmount: z
      .number()
      .meta({ description: 'The amount of applied to an invoice', examples: [2] })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if a prepayment has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    Attachments: z.array(AttachmentSchema).meta({ description: 'See Attachments' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } })

export type Prepayment = z.infer<typeof PrepaymentSchema>

type AllocationType = {
  AllocationID?: string
  Invoice: z.infer<typeof InvoiceSchema>
  Overpayment?: z.infer<typeof OverpaymentSchema>
  Prepayment?: z.infer<typeof PrepaymentSchema>
  CreditNote?: z.infer<typeof CreditNoteSchema>
  Amount: number
  Date: string
  IsDeleted?: boolean
  StatusAttributeString?: string
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
}

export const AllocationSchema: z.ZodType<AllocationType> = z
  .object({
    AllocationID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier' })
      .exactOptional(),
    Invoice: z.lazy(() => InvoiceSchema),
    Overpayment: z.lazy(() => OverpaymentSchema).exactOptional(),
    Prepayment: z.lazy(() => PrepaymentSchema).exactOptional(),
    CreditNote: z.lazy(() => CreditNoteSchema).exactOptional(),
    Amount: z.number().meta({ description: 'the amount being applied to the invoice' }),
    Date: z.string().meta({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
    IsDeleted: z
      .boolean()
      .meta({
        description: 'A flag that returns true when the allocation is succesfully deleted',
        readOnly: true,
      })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } })

export type Allocation = z.infer<typeof AllocationSchema>

type OverpaymentType = {
  Type?: 'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'
  Contact?: z.infer<typeof ContactSchema>
  Date?: string
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: z.infer<typeof LineAmountTypesSchema>
  LineItems?: z.infer<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: z.infer<typeof CurrencyCodeSchema>
  OverpaymentID?: string
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: z.infer<typeof AllocationSchema>[]
  AppliedAmount?: number
  Payments?: z.infer<typeof PaymentSchema>[]
  HasAttachments?: boolean
  Reference?: string
  Attachments?: z.infer<typeof AttachmentSchema>[]
}

export const OverpaymentSchema: z.ZodType<OverpaymentType> = z
  .object({
    Type: z
      .enum(['RECEIVE-OVERPAYMENT', 'SPEND-OVERPAYMENT', 'AROVERPAYMENT'])
      .meta({ description: 'See Overpayment Types' })
      .exactOptional(),
    Contact: ContactSchema.exactOptional(),
    Date: z
      .string()
      .meta({ description: 'The date the overpayment is created YYYY-MM-DD' })
      .exactOptional(),
    Status: z
      .enum(['AUTHORISED', 'PAID', 'VOIDED'])
      .meta({ description: 'See Overpayment Status Codes' })
      .exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    LineItems: z
      .array(LineItemSchema)
      .meta({ description: 'See Overpayment Line Items' })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'The subtotal of the overpayment excluding taxes' })
      .exactOptional(),
    TotalTax: z.number().meta({ description: 'The total tax on the overpayment' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'The total of the overpayment (subtotal + total tax)' })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the overpayment',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTCString: z
      .string()
      .meta({
        description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
        examples: ['2019-11-14T18:10:38Z'],
        readOnly: true,
      })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    OverpaymentID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier' })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
      })
      .exactOptional(),
    RemainingCredit: z
      .number()
      .meta({ description: 'The remaining credit balance on the overpayment' })
      .exactOptional(),
    Allocations: z
      .array(z.lazy(() => AllocationSchema))
      .meta({ description: 'See Allocations' })
      .exactOptional(),
    AppliedAmount: z
      .number()
      .meta({ description: 'The amount of applied to an invoice', examples: [2] })
      .exactOptional(),
    Payments: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: 'See Payments' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if a overpayment has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    Reference: z
      .string()
      .meta({
        description: 'An optional description for Overpayment',
        examples: ['Ref for payment'],
      })
      .exactOptional(),
    Attachments: z.array(AttachmentSchema).meta({ description: 'See Attachments' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } })

export type Overpayment = z.infer<typeof OverpaymentSchema>

type CreditNoteType = {
  Type?: 'ACCPAYCREDIT' | 'ACCRECCREDIT'
  Contact?: z.infer<typeof ContactSchema>
  Date?: string
  DueDate?: string
  Status?: 'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'
  LineAmountTypes?: z.infer<typeof LineAmountTypesSchema>
  LineItems?: z.infer<typeof LineItemSchema>[]
  SubTotal?: number
  TotalTax?: number
  Total?: number
  CISDeduction?: number
  CISRate?: number
  UpdatedDateUTC?: string
  UpdatedDateUTCString?: string
  CurrencyCode?: z.infer<typeof CurrencyCodeSchema>
  FullyPaidOnDate?: string
  CreditNoteID?: string
  CreditNoteNumber?: string
  Reference?: string
  SentToContact?: boolean
  CurrencyRate?: number
  RemainingCredit?: number
  Allocations?: z.infer<typeof AllocationSchema>[]
  AppliedAmount?: number
  Payments?: z.infer<typeof PaymentSchema>[]
  BrandingThemeID?: string
  StatusAttributeString?: string
  HasAttachments?: boolean
  HasErrors?: boolean
  ValidationErrors?: z.infer<typeof ValidationErrorSchema>[]
  Warnings?: z.infer<typeof ValidationErrorSchema>[]
  InvoiceAddresses?: z.infer<typeof InvoiceAddressSchema>[]
}

export const CreditNoteSchema: z.ZodType<CreditNoteType> = z
  .object({
    Type: z
      .enum(['ACCPAYCREDIT', 'ACCRECCREDIT'])
      .meta({ description: 'See Credit Note Types' })
      .exactOptional(),
    Contact: ContactSchema.exactOptional(),
    Date: z
      .string()
      .meta({
        description:
          'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
      })
      .exactOptional(),
    DueDate: z.string().meta({ description: 'Date invoice is due – YYYY-MM-DD' }).exactOptional(),
    Status: z
      .enum(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED'])
      .meta({ description: 'See Credit Note Status Codes' })
      .exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    LineItems: z
      .array(LineItemSchema)
      .meta({ description: 'See Invoice Line Items' })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'The subtotal of the credit note excluding taxes' })
      .exactOptional(),
    TotalTax: z.number().meta({ description: 'The total tax on the credit note' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'The total of the Credit Note(subtotal + total tax)' })
      .exactOptional(),
    CISDeduction: z
      .number()
      .meta({ description: 'CIS deduction for UK contractors', readOnly: true })
      .exactOptional(),
    CISRate: z
      .number()
      .meta({ description: 'CIS Deduction rate for the organisation', readOnly: true })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to the credit note',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTCString: z
      .string()
      .meta({
        description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
        examples: ['2019-11-14T18:10:38Z'],
        readOnly: true,
      })
      .exactOptional(),
    CurrencyCode: CurrencyCodeSchema.meta({
      description: 'The specified currency code',
    }).exactOptional(),
    FullyPaidOnDate: z
      .string()
      .meta({ description: 'Date when credit note was fully paid(UTC format)' })
      .exactOptional(),
    CreditNoteID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier' })
      .exactOptional(),
    CreditNoteNumber: z
      .string()
      .meta({
        description:
          'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
      })
      .exactOptional(),
    Reference: z
      .string()
      .meta({ description: 'ACCRECCREDIT only – additional reference number' })
      .exactOptional(),
    SentToContact: z
      .boolean()
      .meta({
        description:
          'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
      })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
      })
      .exactOptional(),
    RemainingCredit: z
      .number()
      .meta({ description: 'The remaining credit balance on the Credit Note' })
      .exactOptional(),
    Allocations: z
      .array(z.lazy(() => AllocationSchema))
      .meta({ description: 'See Allocations' })
      .exactOptional(),
    AppliedAmount: z
      .number()
      .meta({ description: 'The amount of applied to an invoice', examples: [2] })
      .exactOptional(),
    Payments: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: 'See Payments' })
      .exactOptional(),
    BrandingThemeID: z.uuid().meta({ description: 'See BrandingThemes' }).exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if a credit note has an attachment',
        examples: ['false'],
      })
      .exactOptional(),
    HasErrors: z
      .boolean()
      .default(false)
      .meta({
        description: 'A boolean to indicate if a credit note has an validation errors',
        examples: ['false'],
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
    InvoiceAddresses: z
      .array(InvoiceAddressSchema)
      .meta({ description: 'An array of addresses used to auto calculate sales tax' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } })

export type CreditNote = z.infer<typeof CreditNoteSchema>

export const BatchPaymentsSchema = z.object({
  BatchPayments: z.array(BatchPaymentSchema).exactOptional(),
})

export type BatchPayments = z.infer<typeof BatchPaymentsSchema>

export const BatchPaymentDeleteSchema = z
  .object({
    BatchPaymentID: z
      .uuid()
      .meta({
        description: 'The Xero generated unique identifier for the bank transaction (read-only)',
      }),
    Status: z.string().default('DELETED').meta({ description: 'The status of the batch payment.' }),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  })

export type BatchPaymentDelete = z.infer<typeof BatchPaymentDeleteSchema>

export const BatchPaymentDeleteByUrlParamSchema = z
  .object({
    Status: z.string().default('DELETED').meta({ description: 'The status of the batch payment.' }),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  })

export type BatchPaymentDeleteByUrlParam = z.infer<typeof BatchPaymentDeleteByUrlParamSchema>

export const BrandingThemesSchema = z.object({
  BrandingThemes: z.array(BrandingThemeSchema).exactOptional(),
})

export type BrandingThemes = z.infer<typeof BrandingThemesSchema>

export const PaymentServiceSchema = z
  .object({
    PaymentServiceID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    PaymentServiceName: z.string().meta({ description: 'Name of payment service' }).exactOptional(),
    PaymentServiceUrl: z.string().meta({ description: 'The custom payment URL' }).exactOptional(),
    PayNowText: z
      .string()
      .meta({
        description:
          'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
      })
      .exactOptional(),
    PaymentServiceType: z
      .string()
      .meta({ description: 'This will always be CUSTOM for payment services created via the API.' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' } })

export type PaymentService = z.infer<typeof PaymentServiceSchema>

export const PaymentServicesSchema = z.object({
  PaymentServices: z.array(PaymentServiceSchema).exactOptional(),
})

export type PaymentServices = z.infer<typeof PaymentServicesSchema>

export const ContactsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Contacts: z.array(ContactSchema).exactOptional(),
})

export type Contacts = z.infer<typeof ContactsSchema>

export const BudgetBalanceSchema = z.object({
  Period: z
    .string()
    .meta({ description: 'Period the amount applies to (e.g. “2019-08”)' })
    .exactOptional(),
  Amount: z.number().meta({ description: 'LineItem Quantity' }).exactOptional(),
})

export type BudgetBalance = z.infer<typeof BudgetBalanceSchema>

export const BudgetLineSchema = z
  .object({
    AccountID: z.uuid().meta({ description: 'See Accounts' }).exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [90] })
      .exactOptional(),
    BudgetBalances: z.array(BudgetBalanceSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } })

export type BudgetLine = z.infer<typeof BudgetLineSchema>

export const TrackingOptionSchema = z
  .object({
    TrackingOptionID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
      })
      .exactOptional(),
    Name: z
      .string()
      .max(100)
      .meta({
        description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
      })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
      .meta({ description: 'The status of a tracking option' })
      .exactOptional(),
    TrackingCategoryID: z
      .uuid()
      .meta({
        description: 'Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  })

export type TrackingOption = z.infer<typeof TrackingOptionSchema>

export const TrackingCategorySchema = z
  .object({
    TrackingCategoryID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      })
      .exactOptional(),
    TrackingOptionID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
      })
      .exactOptional(),
    Name: z
      .string()
      .max(100)
      .meta({
        description: 'The name of the tracking category e.g. Department, Region (max length = 100)',
      })
      .exactOptional(),
    Option: z
      .string()
      .max(100)
      .meta({
        description: 'The option name of the tracking option e.g. East, West (max length = 100)',
      })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
      .meta({ description: 'The status of a tracking category' })
      .exactOptional(),
    Options: z
      .array(TrackingOptionSchema)
      .meta({ description: 'See Tracking Options' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  })

export type TrackingCategory = z.infer<typeof TrackingCategorySchema>

export const BudgetSchema = z
  .object({
    BudgetID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    CreatedIn: z
      .enum(['XERO_ANALYTICS', 'BUDGETS_MANAGER'])
      .meta({ description: 'The tool used to create the budget' })
      .exactOptional(),
    Type: z
      .enum(['OVERALL', 'TRACKING'])
      .meta({ description: 'Type of Budget. OVERALL or TRACKING' })
      .exactOptional(),
    Description: z
      .string()
      .max(255)
      .meta({ description: 'The Budget description' })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of last update to budget',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    BudgetLines: z.array(BudgetLineSchema).exactOptional(),
    Tracking: z.array(TrackingCategorySchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } })

export type Budget = z.infer<typeof BudgetSchema>

export const BudgetsSchema = z.object({ Budgets: z.array(BudgetSchema).exactOptional() })

export type Budgets = z.infer<typeof BudgetsSchema>

export const CISSettingSchema = z
  .object({
    CISEnabled: z
      .boolean()
      .meta({ description: 'Boolean that describes if the contact is a CIS Subcontractor' })
      .exactOptional(),
    Rate: z
      .number()
      .meta({
        description:
          'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } })

export type CISSetting = z.infer<typeof CISSettingSchema>

export const CISSettingsSchema = z.object({
  CISSettings: z.array(CISSettingSchema).exactOptional(),
})

export type CISSettings = z.infer<typeof CISSettingsSchema>

export const CISOrgSettingSchema = z
  .object({
    CISContractorEnabled: z
      .boolean()
      .meta({
        description:
          'true or false - Boolean that describes if the organisation is a CIS Contractor',
      })
      .exactOptional(),
    CISSubContractorEnabled: z
      .boolean()
      .meta({
        description:
          'true or false - Boolean that describes if the organisation is a CIS SubContractor',
      })
      .exactOptional(),
    Rate: z
      .number()
      .meta({ description: 'CIS Deduction rate for the organisation', readOnly: true })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/api/organisation' } })

export type CISOrgSetting = z.infer<typeof CISOrgSettingSchema>

export const CISOrgSettingsSchema = z.object({
  CISSettings: z.array(CISOrgSettingSchema).exactOptional(),
})

export type CISOrgSettings = z.infer<typeof CISOrgSettingsSchema>

export const ContactGroupsSchema = z.object({
  ContactGroups: z.array(ContactGroupSchema).exactOptional(),
})

export type ContactGroups = z.infer<typeof ContactGroupsSchema>

export const RequestEmptySchema = z
  .object({
    Status: z
      .string()
      .meta({ description: 'Need at least one field to create an empty JSON payload' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice/' } })

export type RequestEmpty = z.infer<typeof RequestEmptySchema>

export const CreditNotesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  CreditNotes: z.array(CreditNoteSchema).exactOptional(),
})

export type CreditNotes = z.infer<typeof CreditNotesSchema>

export const AllocationsSchema = z.object({
  Allocations: z.array(AllocationSchema).exactOptional(),
})

export type Allocations = z.infer<typeof AllocationsSchema>

export const CurrencySchema = z
  .object({
    Code: CurrencyCodeSchema.exactOptional(),
    Description: z.string().meta({ description: 'Name of Currency' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/currencies/' } })

export type Currency = z.infer<typeof CurrencySchema>

export const CurrenciesSchema = z.object({ Currencies: z.array(CurrencySchema).exactOptional() })

export type Currencies = z.infer<typeof CurrenciesSchema>

export const ExternalLinkSchema = z
  .object({
    LinkType: z
      .enum(['Facebook', 'GooglePlus', 'LinkedIn', 'Twitter', 'Website'])
      .meta({ description: 'See External link types' })
      .exactOptional(),
    Url: z
      .string()
      .meta({ description: 'URL for service e.g. http://twitter.com/xeroapi' })
      .exactOptional(),
    Description: z.string().exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } })

export type ExternalLink = z.infer<typeof ExternalLinkSchema>

export const EmployeeSchema = z
  .object({
    EmployeeID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST', 'DELETED'])
      .meta({ description: 'Current status of an employee – see contact status types' })
      .exactOptional(),
    FirstName: z
      .string()
      .max(255)
      .meta({ description: 'First name of an employee (max length = 255)' })
      .exactOptional(),
    LastName: z
      .string()
      .max(255)
      .meta({ description: 'Last name of an employee (max length = 255)' })
      .exactOptional(),
    ExternalLink: ExternalLinkSchema.exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({ examples: ['/Date(1573755038314)/'], readOnly: true })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status', examples: ['ERROR'] })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/employees/' } })

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeesSchema = z.object({ Employees: z.array(EmployeeSchema).exactOptional() })

export type Employees = z.infer<typeof EmployeesSchema>

export const UserSchema = z
  .object({
    UserID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    EmailAddress: z.string().meta({ description: 'Email address of user' }).exactOptional(),
    FirstName: z.string().meta({ description: 'First name of user' }).exactOptional(),
    LastName: z.string().meta({ description: 'Last name of user' }).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Timestamp of last change to user',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    IsSubscriber: z
      .boolean()
      .meta({ description: 'Boolean to indicate if user is the subscriber' })
      .exactOptional(),
    OrganisationRole: z
      .enum([
        'READONLY',
        'INVOICEONLY',
        'STANDARD',
        'FINANCIALADVISER',
        'MANAGEDCLIENT',
        'CASHBOOKCLIENT',
        'UNKNOWN',
        'REMOVED',
      ])
      .meta({
        description:
          'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/users/' } })

export type User = z.infer<typeof UserSchema>

export const ReceiptSchema = z
  .object({
    Date: z.string().meta({ description: 'Date of receipt – YYYY-MM-DD' }).exactOptional(),
    Contact: ContactSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).exactOptional(),
    User: UserSchema.exactOptional(),
    Reference: z.string().meta({ description: 'Additional reference number' }).exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    SubTotal: z.number().meta({ description: 'Total of receipt excluding taxes' }).exactOptional(),
    TotalTax: z.number().meta({ description: 'Total tax on receipt' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'Total of receipt tax inclusive (i.e. SubTotal + TotalTax)' })
      .exactOptional(),
    ReceiptID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for receipt' })
      .exactOptional(),
    Status: z
      .enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'DECLINED', 'VOIDED'])
      .meta({ description: 'Current status of receipt – see status types' })
      .exactOptional(),
    ReceiptNumber: z
      .string()
      .meta({
        description: 'Xero generated sequence number for receipt in current claim for a given user',
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if a receipt has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
        readOnly: true,
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/receipts/' } })

export type Receipt = z.infer<typeof ReceiptSchema>

export const ExpenseClaimSchema = z
  .object({
    ExpenseClaimID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for an expense claim' })
      .exactOptional(),
    Status: z
      .enum(['SUBMITTED', 'AUTHORISED', 'PAID', 'VOIDED', 'DELETED'])
      .meta({ description: 'Current status of an expense claim – see status types' })
      .exactOptional(),
    Payments: z.array(PaymentSchema).meta({ description: 'See Payments' }).exactOptional(),
    User: UserSchema.exactOptional(),
    Receipts: z.array(ReceiptSchema).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    Total: z
      .number()
      .meta({ description: 'The total of an expense claim being paid', readOnly: true })
      .exactOptional(),
    AmountDue: z
      .number()
      .meta({ description: 'The amount due to be paid for an expense claim', readOnly: true })
      .exactOptional(),
    AmountPaid: z
      .number()
      .meta({ description: 'The amount still to pay for an expense claim', readOnly: true })
      .exactOptional(),
    PaymentDueDate: z
      .string()
      .meta({
        description: 'The date when the expense claim is due to be paid YYYY-MM-DD',
        readOnly: true,
      })
      .exactOptional(),
    ReportingDate: z
      .string()
      .meta({
        description: 'The date the expense claim will be reported in Xero YYYY-MM-DD',
        readOnly: true,
      })
      .exactOptional(),
    ReceiptID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/expense-claims/' } })

export type ExpenseClaim = z.infer<typeof ExpenseClaimSchema>

export const ExpenseClaimsSchema = z.object({
  ExpenseClaims: z.array(ExpenseClaimSchema).exactOptional(),
})

export type ExpenseClaims = z.infer<typeof ExpenseClaimsSchema>

export const HistoryRecordSchema = z
  .object({
    Details: z.string().meta({ description: 'details' }).exactOptional(),
    Changes: z.string().meta({ description: 'Name of branding theme' }).exactOptional(),
    User: z.string().meta({ description: 'has a value of 0' }).exactOptional(),
    DateUTC: z
      .string()
      .meta({
        description: 'UTC timestamp of creation date of branding theme',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'https://developer.xero.com/documentation/api/history-and-notes' } })

export type HistoryRecord = z.infer<typeof HistoryRecordSchema>

export const HistoryRecordsSchema = z.object({
  HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
})

export type HistoryRecords = z.infer<typeof HistoryRecordsSchema>

export const InvoicesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Invoices: z.array(InvoiceSchema).exactOptional(),
})

export type Invoices = z.infer<typeof InvoicesSchema>

export const OnlineInvoiceSchema = z
  .object({
    OnlineInvoiceUrl: z
      .string()
      .meta({ description: 'the URL to an online invoice' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } })

export type OnlineInvoice = z.infer<typeof OnlineInvoiceSchema>

export const OnlineInvoicesSchema = z.object({
  OnlineInvoices: z.array(OnlineInvoiceSchema).exactOptional(),
})

export type OnlineInvoices = z.infer<typeof OnlineInvoicesSchema>

export const InvoiceReminderSchema = z
  .object({ Enabled: z.boolean().meta({ description: 'setting for on or off' }).exactOptional() })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice-reminders/' } })

export type InvoiceReminder = z.infer<typeof InvoiceReminderSchema>

export const InvoiceRemindersSchema = z.object({
  InvoiceReminders: z.array(InvoiceReminderSchema).exactOptional(),
})

export type InvoiceReminders = z.infer<typeof InvoiceRemindersSchema>

export const PurchaseSchema = z
  .object({
    UnitPrice: z
      .number()
      .meta({
        description:
          'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
      })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({
        description:
          'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
      })
      .exactOptional(),
    COGSAccountCode: z
      .string()
      .meta({
        description:
          'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
      })
      .exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type from TaxRates' }).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } })

export type Purchase = z.infer<typeof PurchaseSchema>

export const ItemSchema = z
  .object({
    Code: z.string().max(30).meta({ description: 'User defined item code (max length = 30)' }),
    InventoryAssetAccountCode: z
      .string()
      .meta({
        description:
          'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
      })
      .exactOptional(),
    Name: z
      .string()
      .max(50)
      .meta({ description: 'The name of the item (max length = 50)' })
      .exactOptional(),
    IsSold: z
      .boolean()
      .meta({
        description:
          'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
      })
      .exactOptional(),
    IsPurchased: z
      .boolean()
      .meta({
        description:
          'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
      })
      .exactOptional(),
    Description: z
      .string()
      .max(4000)
      .meta({ description: 'The sales description of the item (max length = 4000)' })
      .exactOptional(),
    PurchaseDescription: z
      .string()
      .max(4000)
      .meta({ description: 'The purchase description of the item (max length = 4000)' })
      .exactOptional(),
    PurchaseDetails: PurchaseSchema.exactOptional(),
    SalesDetails: PurchaseSchema.exactOptional(),
    IsTrackedAsInventory: z
      .boolean()
      .meta({
        description:
          'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
      })
      .exactOptional(),
    TotalCostPool: z
      .number()
      .meta({
        description: 'The value of the item on hand. Calculated using average cost accounting.',
      })
      .exactOptional(),
    QuantityOnHand: z
      .number()
      .meta({
        description:
          'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
      })
      .exactOptional(),
    QuantityAvailable: z
      .number()
      .meta({
        description:
          'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
        readOnly: true,
      })
      .exactOptional(),
    QuantityOnBackOrder: z
      .number()
      .meta({
        description:
          'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date in UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    ItemID: z.uuid().meta({ description: 'The Xero identifier for an Item' }).exactOptional(),
    StatusAttributeString: z.string().meta({ description: 'Status of object' }).exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } })

export type Item = z.infer<typeof ItemSchema>

export const ItemsSchema = z.object({ Items: z.array(ItemSchema).exactOptional() })

export type Items = z.infer<typeof ItemsSchema>

export const JournalLineSchema = z
  .object({
    JournalLineID: z
      .uuid()
      .meta({
        description: 'Xero identifier for Journal',
        examples: ['7be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
      })
      .exactOptional(),
    AccountID: z
      .uuid()
      .meta({ description: 'See Accounts', examples: ['ceef66a5-a545-413b-9312-78a53caadbc4'] })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [90] })
      .exactOptional(),
    AccountType: AccountTypeSchema.exactOptional(),
    AccountName: z
      .string()
      .meta({ description: 'See AccountCodes', examples: ['Checking Account'] })
      .exactOptional(),
    Description: z
      .string()
      .meta({
        description:
          'The description from the source transaction line item. Only returned if populated.',
        examples: ['My business checking account'],
      })
      .exactOptional(),
    NetAmount: z
      .number()
      .meta({
        description:
          'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
        examples: [4130.98],
      })
      .exactOptional(),
    GrossAmount: z
      .number()
      .meta({
        description: 'Gross amount of journal line (NetAmount + TaxAmount).',
        examples: [4130.98],
      })
      .exactOptional(),
    TaxAmount: z
      .number()
      .meta({ description: 'Total tax on a journal line', examples: [0], readOnly: true })
      .exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type from taxRates' }).exactOptional(),
    TaxName: z
      .string()
      .meta({ description: 'see TaxRates', examples: ['Tax Exempt'] })
      .exactOptional(),
    TrackingCategories: z
      .array(TrackingCategorySchema)
      .meta({
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/journals#JournalLines' },
  })

export type JournalLine = z.infer<typeof JournalLineSchema>

export const JournalSchema = z
  .object({
    JournalID: z.uuid().meta({ description: 'Xero identifier' }).exactOptional(),
    JournalDate: z.string().meta({ description: 'Date the journal was posted' }).exactOptional(),
    JournalNumber: z.int().meta({ description: 'Xero generated journal number' }).exactOptional(),
    CreatedDateUTC: z
      .string()
      .meta({
        description: 'Created date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    Reference: z
      .string()
      .meta({ description: 'reference field for additional indetifying information' })
      .exactOptional(),
    SourceID: z
      .uuid()
      .meta({ description: 'The identifier for the source transaction (e.g. InvoiceID)' })
      .exactOptional(),
    SourceType: z
      .enum([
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
      ])
      .meta({
        description: 'The journal source type. The type of transaction that created the journal',
      })
      .exactOptional(),
    JournalLines: z
      .array(JournalLineSchema)
      .meta({ description: 'See JournalLines' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/journals/' } })

export type Journal = z.infer<typeof JournalSchema>

export const JournalsSchema = z.object({
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Journals: z.array(JournalSchema).exactOptional(),
})

export type Journals = z.infer<typeof JournalsSchema>

export const LinkedTransactionSchema = z
  .object({
    SourceTransactionID: z
      .uuid()
      .meta({
        description:
          'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
      })
      .exactOptional(),
    SourceLineItemID: z
      .uuid()
      .meta({ description: 'The line item identifier from the source transaction.' })
      .exactOptional(),
    ContactID: z
      .uuid()
      .meta({
        description:
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
      })
      .exactOptional(),
    TargetTransactionID: z
      .uuid()
      .meta({
        description:
          'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
      })
      .exactOptional(),
    TargetLineItemID: z
      .uuid()
      .meta({
        description:
          'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
      })
      .exactOptional(),
    LinkedTransactionID: z
      .uuid()
      .meta({
        description:
          'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      })
      .exactOptional(),
    Status: z
      .enum(['APPROVED', 'DRAFT', 'ONDRAFT', 'BILLED', 'VOIDED'])
      .meta({
        description:
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
      })
      .exactOptional(),
    Type: z
      .literal('BILLABLEEXPENSE')
      .meta({
        description: 'This will always be BILLABLEEXPENSE. More types may be added in future.',
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'The last modified date in UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    SourceTransactionTypeCode: z
      .enum(['ACCPAY', 'SPEND'])
      .meta({
        description:
          'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
      })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/linked-transactions/' },
  })

export type LinkedTransaction = z.infer<typeof LinkedTransactionSchema>

export const LinkedTransactionsSchema = z.object({
  LinkedTransactions: z.array(LinkedTransactionSchema).exactOptional(),
})

export type LinkedTransactions = z.infer<typeof LinkedTransactionsSchema>

export const ManualJournalLineSchema = z
  .object({
    LineAmount: z
      .number()
      .meta({
        description: 'total for line. Debits are positive, credits are negative value',
        examples: [-2569],
      })
      .exactOptional(),
    AccountCode: z
      .string()
      .meta({ description: 'See Accounts', examples: [720] })
      .exactOptional(),
    AccountID: z.uuid().meta({ description: 'See Accounts' }).exactOptional(),
    Description: z
      .string()
      .meta({
        description: 'Description for journal line',
        examples: ['Coded incorrectly Office Equipment should be Computer Equipment'],
      })
      .exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type from TaxRates' }).exactOptional(),
    Tracking: z
      .array(TrackingCategorySchema)
      .meta({
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      })
      .exactOptional(),
    TaxAmount: z
      .number()
      .meta({
        description: 'The calculated tax amount based on the TaxType and LineAmount',
        examples: [0],
      })
      .exactOptional(),
    IsBlank: z
      .boolean()
      .meta({ description: 'is the line blank', examples: [false] })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' } })

export type ManualJournalLine = z.infer<typeof ManualJournalLineSchema>

export const ManualJournalSchema = z
  .object({
    Narration: z.string().meta({ description: 'Description of journal being posted' }),
    JournalLines: z
      .array(ManualJournalLineSchema)
      .meta({ description: 'See JournalLines' })
      .exactOptional(),
    Date: z.string().meta({ description: 'Date journal was posted – YYYY-MM-DD' }).exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    Status: z
      .enum(['DRAFT', 'POSTED', 'DELETED', 'VOIDED', 'ARCHIVED'])
      .meta({ description: 'See Manual Journal Status Codes' })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description: 'Url link to a source document – shown as “Go to [appName]” in the Xero app',
      })
      .exactOptional(),
    ShowOnCashBasisReports: z
      .boolean()
      .meta({ description: 'Boolean – default is true if not specified' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate if a manual journal has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    ManualJournalID: z
      .uuid()
      .meta({ description: 'The Xero identifier for a Manual Journal' })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status', examples: ['ERROR'] })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' } })

export type ManualJournal = z.infer<typeof ManualJournalSchema>

export const ManualJournalsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  ManualJournals: z.array(ManualJournalSchema).exactOptional(),
})

export type ManualJournals = z.infer<typeof ManualJournalsSchema>

export const ActionSchema = z
  .object({
    Name: z
      .string()
      .meta({
        description: 'Name of the actions for this organisation',
        examples: ['UseMulticurrency'],
      })
      .exactOptional(),
    Status: z
      .enum(['ALLOWED', 'NOT-ALLOWED'])
      .meta({ description: 'Status of the action for this organisation' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } })

export type Action = z.infer<typeof ActionSchema>

export const ActionsSchema = z.object({ Actions: z.array(ActionSchema).exactOptional() })

export type Actions = z.infer<typeof ActionsSchema>

export const CountryCodeSchema = z.enum([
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

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const TimeZoneSchema = z
  .enum([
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
  ])
  .meta({ description: 'Timezone specifications' })

export type TimeZone = z.infer<typeof TimeZoneSchema>

export const OrganisationSchema = z
  .object({
    OrganisationID: z
      .uuid()
      .meta({
        description: 'Unique Xero identifier',
        examples: ['8be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
      })
      .exactOptional(),
    APIKey: z
      .string()
      .meta({ description: 'Display a unique key used for Xero-to-Xero transactions' })
      .exactOptional(),
    Name: z
      .string()
      .meta({ description: 'Display name of organisation shown in Xero' })
      .exactOptional(),
    LegalName: z
      .string()
      .meta({ description: 'Organisation name shown on Reports' })
      .exactOptional(),
    PaysTax: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
      })
      .exactOptional(),
    Version: z
      .enum([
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
      ])
      .meta({ description: 'See Version Types' })
      .exactOptional(),
    OrganisationType: z
      .enum([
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
      ])
      .meta({ description: 'Organisation Type' })
      .exactOptional(),
    BaseCurrency: CurrencyCodeSchema.exactOptional(),
    CountryCode: CountryCodeSchema.exactOptional(),
    IsDemoCompany: z
      .boolean()
      .meta({ description: 'Boolean to describe if organisation is a demo company.' })
      .exactOptional(),
    OrganisationStatus: z
      .string()
      .meta({
        description: 'Will be set to ACTIVE if you can connect to organisation via the Xero API',
      })
      .exactOptional(),
    RegistrationNumber: z
      .string()
      .meta({ description: 'Shows for New Zealand, Australian and UK organisations' })
      .exactOptional(),
    EmployerIdentificationNumber: z
      .string()
      .meta({ description: 'Shown if set. US Only.' })
      .exactOptional(),
    TaxNumber: z
      .string()
      .meta({
        description:
          'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
      })
      .exactOptional(),
    FinancialYearEndDay: z.int().meta({ description: 'Calendar day e.g. 0-31' }).exactOptional(),
    FinancialYearEndMonth: z
      .int()
      .meta({ description: 'Calendar Month e.g. 1-12' })
      .exactOptional(),
    SalesTaxBasis: z
      .enum([
        'PAYMENTS',
        'INVOICE',
        'NONE',
        'CASH',
        'ACCRUAL',
        'FLATRATECASH',
        'FLATRATEACCRUAL',
        'ACCRUALS',
      ])
      .meta({ description: 'The accounting basis used for tax returns. See Sales Tax Basis' })
      .exactOptional(),
    SalesTaxPeriod: z
      .enum([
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
      ])
      .meta({
        description: 'The frequency with which tax returns are processed. See Sales Tax Period',
      })
      .exactOptional(),
    DefaultSalesTax: z
      .string()
      .meta({ description: 'The default for LineAmountTypes on sales transactions' })
      .exactOptional(),
    DefaultPurchasesTax: z
      .string()
      .meta({ description: 'The default for LineAmountTypes on purchase transactions' })
      .exactOptional(),
    PeriodLockDate: z
      .string()
      .meta({ description: 'Shown if set. See lock dates' })
      .exactOptional(),
    EndOfYearLockDate: z
      .string()
      .meta({ description: 'Shown if set. See lock dates' })
      .exactOptional(),
    CreatedDateUTC: z
      .string()
      .meta({
        description: 'Timestamp when the organisation was created in Xero',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    Timezone: TimeZoneSchema.exactOptional(),
    OrganisationEntityType: z
      .enum([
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
      ])
      .meta({ description: 'Organisation Entity Type' })
      .exactOptional(),
    ShortCode: z
      .string()
      .meta({ description: 'A unique identifier for the organisation. Potential uses.' })
      .exactOptional(),
    Class: z
      .enum([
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
      ])
      .meta({
        description:
          'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
      })
      .exactOptional(),
    Edition: z
      .enum(['BUSINESS', 'PARTNER'])
      .meta({
        description:
          'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
      })
      .exactOptional(),
    LineOfBusiness: z
      .string()
      .meta({ description: 'Description of business type as defined in Organisation settings' })
      .exactOptional(),
    Addresses: z
      .array(AddressForOrganisationSchema)
      .meta({ description: 'Address details for organisation – see Addresses' })
      .exactOptional(),
    Phones: z
      .array(PhoneSchema)
      .meta({ description: 'Phones details for organisation – see Phones' })
      .exactOptional(),
    ExternalLinks: z
      .array(ExternalLinkSchema)
      .meta({
        description:
          'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
      })
      .exactOptional(),
    PaymentTerms: PaymentTermSchema.exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } })

export type Organisation = z.infer<typeof OrganisationSchema>

export const OrganisationsSchema = z.object({
  Organisations: z.array(OrganisationSchema).exactOptional(),
})

export type Organisations = z.infer<typeof OrganisationsSchema>

export const OverpaymentsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Overpayments: z.array(OverpaymentSchema).exactOptional(),
})

export type Overpayments = z.infer<typeof OverpaymentsSchema>

export const PaymentsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Payments: z.array(PaymentSchema).exactOptional(),
})

export type Payments = z.infer<typeof PaymentsSchema>

export const PaymentDeleteSchema = z
  .object({
    Status: z.string().default('DELETED').meta({ description: 'The status of the payment.' }),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } })

export type PaymentDelete = z.infer<typeof PaymentDeleteSchema>

export const PrepaymentsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  Prepayments: z.array(PrepaymentSchema).exactOptional(),
})

export type Prepayments = z.infer<typeof PrepaymentsSchema>

export const PurchaseOrderSchema = z
  .object({
    Contact: ContactSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).meta({ description: 'See LineItems' }).exactOptional(),
    Date: z
      .string()
      .meta({
        description:
          'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
      })
      .exactOptional(),
    DeliveryDate: z
      .string()
      .meta({ description: 'Date the goods are to be delivered – YYYY-MM-DD' })
      .exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    PurchaseOrderNumber: z
      .string()
      .meta({
        description:
          'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
      })
      .exactOptional(),
    Reference: z.string().meta({ description: 'Additional reference number' }).exactOptional(),
    BrandingThemeID: z.uuid().meta({ description: 'See BrandingThemes' }).exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    Status: z
      .enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED'])
      .meta({ description: 'See Purchase Order Status Codes' })
      .exactOptional(),
    SentToContact: z
      .boolean()
      .meta({
        description:
          'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
      })
      .exactOptional(),
    DeliveryAddress: z
      .string()
      .meta({ description: 'The address the goods are to be delivered to' })
      .exactOptional(),
    AttentionTo: z
      .string()
      .meta({ description: 'The person that the delivery is going to' })
      .exactOptional(),
    Telephone: z
      .string()
      .meta({ description: 'The phone number for the person accepting the delivery' })
      .exactOptional(),
    DeliveryInstructions: z
      .string()
      .meta({ description: 'A free text feild for instructions (500 characters max)' })
      .exactOptional(),
    ExpectedArrivalDate: z
      .string()
      .meta({ description: 'The date the goods are expected to arrive.' })
      .exactOptional(),
    PurchaseOrderID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for purchase order' })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
      })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'Total of purchase order excluding taxes', readOnly: true })
      .exactOptional(),
    TotalTax: z
      .number()
      .meta({ description: 'Total tax on purchase order', readOnly: true })
      .exactOptional(),
    Total: z
      .number()
      .meta({
        description: 'Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)',
        readOnly: true,
      })
      .exactOptional(),
    TotalDiscount: z
      .number()
      .meta({
        description: 'Total of discounts applied on the purchase order line items',
        readOnly: true,
      })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'boolean to indicate if a purchase order has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
    Warnings: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of warning messages from the API' })
      .exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/purchase-orders/' } })

export type PurchaseOrder = z.infer<typeof PurchaseOrderSchema>

export const PurchaseOrdersSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  Warnings: z
    .array(ValidationErrorSchema)
    .meta({ description: 'Displays array of warning messages from the API' })
    .exactOptional(),
  PurchaseOrders: z.array(PurchaseOrderSchema).exactOptional(),
})

export type PurchaseOrders = z.infer<typeof PurchaseOrdersSchema>

export const QuoteStatusCodesSchema = z
  .enum(['DRAFT', 'SENT', 'DECLINED', 'ACCEPTED', 'INVOICED', 'DELETED'])
  .meta({ description: 'The status of the quote.' })

export type QuoteStatusCodes = z.infer<typeof QuoteStatusCodesSchema>

export const QuoteLineAmountTypesSchema = z
  .enum(['EXCLUSIVE', 'INCLUSIVE', 'NOTAX'])
  .meta({
    description:
      'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  })

export type QuoteLineAmountTypes = z.infer<typeof QuoteLineAmountTypesSchema>

export const QuoteSchema = z
  .object({
    QuoteID: z
      .uuid()
      .meta({
        description: 'QuoteID GUID is automatically generated and is returned after create or GET.',
      })
      .exactOptional(),
    QuoteNumber: z
      .string()
      .max(255)
      .meta({ description: 'Unique alpha numeric code identifying a quote (Max Length = 255)' })
      .exactOptional(),
    Reference: z
      .string()
      .max(4000)
      .meta({ description: 'Additional reference number' })
      .exactOptional(),
    Terms: z.string().max(4000).meta({ description: 'Terms of the quote' }).exactOptional(),
    Contact: ContactSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).meta({ description: 'See LineItems' }).exactOptional(),
    Date: z
      .string()
      .meta({
        description:
          'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
      })
      .exactOptional(),
    DateString: z
      .string()
      .meta({ description: 'Date the quote was issued (YYYY-MM-DD)' })
      .exactOptional(),
    ExpiryDate: z
      .string()
      .meta({ description: 'Date the quote expires – YYYY-MM-DD.' })
      .exactOptional(),
    ExpiryDateString: z
      .string()
      .meta({ description: 'Date the quote expires – YYYY-MM-DD.' })
      .exactOptional(),
    Status: QuoteStatusCodesSchema.exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    CurrencyRate: z
      .number()
      .meta({ description: 'The currency rate for a multicurrency quote' })
      .exactOptional(),
    SubTotal: z
      .number()
      .meta({ description: 'Total of quote excluding taxes.', readOnly: true })
      .exactOptional(),
    TotalTax: z
      .number()
      .meta({ description: 'Total tax on quote', readOnly: true })
      .exactOptional(),
    Total: z
      .number()
      .meta({
        description:
          'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
        readOnly: true,
      })
      .exactOptional(),
    TotalDiscount: z
      .number()
      .meta({ description: 'Total of discounts applied on the quote line items', readOnly: true })
      .exactOptional(),
    Title: z.string().max(100).meta({ description: 'Title text for the quote' }).exactOptional(),
    Summary: z
      .string()
      .max(3000)
      .meta({ description: 'Summary text for the quote' })
      .exactOptional(),
    BrandingThemeID: z.uuid().meta({ description: 'See BrandingThemes' }).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      })
      .exactOptional(),
    LineAmountTypes: QuoteLineAmountTypesSchema.meta({
      description: 'See Quote Line Amount Types',
    }).exactOptional(),
    StatusAttributeString: z
      .string()
      .meta({ description: 'A string to indicate if a invoice status' })
      .exactOptional(),
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Displays array of validation error messages from the API' })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/Quotes/' } })

export type Quote = z.infer<typeof QuoteSchema>

export const QuotesSchema = z.object({ Quotes: z.array(QuoteSchema).exactOptional() })

export type Quotes = z.infer<typeof QuotesSchema>

export const ReceiptsSchema = z.object({ Receipts: z.array(ReceiptSchema).exactOptional() })

export type Receipts = z.infer<typeof ReceiptsSchema>

export const ScheduleSchema = z
  .object({
    Period: z
      .int()
      .meta({ description: 'Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)' })
      .exactOptional(),
    Unit: z
      .enum(['WEEKLY', 'MONTHLY'])
      .meta({ description: 'One of the following - WEEKLY or MONTHLY' })
      .exactOptional(),
    DueDate: z
      .int()
      .meta({
        description:
          'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
      })
      .exactOptional(),
    DueDateType: z
      .enum([
        'DAYSAFTERBILLDATE',
        'DAYSAFTERBILLMONTH',
        'DAYSAFTERINVOICEDATE',
        'DAYSAFTERINVOICEMONTH',
        'OFCURRENTMONTH',
        'OFFOLLOWINGMONTH',
      ])
      .meta({ description: 'the payment terms' })
      .exactOptional(),
    StartDate: z
      .string()
      .meta({
        description:
          'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
      })
      .exactOptional(),
    NextScheduledDate: z
      .string()
      .meta({
        description: 'The calendar date of the next invoice in the schedule to be generated',
      })
      .exactOptional(),
    EndDate: z
      .string()
      .meta({ description: 'Invoice end date – only returned if the template has an end date set' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const RepeatingInvoiceSchema = z
  .object({
    Type: z.enum(['ACCPAY', 'ACCREC']).meta({ description: 'See Invoice Types' }).exactOptional(),
    Contact: ContactSchema.exactOptional(),
    Schedule: ScheduleSchema.exactOptional(),
    LineItems: z.array(LineItemSchema).meta({ description: 'See LineItems' }).exactOptional(),
    LineAmountTypes: LineAmountTypesSchema.exactOptional(),
    Reference: z
      .string()
      .meta({ description: 'ACCREC only – additional reference number' })
      .exactOptional(),
    BrandingThemeID: z.uuid().meta({ description: 'See BrandingThemes' }).exactOptional(),
    CurrencyCode: CurrencyCodeSchema.exactOptional(),
    Status: z
      .enum(['DRAFT', 'AUTHORISED', 'DELETED'])
      .meta({
        description: 'One of the following - DRAFT or AUTHORISED – See Invoice Status Codes',
      })
      .exactOptional(),
    SubTotal: z.number().meta({ description: 'Total of invoice excluding taxes' }).exactOptional(),
    TotalTax: z.number().meta({ description: 'Total tax on invoice' }).exactOptional(),
    Total: z
      .number()
      .meta({ description: 'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)' })
      .exactOptional(),
    RepeatingInvoiceID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for repeating invoice template' })
      .exactOptional(),
    ID: z
      .uuid()
      .meta({ description: 'Xero generated unique identifier for repeating invoice template' })
      .exactOptional(),
    HasAttachments: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate if an invoice has an attachment',
        examples: ['false'],
        readOnly: true,
      })
      .exactOptional(),
    Attachments: z
      .array(AttachmentSchema)
      .meta({ description: 'Displays array of attachments from the API' })
      .exactOptional(),
    ApprovedForSending: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate whether the invoice has been approved for sending',
        examples: ['false'],
      })
      .exactOptional(),
    SendCopy: z
      .boolean()
      .default(false)
      .meta({
        description: "Boolean to indicate whether a copy is sent to sender's email",
        examples: ['false'],
      })
      .exactOptional(),
    MarkAsSent: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate whether the invoice in the Xero app displays as "sent"',
        examples: ['false'],
      })
      .exactOptional(),
    IncludePDF: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean to indicate whether to include PDF attachment',
        examples: ['false'],
      })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  })

export type RepeatingInvoice = z.infer<typeof RepeatingInvoiceSchema>

export const RepeatingInvoicesSchema = z.object({
  RepeatingInvoices: z.array(RepeatingInvoiceSchema).exactOptional(),
})

export type RepeatingInvoices = z.infer<typeof RepeatingInvoicesSchema>

export const RowTypeSchema = z.enum(['Header', 'Section', 'Row', 'SummaryRow'])

export type RowType = z.infer<typeof RowTypeSchema>

export const ReportAttributeSchema = z
  .object({ Id: z.string().exactOptional(), Value: z.string().exactOptional() })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } })

export type ReportAttribute = z.infer<typeof ReportAttributeSchema>

export const ReportCellSchema = z.object({
  Value: z.string().exactOptional(),
  Attributes: z.array(ReportAttributeSchema).exactOptional(),
})

export type ReportCell = z.infer<typeof ReportCellSchema>

export const ReportRowSchema = z.object({
  RowType: RowTypeSchema.exactOptional(),
  Title: z.string().exactOptional(),
  Cells: z.array(ReportCellSchema).exactOptional(),
})

export type ReportRow = z.infer<typeof ReportRowSchema>

export const ReportRowsSchema = z.object({
  RowType: RowTypeSchema.exactOptional(),
  Title: z.string().exactOptional(),
  Cells: z.array(ReportCellSchema).exactOptional(),
  Rows: z.array(ReportRowSchema).exactOptional(),
})

export type ReportRows = z.infer<typeof ReportRowsSchema>

export const ReportFieldsSchema = z.object({
  FieldID: z.string().exactOptional(),
  Description: z.string().exactOptional(),
  Value: z.string().exactOptional(),
})

export type ReportFields = z.infer<typeof ReportFieldsSchema>

export const ReportWithRowSchema = z
  .object({
    ReportID: z.string().meta({ description: 'ID of the Report' }).exactOptional(),
    ReportName: z.string().meta({ description: 'Name of the report' }).exactOptional(),
    ReportTitle: z.string().meta({ description: 'Title of the report' }).exactOptional(),
    ReportType: z
      .string()
      .meta({ description: 'The type of report (BalanceSheet,ProfitLoss, etc)' })
      .exactOptional(),
    ReportTitles: z
      .array(z.string())
      .meta({
        description:
          'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
      })
      .exactOptional(),
    ReportDate: z.string().meta({ description: 'Date of report' }).exactOptional(),
    Rows: z.array(ReportRowsSchema).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({ description: 'Updated Date', examples: ['/Date(1573755038314)/'], readOnly: true })
      .exactOptional(),
    Fields: z.array(ReportFieldsSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } })

export type ReportWithRow = z.infer<typeof ReportWithRowSchema>

export const ReportWithRowsSchema = z.object({
  Reports: z.array(ReportWithRowSchema).exactOptional(),
})

export type ReportWithRows = z.infer<typeof ReportWithRowsSchema>

export const TenNinetyNineContactSchema = z.object({
  Box1: z.number().meta({ description: 'Box 1 on 1099 Form' }).exactOptional(),
  Box2: z.number().meta({ description: 'Box 2 on 1099 Form' }).exactOptional(),
  Box3: z.number().meta({ description: 'Box 3 on 1099 Form' }).exactOptional(),
  Box4: z.number().meta({ description: 'Box 4 on 1099 Form' }).exactOptional(),
  Box5: z.number().meta({ description: 'Box 5 on 1099 Form' }).exactOptional(),
  Box6: z.number().meta({ description: 'Box 6 on 1099 Form' }).exactOptional(),
  Box7: z.number().meta({ description: 'Box 7 on 1099 Form' }).exactOptional(),
  Box8: z.number().meta({ description: 'Box 8 on 1099 Form' }).exactOptional(),
  Box9: z.number().meta({ description: 'Box 9 on 1099 Form' }).exactOptional(),
  Box10: z.number().meta({ description: 'Box 10 on 1099 Form' }).exactOptional(),
  Box11: z.number().meta({ description: 'Box 11 on 1099 Form' }).exactOptional(),
  Box13: z.number().meta({ description: 'Box 13 on 1099 Form' }).exactOptional(),
  Box14: z.number().meta({ description: 'Box 14 on 1099 Form' }).exactOptional(),
  Name: z.string().meta({ description: 'Contact name on 1099 Form' }).exactOptional(),
  FederalTaxIDType: z.string().meta({ description: 'Contact Fed Tax ID type' }).exactOptional(),
  City: z.string().meta({ description: 'Contact city on 1099 Form' }).exactOptional(),
  Zip: z.string().meta({ description: 'Contact zip on 1099 Form' }).exactOptional(),
  State: z.string().meta({ description: 'Contact State on 1099 Form' }).exactOptional(),
  Email: z.string().meta({ description: 'Contact email on 1099 Form' }).exactOptional(),
  StreetAddress: z.string().meta({ description: 'Contact address on 1099 Form' }).exactOptional(),
  TaxID: z.string().meta({ description: 'Contact tax id on 1099 Form' }).exactOptional(),
  ContactId: z.uuid().meta({ description: 'Contact contact id' }).exactOptional(),
  LegalName: z.string().meta({ description: 'Contact legal name' }).exactOptional(),
  BusinessName: z.string().meta({ description: 'Contact business name' }).exactOptional(),
  FederalTaxClassification: z
    .enum([
      'SOLE_PROPRIETOR',
      'PARTNERSHIP',
      'TRUST_OR_ESTATE',
      'NONPROFIT',
      'C_CORP',
      'S_CORP',
      'OTHER',
    ])
    .meta({ description: 'Contact federal tax classification' })
    .exactOptional(),
})

export type TenNinetyNineContact = z.infer<typeof TenNinetyNineContactSchema>

export const ReportSchema = z
  .object({
    ReportName: z.string().meta({ description: 'See Prepayment Types' }).exactOptional(),
    ReportType: z
      .literal('AgedPayablesByContact')
      .meta({ description: 'See Prepayment Types' })
      .exactOptional(),
    ReportTitle: z.string().meta({ description: 'See Prepayment Types' }).exactOptional(),
    ReportDate: z.string().meta({ description: 'Date of report' }).exactOptional(),
    UpdatedDateUTC: z
      .string()
      .meta({ description: 'Updated Date', examples: ['/Date(1573755038314)/'], readOnly: true })
      .exactOptional(),
    Contacts: z.array(TenNinetyNineContactSchema).exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } })

export type Report = z.infer<typeof ReportSchema>

export const ReportsSchema = z.object({ Reports: z.array(ReportSchema).exactOptional() })

export type Reports = z.infer<typeof ReportsSchema>

export const TaxComponentSchema = z
  .object({
    Name: z.string().meta({ description: 'Name of Tax Component' }).exactOptional(),
    Rate: z.number().meta({ description: 'Tax Rate (up to 4dp)' }).exactOptional(),
    IsCompound: z
      .boolean()
      .meta({ description: 'Boolean to describe if Tax rate is compounded.' })
      .exactOptional(),
    IsNonRecoverable: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
      })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } })

export type TaxComponent = z.infer<typeof TaxComponentSchema>

export const TaxRateSchema = z
  .object({
    Name: z.string().meta({ description: 'Name of tax rate' }).exactOptional(),
    TaxType: z.string().meta({ description: 'The tax type' }).exactOptional(),
    TaxComponents: z
      .array(TaxComponentSchema)
      .meta({ description: 'See TaxComponents' })
      .exactOptional(),
    Status: z
      .enum(['ACTIVE', 'DELETED', 'ARCHIVED', 'PENDING'])
      .meta({ description: 'See Status Codes' })
      .exactOptional(),
    ReportTaxType: z
      .enum([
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
      ])
      .meta({ description: 'See ReportTaxTypes' })
      .exactOptional(),
    CanApplyToAssets: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
        readOnly: true,
      })
      .exactOptional(),
    CanApplyToEquity: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
        readOnly: true,
      })
      .exactOptional(),
    CanApplyToExpenses: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
        readOnly: true,
      })
      .exactOptional(),
    CanApplyToLiabilities: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
        readOnly: true,
      })
      .exactOptional(),
    CanApplyToRevenue: z
      .boolean()
      .meta({
        description:
          'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
        readOnly: true,
      })
      .exactOptional(),
    DisplayTaxRate: z
      .number()
      .meta({ description: 'Tax Rate (decimal to 4dp) e.g 12.5000', readOnly: true })
      .exactOptional(),
    EffectiveRate: z
      .number()
      .meta({ description: 'Effective Tax Rate (decimal to 4dp) e.g 12.5000', readOnly: true })
      .exactOptional(),
  })
  .meta({ externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } })

export type TaxRate = z.infer<typeof TaxRateSchema>

export const TaxRatesSchema = z.object({ TaxRates: z.array(TaxRateSchema).exactOptional() })

export type TaxRates = z.infer<typeof TaxRatesSchema>

export const TaxTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'See Tax Types – can only be used on update calls' })

export type TaxType = z.infer<typeof TaxTypeSchema>

export const ConversionDateSchema = z
  .object({
    Month: z
      .int()
      .meta({
        description:
          'The month the organisation starts using Xero. Value is an integer between 1 and 12',
        examples: [1],
      })
      .exactOptional(),
    Year: z
      .int()
      .meta({
        description:
          'The year the organisation starts using Xero. Value is an integer greater than 2006',
        examples: [2020],
      })
      .exactOptional(),
  })
  .meta({ description: 'The date when the organisation starts using Xero' })

export type ConversionDate = z.infer<typeof ConversionDateSchema>

export const BalanceDetailsSchema = z
  .object({
    Balance: z
      .number()
      .meta({
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      })
      .exactOptional(),
    CurrencyCode: z
      .string()
      .meta({ description: 'The currency of the balance (Not required for base currency)' })
      .exactOptional(),
    CurrencyRate: z
      .number()
      .meta({
        description:
          '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
      })
      .exactOptional(),
  })
  .meta({ description: 'An array to specify multiple currency balances of an account' })

export type BalanceDetails = z.infer<typeof BalanceDetailsSchema>

export const ConversionBalancesSchema = z
  .object({
    AccountCode: z.string().meta({ description: 'The account code for a account' }).exactOptional(),
    Balance: z
      .number()
      .meta({
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      })
      .exactOptional(),
    BalanceDetails: z.array(BalanceDetailsSchema).exactOptional(),
  })
  .meta({
    description: 'Balance supplied for each account that has a value as at the conversion date.',
  })

export type ConversionBalances = z.infer<typeof ConversionBalancesSchema>

export const SetupSchema = z
  .object({
    ConversionDate: ConversionDateSchema.exactOptional(),
    ConversionBalances: z
      .array(ConversionBalancesSchema)
      .meta({
        description:
          'Balance supplied for each account that has a value as at the conversion date.',
      })
      .exactOptional(),
    Accounts: z.array(AccountSchema).exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  })

export type Setup = z.infer<typeof SetupSchema>

export const ImportSummaryAccountsSchema = z
  .object({
    Total: z
      .int32()
      .meta({ description: 'The total number of accounts in the org' })
      .exactOptional(),
    New: z.int32().meta({ description: 'The number of new accounts created' }).exactOptional(),
    Updated: z.int32().meta({ description: 'The number of accounts updated' }).exactOptional(),
    Deleted: z.int32().meta({ description: 'The number of accounts deleted' }).exactOptional(),
    Locked: z.int32().meta({ description: 'The number of locked accounts' }).exactOptional(),
    System: z.int32().meta({ description: 'The number of system accounts' }).exactOptional(),
    Errored: z
      .int32()
      .meta({ description: 'The number of accounts that had an error' })
      .exactOptional(),
    Present: z.boolean().exactOptional(),
    NewOrUpdated: z
      .int32()
      .meta({ description: 'The number of new or updated accounts' })
      .exactOptional(),
  })
  .meta({ description: 'A summary of the accounts changes' })

export type ImportSummaryAccounts = z.infer<typeof ImportSummaryAccountsSchema>

export const ImportSummaryOrganisationSchema = z.object({ Present: z.boolean().exactOptional() })

export type ImportSummaryOrganisation = z.infer<typeof ImportSummaryOrganisationSchema>

export const ImportSummarySchema = z
  .object({
    Accounts: ImportSummaryAccountsSchema.exactOptional(),
    Organisation: ImportSummaryOrganisationSchema.exactOptional(),
  })
  .meta({
    description: 'A summary of the import from setup endpoint',
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  })

export type ImportSummary = z.infer<typeof ImportSummarySchema>

export const ImportSummaryObjectSchema = z
  .object({ ImportSummary: ImportSummarySchema.exactOptional() })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  })

export type ImportSummaryObject = z.infer<typeof ImportSummaryObjectSchema>

export const TrackingCategoriesSchema = z.object({
  TrackingCategories: z.array(TrackingCategorySchema).exactOptional(),
})

export type TrackingCategories = z.infer<typeof TrackingCategoriesSchema>

export const TrackingOptionsSchema = z.object({
  Options: z.array(TrackingOptionSchema).exactOptional(),
})

export type TrackingOptions = z.infer<typeof TrackingOptionsSchema>

export const UsersSchema = z.object({ Users: z.array(UserSchema).exactOptional() })

export type Users = z.infer<typeof UsersSchema>

export const ElementSchema = z
  .object({
    ValidationErrors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Array of Validation Error message' })
      .exactOptional(),
    BatchPaymentID: z
      .uuid()
      .meta({ description: 'Unique ID for batch payment object with validation error' })
      .exactOptional(),
    BankTransactionID: z.uuid().exactOptional(),
    CreditNoteID: z.uuid().exactOptional(),
    ContactID: z.uuid().exactOptional(),
    InvoiceID: z.uuid().exactOptional(),
    ItemID: z.uuid().exactOptional(),
    PurchaseOrderID: z.uuid().exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type Element = z.infer<typeof ElementSchema>

export const ErrorSchema = z
  .object({
    ErrorNumber: z.int().meta({ description: 'Exception number' }).exactOptional(),
    Type: z.string().meta({ description: 'Exception type' }).exactOptional(),
    Message: z.string().meta({ description: 'Exception message' }).exactOptional(),
    Elements: z
      .array(ElementSchema)
      .meta({ description: 'Array of Elements of validation Errors' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  })

export type Error = z.infer<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = z.string()
export const SummarizeErrorsParamsSchema = z.stringbool().default(false)
export const UnitdpParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const IfModifiedSinceParamsSchema = z.iso.datetime({ offset: true })
export const IdempotencyKeyParamsSchema = z.string()
export const AllowBackordersParamsSchema = z.stringbool()
export const IncludeOnlineParamsSchema = z.stringbool().default(false)
export const SummaryOnlyParamsSchema = z.stringbool().default(false)
export const SearchTermParamsSchema = z.string()
export const FromDateParamsSchema = z.iso.date()
export const ToDateParamsSchema = z.iso.date()
export const PageSizeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AccountIDParamsSchema = z.uuid()
export const AllocationIDParamsSchema = z.uuid()
export const AttachmentIDParamsSchema = z.uuid()
export const ContentTypeParamsSchema = z.string()
export const FileNameParamsSchema = z.string()
export const BatchPaymentIDParamsSchema = z.uuid()
export const BankTransactionIDParamsSchema = z.uuid()
export const BankTransferIDParamsSchema = z.uuid()
export const BrandingThemeIDParamsSchema = z.uuid()
export const BudgetIDParamsSchema = z.uuid()
export const ContactIDParamsSchema = z.uuid()
export const ContactGroupIDParamsSchema = z.uuid()
export const CreditNoteIDParamsSchema = z.uuid()
export const EmployeeIDParamsSchema = z.uuid()
export const ExpenseClaimIDParamsSchema = z.uuid()
export const InvoiceIDParamsSchema = z.uuid()
export const ItemIDParamsSchema = z.uuid()
export const JournalIDParamsSchema = z.uuid()
export const JournalNumberParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LinkedTransactionIDParamsSchema = z.uuid()
export const ManualJournalIDParamsSchema = z.uuid()
export const OrganisationIDParamsSchema = z.uuid()
export const OverpaymentIDParamsSchema = z.uuid()
export const PaymentIDParamsSchema = z.uuid()
export const PrepaymentIDParamsSchema = z.uuid()
export const PurchaseOrderIDParamsSchema = z.uuid()
export const QuoteIDParamsSchema = z.uuid()
export const ReceiptIDParamsSchema = z.uuid()
export const RepeatingInvoiceIDParamsSchema = z.uuid()
export const TrackingCategoryIDParamsSchema = z.uuid()
export const TrackingOptionIDParamsSchema = z.uuid()
export const UserIDParamsSchema = z.uuid()
export const TaxTypeParamsSchema = z.string()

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
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: AccountsSchema,
})

export const putAccountsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AccountSchema,
  response: AccountsSchema,
})

export const getAccountsAccountIDHandler = defineHandler({
  param: z.object({ AccountID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AccountsSchema,
})

export const postAccountsAccountIDHandler = defineHandler({
  param: z.object({ AccountID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AccountsSchema,
  response: AccountsSchema,
})

export const deleteAccountsAccountIDHandler = defineHandler({
  param: z.object({ AccountID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AccountsSchema,
})

export const getAccountsAccountIDAttachmentsHandler = defineHandler({
  param: z.object({ AccountID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getAccountsAccountIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ AccountID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ AccountID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ AccountID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ AccountID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getBatchPaymentsHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: BatchPaymentsSchema,
})

export const putBatchPaymentsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BatchPaymentsSchema,
  response: BatchPaymentsSchema,
})

export const postBatchPaymentsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BatchPaymentDeleteSchema,
  response: BatchPaymentsSchema,
})

export const getBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: z.object({ BatchPaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BatchPaymentsSchema,
})

export const postBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: z.object({ BatchPaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BatchPaymentDeleteByUrlParamSchema,
  response: BatchPaymentsSchema,
})

export const getBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: z.object({ BatchPaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: z.object({ BatchPaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBankTransactionsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    References: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: BankTransactionsSchema,
})

export const putBankTransactionsHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const postBankTransactionsHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const getBankTransactionsBankTransactionIDHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BankTransactionsSchema,
})

export const postBankTransactionsBankTransactionIDHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const getBankTransactionsBankTransactionIDAttachmentsHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: z.object({ BankTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBankTransfersHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    includeDeleted: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: BankTransfersSchema,
})

export const putBankTransfersHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransfersSchema,
  response: BankTransfersSchema,
})

export const postBankTransfersHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransfersDeleteSchema,
  response: BankTransfersSchema,
})

export const getBankTransfersBankTransferIDHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BankTransfersSchema,
})

export const postBankTransfersBankTransferIDHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BankTransferDeleteByUrlParamSchema,
  response: BankTransfersSchema,
})

export const getBankTransfersBankTransferIDAttachmentsHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: z.object({ BankTransferID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBrandingThemesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BrandingThemesSchema,
})

export const getBrandingThemesBrandingThemeIDHandler = defineHandler({
  param: z.object({ BrandingThemeID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BrandingThemesSchema,
})

export const getBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: z.object({ BrandingThemeID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PaymentServicesSchema,
})

export const postBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: z.object({ BrandingThemeID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentServicesSchema,
  response: PaymentServicesSchema,
})

export const getBudgetsHandler = defineHandler({
  query: z.object({
    IDs: z.string().exactOptional(),
    DateTo: z.iso.date().exactOptional(),
    DateFrom: z.iso.date().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BudgetsSchema,
})

export const getBudgetsBudgetIDHandler = defineHandler({
  param: z.object({ BudgetID: z.uuid() }),
  query: z.object({ DateTo: z.iso.date().exactOptional(), DateFrom: z.iso.date().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BudgetsSchema,
})

export const getContactsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    IDs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    includeArchived: z.stringbool().exactOptional(),
    summaryOnly: z.stringbool().default(false).exactOptional(),
    searchTerm: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ContactsSchema,
})

export const putContactsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const postContactsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const getContactsContactNumberHandler = defineHandler({
  param: z.object({ ContactNumber: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ContactsSchema,
})

export const getContactsContactIDHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ContactsSchema,
})

export const postContactsContactIDHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const getContactsContactIDAttachmentsHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getContactsContactIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ ContactID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ContactID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ContactID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ContactID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getContactsContactIDCISSettingsHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: CISSettingsSchema,
})

export const getContactsContactIDHistoryHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putContactsContactIDHistoryHandler = defineHandler({
  param: z.object({ ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getContactGroupsHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ContactGroupsSchema,
})

export const putContactGroupsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactGroupsSchema,
  response: ContactGroupsSchema,
})

export const getContactGroupsContactGroupIDHandler = defineHandler({
  param: z.object({ ContactGroupID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ContactGroupsSchema,
})

export const postContactGroupsContactGroupIDHandler = defineHandler({
  param: z.object({ ContactGroupID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactGroupsSchema,
  response: ContactGroupsSchema,
})

export const putContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: z.object({ ContactGroupID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const deleteContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: z.object({ ContactGroupID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const deleteContactGroupsContactGroupIDContactsContactIDHandler = defineHandler({
  param: z.object({ ContactGroupID: z.uuid(), ContactID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getCreditNotesHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: CreditNotesSchema,
})

export const putCreditNotesHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const postCreditNotesHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const getCreditNotesCreditNoteIDHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: CreditNotesSchema,
})

export const postCreditNotesCreditNoteIDHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const getCreditNotesCreditNoteIDAttachmentsHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid(), FileName: z.string() }),
  query: z.object({ IncludeOnline: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getCreditNotesCreditNoteIDPdfHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const putCreditNotesCreditNoteIDAllocationsHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid(), AllocationID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AllocationSchema,
})

export const getCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: z.object({ CreditNoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getCurrenciesHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: CurrenciesSchema,
})

export const putCurrenciesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: CurrencySchema,
  response: CurrenciesSchema,
})

export const getExpenseClaimsHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ExpenseClaimsSchema,
})

export const putExpenseClaimsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ExpenseClaimsSchema,
  response: ExpenseClaimsSchema,
})

export const getExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: z.object({ ExpenseClaimID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ExpenseClaimsSchema,
})

export const postExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: z.object({ ExpenseClaimID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ExpenseClaimsSchema,
  response: ExpenseClaimsSchema,
})

export const getExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: z.object({ ExpenseClaimID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: z.object({ ExpenseClaimID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getInvoicesHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    IDs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    InvoiceNumbers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    ContactIDs: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    Statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    includeArchived: z.stringbool().exactOptional(),
    createdByMyApp: z.stringbool().exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    summaryOnly: z.stringbool().default(false).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    searchTerm: z.string().exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: InvoicesSchema,
})

export const putInvoicesHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    allowBackorders: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const postInvoicesHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    allowBackorders: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const getInvoicesInvoiceIDHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: InvoicesSchema,
})

export const postInvoicesInvoiceIDHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    allowBackorders: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const getInvoicesInvoiceIDPdfHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getInvoicesInvoiceIDAttachmentsHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getInvoicesInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid(), FileName: z.string() }),
  query: z.object({ IncludeOnline: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getInvoicesInvoiceIDOnlineInvoiceHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: OnlineInvoicesSchema,
})

export const postInvoicesInvoiceIDEmailHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: RequestEmptySchema,
})

export const getInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: z.object({ InvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getInvoiceRemindersSettingsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: InvoiceRemindersSchema,
})

export const getItemsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ItemsSchema,
})

export const putItemsHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const postItemsHandler = defineHandler({
  query: z.object({
    summarizeErrors: z.stringbool().default(false).exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const getItemsItemIDHandler = defineHandler({
  param: z.object({ ItemID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ItemsSchema,
})

export const postItemsItemIDHandler = defineHandler({
  param: z.object({ ItemID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const deleteItemsItemIDHandler = defineHandler({
  param: z.object({ ItemID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getItemsItemIDHistoryHandler = defineHandler({
  param: z.object({ ItemID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putItemsItemIDHistoryHandler = defineHandler({
  param: z.object({ ItemID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getJournalsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    paymentsOnly: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: JournalsSchema,
})

export const getJournalsJournalIDHandler = defineHandler({
  param: z.object({ JournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: JournalsSchema,
})

export const getJournalsJournalNumberHandler = defineHandler({
  param: z.object({
    JournalNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: JournalsSchema,
})

export const getLinkedTransactionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    LinkedTransactionID: z.uuid().exactOptional(),
    SourceTransactionID: z.uuid().exactOptional(),
    ContactID: z.uuid().exactOptional(),
    Status: z.string().exactOptional(),
    TargetTransactionID: z.uuid().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: LinkedTransactionsSchema,
})

export const putLinkedTransactionsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: LinkedTransactionSchema,
  response: LinkedTransactionsSchema,
})

export const getLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: z.object({ LinkedTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: LinkedTransactionsSchema,
})

export const postLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: z.object({ LinkedTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: LinkedTransactionsSchema,
  response: LinkedTransactionsSchema,
})

export const deleteLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: z.object({ LinkedTransactionID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getManualJournalsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ManualJournalsSchema,
})

export const putManualJournalsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const postManualJournalsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const getManualJournalsManualJournalIDHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ManualJournalsSchema,
})

export const postManualJournalsManualJournalIDHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const getManualJournalsManualJournalIDAttachmentsHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: z.object({ ManualJournalID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getOrganisationHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: OrganisationsSchema,
})

export const getOrganisationActionsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ActionsSchema,
})

export const getOrganisationOrganisationIDCISSettingsHandler = defineHandler({
  param: z.object({ OrganisationID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: CISOrgSettingsSchema,
})

export const getOverpaymentsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    References: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: OverpaymentsSchema,
})

export const getOverpaymentsOverpaymentIDHandler = defineHandler({
  param: z.object({ OverpaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: OverpaymentsSchema,
})

export const putOverpaymentsOverpaymentIDAllocationsHandler = defineHandler({
  param: z.object({ OverpaymentID: z.uuid() }),
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: z.object({ OverpaymentID: z.uuid(), AllocationID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AllocationSchema,
})

export const getOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: z.object({ OverpaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: z.object({ OverpaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPaymentsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: PaymentsSchema,
})

export const putPaymentsHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentsSchema,
  response: PaymentsSchema,
})

export const postPaymentsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentSchema,
  response: PaymentsSchema,
})

export const getPaymentsPaymentIDHandler = defineHandler({
  param: z.object({ PaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PaymentsSchema,
})

export const postPaymentsPaymentIDHandler = defineHandler({
  param: z.object({ PaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentDeleteSchema,
  response: PaymentsSchema,
})

export const getPaymentsPaymentIDHistoryHandler = defineHandler({
  param: z.object({ PaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putPaymentsPaymentIDHistoryHandler = defineHandler({
  param: z.object({ PaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPaymentServicesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PaymentServicesSchema,
})

export const putPaymentServicesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentServicesSchema,
  response: PaymentServicesSchema,
})

export const getPrepaymentsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    InvoiceNumbers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    References: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: PrepaymentsSchema,
})

export const getPrepaymentsPrepaymentIDHandler = defineHandler({
  param: z.object({ PrepaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PrepaymentsSchema,
})

export const putPrepaymentsPrepaymentIDAllocationsHandler = defineHandler({
  param: z.object({ PrepaymentID: z.uuid() }),
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: z.object({ PrepaymentID: z.uuid(), AllocationID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AllocationSchema,
})

export const getPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: z.object({ PrepaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: z.object({ PrepaymentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPurchaseOrdersHandler = defineHandler({
  query: z.object({
    Status: z.enum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']).exactOptional(),
    DateFrom: z.string().exactOptional(),
    DateTo: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: PurchaseOrdersSchema,
})

export const putPurchaseOrdersHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const postPurchaseOrdersHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderIDPdfHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PurchaseOrdersSchema,
})

export const postPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderNumberHandler = defineHandler({
  param: z.object({ PurchaseOrderNumber: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ PurchaseOrderID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getQuotesHandler = defineHandler({
  query: z.object({
    DateFrom: z.iso.date().exactOptional(),
    DateTo: z.iso.date().exactOptional(),
    ExpiryDateFrom: z.iso.date().exactOptional(),
    ExpiryDateTo: z.iso.date().exactOptional(),
    ContactID: z.uuid().exactOptional(),
    Status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    order: z.string().exactOptional(),
    QuoteNumber: z.string().exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: QuotesSchema,
})

export const putQuotesHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const postQuotesHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const getQuotesQuoteIDHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: QuotesSchema,
})

export const postQuotesQuoteIDHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const getQuotesQuoteIDHistoryHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putQuotesQuoteIDHistoryHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getQuotesQuoteIDPdfHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getQuotesQuoteIDAttachmentsHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getQuotesQuoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ QuoteID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getReceiptsHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ReceiptsSchema,
})

export const putReceiptsHandler = defineHandler({
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ReceiptsSchema,
  response: ReceiptsSchema,
})

export const getReceiptsReceiptIDHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReceiptsSchema,
})

export const postReceiptsReceiptIDHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid() }),
  query: z.object({
    unitdp: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ReceiptsSchema,
  response: ReceiptsSchema,
})

export const getReceiptsReceiptIDAttachmentsHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getReceiptsReceiptIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getReceiptsReceiptIDHistoryHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putReceiptsReceiptIDHistoryHandler = defineHandler({
  param: z.object({ ReceiptID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getRepeatingInvoicesHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: RepeatingInvoicesSchema,
})

export const putRepeatingInvoicesHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const postRepeatingInvoicesHandler = defineHandler({
  query: z.object({ summarizeErrors: z.stringbool().default(false).exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: RepeatingInvoicesSchema,
})

export const postRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: AttachmentsSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid(), AttachmentID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), contenttype: z.string() }),
})

export const putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid(), FileName: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: AttachmentsSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: HistoryRecordsSchema,
})

export const putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: z.object({ RepeatingInvoiceID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getReportsTenNinetyNineHandler = defineHandler({
  query: z.object({ reportYear: z.string().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportsSchema,
})

export const getReportsAgedPayablesByContactHandler = defineHandler({
  query: z.object({
    contactId: z.uuid(),
    date: z.iso.date().exactOptional(),
    fromDate: z.iso.date().exactOptional(),
    toDate: z.iso.date().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsAgedReceivablesByContactHandler = defineHandler({
  query: z.object({
    contactId: z.uuid(),
    date: z.iso.date().exactOptional(),
    fromDate: z.iso.date().exactOptional(),
    toDate: z.iso.date().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBalanceSheetHandler = defineHandler({
  query: z.object({
    date: z.iso.date().exactOptional(),
    periods: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
    trackingOptionID1: z.string().exactOptional(),
    trackingOptionID2: z.string().exactOptional(),
    standardLayout: z.stringbool().exactOptional(),
    paymentsOnly: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBankSummaryHandler = defineHandler({
  query: z.object({ fromDate: z.iso.date().exactOptional(), toDate: z.iso.date().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsReportIDHandler = defineHandler({
  param: z.object({ ReportID: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBudgetSummaryHandler = defineHandler({
  query: z.object({
    date: z.iso.date().exactOptional(),
    periods: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timeframe: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsExecutiveSummaryHandler = defineHandler({
  query: z.object({ date: z.iso.date().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsProfitAndLossHandler = defineHandler({
  query: z.object({
    fromDate: z.iso.date().exactOptional(),
    toDate: z.iso.date().exactOptional(),
    periods: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    timeframe: z.enum(['MONTH', 'QUARTER', 'YEAR']).exactOptional(),
    trackingCategoryID: z.string().exactOptional(),
    trackingCategoryID2: z.string().exactOptional(),
    trackingOptionID: z.string().exactOptional(),
    trackingOptionID2: z.string().exactOptional(),
    standardLayout: z.stringbool().exactOptional(),
    paymentsOnly: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsTrialBalanceHandler = defineHandler({
  query: z.object({
    date: z.iso.date().exactOptional(),
    paymentsOnly: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReportWithRowsSchema,
})

export const postSetupHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: SetupSchema,
  response: ImportSummaryObjectSchema,
})

export const getTaxRatesHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TaxRatesSchema,
})

export const putTaxRatesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TaxRatesSchema,
  response: TaxRatesSchema,
})

export const postTaxRatesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TaxRatesSchema,
  response: TaxRatesSchema,
})

export const getTaxRatesTaxTypeHandler = defineHandler({
  param: z.object({ TaxType: z.string() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TaxRatesSchema,
})

export const getTrackingCategoriesHandler = defineHandler({
  query: z.object({
    where: z.string().exactOptional(),
    order: z.string().exactOptional(),
    includeArchived: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TrackingCategoriesSchema,
})

export const putTrackingCategoriesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TrackingCategorySchema,
  response: TrackingCategoriesSchema,
})

export const getTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: z.object({ TrackingCategoryID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TrackingCategoriesSchema,
})

export const postTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: z.object({ TrackingCategoryID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TrackingCategorySchema,
  response: TrackingCategoriesSchema,
})

export const deleteTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: z.object({ TrackingCategoryID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TrackingCategoriesSchema,
})

export const putTrackingCategoriesTrackingCategoryIDOptionsHandler = defineHandler({
  param: z.object({ TrackingCategoryID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TrackingOptionSchema,
  response: TrackingOptionsSchema,
})

export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler = defineHandler(
  {
    param: z.object({ TrackingCategoryID: z.uuid(), TrackingOptionID: z.uuid() }),
    header: z.object({
      'xero-tenant-id': z.string(),
      'idempotency-key': z.string().exactOptional(),
    }),
    json: TrackingOptionSchema,
    response: TrackingOptionsSchema,
  },
)

export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler =
  defineHandler({
    param: z.object({ TrackingCategoryID: z.uuid(), TrackingOptionID: z.uuid() }),
    header: z.object({ 'xero-tenant-id': z.string() }),
    response: TrackingOptionsSchema,
  })

export const getUsersHandler = defineHandler({
  query: z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }),
  header: z.object({
    'xero-tenant-id': z.string(),
    'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: UsersSchema,
})

export const getUsersUserIDHandler = defineHandler({
  param: z.object({ UserID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: UsersSchema,
})
