import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressForOrganisationSchema = v.pipe(
  v.partial(
    v.object({
      AddressType: v.pipe(
        v.picklist(['POBOX', 'STREET', 'DELIVERY']),
        v.description('define the type of address'),
      ),
      AddressLine1: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine2: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine3: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine4: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      City: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('max length = 255')),
      Region: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('max length = 255')),
      PostalCode: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('max length = 50')),
      Country: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('max length = 50, [A-Z], [a-z] only'),
      ),
      AttentionTo: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('max length = 255'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } }),
)

export type AddressForOrganisation = v.InferOutput<typeof AddressForOrganisationSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      AddressType: v.pipe(
        v.picklist(['POBOX', 'STREET']),
        v.description('define the type of address'),
      ),
      AddressLine1: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine2: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine3: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      AddressLine4: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('max length = 500'),
      ),
      City: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('max length = 255')),
      Region: v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('max length = 255')),
      PostalCode: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('max length = 50')),
      Country: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('max length = 50, [A-Z], [a-z] only'),
      ),
      AttentionTo: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('max length = 255'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const PhoneSchema = v.pipe(
  v.partial(
    v.object({
      PhoneType: v.picklist(['DEFAULT', 'DDI', 'MOBILE', 'FAX', 'OFFICE']),
      PhoneNumber: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('max length = 50'),
      ),
      PhoneAreaCode: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(10)),
        v.description('max length = 10'),
      ),
      PhoneCountryCode: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20)),
        v.description('max length = 20'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const AccountTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('See Account Types'),
)

export type AccountType = v.InferOutput<typeof AccountTypeSchema>

export const CurrencyCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('3 letter alpha code for the currency – see list of currency codes'),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const ValidationErrorSchema = v.pipe(
  v.partial(v.object({ Message: v.pipe(v.string(), v.description('Validation error message')) })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const AccountSchema = v.pipe(
  v.object({
    Code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
        ),
        v.metadata({ examples: [4400] }),
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(150)),
        v.description('Name of account (max length = 150)'),
        v.metadata({ examples: ['Food Sales'] }),
      ),
    ),
    AccountID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
    ),
    Type: v.optional(AccountTypeSchema),
    BankAccountNumber: v.optional(
      v.pipe(v.string(), v.description('For bank accounts only (Account Type BANK)')),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
        v.description(
          'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
        ),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
        ),
      ),
    ),
    BankAccountType: v.optional(
      v.pipe(
        v.picklist(['BANK', 'CREDITCARD', 'PAYPAL', 'NONE', '']),
        v.description('For bank accounts only. See Bank Account types'),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    TaxType: v.optional(v.pipe(v.string(), v.description('The tax type from taxRates'))),
    EnablePaymentsToAccount: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean – describes whether account can have payments applied to it'),
      ),
    ),
    ShowInExpenseClaims: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean – describes whether account code is available for use with expense claims',
        ),
      ),
    ),
    Class: v.optional(
      v.pipe(
        v.picklist(['ASSET', 'EQUITY', 'EXPENSE', 'LIABILITY', 'REVENUE']),
        v.description('See Account Class Types'),
        v.metadata({ readOnly: true }),
      ),
    ),
    SystemAccount: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    ReportingCode: v.optional(v.pipe(v.string(), v.description('Shown if set'))),
    ReportingCodeName: v.optional(
      v.pipe(v.string(), v.description('Shown if set'), v.metadata({ readOnly: true })),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if an account has an attachment (read only)'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    CreatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
        ),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    AddToWatchlist: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
        ),
      ),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/accounts/' } }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.partial(v.object({ Accounts: v.array(AccountSchema) }))

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      AttachmentID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID for the file'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      FileName: v.pipe(
        v.string(),
        v.description('Name of the file'),
        v.metadata({ examples: ['xero-dev.jpg'] }),
      ),
      Url: v.pipe(
        v.string(),
        v.description('URL to the file on xero.com'),
        v.metadata({
          examples: [
            'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
          ],
        }),
      ),
      MimeType: v.pipe(
        v.string(),
        v.description('Type of file'),
        v.metadata({ examples: ['image/jpg'] }),
      ),
      ContentLength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Length of the file content'),
      ),
      IncludeOnline: v.pipe(v.boolean(), v.description('Include the file with the online invoice')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/attachments/' } }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentsSchema = v.partial(v.object({ Attachments: v.array(AttachmentSchema) }))

export type Attachments = v.InferOutput<typeof AttachmentsSchema>

export const PaginationSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.integer()),
    pageSize: v.pipe(v.number(), v.integer()),
    pageCount: v.pipe(v.number(), v.integer()),
    itemCount: v.pipe(v.number(), v.integer()),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const ContactPersonSchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.pipe(v.string(), v.description('First name of person')),
      LastName: v.pipe(v.string(), v.description('Last name of person')),
      EmailAddress: v.pipe(v.string(), v.description('Email address of person')),
      IncludeInEmails: v.pipe(
        v.boolean(),
        v.description(
          'boolean to indicate whether contact should be included on emails with invoices etc.',
        ),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } }),
)

export type ContactPerson = v.InferOutput<typeof ContactPersonSchema>

export const SalesTrackingCategorySchema = v.pipe(
  v.partial(
    v.object({
      TrackingCategoryName: v.pipe(
        v.string(),
        v.description('The default sales tracking category name for contacts'),
      ),
      TrackingOptionName: v.pipe(
        v.string(),
        v.description('The default purchase tracking category name for contacts'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  }),
)

export type SalesTrackingCategory = v.InferOutput<typeof SalesTrackingCategorySchema>

export const PaymentTermTypeSchema = v.picklist([
  'DAYSAFTERBILLDATE',
  'DAYSAFTERBILLMONTH',
  'OFCURRENTMONTH',
  'OFFOLLOWINGMONTH',
])

export type PaymentTermType = v.InferOutput<typeof PaymentTermTypeSchema>

export const BillSchema = v.pipe(
  v.partial(
    v.object({
      Day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of Month (0-31)')),
      Type: PaymentTermTypeSchema,
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  }),
)

export type Bill = v.InferOutput<typeof BillSchema>

export const PaymentTermSchema = v.pipe(
  v.partial(v.object({ Bills: BillSchema, Sales: BillSchema })),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  }),
)

export type PaymentTerm = v.InferOutput<typeof PaymentTermSchema>

export const BrandingThemeSchema = v.pipe(
  v.partial(
    v.object({
      BrandingThemeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      Name: v.pipe(v.string(), v.description('Name of branding theme')),
      LogoUrl: v.pipe(
        v.string(),
        v.description('The location of the image file used as the logo on this branding theme'),
      ),
      Type: v.pipe(v.literal('INVOICE'), v.description('Always INVOICE')),
      SortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer – ranked order of branding theme. The default branding theme has a value of 0',
        ),
      ),
      CreatedDateUTC: v.pipe(
        v.string(),
        v.description('UTC timestamp of creation date of branding theme'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
  }),
)

export type BrandingTheme = v.InferOutput<typeof BrandingThemeSchema>

export const BatchPaymentDetailsSchema = v.pipe(
  v.partial(
    v.object({
      BankAccountNumber: v.pipe(
        v.string(),
        v.description('Bank account number for use with Batch Payments'),
        v.metadata({ examples: ['123-456-1111111'] }),
      ),
      BankAccountName: v.pipe(
        v.string(),
        v.description('Name of bank for use with Batch Payments'),
        v.metadata({ examples: ['ACME Bank'] }),
      ),
      Details: v.pipe(
        v.string(),
        v.description(
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
        ),
        v.metadata({ examples: ['Hello World'] }),
      ),
      Code: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description(
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        ),
        v.metadata({ examples: ['ABC'] }),
      ),
      Reference: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description(
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        ),
        v.metadata({ examples: ['Foobar'] }),
      ),
    }),
  ),
  v.description('Bank details for use on a batch payment stored with each contact'),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/Contact/' } }),
)

export type BatchPaymentDetails = v.InferOutput<typeof BatchPaymentDetailsSchema>

export const AccountsReceivableSchema = v.partial(
  v.object({ Outstanding: v.number(), Overdue: v.number() }),
)

export type AccountsReceivable = v.InferOutput<typeof AccountsReceivableSchema>

export const AccountsPayableSchema = v.partial(
  v.object({ Outstanding: v.number(), Overdue: v.number() }),
)

export type AccountsPayable = v.InferOutput<typeof AccountsPayableSchema>

export const BalancesSchema = v.pipe(
  v.partial(
    v.object({
      AccountsReceivable: AccountsReceivableSchema,
      AccountsPayable: AccountsPayableSchema,
    }),
  ),
  v.description(
    'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
  ),
)

export type Balances = v.InferOutput<typeof BalancesSchema>

type ContactType = {
  ContactID?: string | undefined
  MergedToContactID?: string | undefined
  ContactNumber?: string | undefined
  AccountNumber?: string | undefined
  ContactStatus?: 'ACTIVE' | 'ARCHIVED' | 'GDPRREQUEST' | undefined
  Name?: string | undefined
  FirstName?: string | undefined
  LastName?: string | undefined
  CompanyNumber?: string | undefined
  EmailAddress?: string | undefined
  ContactPersons?: v.InferOutput<typeof ContactPersonSchema>[] | undefined
  BankAccountDetails?: string | undefined
  TaxNumber?: string | undefined
  TaxNumberType?: 'SSN' | 'EIN' | 'ITIN' | 'ATIN' | undefined
  AccountsReceivableTaxType?: string | undefined
  AccountsPayableTaxType?: string | undefined
  Addresses?: v.InferOutput<typeof AddressSchema>[] | undefined
  Phones?: v.InferOutput<typeof PhoneSchema>[] | undefined
  IsSupplier?: boolean | undefined
  IsCustomer?: boolean | undefined
  SalesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE' | undefined
  PurchasesDefaultLineAmountType?: 'INCLUSIVE' | 'EXCLUSIVE' | 'NONE' | undefined
  DefaultCurrency?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  XeroNetworkKey?: string | undefined
  SalesDefaultAccountCode?: string | undefined
  PurchasesDefaultAccountCode?: string | undefined
  SalesTrackingCategories?: v.InferOutput<typeof SalesTrackingCategorySchema>[] | undefined
  PurchasesTrackingCategories?: v.InferOutput<typeof SalesTrackingCategorySchema>[] | undefined
  TrackingCategoryName?: string | undefined
  TrackingCategoryOption?: string | undefined
  PaymentTerms?: v.InferOutput<typeof PaymentTermSchema> | undefined
  UpdatedDateUTC?: string | undefined
  ContactGroups?: v.InferOutput<typeof ContactGroupSchema>[] | undefined
  Website?: string | undefined
  BrandingTheme?: v.InferOutput<typeof BrandingThemeSchema> | undefined
  BatchPayments?: v.InferOutput<typeof BatchPaymentDetailsSchema> | undefined
  Discount?: number | undefined
  Balances?: v.InferOutput<typeof BalancesSchema> | undefined
  Attachments?: v.InferOutput<typeof AttachmentSchema>[] | undefined
  HasAttachments?: boolean | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  HasValidationErrors?: boolean | undefined
  StatusAttributeString?: string | undefined
}

export const ContactSchema: v.GenericSchema<ContactType> = v.pipe(
  v.object({
    ContactID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
    ),
    MergedToContactID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
        ),
      ),
    ),
    ContactNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
        ),
      ),
    ),
    AccountNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
        ),
      ),
    ),
    ContactStatus: v.optional(
      v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST']),
        v.description('Current status of a contact – see contact status types'),
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Full name of contact/organisation (max length = 255)'),
      ),
    ),
    FirstName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('First name of contact person (max length = 255)'),
      ),
    ),
    LastName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Last name of contact person (max length = 255)'),
      ),
    ),
    CompanyNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('Company registration number (max length = 50)'),
      ),
    ),
    EmailAddress: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Email address of contact person (umlauts not supported) (max length  = 255)',
        ),
      ),
    ),
    ContactPersons: v.optional(
      v.pipe(v.array(ContactPersonSchema), v.description('See contact persons')),
    ),
    BankAccountDetails: v.optional(
      v.pipe(v.string(), v.description('Bank account number of contact')),
    ),
    TaxNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
        ),
      ),
    ),
    TaxNumberType: v.optional(
      v.pipe(
        v.picklist(['SSN', 'EIN', 'ITIN', 'ATIN']),
        v.description(
          'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
        ),
      ),
    ),
    AccountsReceivableTaxType: v.optional(
      v.pipe(v.string(), v.description('The tax type from TaxRates')),
    ),
    AccountsPayableTaxType: v.optional(
      v.pipe(v.string(), v.description('The tax type from TaxRates')),
    ),
    Addresses: v.optional(
      v.pipe(
        v.array(AddressSchema),
        v.description('Store certain address types for a contact – see address types'),
      ),
    ),
    Phones: v.optional(
      v.pipe(
        v.array(PhoneSchema),
        v.description('Store certain phone types for a contact – see phone types'),
      ),
    ),
    IsSupplier: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
        ),
      ),
    ),
    IsCustomer: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
        ),
      ),
    ),
    SalesDefaultLineAmountType: v.optional(
      v.pipe(
        v.picklist(['INCLUSIVE', 'EXCLUSIVE', 'NONE']),
        v.description(
          'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
        ),
      ),
    ),
    PurchasesDefaultLineAmountType: v.optional(
      v.pipe(
        v.picklist(['INCLUSIVE', 'EXCLUSIVE', 'NONE']),
        v.description(
          'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
        ),
      ),
    ),
    DefaultCurrency: v.optional(CurrencyCodeSchema),
    XeroNetworkKey: v.optional(
      v.pipe(v.string(), v.description('Store XeroNetworkKey for contacts.')),
    ),
    SalesDefaultAccountCode: v.optional(
      v.pipe(v.string(), v.description('The default sales account code for contacts')),
    ),
    PurchasesDefaultAccountCode: v.optional(
      v.pipe(v.string(), v.description('The default purchases account code for contacts')),
    ),
    SalesTrackingCategories: v.optional(
      v.pipe(
        v.array(SalesTrackingCategorySchema),
        v.description('The default sales tracking categories for contacts'),
      ),
    ),
    PurchasesTrackingCategories: v.optional(
      v.pipe(
        v.array(SalesTrackingCategorySchema),
        v.description('The default purchases tracking categories for contacts'),
      ),
    ),
    TrackingCategoryName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
        ),
      ),
    ),
    TrackingCategoryOption: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
        ),
      ),
    ),
    PaymentTerms: v.optional(PaymentTermSchema),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to contact'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    ContactGroups: v.optional(
      v.pipe(
        v.array(v.lazy(() => ContactGroupSchema)),
        v.description('Displays which contact groups a contact is included in'),
      ),
    ),
    Website: v.optional(
      v.pipe(
        v.string(),
        v.description('Website address for contact (read only)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    BrandingTheme: v.optional(BrandingThemeSchema),
    BatchPayments: v.optional(BatchPaymentDetailsSchema),
    Discount: v.optional(
      v.pipe(
        v.number(),
        v.description('The default discount rate for the contact (read only)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Balances: v.optional(BalancesSchema),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a contact has an attachment'),
      v.metadata({ examples: ['false'] }),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays validation errors returned from the API'),
      ),
    ),
    HasValidationErrors: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a contact has an validation errors'),
      v.metadata({ examples: ['false'] }),
    ),
    StatusAttributeString: v.optional(v.pipe(v.string(), v.description('Status of object'))),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

type ContactGroupType = {
  Name?: string | undefined
  Status?: 'ACTIVE' | 'DELETED' | undefined
  ContactGroupID?: string | undefined
  Contacts?: v.InferOutput<typeof ContactSchema>[] | undefined
}

export const ContactGroupSchema: v.GenericSchema<ContactGroupType> = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.string(),
        v.description('The Name of the contact group. Required when creating a new contact  group'),
      ),
      Status: v.pipe(
        v.picklist(['ACTIVE', 'DELETED']),
        v.description(
          'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
        ),
      ),
      ContactGroupID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
      ),
      Contacts: v.pipe(
        v.array(v.lazy(() => ContactSchema)),
        v.description(
          'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
        ),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' },
  }),
)

export type ContactGroup = v.InferOutput<typeof ContactGroupSchema>

export const LineItemItemSchema = v.partial(
  v.object({
    Code: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('User defined item code (max length = 30)'),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('The name of the item (max length = 50)'),
    ),
    ItemID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for an Item'),
    ),
  }),
)

export type LineItemItem = v.InferOutput<typeof LineItemItemSchema>

export const LineItemTrackingSchema = v.pipe(
  v.partial(
    v.object({
      TrackingCategoryID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a tracking category'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      TrackingOptionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a tracking category option'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the tracking category'),
        v.metadata({ examples: ['Region'] }),
      ),
      Option: v.pipe(
        v.string(),
        v.description('See Tracking Options'),
        v.metadata({ examples: ['North'] }),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
  }),
)

export type LineItemTracking = v.InferOutput<typeof LineItemTrackingSchema>

export const TaxBreakdownComponentSchema = v.partial(
  v.object({
    TaxComponentId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID number of this component'),
    ),
    Type: v.pipe(
      v.picklist([
        'SYSGST/USCOUNTRY',
        'SYSGST/USSTATE',
        'SYSGST/USCOUNTY',
        'SYSGST/USCITY',
        'SYSGST/USSPECIAL',
      ]),
      v.description('The type of the jurisdiction'),
    ),
    Name: v.pipe(v.string(), v.description('The name of the jurisdiction')),
    TaxPercentage: v.pipe(v.number(), v.description('The percentage of the tax')),
    TaxAmount: v.pipe(v.number(), v.description('The amount of the tax')),
    TaxableAmount: v.pipe(v.number(), v.description('The amount that is taxable')),
    NonTaxableAmount: v.pipe(v.number(), v.description('The amount that is not taxable')),
    ExemptAmount: v.pipe(v.number(), v.description('The amount that is exempt')),
    StateAssignedNo: v.pipe(
      v.string(),
      v.description('The state assigned number of the jurisdiction'),
    ),
    JurisdictionRegion: v.pipe(
      v.string(),
      v.description('Name identifying the region within the country'),
    ),
  }),
)

export type TaxBreakdownComponent = v.InferOutput<typeof TaxBreakdownComponentSchema>

export const LineItemSchema = v.pipe(
  v.partial(
    v.object({
      LineItemID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('LineItem unique ID'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      Description: v.pipe(
        v.string(),
        v.description(
          'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
        ),
      ),
      Quantity: v.pipe(v.number(), v.description('LineItem Quantity')),
      UnitAmount: v.pipe(v.number(), v.description('LineItem Unit Amount')),
      ItemCode: v.pipe(v.string(), v.description('See Items')),
      AccountCode: v.pipe(v.string(), v.description('See Accounts')),
      AccountID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The associated account ID related to this line item'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      TaxType: v.pipe(v.string(), v.description('The tax type from TaxRates')),
      TaxAmount: v.pipe(
        v.number(),
        v.description(
          'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
        ),
      ),
      Item: LineItemItemSchema,
      LineAmount: v.pipe(
        v.number(),
        v.description(
          'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
        ),
      ),
      Tracking: v.pipe(
        v.array(LineItemTrackingSchema),
        v.description(
          'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
        ),
      ),
      DiscountRate: v.pipe(
        v.number(),
        v.description(
          'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
        ),
      ),
      DiscountAmount: v.pipe(
        v.number(),
        v.description(
          'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
        ),
      ),
      RepeatingInvoiceID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Repeating Invoice'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
      Taxability: v.pipe(
        v.picklist(['TAXABLE', 'NON_TAXABLE', 'EXEMPT', 'PART_TAXABLE', 'NOT_APPLICABLE']),
        v.description('The type of taxability'),
      ),
      SalesTaxCodeId: v.pipe(v.number(), v.description('The ID of the sales tax code')),
      TaxBreakdown: v.pipe(
        v.array(TaxBreakdownComponentSchema),
        v.description('An array of tax components defined for this line item'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
  }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const LineAmountTypesSchema = v.pipe(
  v.picklist(['Exclusive', 'Inclusive', 'NoTax']),
  v.description(
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  ),
)

export type LineAmountTypes = v.InferOutput<typeof LineAmountTypesSchema>

export const BankTransactionSchema = v.pipe(
  v.object({
    Type: v.pipe(
      v.picklist([
        'RECEIVE',
        'RECEIVE-OVERPAYMENT',
        'RECEIVE-PREPAYMENT',
        'SPEND',
        'SPEND-OVERPAYMENT',
        'SPEND-PREPAYMENT',
        'RECEIVE-TRANSFER',
        'SPEND-TRANSFER',
      ]),
      v.description('See Bank Transaction Types'),
    ),
    Contact: v.optional(ContactSchema),
    LineItems: v.pipe(v.array(LineItemSchema), v.description('See LineItems')),
    BankAccount: AccountSchema,
    IsReconciled: v.optional(
      v.pipe(v.boolean(), v.description('Boolean to show if transaction is reconciled')),
    ),
    Date: v.optional(v.pipe(v.string(), v.description('Date of transaction – YYYY-MM-DD'))),
    Reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
        ),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
        ),
      ),
    ),
    Url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL link to a source document – shown as “Go to App Name”'),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['AUTHORISED', 'DELETED', 'VOIDED']),
        v.description('See Bank Transaction Status Codes'),
      ),
    ),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    SubTotal: v.optional(
      v.pipe(v.number(), v.description('Total of bank transaction excluding taxes')),
    ),
    TotalTax: v.optional(v.pipe(v.number(), v.description('Total tax on bank transaction'))),
    Total: v.optional(v.pipe(v.number(), v.description('Total of bank transaction tax inclusive'))),
    BankTransactionID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for bank transaction'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
    ),
    PrepaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'], readOnly: true }),
      ),
    ),
    OverpaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'], readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate if a bank transaction has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/banktransactions/' },
  }),
)

export type BankTransaction = v.InferOutput<typeof BankTransactionSchema>

export const BankTransactionsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    BankTransactions: v.array(BankTransactionSchema),
  }),
)

export type BankTransactions = v.InferOutput<typeof BankTransactionsSchema>

export const TrackingReferenceSchema = v.pipe(
  v.object({
    TrackingCategoryID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for a tracking category'),
    ),
    TrackingOptionID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for a tracking category option'),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the tracking category'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Option: v.optional(
      v.pipe(v.string(), v.description('See Tracking Options'), v.metadata({ readOnly: true })),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  }),
)

export type TrackingReference = v.InferOutput<typeof TrackingReferenceSchema>

export const BankTransferSchema = v.pipe(
  v.object({
    FromBankAccount: AccountSchema,
    ToBankAccount: AccountSchema,
    Amount: v.pipe(v.number(), v.description('amount of the transaction')),
    Date: v.optional(v.pipe(v.string(), v.description('The date of the Transfer YYYY-MM-DD'))),
    BankTransferID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identifier of the Bank Transfer'),
        v.metadata({ readOnly: true }),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(v.number(), v.description('The currency rate'), v.metadata({ readOnly: true })),
    ),
    FromBankTransactionID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Bank Transaction ID for the source account'),
        v.metadata({ readOnly: true }),
      ),
    ),
    ToBankTransactionID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Bank Transaction ID for the destination account'),
        v.metadata({ readOnly: true }),
      ),
    ),
    FromIsReconciled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'The Bank Transaction boolean to show if it is reconciled for the source account',
      ),
      v.metadata({ examples: ['false'] }),
    ),
    ToIsReconciled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'The Bank Transaction boolean to show if it is reconciled for the destination account',
      ),
      v.metadata({ examples: ['false'] }),
    ),
    Reference: v.optional(v.pipe(v.string(), v.description('Reference for the transactions.'))),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate if a Bank Transfer has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    CreatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of creation date of bank transfer'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['AUTHORISED', 'DELETED']),
        v.description(
          'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    FromTracking: v.optional(
      v.pipe(
        v.array(TrackingReferenceSchema),
        v.description(
          'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
        ),
      ),
    ),
    ToTracking: v.optional(
      v.pipe(
        v.array(TrackingReferenceSchema),
        v.description(
          'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
        ),
      ),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  }),
)

export type BankTransfer = v.InferOutput<typeof BankTransferSchema>

export const BankTransfersSchema = v.partial(
  v.object({ BankTransfers: v.array(BankTransferSchema) }),
)

export type BankTransfers = v.InferOutput<typeof BankTransfersSchema>

export const BankTransferDeleteSchema = v.pipe(
  v.object({
    BankTransferID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for a bank transfer'),
    ),
    Status: v.pipe(
      v.optional(v.string(), 'DELETED'),
      v.description('The status of the bank transfer.'),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  }),
)

export type BankTransferDelete = v.InferOutput<typeof BankTransferDeleteSchema>

export const BankTransferDeleteByUrlParamSchema = v.pipe(
  v.object({
    Status: v.pipe(
      v.optional(v.string(), 'DELETED'),
      v.description('The status of the bank transfer.'),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  }),
)

export type BankTransferDeleteByUrlParam = v.InferOutput<typeof BankTransferDeleteByUrlParamSchema>

export const BankTransfersDeleteSchema = v.partial(
  v.object({ BankTransfers: v.array(BankTransferDeleteSchema) }),
)

export type BankTransfersDelete = v.InferOutput<typeof BankTransfersDeleteSchema>

export const InvoiceAddressSchema = v.partial(
  v.object({
    InvoiceAddressType: v.pipe(
      v.picklist(['FROM', 'TO']),
      v.description(
        'Indicates whether the address is defined as origin (FROM) or destination (TO)',
      ),
    ),
    AddressLine1: v.pipe(v.string(), v.description('First line of a physical address')),
    AddressLine2: v.pipe(v.string(), v.description('Second line of a physical address')),
    AddressLine3: v.pipe(v.string(), v.description('Third line of a physical address')),
    AddressLine4: v.pipe(v.string(), v.description('Fourth line of a physical address')),
    City: v.pipe(v.string(), v.description('City of a physical address')),
    Region: v.pipe(v.string(), v.description('Region or state of a physical address')),
    PostalCode: v.pipe(v.string(), v.description('Postal code of a physical address')),
    Country: v.pipe(v.string(), v.description('Country of a physical address')),
  }),
)

export type InvoiceAddress = v.InferOutput<typeof InvoiceAddressSchema>

type BatchPaymentType = {
  Account?: v.InferOutput<typeof AccountSchema> | undefined
  Reference?: string | undefined
  Particulars?: string | undefined
  Code?: string | undefined
  Details?: string | undefined
  Narrative?: string | undefined
  BatchPaymentID?: string | undefined
  DateString?: string | undefined
  Date?: string | undefined
  Amount?: number | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  Type?: 'PAYBATCH' | 'RECBATCH' | undefined
  Status?: 'AUTHORISED' | 'DELETED' | undefined
  TotalAmount?: number | undefined
  UpdatedDateUTC?: string | undefined
  IsReconciled?: boolean | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
}

export const BatchPaymentSchema: v.GenericSchema<BatchPaymentType> = v.pipe(
  v.partial(
    v.object({
      Account: AccountSchema,
      Reference: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        ),
      ),
      Particulars: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description(
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        ),
      ),
      Code: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(12)),
        v.description(
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        ),
      ),
      Details: v.pipe(
        v.string(),
        v.description(
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
        ),
      ),
      Narrative: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(18)),
        v.description('(UK Only) Only shows on the statement line in Xero. Max length =18'),
      ),
      BatchPaymentID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero generated unique identifier for the bank transaction (read-only)'),
        v.metadata({ readOnly: true }),
      ),
      DateString: v.pipe(
        v.string(),
        v.description('Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'),
      ),
      Date: v.pipe(
        v.string(),
        v.description('Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'),
      ),
      Amount: v.pipe(
        v.number(),
        v.description(
          'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
        ),
      ),
      Payments: v.pipe(v.array(v.lazy(() => PaymentSchema)), v.description('An array of payments')),
      Type: v.pipe(
        v.picklist(['PAYBATCH', 'RECBATCH']),
        v.description(
          'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
        ),
        v.metadata({ readOnly: true }),
      ),
      Status: v.pipe(
        v.picklist(['AUTHORISED', 'DELETED']),
        v.description(
          'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
        ),
        v.metadata({ readOnly: true }),
      ),
      TotalAmount: v.pipe(
        v.number(),
        v.description('The total of the payments that make up the batch (read-only)'),
        v.metadata({ readOnly: true }),
      ),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the payment'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      IsReconciled: v.pipe(
        v.boolean(),
        v.description(
          'Booelan that tells you if the batch payment has been reconciled (read-only)',
        ),
        v.metadata({ readOnly: true }),
      ),
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' },
  }),
)

export type BatchPayment = v.InferOutput<typeof BatchPaymentSchema>

type PaymentType = {
  Invoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  CreditNote?: v.InferOutput<typeof CreditNoteSchema> | undefined
  Prepayment?: v.InferOutput<typeof PrepaymentSchema> | undefined
  Overpayment?: v.InferOutput<typeof OverpaymentSchema> | undefined
  InvoiceNumber?: string | undefined
  CreditNoteNumber?: string | undefined
  BatchPayment?: v.InferOutput<typeof BatchPaymentSchema> | undefined
  Account?: v.InferOutput<typeof AccountSchema> | undefined
  Code?: string | undefined
  Date?: string | undefined
  CurrencyRate?: number | undefined
  Amount?: number | undefined
  BankAmount?: number | undefined
  Reference?: string | undefined
  IsReconciled?: boolean | undefined
  Status?: 'AUTHORISED' | 'DELETED' | undefined
  PaymentType?:
    | 'ACCRECPAYMENT'
    | 'ACCPAYPAYMENT'
    | 'ARCREDITPAYMENT'
    | 'APCREDITPAYMENT'
    | 'AROVERPAYMENTPAYMENT'
    | 'ARPREPAYMENTPAYMENT'
    | 'APPREPAYMENTPAYMENT'
    | 'APOVERPAYMENTPAYMENT'
    | undefined
  UpdatedDateUTC?: string | undefined
  UpdatedDateUTCString?: string | undefined
  PaymentID?: string | undefined
  BatchPaymentID?: string | undefined
  BankAccountNumber?: string | undefined
  Particulars?: string | undefined
  Details?: string | undefined
  HasAccount?: boolean | undefined
  HasValidationErrors?: boolean | undefined
  StatusAttributeString?: string | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  Warnings?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
}

export const PaymentSchema: v.GenericSchema<PaymentType> = v.pipe(
  v.object({
    Invoice: v.optional(v.lazy(() => InvoiceSchema)),
    CreditNote: v.optional(v.lazy(() => CreditNoteSchema)),
    Prepayment: v.optional(v.lazy(() => PrepaymentSchema)),
    Overpayment: v.optional(v.lazy(() => OverpaymentSchema)),
    InvoiceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Number of invoice or credit note you are applying payment to e.g.INV-4003'),
      ),
    ),
    CreditNoteNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Number of invoice or credit note you are applying payment to e.g. INV-4003'),
      ),
    ),
    BatchPayment: v.optional(v.lazy(() => BatchPaymentSchema)),
    Account: v.optional(AccountSchema),
    Code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
        ),
      ),
    ),
    Date: v.optional(
      v.pipe(
        v.string(),
        v.description('Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
        ),
      ),
    ),
    Amount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
        ),
      ),
    ),
    BankAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of the payment in the currency of the bank account.'),
      ),
    ),
    Reference: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional description for the payment e.g. Direct Debit'),
      ),
    ),
    IsReconciled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
        ),
      ),
    ),
    Status: v.optional(
      v.pipe(v.picklist(['AUTHORISED', 'DELETED']), v.description('The status of the payment.')),
    ),
    PaymentType: v.optional(
      v.pipe(
        v.picklist([
          'ACCRECPAYMENT',
          'ACCPAYPAYMENT',
          'ARCREDITPAYMENT',
          'APCREDITPAYMENT',
          'AROVERPAYMENTPAYMENT',
          'ARPREPAYMENTPAYMENT',
          'APPREPAYMENTPAYMENT',
          'APOVERPAYMENTPAYMENT',
        ]),
        v.description('See Payment Types.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the payment'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    UpdatedDateUTCString: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC ISO-8601 formatted timestamp of last update to the payment'),
        v.metadata({ examples: ['2019-11-14T18:10:38Z'], readOnly: true }),
      ),
    ),
    PaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
    ),
    BatchPaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Present if the payment was created as part of a batch.'),
        v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
      ),
    ),
    BankAccountNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The suppliers bank account number the payment is being made to'),
      ),
    ),
    Particulars: v.optional(
      v.pipe(
        v.string(),
        v.description('The suppliers bank account number the payment is being made to'),
      ),
    ),
    Details: v.optional(
      v.pipe(v.string(), v.description("The information to appear on the supplier's bank account")),
    ),
    HasAccount: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a contact has an validation errors'),
      v.metadata({ examples: ['false'] }),
    ),
    HasValidationErrors: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a contact has an validation errors'),
      v.metadata({ examples: ['false'] }),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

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
    | undefined
  Contact?: v.InferOutput<typeof ContactSchema> | undefined
  LineItems?: v.InferOutput<typeof LineItemSchema>[] | undefined
  Date?: string | undefined
  DueDate?: string | undefined
  LineAmountTypes?: v.InferOutput<typeof LineAmountTypesSchema> | undefined
  InvoiceNumber?: string | undefined
  Reference?: string | undefined
  BrandingThemeID?: string | undefined
  Url?: string | undefined
  CurrencyCode?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  CurrencyRate?: number | undefined
  Status?: 'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED' | undefined
  SentToContact?: boolean | undefined
  ExpectedPaymentDate?: string | undefined
  PlannedPaymentDate?: string | undefined
  CISDeduction?: number | undefined
  CISRate?: number | undefined
  SubTotal?: number | undefined
  TotalTax?: number | undefined
  Total?: number | undefined
  TotalDiscount?: number | undefined
  RoundingAmount?: number | undefined
  EnteredTotal?: number | undefined
  InvoiceID?: string | undefined
  RepeatingInvoiceID?: string | undefined
  HasAttachments?: boolean | undefined
  IsDiscounted?: boolean | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  Prepayments?: v.InferOutput<typeof PrepaymentSchema>[] | undefined
  Overpayments?: v.InferOutput<typeof OverpaymentSchema>[] | undefined
  AmountDue?: number | undefined
  AmountPaid?: number | undefined
  FullyPaidOnDate?: string | undefined
  AmountCredited?: number | undefined
  UpdatedDateUTC?: string | undefined
  UpdatedDateUTCString?: string | undefined
  CreditNotes?: v.InferOutput<typeof CreditNoteSchema>[] | undefined
  Attachments?: v.InferOutput<typeof AttachmentSchema>[] | undefined
  HasErrors?: boolean | undefined
  StatusAttributeString?: string | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  Warnings?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  InvoiceAddresses?: v.InferOutput<typeof InvoiceAddressSchema>[] | undefined
}

export const InvoiceSchema: v.GenericSchema<InvoiceType> = v.pipe(
  v.object({
    Type: v.optional(
      v.pipe(
        v.picklist([
          'ACCPAY',
          'ACCPAYCREDIT',
          'APOVERPAYMENT',
          'APPREPAYMENT',
          'ACCREC',
          'ACCRECCREDIT',
          'AROVERPAYMENT',
          'ARPREPAYMENT',
        ]),
        v.description('See Invoice Types'),
      ),
    ),
    Contact: v.optional(ContactSchema),
    LineItems: v.optional(v.pipe(v.array(LineItemSchema), v.description('See LineItems'))),
    Date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
        ),
      ),
    ),
    DueDate: v.optional(v.pipe(v.string(), v.description('Date invoice is due – YYYY-MM-DD'))),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    InvoiceNumber: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
        ),
      ),
    ),
    Reference: v.optional(
      v.pipe(v.string(), v.description('ACCREC only – additional reference number')),
    ),
    BrandingThemeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See BrandingThemes'),
      ),
    ),
    Url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL link to a source document – shown as “Go to [appName]” in the Xero app'),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
        ),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED']),
        v.description('See Invoice Status Codes'),
      ),
    ),
    SentToContact: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
        ),
      ),
    ),
    ExpectedPaymentDate: v.optional(
      v.pipe(
        v.string(),
        v.description('Shown on sales invoices (Accounts Receivable) when this has been set'),
      ),
    ),
    PlannedPaymentDate: v.optional(
      v.pipe(v.string(), v.description('Shown on bills (Accounts Payable) when this has been set')),
    ),
    CISDeduction: v.optional(
      v.pipe(
        v.number(),
        v.description('CIS deduction for UK contractors'),
        v.metadata({ readOnly: true }),
      ),
    ),
    CISRate: v.optional(
      v.pipe(
        v.number(),
        v.description('CIS Deduction rate for the organisation'),
        v.metadata({ readOnly: true }),
      ),
    ),
    SubTotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        ),
      ),
    ),
    TotalTax: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        ),
      ),
    ),
    Total: v.optional(
      v.pipe(
        v.number(),
        v.description(
          "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        ),
      ),
    ),
    TotalDiscount: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of discounts applied on the invoice line items'),
        v.metadata({ readOnly: true }),
      ),
    ),
    RoundingAmount: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
        ),
      ),
    ),
    EnteredTotal: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
        ),
      ),
    ),
    InvoiceID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for invoice'),
      ),
    ),
    RepeatingInvoiceID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for repeating invoices'),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if an invoice has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    IsDiscounted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('boolean to indicate if an invoice has a discount'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Payments: v.optional(
      v.pipe(
        v.array(v.lazy(() => PaymentSchema)),
        v.description('See Payments'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Prepayments: v.optional(
      v.pipe(
        v.array(v.lazy(() => PrepaymentSchema)),
        v.description('See Prepayments'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Overpayments: v.optional(
      v.pipe(
        v.array(v.lazy(() => OverpaymentSchema)),
        v.description('See Overpayments'),
        v.metadata({ readOnly: true }),
      ),
    ),
    AmountDue: v.optional(
      v.pipe(
        v.number(),
        v.description('Amount remaining to be paid on invoice'),
        v.metadata({ readOnly: true }),
      ),
    ),
    AmountPaid: v.optional(
      v.pipe(
        v.number(),
        v.description('Sum of payments received for invoice'),
        v.metadata({ readOnly: true }),
      ),
    ),
    FullyPaidOnDate: v.optional(
      v.pipe(
        v.string(),
        v.description('The date the invoice was fully paid. Only returned on fully paid invoices'),
        v.metadata({ readOnly: true }),
      ),
    ),
    AmountCredited: v.optional(
      v.pipe(
        v.number(),
        v.description('Sum of all credit notes, over-payments and pre-payments applied to invoice'),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the invoice'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    UpdatedDateUTCString: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC ISO-8601 formatted timestamp of last update to the invoice'),
        v.metadata({ examples: ['2019-11-14T18:10:38Z'], readOnly: true }),
      ),
    ),
    CreditNotes: v.optional(
      v.pipe(
        v.array(v.lazy(() => CreditNoteSchema)),
        v.description('Details of credit notes that have been applied to an invoice'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
    HasErrors: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a invoice has an validation errors'),
      v.metadata({ examples: ['false'] }),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
    InvoiceAddresses: v.optional(
      v.pipe(
        v.array(InvoiceAddressSchema),
        v.description('An array of addresses used to auto calculate sales tax'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

type PrepaymentType = {
  Type?: 'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT' | undefined
  Contact?: v.InferOutput<typeof ContactSchema> | undefined
  Date?: string | undefined
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED' | undefined
  LineAmountTypes?: v.InferOutput<typeof LineAmountTypesSchema> | undefined
  LineItems?: v.InferOutput<typeof LineItemSchema>[] | undefined
  SubTotal?: number | undefined
  TotalTax?: number | undefined
  Total?: number | undefined
  Reference?: string | undefined
  InvoiceNumber?: string | undefined
  UpdatedDateUTC?: string | undefined
  UpdatedDateUTCString?: string | undefined
  CurrencyCode?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  PrepaymentID?: string | undefined
  BrandingThemeID?: string | undefined
  CurrencyRate?: number | undefined
  RemainingCredit?: number | undefined
  Allocations?: v.InferOutput<typeof AllocationSchema>[] | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  AppliedAmount?: number | undefined
  HasAttachments?: boolean | undefined
  Attachments?: v.InferOutput<typeof AttachmentSchema>[] | undefined
}

export const PrepaymentSchema: v.GenericSchema<PrepaymentType> = v.pipe(
  v.object({
    Type: v.optional(
      v.pipe(
        v.picklist(['RECEIVE-PREPAYMENT', 'SPEND-PREPAYMENT', 'ARPREPAYMENT', 'APPREPAYMENT']),
        v.description('See Prepayment Types'),
      ),
    ),
    Contact: v.optional(ContactSchema),
    Date: v.optional(
      v.pipe(v.string(), v.description('The date the prepayment is created YYYY-MM-DD')),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['AUTHORISED', 'PAID', 'VOIDED']),
        v.description('See Prepayment Status Codes'),
      ),
    ),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    LineItems: v.optional(
      v.pipe(v.array(LineItemSchema), v.description('See Prepayment Line Items')),
    ),
    SubTotal: v.optional(
      v.pipe(v.number(), v.description('The subtotal of the prepayment excluding taxes')),
    ),
    TotalTax: v.optional(v.pipe(v.number(), v.description('The total tax on the prepayment'))),
    Total: v.optional(
      v.pipe(v.number(), v.description('The total of the prepayment(subtotal + total tax)')),
    ),
    Reference: v.optional(
      v.pipe(
        v.string(),
        v.description("Returns Invoice number field. Reference field isn't available."),
        v.metadata({ readOnly: true }),
      ),
    ),
    InvoiceNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('Returns Invoice number for prepayment receive document only.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the prepayment'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    UpdatedDateUTCString: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC ISO-8601 formatted timestamp of last update to the prepayment'),
        v.metadata({ examples: ['2019-11-14T18:10:38Z'], readOnly: true }),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    PrepaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier'),
      ),
    ),
    BrandingThemeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The unique identifier of the branding template applied to a receive prepayment',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
        ),
      ),
    ),
    RemainingCredit: v.optional(
      v.pipe(v.number(), v.description('The remaining credit balance on the prepayment')),
    ),
    Allocations: v.optional(
      v.pipe(v.array(v.lazy(() => AllocationSchema)), v.description('See Allocations')),
    ),
    Payments: v.optional(
      v.pipe(v.array(v.lazy(() => PaymentSchema)), v.description('See Payments')),
    ),
    AppliedAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of applied to an invoice'),
        v.metadata({ examples: [2] }),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if a prepayment has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    Attachments: v.optional(v.pipe(v.array(AttachmentSchema), v.description('See Attachments'))),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } }),
)

export type Prepayment = v.InferOutput<typeof PrepaymentSchema>

type AllocationType = {
  AllocationID?: string | undefined
  Invoice: v.InferOutput<typeof InvoiceSchema>
  Overpayment?: v.InferOutput<typeof OverpaymentSchema> | undefined
  Prepayment?: v.InferOutput<typeof PrepaymentSchema> | undefined
  CreditNote?: v.InferOutput<typeof CreditNoteSchema> | undefined
  Amount: number
  Date: string
  IsDeleted?: boolean | undefined
  StatusAttributeString?: string | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
}

export const AllocationSchema: v.GenericSchema<AllocationType> = v.pipe(
  v.object({
    AllocationID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier'),
      ),
    ),
    Invoice: v.lazy(() => InvoiceSchema),
    Overpayment: v.optional(v.lazy(() => OverpaymentSchema)),
    Prepayment: v.optional(v.lazy(() => PrepaymentSchema)),
    CreditNote: v.optional(v.lazy(() => CreditNoteSchema)),
    Amount: v.pipe(v.number(), v.description('the amount being applied to the invoice')),
    Date: v.pipe(v.string(), v.description('the date the allocation is applied YYYY-MM-DD.')),
    IsDeleted: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A flag that returns true when the allocation is succesfully deleted'),
        v.metadata({ readOnly: true }),
      ),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } }),
)

export type Allocation = v.InferOutput<typeof AllocationSchema>

type OverpaymentType = {
  Type?: 'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT' | undefined
  Contact?: v.InferOutput<typeof ContactSchema> | undefined
  Date?: string | undefined
  Status?: 'AUTHORISED' | 'PAID' | 'VOIDED' | undefined
  LineAmountTypes?: v.InferOutput<typeof LineAmountTypesSchema> | undefined
  LineItems?: v.InferOutput<typeof LineItemSchema>[] | undefined
  SubTotal?: number | undefined
  TotalTax?: number | undefined
  Total?: number | undefined
  UpdatedDateUTC?: string | undefined
  UpdatedDateUTCString?: string | undefined
  CurrencyCode?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  OverpaymentID?: string | undefined
  CurrencyRate?: number | undefined
  RemainingCredit?: number | undefined
  Allocations?: v.InferOutput<typeof AllocationSchema>[] | undefined
  AppliedAmount?: number | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  HasAttachments?: boolean | undefined
  Reference?: string | undefined
  Attachments?: v.InferOutput<typeof AttachmentSchema>[] | undefined
}

export const OverpaymentSchema: v.GenericSchema<OverpaymentType> = v.pipe(
  v.object({
    Type: v.optional(
      v.pipe(
        v.picklist(['RECEIVE-OVERPAYMENT', 'SPEND-OVERPAYMENT', 'AROVERPAYMENT']),
        v.description('See Overpayment Types'),
      ),
    ),
    Contact: v.optional(ContactSchema),
    Date: v.optional(
      v.pipe(v.string(), v.description('The date the overpayment is created YYYY-MM-DD')),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['AUTHORISED', 'PAID', 'VOIDED']),
        v.description('See Overpayment Status Codes'),
      ),
    ),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    LineItems: v.optional(
      v.pipe(v.array(LineItemSchema), v.description('See Overpayment Line Items')),
    ),
    SubTotal: v.optional(
      v.pipe(v.number(), v.description('The subtotal of the overpayment excluding taxes')),
    ),
    TotalTax: v.optional(v.pipe(v.number(), v.description('The total tax on the overpayment'))),
    Total: v.optional(
      v.pipe(v.number(), v.description('The total of the overpayment (subtotal + total tax)')),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the overpayment'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    UpdatedDateUTCString: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC ISO-8601 formatted timestamp of last update to the overpayment'),
        v.metadata({ examples: ['2019-11-14T18:10:38Z'], readOnly: true }),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    OverpaymentID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier'),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
        ),
      ),
    ),
    RemainingCredit: v.optional(
      v.pipe(v.number(), v.description('The remaining credit balance on the overpayment')),
    ),
    Allocations: v.optional(
      v.pipe(v.array(v.lazy(() => AllocationSchema)), v.description('See Allocations')),
    ),
    AppliedAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of applied to an invoice'),
        v.metadata({ examples: [2] }),
      ),
    ),
    Payments: v.optional(
      v.pipe(v.array(v.lazy(() => PaymentSchema)), v.description('See Payments')),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if a overpayment has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    Reference: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional description for Overpayment'),
        v.metadata({ examples: ['Ref for payment'] }),
      ),
    ),
    Attachments: v.optional(v.pipe(v.array(AttachmentSchema), v.description('See Attachments'))),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' },
  }),
)

export type Overpayment = v.InferOutput<typeof OverpaymentSchema>

type CreditNoteType = {
  Type?: 'ACCPAYCREDIT' | 'ACCRECCREDIT' | undefined
  Contact?: v.InferOutput<typeof ContactSchema> | undefined
  Date?: string | undefined
  DueDate?: string | undefined
  Status?: 'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED' | undefined
  LineAmountTypes?: v.InferOutput<typeof LineAmountTypesSchema> | undefined
  LineItems?: v.InferOutput<typeof LineItemSchema>[] | undefined
  SubTotal?: number | undefined
  TotalTax?: number | undefined
  Total?: number | undefined
  CISDeduction?: number | undefined
  CISRate?: number | undefined
  UpdatedDateUTC?: string | undefined
  UpdatedDateUTCString?: string | undefined
  CurrencyCode?: v.InferOutput<typeof CurrencyCodeSchema> | undefined
  FullyPaidOnDate?: string | undefined
  CreditNoteID?: string | undefined
  CreditNoteNumber?: string | undefined
  Reference?: string | undefined
  SentToContact?: boolean | undefined
  CurrencyRate?: number | undefined
  RemainingCredit?: number | undefined
  Allocations?: v.InferOutput<typeof AllocationSchema>[] | undefined
  AppliedAmount?: number | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  BrandingThemeID?: string | undefined
  StatusAttributeString?: string | undefined
  HasAttachments?: boolean | undefined
  HasErrors?: boolean | undefined
  ValidationErrors?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  Warnings?: v.InferOutput<typeof ValidationErrorSchema>[] | undefined
  InvoiceAddresses?: v.InferOutput<typeof InvoiceAddressSchema>[] | undefined
}

export const CreditNoteSchema: v.GenericSchema<CreditNoteType> = v.pipe(
  v.object({
    Type: v.optional(
      v.pipe(v.picklist(['ACCPAYCREDIT', 'ACCRECCREDIT']), v.description('See Credit Note Types')),
    ),
    Contact: v.optional(ContactSchema),
    Date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
        ),
      ),
    ),
    DueDate: v.optional(v.pipe(v.string(), v.description('Date invoice is due – YYYY-MM-DD'))),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED']),
        v.description('See Credit Note Status Codes'),
      ),
    ),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    LineItems: v.optional(v.pipe(v.array(LineItemSchema), v.description('See Invoice Line Items'))),
    SubTotal: v.optional(
      v.pipe(v.number(), v.description('The subtotal of the credit note excluding taxes')),
    ),
    TotalTax: v.optional(v.pipe(v.number(), v.description('The total tax on the credit note'))),
    Total: v.optional(
      v.pipe(v.number(), v.description('The total of the Credit Note(subtotal + total tax)')),
    ),
    CISDeduction: v.optional(
      v.pipe(
        v.number(),
        v.description('CIS deduction for UK contractors'),
        v.metadata({ readOnly: true }),
      ),
    ),
    CISRate: v.optional(
      v.pipe(
        v.number(),
        v.description('CIS Deduction rate for the organisation'),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to the credit note'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    UpdatedDateUTCString: v.optional(
      v.pipe(
        v.string(),
        v.description('UTC ISO-8601 formatted timestamp of last update to the credit note'),
        v.metadata({ examples: ['2019-11-14T18:10:38Z'], readOnly: true }),
      ),
    ),
    CurrencyCode: v.optional(
      v.pipe(CurrencyCodeSchema, v.description('The specified currency code')),
    ),
    FullyPaidOnDate: v.optional(
      v.pipe(v.string(), v.description('Date when credit note was fully paid(UTC format)')),
    ),
    CreditNoteID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier'),
      ),
    ),
    CreditNoteNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
        ),
      ),
    ),
    Reference: v.optional(
      v.pipe(v.string(), v.description('ACCRECCREDIT only – additional reference number')),
    ),
    SentToContact: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
        ),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
        ),
      ),
    ),
    RemainingCredit: v.optional(
      v.pipe(v.number(), v.description('The remaining credit balance on the Credit Note')),
    ),
    Allocations: v.optional(
      v.pipe(v.array(v.lazy(() => AllocationSchema)), v.description('See Allocations')),
    ),
    AppliedAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('The amount of applied to an invoice'),
        v.metadata({ examples: [2] }),
      ),
    ),
    Payments: v.optional(
      v.pipe(v.array(v.lazy(() => PaymentSchema)), v.description('See Payments')),
    ),
    BrandingThemeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See BrandingThemes'),
      ),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if a credit note has an attachment'),
      v.metadata({ examples: ['false'] }),
    ),
    HasErrors: v.pipe(
      v.optional(v.boolean(), false),
      v.description('A boolean to indicate if a credit note has an validation errors'),
      v.metadata({ examples: ['false'] }),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
    InvoiceAddresses: v.optional(
      v.pipe(
        v.array(InvoiceAddressSchema),
        v.description('An array of addresses used to auto calculate sales tax'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' },
  }),
)

export type CreditNote = v.InferOutput<typeof CreditNoteSchema>

export const BatchPaymentsSchema = v.partial(
  v.object({ BatchPayments: v.array(BatchPaymentSchema) }),
)

export type BatchPayments = v.InferOutput<typeof BatchPaymentsSchema>

export const BatchPaymentDeleteSchema = v.pipe(
  v.object({
    BatchPaymentID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero generated unique identifier for the bank transaction (read-only)'),
    ),
    Status: v.pipe(
      v.optional(v.string(), 'DELETED'),
      v.description('The status of the batch payment.'),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  }),
)

export type BatchPaymentDelete = v.InferOutput<typeof BatchPaymentDeleteSchema>

export const BatchPaymentDeleteByUrlParamSchema = v.pipe(
  v.object({
    Status: v.pipe(
      v.optional(v.string(), 'DELETED'),
      v.description('The status of the batch payment.'),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  }),
)

export type BatchPaymentDeleteByUrlParam = v.InferOutput<typeof BatchPaymentDeleteByUrlParamSchema>

export const BrandingThemesSchema = v.partial(
  v.object({ BrandingThemes: v.array(BrandingThemeSchema) }),
)

export type BrandingThemes = v.InferOutput<typeof BrandingThemesSchema>

export const PaymentServiceSchema = v.pipe(
  v.partial(
    v.object({
      PaymentServiceID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      PaymentServiceName: v.pipe(v.string(), v.description('Name of payment service')),
      PaymentServiceUrl: v.pipe(v.string(), v.description('The custom payment URL')),
      PayNowText: v.pipe(
        v.string(),
        v.description(
          'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
        ),
      ),
      PaymentServiceType: v.pipe(
        v.string(),
        v.description('This will always be CUSTOM for payment services created via the API.'),
      ),
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
  }),
)

export type PaymentService = v.InferOutput<typeof PaymentServiceSchema>

export const PaymentServicesSchema = v.partial(
  v.object({ PaymentServices: v.array(PaymentServiceSchema) }),
)

export type PaymentServices = v.InferOutput<typeof PaymentServicesSchema>

export const ContactsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Contacts: v.array(ContactSchema),
  }),
)

export type Contacts = v.InferOutput<typeof ContactsSchema>

export const BudgetBalanceSchema = v.partial(
  v.object({
    Period: v.pipe(v.string(), v.description('Period the amount applies to (e.g. “2019-08”)')),
    Amount: v.pipe(v.number(), v.description('LineItem Quantity')),
  }),
)

export type BudgetBalance = v.InferOutput<typeof BudgetBalanceSchema>

export const BudgetLineSchema = v.pipe(
  v.partial(
    v.object({
      AccountID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See Accounts'),
      ),
      AccountCode: v.pipe(
        v.string(),
        v.description('See Accounts'),
        v.metadata({ examples: [90] }),
      ),
      BudgetBalances: v.array(BudgetBalanceSchema),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } }),
)

export type BudgetLine = v.InferOutput<typeof BudgetLineSchema>

export const TrackingOptionSchema = v.pipe(
  v.partial(
    v.object({
      TrackingOptionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the tracking option e.g. Marketing, East (max length = 100)'),
      ),
      Status: v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
        v.description('The status of a tracking option'),
      ),
      TrackingCategoryID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  }),
)

export type TrackingOption = v.InferOutput<typeof TrackingOptionSchema>

export const TrackingCategorySchema = v.pipe(
  v.partial(
    v.object({
      TrackingCategoryID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
      ),
      TrackingOptionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
        ),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'The name of the tracking category e.g. Department, Region (max length = 100)',
        ),
      ),
      Option: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The option name of the tracking option e.g. East, West (max length = 100)'),
      ),
      Status: v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
        v.description('The status of a tracking category'),
      ),
      Options: v.pipe(v.array(TrackingOptionSchema), v.description('See Tracking Options')),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  }),
)

export type TrackingCategory = v.InferOutput<typeof TrackingCategorySchema>

export const BudgetSchema = v.pipe(
  v.partial(
    v.object({
      BudgetID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      CreatedIn: v.pipe(
        v.picklist(['XERO_ANALYTICS', 'BUDGETS_MANAGER']),
        v.description('The tool used to create the budget'),
      ),
      Type: v.pipe(
        v.picklist(['OVERALL', 'TRACKING']),
        v.description('Type of Budget. OVERALL or TRACKING'),
      ),
      Description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('The Budget description'),
      ),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('UTC timestamp of last update to budget'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      BudgetLines: v.array(BudgetLineSchema),
      Tracking: v.array(TrackingCategorySchema),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } }),
)

export type Budget = v.InferOutput<typeof BudgetSchema>

export const BudgetsSchema = v.partial(v.object({ Budgets: v.array(BudgetSchema) }))

export type Budgets = v.InferOutput<typeof BudgetsSchema>

export const CISSettingSchema = v.pipe(
  v.partial(
    v.object({
      CISEnabled: v.pipe(
        v.boolean(),
        v.description('Boolean that describes if the contact is a CIS Subcontractor'),
      ),
      Rate: v.pipe(
        v.number(),
        v.description(
          'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } }),
)

export type CISSetting = v.InferOutput<typeof CISSettingSchema>

export const CISSettingsSchema = v.partial(v.object({ CISSettings: v.array(CISSettingSchema) }))

export type CISSettings = v.InferOutput<typeof CISSettingsSchema>

export const CISOrgSettingSchema = v.pipe(
  v.partial(
    v.object({
      CISContractorEnabled: v.pipe(
        v.boolean(),
        v.description(
          'true or false - Boolean that describes if the organisation is a CIS Contractor',
        ),
      ),
      CISSubContractorEnabled: v.pipe(
        v.boolean(),
        v.description(
          'true or false - Boolean that describes if the organisation is a CIS SubContractor',
        ),
      ),
      Rate: v.pipe(
        v.number(),
        v.description('CIS Deduction rate for the organisation'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/organisation' },
  }),
)

export type CISOrgSetting = v.InferOutput<typeof CISOrgSettingSchema>

export const CISOrgSettingsSchema = v.partial(
  v.object({ CISSettings: v.array(CISOrgSettingSchema) }),
)

export type CISOrgSettings = v.InferOutput<typeof CISOrgSettingsSchema>

export const ContactGroupsSchema = v.partial(
  v.object({ ContactGroups: v.array(ContactGroupSchema) }),
)

export type ContactGroups = v.InferOutput<typeof ContactGroupsSchema>

export const RequestEmptySchema = v.pipe(
  v.partial(
    v.object({
      Status: v.pipe(
        v.string(),
        v.description('Need at least one field to create an empty JSON payload'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice/' } }),
)

export type RequestEmpty = v.InferOutput<typeof RequestEmptySchema>

export const CreditNotesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    CreditNotes: v.array(CreditNoteSchema),
  }),
)

export type CreditNotes = v.InferOutput<typeof CreditNotesSchema>

export const AllocationsSchema = v.partial(v.object({ Allocations: v.array(AllocationSchema) }))

export type Allocations = v.InferOutput<typeof AllocationsSchema>

export const CurrencySchema = v.pipe(
  v.partial(
    v.object({
      Code: CurrencyCodeSchema,
      Description: v.pipe(v.string(), v.description('Name of Currency')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/currencies/' } }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CurrenciesSchema = v.partial(v.object({ Currencies: v.array(CurrencySchema) }))

export type Currencies = v.InferOutput<typeof CurrenciesSchema>

export const ExternalLinkSchema = v.pipe(
  v.partial(
    v.object({
      LinkType: v.pipe(
        v.picklist(['Facebook', 'GooglePlus', 'LinkedIn', 'Twitter', 'Website']),
        v.description('See External link types'),
      ),
      Url: v.pipe(v.string(), v.description('URL for service e.g. http://twitter.com/xeroapi')),
      Description: v.string(),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  }),
)

export type ExternalLink = v.InferOutput<typeof ExternalLinkSchema>

export const EmployeeSchema = v.pipe(
  v.partial(
    v.object({
      EmployeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
      ),
      Status: v.pipe(
        v.picklist(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST', 'DELETED']),
        v.description('Current status of an employee – see contact status types'),
      ),
      FirstName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('First name of an employee (max length = 255)'),
      ),
      LastName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Last name of an employee (max length = 255)'),
      ),
      ExternalLink: ExternalLinkSchema,
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      StatusAttributeString: v.pipe(
        v.string(),
        v.description('A string to indicate if a invoice status'),
        v.metadata({ examples: ['ERROR'] }),
      ),
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/employees/' } }),
)

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeesSchema = v.partial(v.object({ Employees: v.array(EmployeeSchema) }))

export type Employees = v.InferOutput<typeof EmployeesSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      UserID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      EmailAddress: v.pipe(v.string(), v.description('Email address of user')),
      FirstName: v.pipe(v.string(), v.description('First name of user')),
      LastName: v.pipe(v.string(), v.description('Last name of user')),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('Timestamp of last change to user'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      IsSubscriber: v.pipe(
        v.boolean(),
        v.description('Boolean to indicate if user is the subscriber'),
      ),
      OrganisationRole: v.pipe(
        v.picklist([
          'READONLY',
          'INVOICEONLY',
          'STANDARD',
          'FINANCIALADVISER',
          'MANAGEDCLIENT',
          'CASHBOOKCLIENT',
          'UNKNOWN',
          'REMOVED',
        ]),
        v.description(
          'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
        ),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/users/' } }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ReceiptSchema = v.pipe(
  v.object({
    Date: v.optional(v.pipe(v.string(), v.description('Date of receipt – YYYY-MM-DD'))),
    Contact: v.optional(ContactSchema),
    LineItems: v.optional(v.array(LineItemSchema)),
    User: v.optional(UserSchema),
    Reference: v.optional(v.pipe(v.string(), v.description('Additional reference number'))),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    SubTotal: v.optional(v.pipe(v.number(), v.description('Total of receipt excluding taxes'))),
    TotalTax: v.optional(v.pipe(v.number(), v.description('Total tax on receipt'))),
    Total: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of receipt tax inclusive (i.e. SubTotal + TotalTax)'),
      ),
    ),
    ReceiptID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for receipt'),
      ),
    ),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'DECLINED', 'VOIDED']),
        v.description('Current status of receipt – see status types'),
      ),
    ),
    ReceiptNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Xero generated sequence number for receipt in current claim for a given user',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if a receipt has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    Url: v.optional(
      v.pipe(
        v.string(),
        v.description('URL link to a source document – shown as “Go to [appName]” in the Xero app'),
        v.metadata({ readOnly: true }),
      ),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/receipts/' } }),
)

export type Receipt = v.InferOutput<typeof ReceiptSchema>

export const ExpenseClaimSchema = v.pipe(
  v.partial(
    v.object({
      ExpenseClaimID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for an expense claim'),
      ),
      Status: v.pipe(
        v.picklist(['SUBMITTED', 'AUTHORISED', 'PAID', 'VOIDED', 'DELETED']),
        v.description('Current status of an expense claim – see status types'),
      ),
      Payments: v.pipe(v.array(PaymentSchema), v.description('See Payments')),
      User: UserSchema,
      Receipts: v.array(ReceiptSchema),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      Total: v.pipe(
        v.number(),
        v.description('The total of an expense claim being paid'),
        v.metadata({ readOnly: true }),
      ),
      AmountDue: v.pipe(
        v.number(),
        v.description('The amount due to be paid for an expense claim'),
        v.metadata({ readOnly: true }),
      ),
      AmountPaid: v.pipe(
        v.number(),
        v.description('The amount still to pay for an expense claim'),
        v.metadata({ readOnly: true }),
      ),
      PaymentDueDate: v.pipe(
        v.string(),
        v.description('The date when the expense claim is due to be paid YYYY-MM-DD'),
        v.metadata({ readOnly: true }),
      ),
      ReportingDate: v.pipe(
        v.string(),
        v.description('The date the expense claim will be reported in Xero YYYY-MM-DD'),
        v.metadata({ readOnly: true }),
      ),
      ReceiptID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
        ),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/expense-claims/' },
  }),
)

export type ExpenseClaim = v.InferOutput<typeof ExpenseClaimSchema>

export const ExpenseClaimsSchema = v.partial(
  v.object({ ExpenseClaims: v.array(ExpenseClaimSchema) }),
)

export type ExpenseClaims = v.InferOutput<typeof ExpenseClaimsSchema>

export const HistoryRecordSchema = v.pipe(
  v.partial(
    v.object({
      Details: v.pipe(v.string(), v.description('details')),
      Changes: v.pipe(v.string(), v.description('Name of branding theme')),
      User: v.pipe(v.string(), v.description('has a value of 0')),
      DateUTC: v.pipe(
        v.string(),
        v.description('UTC timestamp of creation date of branding theme'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/history-and-notes' },
  }),
)

export type HistoryRecord = v.InferOutput<typeof HistoryRecordSchema>

export const HistoryRecordsSchema = v.partial(
  v.object({ HistoryRecords: v.array(HistoryRecordSchema) }),
)

export type HistoryRecords = v.InferOutput<typeof HistoryRecordsSchema>

export const InvoicesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Invoices: v.array(InvoiceSchema),
  }),
)

export type Invoices = v.InferOutput<typeof InvoicesSchema>

export const OnlineInvoiceSchema = v.pipe(
  v.partial(
    v.object({
      OnlineInvoiceUrl: v.pipe(v.string(), v.description('the URL to an online invoice')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } }),
)

export type OnlineInvoice = v.InferOutput<typeof OnlineInvoiceSchema>

export const OnlineInvoicesSchema = v.partial(
  v.object({ OnlineInvoices: v.array(OnlineInvoiceSchema) }),
)

export type OnlineInvoices = v.InferOutput<typeof OnlineInvoicesSchema>

export const InvoiceReminderSchema = v.pipe(
  v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.description('setting for on or off')) })),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice-reminders/' },
  }),
)

export type InvoiceReminder = v.InferOutput<typeof InvoiceReminderSchema>

export const InvoiceRemindersSchema = v.partial(
  v.object({ InvoiceReminders: v.array(InvoiceReminderSchema) }),
)

export type InvoiceReminders = v.InferOutput<typeof InvoiceRemindersSchema>

export const PurchaseSchema = v.pipe(
  v.partial(
    v.object({
      UnitPrice: v.pipe(
        v.number(),
        v.description(
          'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
        ),
      ),
      AccountCode: v.pipe(
        v.string(),
        v.description(
          'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
        ),
      ),
      COGSAccountCode: v.pipe(
        v.string(),
        v.description(
          'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
        ),
      ),
      TaxType: v.pipe(v.string(), v.description('The tax type from TaxRates')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } }),
)

export type Purchase = v.InferOutput<typeof PurchaseSchema>

export const ItemSchema = v.pipe(
  v.object({
    Code: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(30)),
      v.description('User defined item code (max length = 30)'),
    ),
    InventoryAssetAccountCode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
        ),
      ),
    ),
    Name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The name of the item (max length = 50)'),
      ),
    ),
    IsSold: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
        ),
      ),
    ),
    IsPurchased: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
        ),
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('The sales description of the item (max length = 4000)'),
      ),
    ),
    PurchaseDescription: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('The purchase description of the item (max length = 4000)'),
      ),
    ),
    PurchaseDetails: v.optional(PurchaseSchema),
    SalesDetails: v.optional(PurchaseSchema),
    IsTrackedAsInventory: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
        ),
      ),
    ),
    TotalCostPool: v.optional(
      v.pipe(
        v.number(),
        v.description('The value of the item on hand. Calculated using average cost accounting.'),
      ),
    ),
    QuantityOnHand: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
        ),
      ),
    ),
    QuantityAvailable: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    QuantityOnBackOrder: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date in UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    ItemID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for an Item'),
      ),
    ),
    StatusAttributeString: v.optional(v.pipe(v.string(), v.description('Status of object'))),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ItemsSchema = v.partial(v.object({ Items: v.array(ItemSchema) }))

export type Items = v.InferOutput<typeof ItemsSchema>

export const JournalLineSchema = v.pipe(
  v.partial(
    v.object({
      JournalLineID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier for Journal'),
        v.metadata({ examples: ['7be9db36-3598-4755-ba5c-c2dbc8c4a7a2'] }),
      ),
      AccountID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See Accounts'),
        v.metadata({ examples: ['ceef66a5-a545-413b-9312-78a53caadbc4'] }),
      ),
      AccountCode: v.pipe(
        v.string(),
        v.description('See Accounts'),
        v.metadata({ examples: [90] }),
      ),
      AccountType: AccountTypeSchema,
      AccountName: v.pipe(
        v.string(),
        v.description('See AccountCodes'),
        v.metadata({ examples: ['Checking Account'] }),
      ),
      Description: v.pipe(
        v.string(),
        v.description(
          'The description from the source transaction line item. Only returned if populated.',
        ),
        v.metadata({ examples: ['My business checking account'] }),
      ),
      NetAmount: v.pipe(
        v.number(),
        v.description(
          'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
        ),
        v.metadata({ examples: [4130.98] }),
      ),
      GrossAmount: v.pipe(
        v.number(),
        v.description('Gross amount of journal line (NetAmount + TaxAmount).'),
        v.metadata({ examples: [4130.98] }),
      ),
      TaxAmount: v.pipe(
        v.number(),
        v.description('Total tax on a journal line'),
        v.metadata({ examples: [0], readOnly: true }),
      ),
      TaxType: v.pipe(v.string(), v.description('The tax type from taxRates')),
      TaxName: v.pipe(
        v.string(),
        v.description('see TaxRates'),
        v.metadata({ examples: ['Tax Exempt'] }),
      ),
      TrackingCategories: v.pipe(
        v.array(TrackingCategorySchema),
        v.description(
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
        ),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/journals#JournalLines' },
  }),
)

export type JournalLine = v.InferOutput<typeof JournalLineSchema>

export const JournalSchema = v.pipe(
  v.partial(
    v.object({
      JournalID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero identifier'),
      ),
      JournalDate: v.pipe(v.string(), v.description('Date the journal was posted')),
      JournalNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Xero generated journal number'),
      ),
      CreatedDateUTC: v.pipe(
        v.string(),
        v.description('Created date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      Reference: v.pipe(
        v.string(),
        v.description('reference field for additional indetifying information'),
      ),
      SourceID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identifier for the source transaction (e.g. InvoiceID)'),
      ),
      SourceType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The journal source type. The type of transaction that created the journal'),
      ),
      JournalLines: v.pipe(v.array(JournalLineSchema), v.description('See JournalLines')),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/journals/' } }),
)

export type Journal = v.InferOutput<typeof JournalSchema>

export const JournalsSchema = v.partial(
  v.object({
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Journals: v.array(JournalSchema),
  }),
)

export type Journals = v.InferOutput<typeof JournalsSchema>

export const LinkedTransactionSchema = v.pipe(
  v.partial(
    v.object({
      SourceTransactionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
        ),
      ),
      SourceLineItemID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The line item identifier from the source transaction.'),
      ),
      ContactID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
        ),
      ),
      TargetTransactionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
        ),
      ),
      TargetLineItemID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
        ),
      ),
      LinkedTransactionID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        ),
      ),
      Status: v.pipe(
        v.picklist(['APPROVED', 'DRAFT', 'ONDRAFT', 'BILLED', 'VOIDED']),
        v.description(
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
        ),
      ),
      Type: v.pipe(
        v.literal('BILLABLEEXPENSE'),
        v.description('This will always be BILLABLEEXPENSE. More types may be added in future.'),
      ),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('The last modified date in UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      SourceTransactionTypeCode: v.pipe(
        v.picklist(['ACCPAY', 'SPEND']),
        v.description(
          'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
        ),
      ),
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/linked-transactions/' },
  }),
)

export type LinkedTransaction = v.InferOutput<typeof LinkedTransactionSchema>

export const LinkedTransactionsSchema = v.partial(
  v.object({ LinkedTransactions: v.array(LinkedTransactionSchema) }),
)

export type LinkedTransactions = v.InferOutput<typeof LinkedTransactionsSchema>

export const ManualJournalLineSchema = v.pipe(
  v.partial(
    v.object({
      LineAmount: v.pipe(
        v.number(),
        v.description('total for line. Debits are positive, credits are negative value'),
        v.metadata({ examples: [-2569] }),
      ),
      AccountCode: v.pipe(
        v.string(),
        v.description('See Accounts'),
        v.metadata({ examples: [720] }),
      ),
      AccountID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See Accounts'),
      ),
      Description: v.pipe(
        v.string(),
        v.description('Description for journal line'),
        v.metadata({
          examples: ['Coded incorrectly Office Equipment should be Computer Equipment'],
        }),
      ),
      TaxType: v.pipe(v.string(), v.description('The tax type from TaxRates')),
      Tracking: v.pipe(
        v.array(TrackingCategorySchema),
        v.description(
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
        ),
      ),
      TaxAmount: v.pipe(
        v.number(),
        v.description('The calculated tax amount based on the TaxType and LineAmount'),
        v.metadata({ examples: [0] }),
      ),
      IsBlank: v.pipe(
        v.boolean(),
        v.description('is the line blank'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
  }),
)

export type ManualJournalLine = v.InferOutput<typeof ManualJournalLineSchema>

export const ManualJournalSchema = v.pipe(
  v.object({
    Narration: v.pipe(v.string(), v.description('Description of journal being posted')),
    JournalLines: v.optional(
      v.pipe(v.array(ManualJournalLineSchema), v.description('See JournalLines')),
    ),
    Date: v.optional(v.pipe(v.string(), v.description('Date journal was posted – YYYY-MM-DD'))),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'POSTED', 'DELETED', 'VOIDED', 'ARCHIVED']),
        v.description('See Manual Journal Status Codes'),
      ),
    ),
    Url: v.optional(
      v.pipe(
        v.string(),
        v.description('Url link to a source document – shown as “Go to [appName]” in the Xero app'),
      ),
    ),
    ShowOnCashBasisReports: v.optional(
      v.pipe(v.boolean(), v.description('Boolean – default is true if not specified')),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate if a manual journal has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    ManualJournalID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Manual Journal'),
      ),
    ),
    StatusAttributeString: v.optional(
      v.pipe(
        v.string(),
        v.description('A string to indicate if a invoice status'),
        v.metadata({ examples: ['ERROR'] }),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
  }),
)

export type ManualJournal = v.InferOutput<typeof ManualJournalSchema>

export const ManualJournalsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    ManualJournals: v.array(ManualJournalSchema),
  }),
)

export type ManualJournals = v.InferOutput<typeof ManualJournalsSchema>

export const ActionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.string(),
        v.description('Name of the actions for this organisation'),
        v.metadata({ examples: ['UseMulticurrency'] }),
      ),
      Status: v.pipe(
        v.picklist(['ALLOWED', 'NOT-ALLOWED']),
        v.description('Status of the action for this organisation'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const ActionsSchema = v.partial(v.object({ Actions: v.array(ActionSchema) }))

export type Actions = v.InferOutput<typeof ActionsSchema>

export const CountryCodeSchema = v.picklist([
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

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const TimeZoneSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Timezone specifications'),
)

export type TimeZone = v.InferOutput<typeof TimeZoneSchema>

export const OrganisationSchema = v.pipe(
  v.partial(
    v.object({
      OrganisationID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique Xero identifier'),
        v.metadata({ examples: ['8be9db36-3598-4755-ba5c-c2dbc8c4a7a2'] }),
      ),
      APIKey: v.pipe(
        v.string(),
        v.description('Display a unique key used for Xero-to-Xero transactions'),
      ),
      Name: v.pipe(v.string(), v.description('Display name of organisation shown in Xero')),
      LegalName: v.pipe(v.string(), v.description('Organisation name shown on Reports')),
      PaysTax: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
        ),
      ),
      Version: v.pipe(
        v.picklist([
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
        ]),
        v.description('See Version Types'),
      ),
      OrganisationType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Organisation Type'),
      ),
      BaseCurrency: CurrencyCodeSchema,
      CountryCode: CountryCodeSchema,
      IsDemoCompany: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if organisation is a demo company.'),
      ),
      OrganisationStatus: v.pipe(
        v.string(),
        v.description('Will be set to ACTIVE if you can connect to organisation via the Xero API'),
      ),
      RegistrationNumber: v.pipe(
        v.string(),
        v.description('Shows for New Zealand, Australian and UK organisations'),
      ),
      EmployerIdentificationNumber: v.pipe(v.string(), v.description('Shown if set. US Only.')),
      TaxNumber: v.pipe(
        v.string(),
        v.description(
          'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
        ),
      ),
      FinancialYearEndDay: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Calendar day e.g. 0-31'),
      ),
      FinancialYearEndMonth: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Calendar Month e.g. 1-12'),
      ),
      SalesTaxBasis: v.pipe(
        v.picklist([
          'PAYMENTS',
          'INVOICE',
          'NONE',
          'CASH',
          'ACCRUAL',
          'FLATRATECASH',
          'FLATRATEACCRUAL',
          'ACCRUALS',
        ]),
        v.description('The accounting basis used for tax returns. See Sales Tax Basis'),
      ),
      SalesTaxPeriod: v.pipe(
        v.picklist([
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
        ]),
        v.description('The frequency with which tax returns are processed. See Sales Tax Period'),
      ),
      DefaultSalesTax: v.pipe(
        v.string(),
        v.description('The default for LineAmountTypes on sales transactions'),
      ),
      DefaultPurchasesTax: v.pipe(
        v.string(),
        v.description('The default for LineAmountTypes on purchase transactions'),
      ),
      PeriodLockDate: v.pipe(v.string(), v.description('Shown if set. See lock dates')),
      EndOfYearLockDate: v.pipe(v.string(), v.description('Shown if set. See lock dates')),
      CreatedDateUTC: v.pipe(
        v.string(),
        v.description('Timestamp when the organisation was created in Xero'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      Timezone: TimeZoneSchema,
      OrganisationEntityType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Organisation Entity Type'),
      ),
      ShortCode: v.pipe(
        v.string(),
        v.description('A unique identifier for the organisation. Potential uses.'),
      ),
      Class: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
        ),
      ),
      Edition: v.pipe(
        v.picklist(['BUSINESS', 'PARTNER']),
        v.description(
          'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
        ),
      ),
      LineOfBusiness: v.pipe(
        v.string(),
        v.description('Description of business type as defined in Organisation settings'),
      ),
      Addresses: v.pipe(
        v.array(AddressForOrganisationSchema),
        v.description('Address details for organisation – see Addresses'),
      ),
      Phones: v.pipe(
        v.array(PhoneSchema),
        v.description('Phones details for organisation – see Phones'),
      ),
      ExternalLinks: v.pipe(
        v.array(ExternalLinkSchema),
        v.description(
          'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
        ),
      ),
      PaymentTerms: PaymentTermSchema,
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  }),
)

export type Organisation = v.InferOutput<typeof OrganisationSchema>

export const OrganisationsSchema = v.partial(
  v.object({ Organisations: v.array(OrganisationSchema) }),
)

export type Organisations = v.InferOutput<typeof OrganisationsSchema>

export const OverpaymentsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Overpayments: v.array(OverpaymentSchema),
  }),
)

export type Overpayments = v.InferOutput<typeof OverpaymentsSchema>

export const PaymentsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Payments: v.array(PaymentSchema),
  }),
)

export type Payments = v.InferOutput<typeof PaymentsSchema>

export const PaymentDeleteSchema = v.pipe(
  v.object({
    Status: v.pipe(v.optional(v.string(), 'DELETED'), v.description('The status of the payment.')),
  }),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } }),
)

export type PaymentDelete = v.InferOutput<typeof PaymentDeleteSchema>

export const PrepaymentsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    Prepayments: v.array(PrepaymentSchema),
  }),
)

export type Prepayments = v.InferOutput<typeof PrepaymentsSchema>

export const PurchaseOrderSchema = v.pipe(
  v.object({
    Contact: v.optional(ContactSchema),
    LineItems: v.optional(v.pipe(v.array(LineItemSchema), v.description('See LineItems'))),
    Date: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
        ),
      ),
    ),
    DeliveryDate: v.optional(
      v.pipe(v.string(), v.description('Date the goods are to be delivered – YYYY-MM-DD')),
    ),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    PurchaseOrderNumber: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
        ),
      ),
    ),
    Reference: v.optional(v.pipe(v.string(), v.description('Additional reference number'))),
    BrandingThemeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See BrandingThemes'),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']),
        v.description('See Purchase Order Status Codes'),
      ),
    ),
    SentToContact: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
        ),
      ),
    ),
    DeliveryAddress: v.optional(
      v.pipe(v.string(), v.description('The address the goods are to be delivered to')),
    ),
    AttentionTo: v.optional(
      v.pipe(v.string(), v.description('The person that the delivery is going to')),
    ),
    Telephone: v.optional(
      v.pipe(v.string(), v.description('The phone number for the person accepting the delivery')),
    ),
    DeliveryInstructions: v.optional(
      v.pipe(v.string(), v.description('A free text feild for instructions (500 characters max)')),
    ),
    ExpectedArrivalDate: v.optional(
      v.pipe(v.string(), v.description('The date the goods are expected to arrive.')),
    ),
    PurchaseOrderID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for purchase order'),
      ),
    ),
    CurrencyRate: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
        ),
      ),
    ),
    SubTotal: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of purchase order excluding taxes'),
        v.metadata({ readOnly: true }),
      ),
    ),
    TotalTax: v.optional(
      v.pipe(
        v.number(),
        v.description('Total tax on purchase order'),
        v.metadata({ readOnly: true }),
      ),
    ),
    Total: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)'),
        v.metadata({ readOnly: true }),
      ),
    ),
    TotalDiscount: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of discounts applied on the purchase order line items'),
        v.metadata({ readOnly: true }),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('boolean to indicate if a purchase order has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    UpdatedDateUTC: v.optional(
      v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
    ),
    StatusAttributeString: v.optional(
      v.pipe(v.string(), v.description('A string to indicate if a invoice status')),
    ),
    ValidationErrors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    ),
    Warnings: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of warning messages from the API'),
      ),
    ),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/purchase-orders/' },
  }),
)

export type PurchaseOrder = v.InferOutput<typeof PurchaseOrderSchema>

export const PurchaseOrdersSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    Warnings: v.pipe(
      v.array(ValidationErrorSchema),
      v.description('Displays array of warning messages from the API'),
    ),
    PurchaseOrders: v.array(PurchaseOrderSchema),
  }),
)

export type PurchaseOrders = v.InferOutput<typeof PurchaseOrdersSchema>

export const QuoteStatusCodesSchema = v.pipe(
  v.picklist(['DRAFT', 'SENT', 'DECLINED', 'ACCEPTED', 'INVOICED', 'DELETED']),
  v.description('The status of the quote.'),
)

export type QuoteStatusCodes = v.InferOutput<typeof QuoteStatusCodesSchema>

export const QuoteLineAmountTypesSchema = v.pipe(
  v.picklist(['EXCLUSIVE', 'INCLUSIVE', 'NOTAX']),
  v.description(
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  ),
)

export type QuoteLineAmountTypes = v.InferOutput<typeof QuoteLineAmountTypesSchema>

export const QuoteSchema = v.pipe(
  v.partial(
    v.object({
      QuoteID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'QuoteID GUID is automatically generated and is returned after create or GET.',
        ),
      ),
      QuoteNumber: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Unique alpha numeric code identifying a quote (Max Length = 255)'),
      ),
      Reference: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(4000)),
        v.description('Additional reference number'),
      ),
      Terms: v.pipe(v.pipe(v.string(), v.maxCodePoints(4000)), v.description('Terms of the quote')),
      Contact: ContactSchema,
      LineItems: v.pipe(v.array(LineItemSchema), v.description('See LineItems')),
      Date: v.pipe(
        v.string(),
        v.description(
          'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
        ),
      ),
      DateString: v.pipe(v.string(), v.description('Date the quote was issued (YYYY-MM-DD)')),
      ExpiryDate: v.pipe(v.string(), v.description('Date the quote expires – YYYY-MM-DD.')),
      ExpiryDateString: v.pipe(v.string(), v.description('Date the quote expires – YYYY-MM-DD.')),
      Status: QuoteStatusCodesSchema,
      CurrencyCode: CurrencyCodeSchema,
      CurrencyRate: v.pipe(
        v.number(),
        v.description('The currency rate for a multicurrency quote'),
      ),
      SubTotal: v.pipe(
        v.number(),
        v.description('Total of quote excluding taxes.'),
        v.metadata({ readOnly: true }),
      ),
      TotalTax: v.pipe(
        v.number(),
        v.description('Total tax on quote'),
        v.metadata({ readOnly: true }),
      ),
      Total: v.pipe(
        v.number(),
        v.description(
          'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
        ),
        v.metadata({ readOnly: true }),
      ),
      TotalDiscount: v.pipe(
        v.number(),
        v.description('Total of discounts applied on the quote line items'),
        v.metadata({ readOnly: true }),
      ),
      Title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Title text for the quote'),
      ),
      Summary: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(3000)),
        v.description('Summary text for the quote'),
      ),
      BrandingThemeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See BrandingThemes'),
      ),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('Last modified date UTC format'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      LineAmountTypes: v.pipe(
        QuoteLineAmountTypesSchema,
        v.description('See Quote Line Amount Types'),
      ),
      StatusAttributeString: v.pipe(
        v.string(),
        v.description('A string to indicate if a invoice status'),
      ),
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Displays array of validation error messages from the API'),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/Quotes/' } }),
)

export type Quote = v.InferOutput<typeof QuoteSchema>

export const QuotesSchema = v.partial(v.object({ Quotes: v.array(QuoteSchema) }))

export type Quotes = v.InferOutput<typeof QuotesSchema>

export const ReceiptsSchema = v.partial(v.object({ Receipts: v.array(ReceiptSchema) }))

export type Receipts = v.InferOutput<typeof ReceiptsSchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      Period: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)'),
      ),
      Unit: v.pipe(
        v.picklist(['WEEKLY', 'MONTHLY']),
        v.description('One of the following - WEEKLY or MONTHLY'),
      ),
      DueDate: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
        ),
      ),
      DueDateType: v.pipe(
        v.picklist([
          'DAYSAFTERBILLDATE',
          'DAYSAFTERBILLMONTH',
          'DAYSAFTERINVOICEDATE',
          'DAYSAFTERINVOICEMONTH',
          'OFCURRENTMONTH',
          'OFFOLLOWINGMONTH',
        ]),
        v.description('the payment terms'),
      ),
      StartDate: v.pipe(
        v.string(),
        v.description(
          'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
        ),
      ),
      NextScheduledDate: v.pipe(
        v.string(),
        v.description('The calendar date of the next invoice in the schedule to be generated'),
      ),
      EndDate: v.pipe(
        v.string(),
        v.description('Invoice end date – only returned if the template has an end date set'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const RepeatingInvoiceSchema = v.pipe(
  v.object({
    Type: v.optional(v.pipe(v.picklist(['ACCPAY', 'ACCREC']), v.description('See Invoice Types'))),
    Contact: v.optional(ContactSchema),
    Schedule: v.optional(ScheduleSchema),
    LineItems: v.optional(v.pipe(v.array(LineItemSchema), v.description('See LineItems'))),
    LineAmountTypes: v.optional(LineAmountTypesSchema),
    Reference: v.optional(
      v.pipe(v.string(), v.description('ACCREC only – additional reference number')),
    ),
    BrandingThemeID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('See BrandingThemes'),
      ),
    ),
    CurrencyCode: v.optional(CurrencyCodeSchema),
    Status: v.optional(
      v.pipe(
        v.picklist(['DRAFT', 'AUTHORISED', 'DELETED']),
        v.description('One of the following - DRAFT or AUTHORISED – See Invoice Status Codes'),
      ),
    ),
    SubTotal: v.optional(v.pipe(v.number(), v.description('Total of invoice excluding taxes'))),
    TotalTax: v.optional(v.pipe(v.number(), v.description('Total tax on invoice'))),
    Total: v.optional(
      v.pipe(
        v.number(),
        v.description('Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)'),
      ),
    ),
    RepeatingInvoiceID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for repeating invoice template'),
      ),
    ),
    ID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Xero generated unique identifier for repeating invoice template'),
      ),
    ),
    HasAttachments: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate if an invoice has an attachment'),
      v.metadata({ examples: ['false'], readOnly: true }),
    ),
    Attachments: v.optional(
      v.pipe(
        v.array(AttachmentSchema),
        v.description('Displays array of attachments from the API'),
      ),
    ),
    ApprovedForSending: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate whether the invoice has been approved for sending'),
      v.metadata({ examples: ['false'] }),
    ),
    SendCopy: v.pipe(
      v.optional(v.boolean(), false),
      v.description("Boolean to indicate whether a copy is sent to sender's email"),
      v.metadata({ examples: ['false'] }),
    ),
    MarkAsSent: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate whether the invoice in the Xero app displays as "sent"'),
      v.metadata({ examples: ['false'] }),
    ),
    IncludePDF: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Boolean to indicate whether to include PDF attachment'),
      v.metadata({ examples: ['false'] }),
    ),
  }),
  v.metadata({
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  }),
)

export type RepeatingInvoice = v.InferOutput<typeof RepeatingInvoiceSchema>

export const RepeatingInvoicesSchema = v.partial(
  v.object({ RepeatingInvoices: v.array(RepeatingInvoiceSchema) }),
)

export type RepeatingInvoices = v.InferOutput<typeof RepeatingInvoicesSchema>

export const RowTypeSchema = v.picklist(['Header', 'Section', 'Row', 'SummaryRow'])

export type RowType = v.InferOutput<typeof RowTypeSchema>

export const ReportAttributeSchema = v.pipe(
  v.partial(v.object({ Id: v.string(), Value: v.string() })),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } }),
)

export type ReportAttribute = v.InferOutput<typeof ReportAttributeSchema>

export const ReportCellSchema = v.partial(
  v.object({ Value: v.string(), Attributes: v.array(ReportAttributeSchema) }),
)

export type ReportCell = v.InferOutput<typeof ReportCellSchema>

export const ReportRowSchema = v.partial(
  v.object({ RowType: RowTypeSchema, Title: v.string(), Cells: v.array(ReportCellSchema) }),
)

export type ReportRow = v.InferOutput<typeof ReportRowSchema>

export const ReportRowsSchema = v.partial(
  v.object({
    RowType: RowTypeSchema,
    Title: v.string(),
    Cells: v.array(ReportCellSchema),
    Rows: v.array(ReportRowSchema),
  }),
)

export type ReportRows = v.InferOutput<typeof ReportRowsSchema>

export const ReportFieldsSchema = v.partial(
  v.object({ FieldID: v.string(), Description: v.string(), Value: v.string() }),
)

export type ReportFields = v.InferOutput<typeof ReportFieldsSchema>

export const ReportWithRowSchema = v.pipe(
  v.partial(
    v.object({
      ReportID: v.pipe(v.string(), v.description('ID of the Report')),
      ReportName: v.pipe(v.string(), v.description('Name of the report')),
      ReportTitle: v.pipe(v.string(), v.description('Title of the report')),
      ReportType: v.pipe(
        v.string(),
        v.description('The type of report (BalanceSheet,ProfitLoss, etc)'),
      ),
      ReportTitles: v.pipe(
        v.array(v.string()),
        v.description(
          'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
        ),
      ),
      ReportDate: v.pipe(v.string(), v.description('Date of report')),
      Rows: v.array(ReportRowsSchema),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('Updated Date'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      Fields: v.array(ReportFieldsSchema),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } }),
)

export type ReportWithRow = v.InferOutput<typeof ReportWithRowSchema>

export const ReportWithRowsSchema = v.partial(v.object({ Reports: v.array(ReportWithRowSchema) }))

export type ReportWithRows = v.InferOutput<typeof ReportWithRowsSchema>

export const TenNinetyNineContactSchema = v.partial(
  v.object({
    Box1: v.pipe(v.number(), v.description('Box 1 on 1099 Form')),
    Box2: v.pipe(v.number(), v.description('Box 2 on 1099 Form')),
    Box3: v.pipe(v.number(), v.description('Box 3 on 1099 Form')),
    Box4: v.pipe(v.number(), v.description('Box 4 on 1099 Form')),
    Box5: v.pipe(v.number(), v.description('Box 5 on 1099 Form')),
    Box6: v.pipe(v.number(), v.description('Box 6 on 1099 Form')),
    Box7: v.pipe(v.number(), v.description('Box 7 on 1099 Form')),
    Box8: v.pipe(v.number(), v.description('Box 8 on 1099 Form')),
    Box9: v.pipe(v.number(), v.description('Box 9 on 1099 Form')),
    Box10: v.pipe(v.number(), v.description('Box 10 on 1099 Form')),
    Box11: v.pipe(v.number(), v.description('Box 11 on 1099 Form')),
    Box13: v.pipe(v.number(), v.description('Box 13 on 1099 Form')),
    Box14: v.pipe(v.number(), v.description('Box 14 on 1099 Form')),
    Name: v.pipe(v.string(), v.description('Contact name on 1099 Form')),
    FederalTaxIDType: v.pipe(v.string(), v.description('Contact Fed Tax ID type')),
    City: v.pipe(v.string(), v.description('Contact city on 1099 Form')),
    Zip: v.pipe(v.string(), v.description('Contact zip on 1099 Form')),
    State: v.pipe(v.string(), v.description('Contact State on 1099 Form')),
    Email: v.pipe(v.string(), v.description('Contact email on 1099 Form')),
    StreetAddress: v.pipe(v.string(), v.description('Contact address on 1099 Form')),
    TaxID: v.pipe(v.string(), v.description('Contact tax id on 1099 Form')),
    ContactId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Contact contact id'),
    ),
    LegalName: v.pipe(v.string(), v.description('Contact legal name')),
    BusinessName: v.pipe(v.string(), v.description('Contact business name')),
    FederalTaxClassification: v.pipe(
      v.picklist([
        'SOLE_PROPRIETOR',
        'PARTNERSHIP',
        'TRUST_OR_ESTATE',
        'NONPROFIT',
        'C_CORP',
        'S_CORP',
        'OTHER',
      ]),
      v.description('Contact federal tax classification'),
    ),
  }),
)

export type TenNinetyNineContact = v.InferOutput<typeof TenNinetyNineContactSchema>

export const ReportSchema = v.pipe(
  v.partial(
    v.object({
      ReportName: v.pipe(v.string(), v.description('See Prepayment Types')),
      ReportType: v.pipe(v.literal('AgedPayablesByContact'), v.description('See Prepayment Types')),
      ReportTitle: v.pipe(v.string(), v.description('See Prepayment Types')),
      ReportDate: v.pipe(v.string(), v.description('Date of report')),
      UpdatedDateUTC: v.pipe(
        v.string(),
        v.description('Updated Date'),
        v.metadata({ examples: ['/Date(1573755038314)/'], readOnly: true }),
      ),
      Contacts: v.array(TenNinetyNineContactSchema),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportsSchema = v.partial(v.object({ Reports: v.array(ReportSchema) }))

export type Reports = v.InferOutput<typeof ReportsSchema>

export const TaxComponentSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('Name of Tax Component')),
      Rate: v.pipe(v.number(), v.description('Tax Rate (up to 4dp)')),
      IsCompound: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if Tax rate is compounded.'),
      ),
      IsNonRecoverable: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
        ),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } }),
)

export type TaxComponent = v.InferOutput<typeof TaxComponentSchema>

export const TaxRateSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('Name of tax rate')),
      TaxType: v.pipe(v.string(), v.description('The tax type')),
      TaxComponents: v.pipe(v.array(TaxComponentSchema), v.description('See TaxComponents')),
      Status: v.pipe(
        v.picklist(['ACTIVE', 'DELETED', 'ARCHIVED', 'PENDING']),
        v.description('See Status Codes'),
      ),
      ReportTaxType: v.pipe(
        v.picklist([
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
        ]),
        v.description('See ReportTaxTypes'),
      ),
      CanApplyToAssets: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
        ),
        v.metadata({ readOnly: true }),
      ),
      CanApplyToEquity: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
        ),
        v.metadata({ readOnly: true }),
      ),
      CanApplyToExpenses: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
        ),
        v.metadata({ readOnly: true }),
      ),
      CanApplyToLiabilities: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
        ),
        v.metadata({ readOnly: true }),
      ),
      CanApplyToRevenue: v.pipe(
        v.boolean(),
        v.description(
          'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
        ),
        v.metadata({ readOnly: true }),
      ),
      DisplayTaxRate: v.pipe(
        v.number(),
        v.description('Tax Rate (decimal to 4dp) e.g 12.5000'),
        v.metadata({ readOnly: true }),
      ),
      EffectiveRate: v.pipe(
        v.number(),
        v.description('Effective Tax Rate (decimal to 4dp) e.g 12.5000'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.metadata({ externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } }),
)

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const TaxRatesSchema = v.partial(v.object({ TaxRates: v.array(TaxRateSchema) }))

export type TaxRates = v.InferOutput<typeof TaxRatesSchema>

export const TaxTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('See Tax Types – can only be used on update calls'),
)

export type TaxType = v.InferOutput<typeof TaxTypeSchema>

export const ConversionDateSchema = v.pipe(
  v.partial(
    v.object({
      Month: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The month the organisation starts using Xero. Value is an integer between 1 and 12',
        ),
        v.metadata({ examples: [1] }),
      ),
      Year: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The year the organisation starts using Xero. Value is an integer greater than 2006',
        ),
        v.metadata({ examples: [2020] }),
      ),
    }),
  ),
  v.description('The date when the organisation starts using Xero'),
)

export type ConversionDate = v.InferOutput<typeof ConversionDateSchema>

export const BalanceDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Balance: v.pipe(
        v.number(),
        v.description(
          'The opening balances of the account. Debits are positive, credits are negative values',
        ),
      ),
      CurrencyCode: v.pipe(
        v.string(),
        v.description('The currency of the balance (Not required for base currency)'),
      ),
      CurrencyRate: v.pipe(
        v.number(),
        v.description(
          '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
        ),
      ),
    }),
  ),
  v.description('An array to specify multiple currency balances of an account'),
)

export type BalanceDetails = v.InferOutput<typeof BalanceDetailsSchema>

export const ConversionBalancesSchema = v.pipe(
  v.partial(
    v.object({
      AccountCode: v.pipe(v.string(), v.description('The account code for a account')),
      Balance: v.pipe(
        v.number(),
        v.description(
          'The opening balances of the account. Debits are positive, credits are negative values',
        ),
      ),
      BalanceDetails: v.array(BalanceDetailsSchema),
    }),
  ),
  v.description('Balance supplied for each account that has a value as at the conversion date.'),
)

export type ConversionBalances = v.InferOutput<typeof ConversionBalancesSchema>

export const SetupSchema = v.pipe(
  v.partial(
    v.object({
      ConversionDate: ConversionDateSchema,
      ConversionBalances: v.pipe(
        v.array(ConversionBalancesSchema),
        v.description(
          'Balance supplied for each account that has a value as at the conversion date.',
        ),
      ),
      Accounts: v.array(AccountSchema),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  }),
)

export type Setup = v.InferOutput<typeof SetupSchema>

export const ImportSummaryAccountsSchema = v.pipe(
  v.partial(
    v.object({
      Total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of accounts in the org'),
      ),
      New: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of new accounts created'),
      ),
      Updated: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of accounts updated'),
      ),
      Deleted: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of accounts deleted'),
      ),
      Locked: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of locked accounts'),
      ),
      System: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of system accounts'),
      ),
      Errored: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of accounts that had an error'),
      ),
      Present: v.boolean(),
      NewOrUpdated: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of new or updated accounts'),
      ),
    }),
  ),
  v.description('A summary of the accounts changes'),
)

export type ImportSummaryAccounts = v.InferOutput<typeof ImportSummaryAccountsSchema>

export const ImportSummaryOrganisationSchema = v.partial(v.object({ Present: v.boolean() }))

export type ImportSummaryOrganisation = v.InferOutput<typeof ImportSummaryOrganisationSchema>

export const ImportSummarySchema = v.pipe(
  v.partial(
    v.object({
      Accounts: ImportSummaryAccountsSchema,
      Organisation: ImportSummaryOrganisationSchema,
    }),
  ),
  v.description('A summary of the import from setup endpoint'),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  }),
)

export type ImportSummary = v.InferOutput<typeof ImportSummarySchema>

export const ImportSummaryObjectSchema = v.pipe(
  v.partial(v.object({ ImportSummary: ImportSummarySchema })),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  }),
)

export type ImportSummaryObject = v.InferOutput<typeof ImportSummaryObjectSchema>

export const TrackingCategoriesSchema = v.partial(
  v.object({ TrackingCategories: v.array(TrackingCategorySchema) }),
)

export type TrackingCategories = v.InferOutput<typeof TrackingCategoriesSchema>

export const TrackingOptionsSchema = v.partial(v.object({ Options: v.array(TrackingOptionSchema) }))

export type TrackingOptions = v.InferOutput<typeof TrackingOptionsSchema>

export const UsersSchema = v.partial(v.object({ Users: v.array(UserSchema) }))

export type Users = v.InferOutput<typeof UsersSchema>

export const ElementSchema = v.pipe(
  v.partial(
    v.object({
      ValidationErrors: v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Array of Validation Error message'),
      ),
      BatchPaymentID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID for batch payment object with validation error'),
      ),
      BankTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      CreditNoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      InvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ItemID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type Element = v.InferOutput<typeof ElementSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      ErrorNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('Exception number')),
      Type: v.pipe(v.string(), v.description('Exception type')),
      Message: v.pipe(v.string(), v.description('Exception message')),
      Elements: v.pipe(
        v.array(ElementSchema),
        v.description('Array of Elements of validation Errors'),
      ),
    }),
  ),
  v.metadata({
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = v.string()
export const SummarizeErrorsParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const UnitdpParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const IfModifiedSinceParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
export const IdempotencyKeyParamsSchema = v.string()
export const AllowBackordersParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const IncludeOnlineParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const SummaryOnlyParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const SearchTermParamsSchema = v.string()
export const FromDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const ToDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const PageSizeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AccountIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const AllocationIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const AttachmentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ContentTypeParamsSchema = v.string()
export const FileNameParamsSchema = v.string()
export const BatchPaymentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BankTransactionIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BankTransferIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BrandingThemeIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const BudgetIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ContactIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ContactGroupIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const CreditNoteIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const EmployeeIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ExpenseClaimIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const InvoiceIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ItemIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const JournalIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const JournalNumberParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LinkedTransactionIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ManualJournalIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OrganisationIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OverpaymentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PaymentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PrepaymentIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PurchaseOrderIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const QuoteIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ReceiptIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const RepeatingInvoiceIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const TrackingCategoryIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const TrackingOptionIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const UserIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const TaxTypeParamsSchema = v.string()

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
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: AccountsSchema,
})

export const putAccountsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AccountSchema,
  response: AccountsSchema,
})

export const getAccountsAccountIDHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AccountsSchema,
})

export const postAccountsAccountIDHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AccountsSchema,
  response: AccountsSchema,
})

export const deleteAccountsAccountIDHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AccountsSchema,
})

export const getAccountsAccountIDAttachmentsHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getAccountsAccountIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    AccountID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getBatchPaymentsHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: BatchPaymentsSchema,
})

export const putBatchPaymentsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BatchPaymentsSchema,
  response: BatchPaymentsSchema,
})

export const postBatchPaymentsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BatchPaymentDeleteSchema,
  response: BatchPaymentsSchema,
})

export const getBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: v.object({
    BatchPaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BatchPaymentsSchema,
})

export const postBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: v.object({
    BatchPaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BatchPaymentDeleteByUrlParamSchema,
  response: BatchPaymentsSchema,
})

export const getBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: v.object({
    BatchPaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: v.object({
    BatchPaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBankTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      References: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: BankTransactionsSchema,
})

export const putBankTransactionsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const postBankTransactionsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const getBankTransactionsBankTransactionIDHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BankTransactionsSchema,
})

export const postBankTransactionsBankTransactionIDHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransactionsSchema,
  response: BankTransactionsSchema,
})

export const getBankTransactionsBankTransactionIDAttachmentsHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: v.object({
    BankTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBankTransfersHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      includeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: BankTransfersSchema,
})

export const putBankTransfersHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransfersSchema,
  response: BankTransfersSchema,
})

export const postBankTransfersHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransfersDeleteSchema,
  response: BankTransfersSchema,
})

export const getBankTransfersBankTransferIDHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BankTransfersSchema,
})

export const postBankTransfersBankTransferIDHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BankTransferDeleteByUrlParamSchema,
  response: BankTransfersSchema,
})

export const getBankTransfersBankTransferIDAttachmentsHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: v.object({
    BankTransferID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getBrandingThemesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BrandingThemesSchema,
})

export const getBrandingThemesBrandingThemeIDHandler = defineHandler({
  param: v.object({
    BrandingThemeID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BrandingThemesSchema,
})

export const getBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: v.object({
    BrandingThemeID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaymentServicesSchema,
})

export const postBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: v.object({
    BrandingThemeID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentServicesSchema,
  response: PaymentServicesSchema,
})

export const getBudgetsHandler = defineHandler({
  query: v.partial(
    v.object({
      IDs: v.string(),
      DateTo: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      DateFrom: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BudgetsSchema,
})

export const getBudgetsBudgetIDHandler = defineHandler({
  param: v.object({
    BudgetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      DateTo: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      DateFrom: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: BudgetsSchema,
})

export const getContactsHandler = defineHandler({
  query: v.object({
    where: v.optional(v.string()),
    order: v.optional(v.string()),
    IDs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    includeArchived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    summaryOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    searchTerm: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: ContactsSchema,
})

export const putContactsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const postContactsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const getContactsContactNumberHandler = defineHandler({
  param: v.object({ ContactNumber: v.string() }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ContactsSchema,
})

export const getContactsContactIDHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ContactsSchema,
})

export const postContactsContactIDHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const getContactsContactIDAttachmentsHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getContactsContactIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getContactsContactIDCISSettingsHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: CISSettingsSchema,
})

export const getContactsContactIDHistoryHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putContactsContactIDHistoryHandler = defineHandler({
  param: v.object({
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getContactGroupsHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ContactGroupsSchema,
})

export const putContactGroupsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactGroupsSchema,
  response: ContactGroupsSchema,
})

export const getContactGroupsContactGroupIDHandler = defineHandler({
  param: v.object({
    ContactGroupID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ContactGroupsSchema,
})

export const postContactGroupsContactGroupIDHandler = defineHandler({
  param: v.object({
    ContactGroupID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactGroupsSchema,
  response: ContactGroupsSchema,
})

export const putContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: v.object({
    ContactGroupID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ContactsSchema,
  response: ContactsSchema,
})

export const deleteContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: v.object({
    ContactGroupID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const deleteContactGroupsContactGroupIDContactsContactIDHandler = defineHandler({
  param: v.object({
    ContactGroupID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    ContactID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getCreditNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: CreditNotesSchema,
})

export const putCreditNotesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const postCreditNotesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const getCreditNotesCreditNoteIDHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: CreditNotesSchema,
})

export const postCreditNotesCreditNoteIDHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: CreditNotesSchema,
  response: CreditNotesSchema,
})

export const getCreditNotesCreditNoteIDAttachmentsHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  query: v.object({
    IncludeOnline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getCreditNotesCreditNoteIDPdfHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const putCreditNotesCreditNoteIDAllocationsHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AllocationID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AllocationSchema,
})

export const getCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: v.object({
    CreditNoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getCurrenciesHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: CurrenciesSchema,
})

export const putCurrenciesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: CurrencySchema,
  response: CurrenciesSchema,
})

export const getExpenseClaimsHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: ExpenseClaimsSchema,
})

export const putExpenseClaimsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ExpenseClaimsSchema,
  response: ExpenseClaimsSchema,
})

export const getExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: v.object({
    ExpenseClaimID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ExpenseClaimsSchema,
})

export const postExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: v.object({
    ExpenseClaimID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ExpenseClaimsSchema,
  response: ExpenseClaimsSchema,
})

export const getExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: v.object({
    ExpenseClaimID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: v.object({
    ExpenseClaimID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getInvoicesHandler = defineHandler({
  query: v.object({
    where: v.optional(v.string()),
    order: v.optional(v.string()),
    IDs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    InvoiceNumbers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ContactIDs: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    ),
    Statuses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    includeArchived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    createdByMyApp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    summaryOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    searchTerm: v.optional(v.string()),
  }),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: InvoicesSchema,
})

export const putInvoicesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    allowBackorders: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const postInvoicesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    allowBackorders: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const getInvoicesInvoiceIDHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: InvoicesSchema,
})

export const postInvoicesInvoiceIDHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allowBackorders: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: InvoicesSchema,
  response: InvoicesSchema,
})

export const getInvoicesInvoiceIDPdfHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getInvoicesInvoiceIDAttachmentsHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getInvoicesInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  query: v.object({
    IncludeOnline: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getInvoicesInvoiceIDOnlineInvoiceHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: OnlineInvoicesSchema,
})

export const postInvoicesInvoiceIDEmailHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: RequestEmptySchema,
})

export const getInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: v.object({
    InvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getInvoiceRemindersSettingsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: InvoiceRemindersSchema,
})

export const getItemsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: ItemsSchema,
})

export const putItemsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const postItemsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    unitdp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const getItemsItemIDHandler = defineHandler({
  param: v.object({
    ItemID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ItemsSchema,
})

export const postItemsItemIDHandler = defineHandler({
  param: v.object({
    ItemID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ItemsSchema,
  response: ItemsSchema,
})

export const deleteItemsItemIDHandler = defineHandler({
  param: v.object({
    ItemID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getItemsItemIDHistoryHandler = defineHandler({
  param: v.object({
    ItemID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putItemsItemIDHistoryHandler = defineHandler({
  param: v.object({
    ItemID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getJournalsHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      paymentsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: JournalsSchema,
})

export const getJournalsJournalIDHandler = defineHandler({
  param: v.object({
    JournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: JournalsSchema,
})

export const getJournalsJournalNumberHandler = defineHandler({
  param: v.object({
    JournalNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: JournalsSchema,
})

export const getLinkedTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      LinkedTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      SourceTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.string(),
      TargetTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LinkedTransactionsSchema,
})

export const putLinkedTransactionsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: LinkedTransactionSchema,
  response: LinkedTransactionsSchema,
})

export const getLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: v.object({
    LinkedTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LinkedTransactionsSchema,
})

export const postLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: v.object({
    LinkedTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: LinkedTransactionsSchema,
  response: LinkedTransactionsSchema,
})

export const deleteLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: v.object({
    LinkedTransactionID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getManualJournalsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: ManualJournalsSchema,
})

export const putManualJournalsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const postManualJournalsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const getManualJournalsManualJournalIDHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ManualJournalsSchema,
})

export const postManualJournalsManualJournalIDHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ManualJournalsSchema,
  response: ManualJournalsSchema,
})

export const getManualJournalsManualJournalIDAttachmentsHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: v.object({
    ManualJournalID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getOrganisationHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: OrganisationsSchema,
})

export const getOrganisationActionsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ActionsSchema,
})

export const getOrganisationOrganisationIDCISSettingsHandler = defineHandler({
  param: v.object({
    OrganisationID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: CISOrgSettingsSchema,
})

export const getOverpaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      References: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: OverpaymentsSchema,
})

export const getOverpaymentsOverpaymentIDHandler = defineHandler({
  param: v.object({
    OverpaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: OverpaymentsSchema,
})

export const putOverpaymentsOverpaymentIDAllocationsHandler = defineHandler({
  param: v.object({
    OverpaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: v.object({
    OverpaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AllocationID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AllocationSchema,
})

export const getOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: v.object({
    OverpaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: v.object({
    OverpaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PaymentsSchema,
})

export const putPaymentsHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentsSchema,
  response: PaymentsSchema,
})

export const postPaymentsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentSchema,
  response: PaymentsSchema,
})

export const getPaymentsPaymentIDHandler = defineHandler({
  param: v.object({
    PaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaymentsSchema,
})

export const postPaymentsPaymentIDHandler = defineHandler({
  param: v.object({
    PaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentDeleteSchema,
  response: PaymentsSchema,
})

export const getPaymentsPaymentIDHistoryHandler = defineHandler({
  param: v.object({
    PaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putPaymentsPaymentIDHistoryHandler = defineHandler({
  param: v.object({
    PaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPaymentServicesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaymentServicesSchema,
})

export const putPaymentServicesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentServicesSchema,
  response: PaymentServicesSchema,
})

export const getPrepaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      InvoiceNumbers: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      References: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PrepaymentsSchema,
})

export const getPrepaymentsPrepaymentIDHandler = defineHandler({
  param: v.object({
    PrepaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PrepaymentsSchema,
})

export const putPrepaymentsPrepaymentIDAllocationsHandler = defineHandler({
  param: v.object({
    PrepaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: AllocationsSchema,
  response: AllocationsSchema,
})

export const deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: v.object({
    PrepaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AllocationID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AllocationSchema,
})

export const getPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: v.object({
    PrepaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: v.object({
    PrepaymentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPurchaseOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      Status: v.picklist(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED']),
      DateFrom: v.string(),
      DateTo: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: PurchaseOrdersSchema,
})

export const putPurchaseOrdersHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const postPurchaseOrdersHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderIDPdfHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PurchaseOrdersSchema,
})

export const postPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PurchaseOrdersSchema,
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderNumberHandler = defineHandler({
  param: v.object({ PurchaseOrderNumber: v.string() }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PurchaseOrdersSchema,
})

export const getPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    PurchaseOrderID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getQuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      DateFrom: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      DateTo: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ExpiryDateFrom: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ExpiryDateTo: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      ContactID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      order: v.string(),
      QuoteNumber: v.string(),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: QuotesSchema,
})

export const putQuotesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const postQuotesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const getQuotesQuoteIDHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: QuotesSchema,
})

export const postQuotesQuoteIDHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: QuotesSchema,
  response: QuotesSchema,
})

export const getQuotesQuoteIDHistoryHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putQuotesQuoteIDHistoryHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getQuotesQuoteIDPdfHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
})

export const getQuotesQuoteIDAttachmentsHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getQuotesQuoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    QuoteID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getReceiptsHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: ReceiptsSchema,
})

export const putReceiptsHandler = defineHandler({
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ReceiptsSchema,
  response: ReceiptsSchema,
})

export const getReceiptsReceiptIDHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReceiptsSchema,
})

export const postReceiptsReceiptIDHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      unitdp: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ReceiptsSchema,
  response: ReceiptsSchema,
})

export const getReceiptsReceiptIDAttachmentsHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getReceiptsReceiptIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getReceiptsReceiptIDHistoryHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putReceiptsReceiptIDHistoryHandler = defineHandler({
  param: v.object({
    ReceiptID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getRepeatingInvoicesHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: RepeatingInvoicesSchema,
})

export const putRepeatingInvoicesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const postRepeatingInvoicesHandler = defineHandler({
  query: v.object({
    summarizeErrors: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: RepeatingInvoicesSchema,
})

export const postRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: RepeatingInvoicesSchema,
  response: RepeatingInvoicesSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: AttachmentsSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    AttachmentID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() }),
})

export const putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    FileName: v.string(),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: AttachmentsSchema,
})

export const getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: HistoryRecordsSchema,
})

export const putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: v.object({
    RepeatingInvoiceID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: HistoryRecordsSchema,
  response: HistoryRecordsSchema,
})

export const getReportsTenNinetyNineHandler = defineHandler({
  query: v.partial(v.object({ reportYear: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportsSchema,
})

export const getReportsAgedPayablesByContactHandler = defineHandler({
  query: v.object({
    contactId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    fromDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsAgedReceivablesByContactHandler = defineHandler({
  query: v.object({
    contactId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    fromDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    toDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBalanceSheetHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      periods: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timeframe: v.picklist(['MONTH', 'QUARTER', 'YEAR']),
      trackingOptionID1: v.string(),
      trackingOptionID2: v.string(),
      standardLayout: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      paymentsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBankSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      fromDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      toDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsReportIDHandler = defineHandler({
  param: v.object({ ReportID: v.string() }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsBudgetSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      periods: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timeframe: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsExecutiveSummaryHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsProfitAndLossHandler = defineHandler({
  query: v.partial(
    v.object({
      fromDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      toDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      periods: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      timeframe: v.picklist(['MONTH', 'QUARTER', 'YEAR']),
      trackingCategoryID: v.string(),
      trackingCategoryID2: v.string(),
      trackingOptionID: v.string(),
      trackingOptionID2: v.string(),
      standardLayout: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      paymentsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const getReportsTrialBalanceHandler = defineHandler({
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      paymentsOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReportWithRowsSchema,
})

export const postSetupHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: SetupSchema,
  response: ImportSummaryObjectSchema,
})

export const getTaxRatesHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TaxRatesSchema,
})

export const putTaxRatesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TaxRatesSchema,
  response: TaxRatesSchema,
})

export const postTaxRatesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TaxRatesSchema,
  response: TaxRatesSchema,
})

export const getTaxRatesTaxTypeHandler = defineHandler({
  param: v.object({ TaxType: v.string() }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TaxRatesSchema,
})

export const getTrackingCategoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      where: v.string(),
      order: v.string(),
      includeArchived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TrackingCategoriesSchema,
})

export const putTrackingCategoriesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TrackingCategorySchema,
  response: TrackingCategoriesSchema,
})

export const getTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: v.object({
    TrackingCategoryID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TrackingCategoriesSchema,
})

export const postTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: v.object({
    TrackingCategoryID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TrackingCategorySchema,
  response: TrackingCategoriesSchema,
})

export const deleteTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: v.object({
    TrackingCategoryID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TrackingCategoriesSchema,
})

export const putTrackingCategoriesTrackingCategoryIDOptionsHandler = defineHandler({
  param: v.object({
    TrackingCategoryID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TrackingOptionSchema,
  response: TrackingOptionsSchema,
})

export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler = defineHandler(
  {
    param: v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    json: TrackingOptionSchema,
    response: TrackingOptionsSchema,
  },
)

export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler =
  defineHandler({
    param: v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
    header: v.object({ 'xero-tenant-id': v.string() }),
    response: TrackingOptionsSchema,
  })

export const getUsersHandler = defineHandler({
  query: v.partial(v.object({ where: v.string(), order: v.string() })),
  header: v.object({
    'xero-tenant-id': v.string(),
    'if-modified-since': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: UsersSchema,
})

export const getUsersUserIDHandler = defineHandler({
  param: v.object({
    UserID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: UsersSchema,
})
