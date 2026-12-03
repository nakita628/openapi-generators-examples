import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AddressForOrganisationSchema = type({
  'AddressType?': type("'POBOX' | 'STREET' | 'DELIVERY'").describe('define the type of address'),
  'AddressLine1?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine2?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine3?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine4?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'City?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
  'Region?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
  'PostalCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('max length = 50'),
  'Country?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('max length = 50, [A-Z], [a-z] only'),
  'AttentionTo?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
})

export type AddressForOrganisation = typeof AddressForOrganisationSchema.infer

export const AddressSchema = type({
  'AddressType?': type("'POBOX' | 'STREET'").describe('define the type of address'),
  'AddressLine1?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine2?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine3?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'AddressLine4?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('max length = 500'),
  'City?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
  'Region?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
  'PostalCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('max length = 50'),
  'Country?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('max length = 50, [A-Z], [a-z] only'),
  'AttentionTo?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('max length = 255'),
})

export type Address = typeof AddressSchema.infer

export const PhoneSchema = type({
  'PhoneType?': "'DEFAULT' | 'DDI' | 'MOBILE' | 'FAX' | 'OFFICE'",
  'PhoneNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('max length = 50'),
  'PhoneAreaCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('max length = 10'),
  'PhoneCountryCode?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('max length = 20'),
})

export type Phone = typeof PhoneSchema.infer

export const AccountTypeSchema = type
  .enumerated(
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
  )
  .describe('See Account Types')

export type AccountType = typeof AccountTypeSchema.infer

export const CurrencyCodeSchema = type
  .enumerated(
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
  )
  .describe('3 letter alpha code for the currency – see list of currency codes')

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const ValidationErrorSchema = type({
  'Message?': type('string').describe('Validation error message'),
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const AccountSchema = type({
  'Code?': type('string').describe(
    'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Name of account (max length = 150)'),
  'AccountID?': type('string.uuid').describe(
    'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
  ),
  'Type?': AccountTypeSchema,
  'BankAccountNumber?': type('string').describe('For bank accounts only (Account Type BANK)'),
  'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
    'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
  ),
  'Description?': type('string').describe(
    'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
  ),
  'BankAccountType?': type("'BANK' | 'CREDITCARD' | 'PAYPAL' | 'NONE' | ''").describe(
    'For bank accounts only. See Bank Account types',
  ),
  'CurrencyCode?': CurrencyCodeSchema,
  'TaxType?': type('string').describe('The tax type from taxRates'),
  'EnablePaymentsToAccount?': type('boolean').describe(
    'Boolean – describes whether account can have payments applied to it',
  ),
  'ShowInExpenseClaims?': type('boolean').describe(
    'Boolean – describes whether account code is available for use with expense claims',
  ),
  'Class?': type("'ASSET' | 'EQUITY' | 'EXPENSE' | 'LIABILITY' | 'REVENUE'").describe(
    'See Account Class Types',
  ),
  'SystemAccount?': type
    .enumerated(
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
    )
    .describe(
      'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
    ),
  'ReportingCode?': type('string').describe('Shown if set'),
  'ReportingCodeName?': type('string').describe('Shown if set'),
  'HasAttachments?': type('boolean').describe(
    'boolean to indicate if an account has an attachment (read only)',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'CreatedDateUTC?': type('string').describe(
    'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
  ),
  'AddToWatchlist?': type('boolean').describe(
    'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
  ),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type({ 'Accounts?': type(AccountSchema).array() })

export type Accounts = typeof AccountsSchema.infer

export const AttachmentSchema = type({
  'AttachmentID?': type('string.uuid').describe('Unique ID for the file'),
  'FileName?': type('string').describe('Name of the file'),
  'Url?': type('string').describe('URL to the file on xero.com'),
  'MimeType?': type('string').describe('Type of file'),
  'ContentLength?': type('number.integer').describe('Length of the file content'),
  'IncludeOnline?': type('boolean').describe('Include the file with the online invoice'),
})

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentsSchema = type({ 'Attachments?': type(AttachmentSchema).array() })

export type Attachments = typeof AttachmentsSchema.infer

export const PaginationSchema = type({
  'page?': 'number.integer',
  'pageSize?': 'number.integer',
  'pageCount?': 'number.integer',
  'itemCount?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const ContactPersonSchema = type({
  'FirstName?': type('string').describe('First name of person'),
  'LastName?': type('string').describe('Last name of person'),
  'EmailAddress?': type('string').describe('Email address of person'),
  'IncludeInEmails?': type('boolean').describe(
    'boolean to indicate whether contact should be included on emails with invoices etc.',
  ),
})

export type ContactPerson = typeof ContactPersonSchema.infer

export const SalesTrackingCategorySchema = type({
  'TrackingCategoryName?': type('string').describe(
    'The default sales tracking category name for contacts',
  ),
  'TrackingOptionName?': type('string').describe(
    'The default purchase tracking category name for contacts',
  ),
})

export type SalesTrackingCategory = typeof SalesTrackingCategorySchema.infer

export const PaymentTermTypeSchema = type(
  "'DAYSAFTERBILLDATE' | 'DAYSAFTERBILLMONTH' | 'OFCURRENTMONTH' | 'OFFOLLOWINGMONTH'",
)

export type PaymentTermType = typeof PaymentTermTypeSchema.infer

export const BillSchema = type({
  'Day?': type('number.integer').describe('Day of Month (0-31)'),
  'Type?': PaymentTermTypeSchema,
})

export type Bill = typeof BillSchema.infer

export const PaymentTermSchema = type({ 'Bills?': BillSchema, 'Sales?': BillSchema })

export type PaymentTerm = typeof PaymentTermSchema.infer

export const BrandingThemeSchema = type({
  'BrandingThemeID?': type('string.uuid').describe('Xero identifier'),
  'Name?': type('string').describe('Name of branding theme'),
  'LogoUrl?': type('string').describe(
    'The location of the image file used as the logo on this branding theme',
  ),
  'Type?': type("'INVOICE'").describe('Always INVOICE'),
  'SortOrder?': type('number.integer').describe(
    'Integer – ranked order of branding theme. The default branding theme has a value of 0',
  ),
  'CreatedDateUTC?': type('string').describe('UTC timestamp of creation date of branding theme'),
})

export type BrandingTheme = typeof BrandingThemeSchema.infer

export const BatchPaymentDetailsSchema = type({
  'BankAccountNumber?': type('string').describe('Bank account number for use with Batch Payments'),
  'BankAccountName?': type('string').describe('Name of bank for use with Batch Payments'),
  'Details?': type('string').describe(
    '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
  ),
  'Code?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe(
      '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
    ),
  'Reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
    .describe(
      '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
    ),
}).describe('Bank details for use on a batch payment stored with each contact')

export type BatchPaymentDetails = typeof BatchPaymentDetailsSchema.infer

export const AccountsReceivableSchema = type({ 'Outstanding?': 'number', 'Overdue?': 'number' })

export type AccountsReceivable = typeof AccountsReceivableSchema.infer

export const AccountsPayableSchema = type({ 'Outstanding?': 'number', 'Overdue?': 'number' })

export type AccountsPayable = typeof AccountsPayableSchema.infer

export const BalancesSchema = type({
  'AccountsReceivable?': AccountsReceivableSchema,
  'AccountsPayable?': AccountsPayableSchema,
}).describe(
  'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
)

export type Balances = typeof BalancesSchema.infer

export const ContactSchema = scope({
  ContactPersonSchema: ContactPersonSchema,
  AddressSchema: AddressSchema,
  PhoneSchema: PhoneSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  SalesTrackingCategorySchema: SalesTrackingCategorySchema,
  PaymentTermSchema: PaymentTermSchema,
  BrandingThemeSchema: BrandingThemeSchema,
  BatchPaymentDetailsSchema: BatchPaymentDetailsSchema,
  BalancesSchema: BalancesSchema,
  AttachmentSchema: AttachmentSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: {
    'ContactID?': ['string.uuid', '@', 'Xero identifier'],
    'MergedToContactID?': [
      'string.uuid',
      '@',
      'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
    ],
    'ContactNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
      ),
    'AccountNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
      ),
    'ContactStatus?': [
      "'ACTIVE' | 'ARCHIVED' | 'GDPRREQUEST'",
      '@',
      'Current status of a contact – see contact status types',
    ],
    'Name?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Full name of contact/organisation (max length = 255)'),
    'FirstName?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('First name of contact person (max length = 255)'),
    'LastName?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Last name of contact person (max length = 255)'),
    'CompanyNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Company registration number (max length = 50)'),
    'EmailAddress?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Email address of contact person (umlauts not supported) (max length  = 255)'),
    'ContactPersons?': ['ContactPersonSchema[]', '@', 'See contact persons'],
    'BankAccountDetails?': ['string', '@', 'Bank account number of contact'],
    'TaxNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
      ),
    'TaxNumberType?': [
      "'SSN' | 'EIN' | 'ITIN' | 'ATIN'",
      '@',
      'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
    ],
    'AccountsReceivableTaxType?': ['string', '@', 'The tax type from TaxRates'],
    'AccountsPayableTaxType?': ['string', '@', 'The tax type from TaxRates'],
    'Addresses?': [
      'AddressSchema[]',
      '@',
      'Store certain address types for a contact – see address types',
    ],
    'Phones?': ['PhoneSchema[]', '@', 'Store certain phone types for a contact – see phone types'],
    'IsSupplier?': [
      'boolean',
      '@',
      'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
    ],
    'IsCustomer?': [
      'boolean',
      '@',
      'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
    ],
    'SalesDefaultLineAmountType?': [
      "'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'",
      '@',
      'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    ],
    'PurchasesDefaultLineAmountType?': [
      "'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'",
      '@',
      'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    ],
    'DefaultCurrency?': 'CurrencyCodeSchema',
    'XeroNetworkKey?': ['string', '@', 'Store XeroNetworkKey for contacts.'],
    'SalesDefaultAccountCode?': ['string', '@', 'The default sales account code for contacts'],
    'PurchasesDefaultAccountCode?': [
      'string',
      '@',
      'The default purchases account code for contacts',
    ],
    'SalesTrackingCategories?': [
      'SalesTrackingCategorySchema[]',
      '@',
      'The default sales tracking categories for contacts',
    ],
    'PurchasesTrackingCategories?': [
      'SalesTrackingCategorySchema[]',
      '@',
      'The default purchases tracking categories for contacts',
    ],
    'TrackingCategoryName?': [
      'string',
      '@',
      'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    ],
    'TrackingCategoryOption?': [
      'string',
      '@',
      'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    ],
    'PaymentTerms?': 'PaymentTermSchema',
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to contact'],
    'ContactGroups?': [
      'ContactGroupSchema[]',
      '@',
      'Displays which contact groups a contact is included in',
    ],
    'Website?': ['string', '@', 'Website address for contact (read only)'],
    'BrandingTheme?': 'BrandingThemeSchema',
    'BatchPayments?': 'BatchPaymentDetailsSchema',
    'Discount?': ['number', '@', 'The default discount rate for the contact (read only)'],
    'Balances?': 'BalancesSchema',
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasAttachments?': ['boolean', '@', 'A boolean to indicate if a contact has an attachment'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays validation errors returned from the API',
    ],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'Status of object'],
  },
  ContactGroupSchema: {
    'Name?': [
      'string',
      '@',
      'The Name of the contact group. Required when creating a new contact  group',
    ],
    'Status?': [
      "'ACTIVE' | 'DELETED'",
      '@',
      'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
    ],
    'ContactGroupID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'Contacts?': [
      'ContactSchema[]',
      '@',
      'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
    ],
  },
}).export().ContactSchema

export type Contact = typeof ContactSchema.infer

export const ContactGroupSchema = scope({
  ContactPersonSchema: ContactPersonSchema,
  AddressSchema: AddressSchema,
  PhoneSchema: PhoneSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  SalesTrackingCategorySchema: SalesTrackingCategorySchema,
  PaymentTermSchema: PaymentTermSchema,
  BrandingThemeSchema: BrandingThemeSchema,
  BatchPaymentDetailsSchema: BatchPaymentDetailsSchema,
  BalancesSchema: BalancesSchema,
  AttachmentSchema: AttachmentSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: {
    'ContactID?': ['string.uuid', '@', 'Xero identifier'],
    'MergedToContactID?': [
      'string.uuid',
      '@',
      'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
    ],
    'ContactNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
      ),
    'AccountNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
      ),
    'ContactStatus?': [
      "'ACTIVE' | 'ARCHIVED' | 'GDPRREQUEST'",
      '@',
      'Current status of a contact – see contact status types',
    ],
    'Name?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Full name of contact/organisation (max length = 255)'),
    'FirstName?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('First name of contact person (max length = 255)'),
    'LastName?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Last name of contact person (max length = 255)'),
    'CompanyNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Company registration number (max length = 50)'),
    'EmailAddress?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Email address of contact person (umlauts not supported) (max length  = 255)'),
    'ContactPersons?': ['ContactPersonSchema[]', '@', 'See contact persons'],
    'BankAccountDetails?': ['string', '@', 'Bank account number of contact'],
    'TaxNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
      ),
    'TaxNumberType?': [
      "'SSN' | 'EIN' | 'ITIN' | 'ATIN'",
      '@',
      'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
    ],
    'AccountsReceivableTaxType?': ['string', '@', 'The tax type from TaxRates'],
    'AccountsPayableTaxType?': ['string', '@', 'The tax type from TaxRates'],
    'Addresses?': [
      'AddressSchema[]',
      '@',
      'Store certain address types for a contact – see address types',
    ],
    'Phones?': ['PhoneSchema[]', '@', 'Store certain phone types for a contact – see phone types'],
    'IsSupplier?': [
      'boolean',
      '@',
      'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
    ],
    'IsCustomer?': [
      'boolean',
      '@',
      'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
    ],
    'SalesDefaultLineAmountType?': [
      "'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'",
      '@',
      'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    ],
    'PurchasesDefaultLineAmountType?': [
      "'INCLUSIVE' | 'EXCLUSIVE' | 'NONE'",
      '@',
      'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
    ],
    'DefaultCurrency?': 'CurrencyCodeSchema',
    'XeroNetworkKey?': ['string', '@', 'Store XeroNetworkKey for contacts.'],
    'SalesDefaultAccountCode?': ['string', '@', 'The default sales account code for contacts'],
    'PurchasesDefaultAccountCode?': [
      'string',
      '@',
      'The default purchases account code for contacts',
    ],
    'SalesTrackingCategories?': [
      'SalesTrackingCategorySchema[]',
      '@',
      'The default sales tracking categories for contacts',
    ],
    'PurchasesTrackingCategories?': [
      'SalesTrackingCategorySchema[]',
      '@',
      'The default purchases tracking categories for contacts',
    ],
    'TrackingCategoryName?': [
      'string',
      '@',
      'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    ],
    'TrackingCategoryOption?': [
      'string',
      '@',
      'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
    ],
    'PaymentTerms?': 'PaymentTermSchema',
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to contact'],
    'ContactGroups?': [
      'ContactGroupSchema[]',
      '@',
      'Displays which contact groups a contact is included in',
    ],
    'Website?': ['string', '@', 'Website address for contact (read only)'],
    'BrandingTheme?': 'BrandingThemeSchema',
    'BatchPayments?': 'BatchPaymentDetailsSchema',
    'Discount?': ['number', '@', 'The default discount rate for the contact (read only)'],
    'Balances?': 'BalancesSchema',
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasAttachments?': ['boolean', '@', 'A boolean to indicate if a contact has an attachment'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays validation errors returned from the API',
    ],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'Status of object'],
  },
  ContactGroupSchema: {
    'Name?': [
      'string',
      '@',
      'The Name of the contact group. Required when creating a new contact  group',
    ],
    'Status?': [
      "'ACTIVE' | 'DELETED'",
      '@',
      'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
    ],
    'ContactGroupID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'Contacts?': [
      'ContactSchema[]',
      '@',
      'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
    ],
  },
}).export().ContactGroupSchema

export type ContactGroup = typeof ContactGroupSchema.infer

export const LineItemItemSchema = type({
  'Code?': type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('User defined item code (max length = 30)'),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the item (max length = 50)'),
  'ItemID?': type('string.uuid').describe('The Xero identifier for an Item'),
})

export type LineItemItem = typeof LineItemItemSchema.infer

export const LineItemTrackingSchema = type({
  'TrackingCategoryID?': type('string.uuid').describe(
    'The Xero identifier for a tracking category',
  ),
  'TrackingOptionID?': type('string.uuid').describe(
    'The Xero identifier for a tracking category option',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the tracking category'),
  'Option?': type('string').describe('See Tracking Options'),
})

export type LineItemTracking = typeof LineItemTrackingSchema.infer

export const TaxBreakdownComponentSchema = type({
  'TaxComponentId?': type('string.uuid').describe('The unique ID number of this component'),
  'Type?': type(
    "'SYSGST/USCOUNTRY' | 'SYSGST/USSTATE' | 'SYSGST/USCOUNTY' | 'SYSGST/USCITY' | 'SYSGST/USSPECIAL'",
  ).describe('The type of the jurisdiction'),
  'Name?': type('string').describe('The name of the jurisdiction'),
  'TaxPercentage?': type('number').describe('The percentage of the tax'),
  'TaxAmount?': type('number').describe('The amount of the tax'),
  'TaxableAmount?': type('number').describe('The amount that is taxable'),
  'NonTaxableAmount?': type('number').describe('The amount that is not taxable'),
  'ExemptAmount?': type('number').describe('The amount that is exempt'),
  'StateAssignedNo?': type('string').describe('The state assigned number of the jurisdiction'),
  'JurisdictionRegion?': type('string').describe('Name identifying the region within the country'),
})

export type TaxBreakdownComponent = typeof TaxBreakdownComponentSchema.infer

export const LineItemSchema = type({
  'LineItemID?': type('string.uuid').describe('LineItem unique ID'),
  'Description?': type('string').describe(
    'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
  ),
  'Quantity?': type('number').describe('LineItem Quantity'),
  'UnitAmount?': type('number').describe('LineItem Unit Amount'),
  'ItemCode?': type('string').describe('See Items'),
  'AccountCode?': type('string').describe('See Accounts'),
  'AccountID?': type('string.uuid').describe('The associated account ID related to this line item'),
  'TaxType?': type('string').describe('The tax type from TaxRates'),
  'TaxAmount?': type('number').describe(
    'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
  ),
  'Item?': LineItemItemSchema,
  'LineAmount?': type('number').describe(
    'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
  ),
  'Tracking?': type(LineItemTrackingSchema)
    .array()
    .describe(
      'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
    ),
  'DiscountRate?': type('number').describe(
    'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
  ),
  'DiscountAmount?': type('number').describe(
    'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
  ),
  'RepeatingInvoiceID?': type('string.uuid').describe(
    'The Xero identifier for a Repeating Invoice',
  ),
  'Taxability?': type(
    "'TAXABLE' | 'NON_TAXABLE' | 'EXEMPT' | 'PART_TAXABLE' | 'NOT_APPLICABLE'",
  ).describe('The type of taxability'),
  'SalesTaxCodeId?': type('number').describe('The ID of the sales tax code'),
  'TaxBreakdown?': type(TaxBreakdownComponentSchema)
    .array()
    .describe('An array of tax components defined for this line item'),
})

export type LineItem = typeof LineItemSchema.infer

export const LineAmountTypesSchema = type("'Exclusive' | 'Inclusive' | 'NoTax'").describe(
  'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
)

export type LineAmountTypes = typeof LineAmountTypesSchema.infer

export const BankTransactionSchema = type({
  Type: type(
    "'RECEIVE' | 'RECEIVE-OVERPAYMENT' | 'RECEIVE-PREPAYMENT' | 'SPEND' | 'SPEND-OVERPAYMENT' | 'SPEND-PREPAYMENT' | 'RECEIVE-TRANSFER' | 'SPEND-TRANSFER'",
  ).describe('See Bank Transaction Types'),
  'Contact?': ContactSchema,
  LineItems: type(LineItemSchema).array().describe('See LineItems'),
  BankAccount: AccountSchema,
  'IsReconciled?': type('boolean').describe('Boolean to show if transaction is reconciled'),
  'Date?': type('string').describe('Date of transaction – YYYY-MM-DD'),
  'Reference?': type('string').describe(
    'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
  ),
  'CurrencyCode?': CurrencyCodeSchema,
  'CurrencyRate?': type('number').describe(
    'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
  ),
  'Url?': type('string').describe('URL link to a source document – shown as “Go to App Name”'),
  'Status?': type("'AUTHORISED' | 'DELETED' | 'VOIDED'").describe(
    'See Bank Transaction Status Codes',
  ),
  'LineAmountTypes?': LineAmountTypesSchema,
  'SubTotal?': type('number').describe('Total of bank transaction excluding taxes'),
  'TotalTax?': type('number').describe('Total tax on bank transaction'),
  'Total?': type('number').describe('Total of bank transaction tax inclusive'),
  'BankTransactionID?': type('string.uuid').describe(
    'Xero generated unique identifier for bank transaction',
  ),
  'PrepaymentID?': type('string.uuid').describe(
    'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
  ),
  'OverpaymentID?': type('string.uuid').describe(
    'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'HasAttachments?': type('boolean').describe(
    'Boolean to indicate if a bank transaction has an attachment',
  ),
  'StatusAttributeString?': type('string').describe('A string to indicate if a invoice status'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type BankTransaction = typeof BankTransactionSchema.infer

export const BankTransactionsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'BankTransactions?': type(BankTransactionSchema).array(),
})

export type BankTransactions = typeof BankTransactionsSchema.infer

export const TrackingReferenceSchema = type({
  TrackingCategoryID: type('string.uuid').describe('The Xero identifier for a tracking category'),
  TrackingOptionID: type('string.uuid').describe(
    'The Xero identifier for a tracking category option',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the tracking category'),
  'Option?': type('string').describe('See Tracking Options'),
})

export type TrackingReference = typeof TrackingReferenceSchema.infer

export const BankTransferSchema = type({
  FromBankAccount: AccountSchema,
  ToBankAccount: AccountSchema,
  Amount: type('number').describe('amount of the transaction'),
  'Date?': type('string').describe('The date of the Transfer YYYY-MM-DD'),
  'BankTransferID?': type('string.uuid').describe('The identifier of the Bank Transfer'),
  'CurrencyRate?': type('number').describe('The currency rate'),
  'FromBankTransactionID?': type('string.uuid').describe(
    'The Bank Transaction ID for the source account',
  ),
  'ToBankTransactionID?': type('string.uuid').describe(
    'The Bank Transaction ID for the destination account',
  ),
  'FromIsReconciled?': type('boolean').describe(
    'The Bank Transaction boolean to show if it is reconciled for the source account',
  ),
  'ToIsReconciled?': type('boolean').describe(
    'The Bank Transaction boolean to show if it is reconciled for the destination account',
  ),
  'Reference?': type('string').describe('Reference for the transactions.'),
  'HasAttachments?': type('boolean').describe(
    'Boolean to indicate if a Bank Transfer has an attachment',
  ),
  'CreatedDateUTC?': type('string').describe('UTC timestamp of creation date of bank transfer'),
  'Status?': type("'AUTHORISED' | 'DELETED'").describe(
    'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
  ),
  'FromTracking?': type(TrackingReferenceSchema)
    .array()
    .describe(
      'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
    ),
  'ToTracking?': type(TrackingReferenceSchema)
    .array()
    .describe(
      'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
    ),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type BankTransfer = typeof BankTransferSchema.infer

export const BankTransfersSchema = type({ 'BankTransfers?': type(BankTransferSchema).array() })

export type BankTransfers = typeof BankTransfersSchema.infer

export const BankTransferDeleteSchema = type({
  BankTransferID: type('string.uuid').describe('The Xero identifier for a bank transfer'),
  Status: type('string').describe('The status of the bank transfer.'),
})

export type BankTransferDelete = typeof BankTransferDeleteSchema.infer

export const BankTransferDeleteByUrlParamSchema = type({
  Status: type('string').describe('The status of the bank transfer.'),
})

export type BankTransferDeleteByUrlParam = typeof BankTransferDeleteByUrlParamSchema.infer

export const BankTransfersDeleteSchema = type({
  'BankTransfers?': type(BankTransferDeleteSchema).array(),
})

export type BankTransfersDelete = typeof BankTransfersDeleteSchema.infer

export const InvoiceAddressSchema = type({
  'InvoiceAddressType?': type("'FROM' | 'TO'").describe(
    'Indicates whether the address is defined as origin (FROM) or destination (TO)',
  ),
  'AddressLine1?': type('string').describe('First line of a physical address'),
  'AddressLine2?': type('string').describe('Second line of a physical address'),
  'AddressLine3?': type('string').describe('Third line of a physical address'),
  'AddressLine4?': type('string').describe('Fourth line of a physical address'),
  'City?': type('string').describe('City of a physical address'),
  'Region?': type('string').describe('Region or state of a physical address'),
  'PostalCode?': type('string').describe('Postal code of a physical address'),
  'Country?': type('string').describe('Country of a physical address'),
})

export type InvoiceAddress = typeof InvoiceAddressSchema.infer

export const BatchPaymentSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().BatchPaymentSchema

export type BatchPayment = typeof BatchPaymentSchema.infer

export const PaymentSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().PaymentSchema

export type Payment = typeof PaymentSchema.infer

export const InvoiceSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().InvoiceSchema

export type Invoice = typeof InvoiceSchema.infer

export const PrepaymentSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().PrepaymentSchema

export type Prepayment = typeof PrepaymentSchema.infer

export const AllocationSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().AllocationSchema

export type Allocation = typeof AllocationSchema.infer

export const OverpaymentSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().OverpaymentSchema

export type Overpayment = typeof OverpaymentSchema.infer

export const CreditNoteSchema = scope({
  AccountSchema: AccountSchema,
  ValidationErrorSchema: ValidationErrorSchema,
  ContactSchema: ContactSchema,
  LineItemSchema: LineItemSchema,
  LineAmountTypesSchema: LineAmountTypesSchema,
  CurrencyCodeSchema: CurrencyCodeSchema,
  AttachmentSchema: AttachmentSchema,
  InvoiceAddressSchema: InvoiceAddressSchema,
  BatchPaymentSchema: {
    'Account?': 'AccountSchema',
    'Reference?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Particulars?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Code?': type('string')
      .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
      .describe(
        '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      ),
    'Details?': [
      'string',
      '@',
      '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
    ],
    'Narrative?': type('string')
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))
      .describe('(UK Only) Only shows on the statement line in Xero. Max length =18'),
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'The Xero generated unique identifier for the bank transaction (read-only)',
    ],
    'DateString?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'Payments?': ['PaymentSchema[]', '@', 'An array of payments'],
    'Type?': [
      "'PAYBATCH' | 'RECBATCH'",
      '@',
      'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
    ],
    'Status?': [
      "'AUTHORISED' | 'DELETED'",
      '@',
      'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
    ],
    'TotalAmount?': ['number', '@', 'The total of the payments that make up the batch (read-only)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'IsReconciled?': [
      'boolean',
      '@',
      'Booelan that tells you if the batch payment has been reconciled (read-only)',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
  OverpaymentSchema: {
    'Type?': [
      "'RECEIVE-OVERPAYMENT' | 'SPEND-OVERPAYMENT' | 'AROVERPAYMENT'",
      '@',
      'See Overpayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the overpayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Overpayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Overpayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the overpayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the overpayment'],
    'Total?': ['number', '@', 'The total of the overpayment (subtotal + total tax)'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the overpayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the overpayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'OverpaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the overpayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a overpayment has an attachment'],
    'Reference?': ['string', '@', 'An optional description for Overpayment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  PrepaymentSchema: {
    'Type?': [
      "'RECEIVE-PREPAYMENT' | 'SPEND-PREPAYMENT' | 'ARPREPAYMENT' | 'APPREPAYMENT'",
      '@',
      'See Prepayment Types',
    ],
    'Contact?': 'ContactSchema',
    'Date?': ['string', '@', 'The date the prepayment is created YYYY-MM-DD'],
    'Status?': ["'AUTHORISED' | 'PAID' | 'VOIDED'", '@', 'See Prepayment Status Codes'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Prepayment Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the prepayment excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the prepayment'],
    'Total?': ['number', '@', 'The total of the prepayment(subtotal + total tax)'],
    'Reference?': ['string', '@', "Returns Invoice number field. Reference field isn't available."],
    'InvoiceNumber?': [
      'string',
      '@',
      'Returns Invoice number for prepayment receive document only.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the prepayment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the prepayment',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'PrepaymentID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'BrandingThemeID?': [
      'string.uuid',
      '@',
      'The unique identifier of the branding template applied to a receive prepayment',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the prepayment'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a prepayment has an attachment'],
    'Attachments?': ['AttachmentSchema[]', '@', 'See Attachments'],
  },
  InvoiceSchema: {
    'Type?': [
      "'ACCPAY' | 'ACCPAYCREDIT' | 'APOVERPAYMENT' | 'APPREPAYMENT' | 'ACCREC' | 'ACCRECCREDIT' | 'AROVERPAYMENT' | 'ARPREPAYMENT'",
      '@',
      'See Invoice Types',
    ],
    'Contact?': 'ContactSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See LineItems'],
    'Date?': [
      'string',
      '@',
      'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'InvoiceNumber?': type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
      ),
    'Reference?': ['string', '@', 'ACCREC only – additional reference number'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'Url?': [
      'string',
      '@',
      'URL link to a source document – shown as “Go to [appName]” in the Xero app',
    ],
    'CurrencyCode?': 'CurrencyCodeSchema',
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
    ],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Invoice Status Codes',
    ],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
    ],
    'ExpectedPaymentDate?': [
      'string',
      '@',
      'Shown on sales invoices (Accounts Receivable) when this has been set',
    ],
    'PlannedPaymentDate?': [
      'string',
      '@',
      'Shown on bills (Accounts Payable) when this has been set',
    ],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'SubTotal?': [
      'number',
      '@',
      "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalTax?': [
      'number',
      '@',
      "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'Total?': [
      'number',
      '@',
      "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
    ],
    'TotalDiscount?': ['number', '@', 'Total of discounts applied on the invoice line items'],
    'RoundingAmount?': [
      'number',
      '@',
      'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'EnteredTotal?': [
      'number',
      '@',
      'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
    ],
    'InvoiceID?': ['string.uuid', '@', 'Xero generated unique identifier for invoice'],
    'RepeatingInvoiceID?': [
      'string.uuid',
      '@',
      'Xero generated unique identifier for repeating invoices',
    ],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if an invoice has an attachment'],
    'IsDiscounted?': ['boolean', '@', 'boolean to indicate if an invoice has a discount'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'Prepayments?': ['PrepaymentSchema[]', '@', 'See Prepayments'],
    'Overpayments?': ['OverpaymentSchema[]', '@', 'See Overpayments'],
    'AmountDue?': ['number', '@', 'Amount remaining to be paid on invoice'],
    'AmountPaid?': ['number', '@', 'Sum of payments received for invoice'],
    'FullyPaidOnDate?': [
      'string',
      '@',
      'The date the invoice was fully paid. Only returned on fully paid invoices',
    ],
    'AmountCredited?': [
      'number',
      '@',
      'Sum of all credit notes, over-payments and pre-payments applied to invoice',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the invoice'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the invoice',
    ],
    'CreditNotes?': [
      'CreditNoteSchema[]',
      '@',
      'Details of credit notes that have been applied to an invoice',
    ],
    'Attachments?': ['AttachmentSchema[]', '@', 'Displays array of attachments from the API'],
    'HasErrors?': ['boolean', '@', 'A boolean to indicate if a invoice has an validation errors'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  PaymentSchema: {
    'Invoice?': 'InvoiceSchema',
    'CreditNote?': 'CreditNoteSchema',
    'Prepayment?': 'PrepaymentSchema',
    'Overpayment?': 'OverpaymentSchema',
    'InvoiceNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g.INV-4003',
    ],
    'CreditNoteNumber?': [
      'string',
      '@',
      'Number of invoice or credit note you are applying payment to e.g. INV-4003',
    ],
    'BatchPayment?': 'BatchPaymentSchema',
    'Account?': 'AccountSchema',
    'Code?': [
      'string',
      '@',
      'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
    ],
    'Date?': ['string', '@', 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06'],
    'CurrencyRate?': [
      'number',
      '@',
      'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
    ],
    'Amount?': [
      'number',
      '@',
      'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
    ],
    'BankAmount?': [
      'number',
      '@',
      'The amount of the payment in the currency of the bank account.',
    ],
    'Reference?': ['string', '@', 'An optional description for the payment e.g. Direct Debit'],
    'IsReconciled?': [
      'boolean',
      '@',
      'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
    ],
    'Status?': ["'AUTHORISED' | 'DELETED'", '@', 'The status of the payment.'],
    'PaymentType?': [
      "'ACCRECPAYMENT' | 'ACCPAYPAYMENT' | 'ARCREDITPAYMENT' | 'APCREDITPAYMENT' | 'AROVERPAYMENTPAYMENT' | 'ARPREPAYMENTPAYMENT' | 'APPREPAYMENTPAYMENT' | 'APOVERPAYMENTPAYMENT'",
      '@',
      'See Payment Types.',
    ],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the payment'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the payment',
    ],
    'PaymentID?': [
      'string.uuid',
      '@',
      'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
    ],
    'BatchPaymentID?': [
      'string.uuid',
      '@',
      'Present if the payment was created as part of a batch.',
    ],
    'BankAccountNumber?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Particulars?': [
      'string',
      '@',
      'The suppliers bank account number the payment is being made to',
    ],
    'Details?': ['string', '@', "The information to appear on the supplier's bank account"],
    'HasAccount?': ['boolean', '@', 'A boolean to indicate if a contact has an validation errors'],
    'HasValidationErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a contact has an validation errors',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
  },
  CreditNoteSchema: {
    'Type?': ["'ACCPAYCREDIT' | 'ACCRECCREDIT'", '@', 'See Credit Note Types'],
    'Contact?': 'ContactSchema',
    'Date?': [
      'string',
      '@',
      'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
    ],
    'DueDate?': ['string', '@', 'Date invoice is due – YYYY-MM-DD'],
    'Status?': [
      "'DRAFT' | 'SUBMITTED' | 'DELETED' | 'AUTHORISED' | 'PAID' | 'VOIDED'",
      '@',
      'See Credit Note Status Codes',
    ],
    'LineAmountTypes?': 'LineAmountTypesSchema',
    'LineItems?': ['LineItemSchema[]', '@', 'See Invoice Line Items'],
    'SubTotal?': ['number', '@', 'The subtotal of the credit note excluding taxes'],
    'TotalTax?': ['number', '@', 'The total tax on the credit note'],
    'Total?': ['number', '@', 'The total of the Credit Note(subtotal + total tax)'],
    'CISDeduction?': ['number', '@', 'CIS deduction for UK contractors'],
    'CISRate?': ['number', '@', 'CIS Deduction rate for the organisation'],
    'UpdatedDateUTC?': ['string', '@', 'UTC timestamp of last update to the credit note'],
    'UpdatedDateUTCString?': [
      'string',
      '@',
      'UTC ISO-8601 formatted timestamp of last update to the credit note',
    ],
    'CurrencyCode?': ['CurrencyCodeSchema', '@', 'The specified currency code'],
    'FullyPaidOnDate?': ['string', '@', 'Date when credit note was fully paid(UTC format)'],
    'CreditNoteID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    'CreditNoteNumber?': [
      'string',
      '@',
      'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
    ],
    'Reference?': ['string', '@', 'ACCRECCREDIT only – additional reference number'],
    'SentToContact?': [
      'boolean',
      '@',
      'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
    ],
    'CurrencyRate?': [
      'number',
      '@',
      'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
    ],
    'RemainingCredit?': ['number', '@', 'The remaining credit balance on the Credit Note'],
    'Allocations?': ['AllocationSchema[]', '@', 'See Allocations'],
    'AppliedAmount?': ['number', '@', 'The amount of applied to an invoice'],
    'Payments?': ['PaymentSchema[]', '@', 'See Payments'],
    'BrandingThemeID?': ['string.uuid', '@', 'See BrandingThemes'],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'HasAttachments?': ['boolean', '@', 'boolean to indicate if a credit note has an attachment'],
    'HasErrors?': [
      'boolean',
      '@',
      'A boolean to indicate if a credit note has an validation errors',
    ],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
    'Warnings?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of warning messages from the API',
    ],
    'InvoiceAddresses?': [
      'InvoiceAddressSchema[]',
      '@',
      'An array of addresses used to auto calculate sales tax',
    ],
  },
  AllocationSchema: {
    'AllocationID?': ['string.uuid', '@', 'Xero generated unique identifier'],
    Invoice: 'InvoiceSchema',
    'Overpayment?': 'OverpaymentSchema',
    'Prepayment?': 'PrepaymentSchema',
    'CreditNote?': 'CreditNoteSchema',
    Amount: ['number', '@', 'the amount being applied to the invoice'],
    Date: ['string', '@', 'the date the allocation is applied YYYY-MM-DD.'],
    'IsDeleted?': [
      'boolean',
      '@',
      'A flag that returns true when the allocation is succesfully deleted',
    ],
    'StatusAttributeString?': ['string', '@', 'A string to indicate if a invoice status'],
    'ValidationErrors?': [
      'ValidationErrorSchema[]',
      '@',
      'Displays array of validation error messages from the API',
    ],
  },
}).export().CreditNoteSchema

export type CreditNote = typeof CreditNoteSchema.infer

export const BatchPaymentsSchema = type({ 'BatchPayments?': type(BatchPaymentSchema).array() })

export type BatchPayments = typeof BatchPaymentsSchema.infer

export const BatchPaymentDeleteSchema = type({
  BatchPaymentID: type('string.uuid').describe(
    'The Xero generated unique identifier for the bank transaction (read-only)',
  ),
  Status: type('string').describe('The status of the batch payment.'),
})

export type BatchPaymentDelete = typeof BatchPaymentDeleteSchema.infer

export const BatchPaymentDeleteByUrlParamSchema = type({
  Status: type('string').describe('The status of the batch payment.'),
})

export type BatchPaymentDeleteByUrlParam = typeof BatchPaymentDeleteByUrlParamSchema.infer

export const BrandingThemesSchema = type({ 'BrandingThemes?': type(BrandingThemeSchema).array() })

export type BrandingThemes = typeof BrandingThemesSchema.infer

export const PaymentServiceSchema = type({
  'PaymentServiceID?': type('string.uuid').describe('Xero identifier'),
  'PaymentServiceName?': type('string').describe('Name of payment service'),
  'PaymentServiceUrl?': type('string').describe('The custom payment URL'),
  'PayNowText?': type('string').describe(
    'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
  ),
  'PaymentServiceType?': type('string').describe(
    'This will always be CUSTOM for payment services created via the API.',
  ),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type PaymentService = typeof PaymentServiceSchema.infer

export const PaymentServicesSchema = type({
  'PaymentServices?': type(PaymentServiceSchema).array(),
})

export type PaymentServices = typeof PaymentServicesSchema.infer

export const ContactsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Contacts?': type(ContactSchema).array(),
})

export type Contacts = typeof ContactsSchema.infer

export const BudgetBalanceSchema = type({
  'Period?': type('string').describe('Period the amount applies to (e.g. “2019-08”)'),
  'Amount?': type('number').describe('LineItem Quantity'),
})

export type BudgetBalance = typeof BudgetBalanceSchema.infer

export const BudgetLineSchema = type({
  'AccountID?': type('string.uuid').describe('See Accounts'),
  'AccountCode?': type('string').describe('See Accounts'),
  'BudgetBalances?': type(BudgetBalanceSchema).array(),
})

export type BudgetLine = typeof BudgetLineSchema.infer

export const TrackingOptionSchema = type({
  'TrackingOptionID?': type('string.uuid').describe(
    'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
  'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe('The status of a tracking option'),
  'TrackingCategoryID?': type('string.uuid').describe(
    'Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
  ),
})

export type TrackingOption = typeof TrackingOptionSchema.infer

export const TrackingCategorySchema = type({
  'TrackingCategoryID?': type('string.uuid').describe(
    'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
  ),
  'TrackingOptionID?': type('string.uuid').describe(
    'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the tracking category e.g. Department, Region (max length = 100)'),
  'Option?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The option name of the tracking option e.g. East, West (max length = 100)'),
  'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
    'The status of a tracking category',
  ),
  'Options?': type(TrackingOptionSchema).array().describe('See Tracking Options'),
})

export type TrackingCategory = typeof TrackingCategorySchema.infer

export const BudgetSchema = type({
  'BudgetID?': type('string.uuid').describe('Xero identifier'),
  'CreatedIn?': type("'XERO_ANALYTICS' | 'BUDGETS_MANAGER'").describe(
    'The tool used to create the budget',
  ),
  'Type?': type("'OVERALL' | 'TRACKING'").describe('Type of Budget. OVERALL or TRACKING'),
  'Description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The Budget description'),
  'UpdatedDateUTC?': type('string').describe('UTC timestamp of last update to budget'),
  'BudgetLines?': type(BudgetLineSchema).array(),
  'Tracking?': type(TrackingCategorySchema).array(),
})

export type Budget = typeof BudgetSchema.infer

export const BudgetsSchema = type({ 'Budgets?': type(BudgetSchema).array() })

export type Budgets = typeof BudgetsSchema.infer

export const CISSettingSchema = type({
  'CISEnabled?': type('boolean').describe(
    'Boolean that describes if the contact is a CIS Subcontractor',
  ),
  'Rate?': type('number').describe(
    'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
  ),
})

export type CISSetting = typeof CISSettingSchema.infer

export const CISSettingsSchema = type({ 'CISSettings?': type(CISSettingSchema).array() })

export type CISSettings = typeof CISSettingsSchema.infer

export const CISOrgSettingSchema = type({
  'CISContractorEnabled?': type('boolean').describe(
    'true or false - Boolean that describes if the organisation is a CIS Contractor',
  ),
  'CISSubContractorEnabled?': type('boolean').describe(
    'true or false - Boolean that describes if the organisation is a CIS SubContractor',
  ),
  'Rate?': type('number').describe('CIS Deduction rate for the organisation'),
})

export type CISOrgSetting = typeof CISOrgSettingSchema.infer

export const CISOrgSettingsSchema = type({ 'CISSettings?': type(CISOrgSettingSchema).array() })

export type CISOrgSettings = typeof CISOrgSettingsSchema.infer

export const ContactGroupsSchema = type({ 'ContactGroups?': type(ContactGroupSchema).array() })

export type ContactGroups = typeof ContactGroupsSchema.infer

export const RequestEmptySchema = type({
  'Status?': type('string').describe('Need at least one field to create an empty JSON payload'),
})

export type RequestEmpty = typeof RequestEmptySchema.infer

export const CreditNotesSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'CreditNotes?': type(CreditNoteSchema).array(),
})

export type CreditNotes = typeof CreditNotesSchema.infer

export const AllocationsSchema = type({ 'Allocations?': type(AllocationSchema).array() })

export type Allocations = typeof AllocationsSchema.infer

export const CurrencySchema = type({
  'Code?': CurrencyCodeSchema,
  'Description?': type('string').describe('Name of Currency'),
})

export type Currency = typeof CurrencySchema.infer

export const CurrenciesSchema = type({ 'Currencies?': type(CurrencySchema).array() })

export type Currencies = typeof CurrenciesSchema.infer

export const ExternalLinkSchema = type({
  'LinkType?': type("'Facebook' | 'GooglePlus' | 'LinkedIn' | 'Twitter' | 'Website'").describe(
    'See External link types',
  ),
  'Url?': type('string').describe('URL for service e.g. http://twitter.com/xeroapi'),
  'Description?': 'string',
})

export type ExternalLink = typeof ExternalLinkSchema.infer

export const EmployeeSchema = type({
  'EmployeeID?': type('string.uuid').describe(
    'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
  ),
  'Status?': type("'ACTIVE' | 'ARCHIVED' | 'GDPRREQUEST' | 'DELETED'").describe(
    'Current status of an employee – see contact status types',
  ),
  'FirstName?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('First name of an employee (max length = 255)'),
  'LastName?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Last name of an employee (max length = 255)'),
  'ExternalLink?': ExternalLinkSchema,
  'UpdatedDateUTC?': 'string',
  'StatusAttributeString?': type('string').describe('A string to indicate if a invoice status'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Employee = typeof EmployeeSchema.infer

export const EmployeesSchema = type({ 'Employees?': type(EmployeeSchema).array() })

export type Employees = typeof EmployeesSchema.infer

export const UserSchema = type({
  'UserID?': type('string.uuid').describe('Xero identifier'),
  'EmailAddress?': type('string').describe('Email address of user'),
  'FirstName?': type('string').describe('First name of user'),
  'LastName?': type('string').describe('Last name of user'),
  'UpdatedDateUTC?': type('string').describe('Timestamp of last change to user'),
  'IsSubscriber?': type('boolean').describe('Boolean to indicate if user is the subscriber'),
  'OrganisationRole?': type(
    "'READONLY' | 'INVOICEONLY' | 'STANDARD' | 'FINANCIALADVISER' | 'MANAGEDCLIENT' | 'CASHBOOKCLIENT' | 'UNKNOWN' | 'REMOVED'",
  ).describe(
    'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
  ),
})

export type User = typeof UserSchema.infer

export const ReceiptSchema = type({
  'Date?': type('string').describe('Date of receipt – YYYY-MM-DD'),
  'Contact?': ContactSchema,
  'LineItems?': type(LineItemSchema).array(),
  'User?': UserSchema,
  'Reference?': type('string').describe('Additional reference number'),
  'LineAmountTypes?': LineAmountTypesSchema,
  'SubTotal?': type('number').describe('Total of receipt excluding taxes'),
  'TotalTax?': type('number').describe('Total tax on receipt'),
  'Total?': type('number').describe('Total of receipt tax inclusive (i.e. SubTotal + TotalTax)'),
  'ReceiptID?': type('string.uuid').describe('Xero generated unique identifier for receipt'),
  'Status?': type("'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'DECLINED' | 'VOIDED'").describe(
    'Current status of receipt – see status types',
  ),
  'ReceiptNumber?': type('string').describe(
    'Xero generated sequence number for receipt in current claim for a given user',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'HasAttachments?': type('boolean').describe('boolean to indicate if a receipt has an attachment'),
  'Url?': type('string').describe(
    'URL link to a source document – shown as “Go to [appName]” in the Xero app',
  ),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Attachments?': type(AttachmentSchema)
    .array()
    .describe('Displays array of attachments from the API'),
})

export type Receipt = typeof ReceiptSchema.infer

export const ExpenseClaimSchema = type({
  'ExpenseClaimID?': type('string.uuid').describe(
    'Xero generated unique identifier for an expense claim',
  ),
  'Status?': type("'SUBMITTED' | 'AUTHORISED' | 'PAID' | 'VOIDED' | 'DELETED'").describe(
    'Current status of an expense claim – see status types',
  ),
  'Payments?': type(PaymentSchema).array().describe('See Payments'),
  'User?': UserSchema,
  'Receipts?': type(ReceiptSchema).array(),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'Total?': type('number').describe('The total of an expense claim being paid'),
  'AmountDue?': type('number').describe('The amount due to be paid for an expense claim'),
  'AmountPaid?': type('number').describe('The amount still to pay for an expense claim'),
  'PaymentDueDate?': type('string').describe(
    'The date when the expense claim is due to be paid YYYY-MM-DD',
  ),
  'ReportingDate?': type('string').describe(
    'The date the expense claim will be reported in Xero YYYY-MM-DD',
  ),
  'ReceiptID?': type('string.uuid').describe(
    'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
  ),
})

export type ExpenseClaim = typeof ExpenseClaimSchema.infer

export const ExpenseClaimsSchema = type({ 'ExpenseClaims?': type(ExpenseClaimSchema).array() })

export type ExpenseClaims = typeof ExpenseClaimsSchema.infer

export const HistoryRecordSchema = type({
  'Details?': type('string').describe('details'),
  'Changes?': type('string').describe('Name of branding theme'),
  'User?': type('string').describe('has a value of 0'),
  'DateUTC?': type('string').describe('UTC timestamp of creation date of branding theme'),
})

export type HistoryRecord = typeof HistoryRecordSchema.infer

export const HistoryRecordsSchema = type({ 'HistoryRecords?': type(HistoryRecordSchema).array() })

export type HistoryRecords = typeof HistoryRecordsSchema.infer

export const InvoicesSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Invoices?': type(InvoiceSchema).array(),
})

export type Invoices = typeof InvoicesSchema.infer

export const OnlineInvoiceSchema = type({
  'OnlineInvoiceUrl?': type('string').describe('the URL to an online invoice'),
})

export type OnlineInvoice = typeof OnlineInvoiceSchema.infer

export const OnlineInvoicesSchema = type({ 'OnlineInvoices?': type(OnlineInvoiceSchema).array() })

export type OnlineInvoices = typeof OnlineInvoicesSchema.infer

export const InvoiceReminderSchema = type({
  'Enabled?': type('boolean').describe('setting for on or off'),
})

export type InvoiceReminder = typeof InvoiceReminderSchema.infer

export const InvoiceRemindersSchema = type({
  'InvoiceReminders?': type(InvoiceReminderSchema).array(),
})

export type InvoiceReminders = typeof InvoiceRemindersSchema.infer

export const PurchaseSchema = type({
  'UnitPrice?': type('number').describe(
    'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
  ),
  'AccountCode?': type('string').describe(
    'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
  ),
  'COGSAccountCode?': type('string').describe(
    'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
  ),
  'TaxType?': type('string').describe('The tax type from TaxRates'),
})

export type Purchase = typeof PurchaseSchema.infer

export const ItemSchema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('User defined item code (max length = 30)'),
  'InventoryAssetAccountCode?': type('string').describe(
    'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
  ),
  'Name?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The name of the item (max length = 50)'),
  'IsSold?': type('boolean').describe(
    'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
  ),
  'IsPurchased?': type('boolean').describe(
    'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
  ),
  'Description?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The sales description of the item (max length = 4000)'),
  'PurchaseDescription?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The purchase description of the item (max length = 4000)'),
  'PurchaseDetails?': PurchaseSchema,
  'SalesDetails?': PurchaseSchema,
  'IsTrackedAsInventory?': type('boolean').describe(
    'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
  ),
  'TotalCostPool?': type('number').describe(
    'The value of the item on hand. Calculated using average cost accounting.',
  ),
  'QuantityOnHand?': type('number').describe(
    'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
  ),
  'QuantityAvailable?': type('number').describe(
    'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
  ),
  'QuantityOnBackOrder?': type('number').describe(
    'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date in UTC format'),
  'ItemID?': type('string.uuid').describe('The Xero identifier for an Item'),
  'StatusAttributeString?': type('string').describe('Status of object'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Item = typeof ItemSchema.infer

export const ItemsSchema = type({ 'Items?': type(ItemSchema).array() })

export type Items = typeof ItemsSchema.infer

export const JournalLineSchema = type({
  'JournalLineID?': type('string.uuid').describe('Xero identifier for Journal'),
  'AccountID?': type('string.uuid').describe('See Accounts'),
  'AccountCode?': type('string').describe('See Accounts'),
  'AccountType?': AccountTypeSchema,
  'AccountName?': type('string').describe('See AccountCodes'),
  'Description?': type('string').describe(
    'The description from the source transaction line item. Only returned if populated.',
  ),
  'NetAmount?': type('number').describe(
    'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
  ),
  'GrossAmount?': type('number').describe('Gross amount of journal line (NetAmount + TaxAmount).'),
  'TaxAmount?': type('number').describe('Total tax on a journal line'),
  'TaxType?': type('string').describe('The tax type from taxRates'),
  'TaxName?': type('string').describe('see TaxRates'),
  'TrackingCategories?': type(TrackingCategorySchema)
    .array()
    .describe(
      'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
    ),
})

export type JournalLine = typeof JournalLineSchema.infer

export const JournalSchema = type({
  'JournalID?': type('string.uuid').describe('Xero identifier'),
  'JournalDate?': type('string').describe('Date the journal was posted'),
  'JournalNumber?': type('number.integer').describe('Xero generated journal number'),
  'CreatedDateUTC?': type('string').describe('Created date UTC format'),
  'Reference?': type('string').describe('reference field for additional indetifying information'),
  'SourceID?': type('string.uuid').describe(
    'The identifier for the source transaction (e.g. InvoiceID)',
  ),
  'SourceType?': type
    .enumerated(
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
    )
    .describe('The journal source type. The type of transaction that created the journal'),
  'JournalLines?': type(JournalLineSchema).array().describe('See JournalLines'),
})

export type Journal = typeof JournalSchema.infer

export const JournalsSchema = type({
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Journals?': type(JournalSchema).array(),
})

export type Journals = typeof JournalsSchema.infer

export const LinkedTransactionSchema = type({
  'SourceTransactionID?': type('string.uuid').describe(
    'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
  ),
  'SourceLineItemID?': type('string.uuid').describe(
    'The line item identifier from the source transaction.',
  ),
  'ContactID?': type('string.uuid').describe(
    'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
  ),
  'TargetTransactionID?': type('string.uuid').describe(
    'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
  ),
  'TargetLineItemID?': type('string.uuid').describe(
    'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
  ),
  'LinkedTransactionID?': type('string.uuid').describe(
    'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
  ),
  'Status?': type("'APPROVED' | 'DRAFT' | 'ONDRAFT' | 'BILLED' | 'VOIDED'").describe(
    'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
  ),
  'Type?': type("'BILLABLEEXPENSE'").describe(
    'This will always be BILLABLEEXPENSE. More types may be added in future.',
  ),
  'UpdatedDateUTC?': type('string').describe('The last modified date in UTC format'),
  'SourceTransactionTypeCode?': type("'ACCPAY' | 'SPEND'").describe(
    'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
  ),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type LinkedTransaction = typeof LinkedTransactionSchema.infer

export const LinkedTransactionsSchema = type({
  'LinkedTransactions?': type(LinkedTransactionSchema).array(),
})

export type LinkedTransactions = typeof LinkedTransactionsSchema.infer

export const ManualJournalLineSchema = type({
  'LineAmount?': type('number').describe(
    'total for line. Debits are positive, credits are negative value',
  ),
  'AccountCode?': type('string').describe('See Accounts'),
  'AccountID?': type('string.uuid').describe('See Accounts'),
  'Description?': type('string').describe('Description for journal line'),
  'TaxType?': type('string').describe('The tax type from TaxRates'),
  'Tracking?': type(TrackingCategorySchema)
    .array()
    .describe(
      'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
    ),
  'TaxAmount?': type('number').describe(
    'The calculated tax amount based on the TaxType and LineAmount',
  ),
  'IsBlank?': type('boolean').describe('is the line blank'),
})

export type ManualJournalLine = typeof ManualJournalLineSchema.infer

export const ManualJournalSchema = type({
  Narration: type('string').describe('Description of journal being posted'),
  'JournalLines?': type(ManualJournalLineSchema).array().describe('See JournalLines'),
  'Date?': type('string').describe('Date journal was posted – YYYY-MM-DD'),
  'LineAmountTypes?': LineAmountTypesSchema,
  'Status?': type("'DRAFT' | 'POSTED' | 'DELETED' | 'VOIDED' | 'ARCHIVED'").describe(
    'See Manual Journal Status Codes',
  ),
  'Url?': type('string').describe(
    'Url link to a source document – shown as “Go to [appName]” in the Xero app',
  ),
  'ShowOnCashBasisReports?': type('boolean').describe('Boolean – default is true if not specified'),
  'HasAttachments?': type('boolean').describe(
    'Boolean to indicate if a manual journal has an attachment',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'ManualJournalID?': type('string.uuid').describe('The Xero identifier for a Manual Journal'),
  'StatusAttributeString?': type('string').describe('A string to indicate if a invoice status'),
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
  'Attachments?': type(AttachmentSchema)
    .array()
    .describe('Displays array of attachments from the API'),
})

export type ManualJournal = typeof ManualJournalSchema.infer

export const ManualJournalsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'ManualJournals?': type(ManualJournalSchema).array(),
})

export type ManualJournals = typeof ManualJournalsSchema.infer

export const ActionSchema = type({
  'Name?': type('string').describe('Name of the actions for this organisation'),
  'Status?': type("'ALLOWED' | 'NOT-ALLOWED'").describe(
    'Status of the action for this organisation',
  ),
})

export type Action = typeof ActionSchema.infer

export const ActionsSchema = type({ 'Actions?': type(ActionSchema).array() })

export type Actions = typeof ActionsSchema.infer

export const CountryCodeSchema = type.enumerated(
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
)

export type CountryCode = typeof CountryCodeSchema.infer

export const TimeZoneSchema = type
  .enumerated(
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
  )
  .describe('Timezone specifications')

export type TimeZone = typeof TimeZoneSchema.infer

export const OrganisationSchema = type({
  'OrganisationID?': type('string.uuid').describe('Unique Xero identifier'),
  'APIKey?': type('string').describe('Display a unique key used for Xero-to-Xero transactions'),
  'Name?': type('string').describe('Display name of organisation shown in Xero'),
  'LegalName?': type('string').describe('Organisation name shown on Reports'),
  'PaysTax?': type('boolean').describe(
    'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
  ),
  'Version?': type(
    "'AU' | 'NZ' | 'GLOBAL' | 'UK' | 'US' | 'AUONRAMP' | 'NZONRAMP' | 'GLOBALONRAMP' | 'UKONRAMP' | 'USONRAMP'",
  ).describe('See Version Types'),
  'OrganisationType?': type
    .enumerated(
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
    )
    .describe('Organisation Type'),
  'BaseCurrency?': CurrencyCodeSchema,
  'CountryCode?': CountryCodeSchema,
  'IsDemoCompany?': type('boolean').describe(
    'Boolean to describe if organisation is a demo company.',
  ),
  'OrganisationStatus?': type('string').describe(
    'Will be set to ACTIVE if you can connect to organisation via the Xero API',
  ),
  'RegistrationNumber?': type('string').describe(
    'Shows for New Zealand, Australian and UK organisations',
  ),
  'EmployerIdentificationNumber?': type('string').describe('Shown if set. US Only.'),
  'TaxNumber?': type('string').describe(
    'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
  ),
  'FinancialYearEndDay?': type('number.integer').describe('Calendar day e.g. 0-31'),
  'FinancialYearEndMonth?': type('number.integer').describe('Calendar Month e.g. 1-12'),
  'SalesTaxBasis?': type(
    "'PAYMENTS' | 'INVOICE' | 'NONE' | 'CASH' | 'ACCRUAL' | 'FLATRATECASH' | 'FLATRATEACCRUAL' | 'ACCRUALS'",
  ).describe('The accounting basis used for tax returns. See Sales Tax Basis'),
  'SalesTaxPeriod?': type(
    "'MONTHLY' | 'QUARTERLY1' | 'QUARTERLY2' | 'QUARTERLY3' | 'ANNUALLY' | 'ONEMONTHS' | 'TWOMONTHS' | 'SIXMONTHS' | '1MONTHLY' | '2MONTHLY' | '3MONTHLY' | '6MONTHLY' | 'QUARTERLY' | 'YEARLY' | 'NONE'",
  ).describe('The frequency with which tax returns are processed. See Sales Tax Period'),
  'DefaultSalesTax?': type('string').describe(
    'The default for LineAmountTypes on sales transactions',
  ),
  'DefaultPurchasesTax?': type('string').describe(
    'The default for LineAmountTypes on purchase transactions',
  ),
  'PeriodLockDate?': type('string').describe('Shown if set. See lock dates'),
  'EndOfYearLockDate?': type('string').describe('Shown if set. See lock dates'),
  'CreatedDateUTC?': type('string').describe('Timestamp when the organisation was created in Xero'),
  'Timezone?': TimeZoneSchema,
  'OrganisationEntityType?': type
    .enumerated(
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
    )
    .describe('Organisation Entity Type'),
  'ShortCode?': type('string').describe(
    'A unique identifier for the organisation. Potential uses.',
  ),
  'Class?': type
    .enumerated(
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
    )
    .describe(
      'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
    ),
  'Edition?': type("'BUSINESS' | 'PARTNER'").describe(
    'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
  ),
  'LineOfBusiness?': type('string').describe(
    'Description of business type as defined in Organisation settings',
  ),
  'Addresses?': type(AddressForOrganisationSchema)
    .array()
    .describe('Address details for organisation – see Addresses'),
  'Phones?': type(PhoneSchema).array().describe('Phones details for organisation – see Phones'),
  'ExternalLinks?': type(ExternalLinkSchema)
    .array()
    .describe(
      'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
    ),
  'PaymentTerms?': PaymentTermSchema,
})

export type Organisation = typeof OrganisationSchema.infer

export const OrganisationsSchema = type({ 'Organisations?': type(OrganisationSchema).array() })

export type Organisations = typeof OrganisationsSchema.infer

export const OverpaymentsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Overpayments?': type(OverpaymentSchema).array(),
})

export type Overpayments = typeof OverpaymentsSchema.infer

export const PaymentsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Payments?': type(PaymentSchema).array(),
})

export type Payments = typeof PaymentsSchema.infer

export const PaymentDeleteSchema = type({
  Status: type('string').describe('The status of the payment.'),
})

export type PaymentDelete = typeof PaymentDeleteSchema.infer

export const PrepaymentsSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Prepayments?': type(PrepaymentSchema).array(),
})

export type Prepayments = typeof PrepaymentsSchema.infer

export const PurchaseOrderSchema = type({
  'Contact?': ContactSchema,
  'LineItems?': type(LineItemSchema).array().describe('See LineItems'),
  'Date?': type('string').describe(
    'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
  ),
  'DeliveryDate?': type('string').describe('Date the goods are to be delivered – YYYY-MM-DD'),
  'LineAmountTypes?': LineAmountTypesSchema,
  'PurchaseOrderNumber?': type('string').describe(
    'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
  ),
  'Reference?': type('string').describe('Additional reference number'),
  'BrandingThemeID?': type('string.uuid').describe('See BrandingThemes'),
  'CurrencyCode?': CurrencyCodeSchema,
  'Status?': type("'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'BILLED' | 'DELETED'").describe(
    'See Purchase Order Status Codes',
  ),
  'SentToContact?': type('boolean').describe(
    'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
  ),
  'DeliveryAddress?': type('string').describe('The address the goods are to be delivered to'),
  'AttentionTo?': type('string').describe('The person that the delivery is going to'),
  'Telephone?': type('string').describe('The phone number for the person accepting the delivery'),
  'DeliveryInstructions?': type('string').describe(
    'A free text feild for instructions (500 characters max)',
  ),
  'ExpectedArrivalDate?': type('string').describe('The date the goods are expected to arrive.'),
  'PurchaseOrderID?': type('string.uuid').describe(
    'Xero generated unique identifier for purchase order',
  ),
  'CurrencyRate?': type('number').describe(
    'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
  ),
  'SubTotal?': type('number').describe('Total of purchase order excluding taxes'),
  'TotalTax?': type('number').describe('Total tax on purchase order'),
  'Total?': type('number').describe(
    'Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)',
  ),
  'TotalDiscount?': type('number').describe(
    'Total of discounts applied on the purchase order line items',
  ),
  'HasAttachments?': type('boolean').describe(
    'boolean to indicate if a purchase order has an attachment',
  ),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'StatusAttributeString?': type('string').describe('A string to indicate if a invoice status'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'Attachments?': type(AttachmentSchema)
    .array()
    .describe('Displays array of attachments from the API'),
})

export type PurchaseOrder = typeof PurchaseOrderSchema.infer

export const PurchaseOrdersSchema = type({
  'pagination?': PaginationSchema,
  'Warnings?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of warning messages from the API'),
  'PurchaseOrders?': type(PurchaseOrderSchema).array(),
})

export type PurchaseOrders = typeof PurchaseOrdersSchema.infer

export const QuoteStatusCodesSchema = type(
  "'DRAFT' | 'SENT' | 'DECLINED' | 'ACCEPTED' | 'INVOICED' | 'DELETED'",
).describe('The status of the quote.')

export type QuoteStatusCodes = typeof QuoteStatusCodesSchema.infer

export const QuoteLineAmountTypesSchema = type("'EXCLUSIVE' | 'INCLUSIVE' | 'NOTAX'").describe(
  'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
)

export type QuoteLineAmountTypes = typeof QuoteLineAmountTypesSchema.infer

export const QuoteSchema = type({
  'QuoteID?': type('string.uuid').describe(
    'QuoteID GUID is automatically generated and is returned after create or GET.',
  ),
  'QuoteNumber?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Unique alpha numeric code identifying a quote (Max Length = 255)'),
  'Reference?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('Additional reference number'),
  'Terms?': type('string')
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('Terms of the quote'),
  'Contact?': ContactSchema,
  'LineItems?': type(LineItemSchema).array().describe('See LineItems'),
  'Date?': type('string').describe(
    'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
  ),
  'DateString?': type('string').describe('Date the quote was issued (YYYY-MM-DD)'),
  'ExpiryDate?': type('string').describe('Date the quote expires – YYYY-MM-DD.'),
  'ExpiryDateString?': type('string').describe('Date the quote expires – YYYY-MM-DD.'),
  'Status?': QuoteStatusCodesSchema,
  'CurrencyCode?': CurrencyCodeSchema,
  'CurrencyRate?': type('number').describe('The currency rate for a multicurrency quote'),
  'SubTotal?': type('number').describe('Total of quote excluding taxes.'),
  'TotalTax?': type('number').describe('Total tax on quote'),
  'Total?': type('number').describe(
    'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
  ),
  'TotalDiscount?': type('number').describe('Total of discounts applied on the quote line items'),
  'Title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Title text for the quote'),
  'Summary?': type('string')
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('Summary text for the quote'),
  'BrandingThemeID?': type('string.uuid').describe('See BrandingThemes'),
  'UpdatedDateUTC?': type('string').describe('Last modified date UTC format'),
  'LineAmountTypes?': QuoteLineAmountTypesSchema.describe('See Quote Line Amount Types'),
  'StatusAttributeString?': type('string').describe('A string to indicate if a invoice status'),
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Displays array of validation error messages from the API'),
})

export type Quote = typeof QuoteSchema.infer

export const QuotesSchema = type({ 'Quotes?': type(QuoteSchema).array() })

export type Quotes = typeof QuotesSchema.infer

export const ReceiptsSchema = type({ 'Receipts?': type(ReceiptSchema).array() })

export type Receipts = typeof ReceiptsSchema.infer

export const ScheduleSchema = type({
  'Period?': type('number.integer').describe(
    'Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)',
  ),
  'Unit?': type("'WEEKLY' | 'MONTHLY'").describe('One of the following - WEEKLY or MONTHLY'),
  'DueDate?': type('number.integer').describe(
    'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
  ),
  'DueDateType?': type(
    "'DAYSAFTERBILLDATE' | 'DAYSAFTERBILLMONTH' | 'DAYSAFTERINVOICEDATE' | 'DAYSAFTERINVOICEMONTH' | 'OFCURRENTMONTH' | 'OFFOLLOWINGMONTH'",
  ).describe('the payment terms'),
  'StartDate?': type('string').describe(
    'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
  ),
  'NextScheduledDate?': type('string').describe(
    'The calendar date of the next invoice in the schedule to be generated',
  ),
  'EndDate?': type('string').describe(
    'Invoice end date – only returned if the template has an end date set',
  ),
})

export type Schedule = typeof ScheduleSchema.infer

export const RepeatingInvoiceSchema = type({
  'Type?': type("'ACCPAY' | 'ACCREC'").describe('See Invoice Types'),
  'Contact?': ContactSchema,
  'Schedule?': ScheduleSchema,
  'LineItems?': type(LineItemSchema).array().describe('See LineItems'),
  'LineAmountTypes?': LineAmountTypesSchema,
  'Reference?': type('string').describe('ACCREC only – additional reference number'),
  'BrandingThemeID?': type('string.uuid').describe('See BrandingThemes'),
  'CurrencyCode?': CurrencyCodeSchema,
  'Status?': type("'DRAFT' | 'AUTHORISED' | 'DELETED'").describe(
    'One of the following - DRAFT or AUTHORISED – See Invoice Status Codes',
  ),
  'SubTotal?': type('number').describe('Total of invoice excluding taxes'),
  'TotalTax?': type('number').describe('Total tax on invoice'),
  'Total?': type('number').describe('Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)'),
  'RepeatingInvoiceID?': type('string.uuid').describe(
    'Xero generated unique identifier for repeating invoice template',
  ),
  'ID?': type('string.uuid').describe(
    'Xero generated unique identifier for repeating invoice template',
  ),
  'HasAttachments?': type('boolean').describe(
    'Boolean to indicate if an invoice has an attachment',
  ),
  'Attachments?': type(AttachmentSchema)
    .array()
    .describe('Displays array of attachments from the API'),
  'ApprovedForSending?': type('boolean').describe(
    'Boolean to indicate whether the invoice has been approved for sending',
  ),
  'SendCopy?': type('boolean').describe(
    "Boolean to indicate whether a copy is sent to sender's email",
  ),
  'MarkAsSent?': type('boolean').describe(
    'Boolean to indicate whether the invoice in the Xero app displays as "sent"',
  ),
  'IncludePDF?': type('boolean').describe('Boolean to indicate whether to include PDF attachment'),
})

export type RepeatingInvoice = typeof RepeatingInvoiceSchema.infer

export const RepeatingInvoicesSchema = type({
  'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
})

export type RepeatingInvoices = typeof RepeatingInvoicesSchema.infer

export const RowTypeSchema = type("'Header' | 'Section' | 'Row' | 'SummaryRow'")

export type RowType = typeof RowTypeSchema.infer

export const ReportAttributeSchema = type({ 'Id?': 'string', 'Value?': 'string' })

export type ReportAttribute = typeof ReportAttributeSchema.infer

export const ReportCellSchema = type({
  'Value?': 'string',
  'Attributes?': type(ReportAttributeSchema).array(),
})

export type ReportCell = typeof ReportCellSchema.infer

export const ReportRowSchema = type({
  'RowType?': RowTypeSchema,
  'Title?': 'string',
  'Cells?': type(ReportCellSchema).array(),
})

export type ReportRow = typeof ReportRowSchema.infer

export const ReportRowsSchema = type({
  'RowType?': RowTypeSchema,
  'Title?': 'string',
  'Cells?': type(ReportCellSchema).array(),
  'Rows?': type(ReportRowSchema).array(),
})

export type ReportRows = typeof ReportRowsSchema.infer

export const ReportFieldsSchema = type({
  'FieldID?': 'string',
  'Description?': 'string',
  'Value?': 'string',
})

export type ReportFields = typeof ReportFieldsSchema.infer

export const ReportWithRowSchema = type({
  'ReportID?': type('string').describe('ID of the Report'),
  'ReportName?': type('string').describe('Name of the report'),
  'ReportTitle?': type('string').describe('Title of the report'),
  'ReportType?': type('string').describe('The type of report (BalanceSheet,ProfitLoss, etc)'),
  'ReportTitles?': type('string[]').describe(
    'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
  ),
  'ReportDate?': type('string').describe('Date of report'),
  'Rows?': type(ReportRowsSchema).array(),
  'UpdatedDateUTC?': type('string').describe('Updated Date'),
  'Fields?': type(ReportFieldsSchema).array(),
})

export type ReportWithRow = typeof ReportWithRowSchema.infer

export const ReportWithRowsSchema = type({ 'Reports?': type(ReportWithRowSchema).array() })

export type ReportWithRows = typeof ReportWithRowsSchema.infer

export const TenNinetyNineContactSchema = type({
  'Box1?': type('number').describe('Box 1 on 1099 Form'),
  'Box2?': type('number').describe('Box 2 on 1099 Form'),
  'Box3?': type('number').describe('Box 3 on 1099 Form'),
  'Box4?': type('number').describe('Box 4 on 1099 Form'),
  'Box5?': type('number').describe('Box 5 on 1099 Form'),
  'Box6?': type('number').describe('Box 6 on 1099 Form'),
  'Box7?': type('number').describe('Box 7 on 1099 Form'),
  'Box8?': type('number').describe('Box 8 on 1099 Form'),
  'Box9?': type('number').describe('Box 9 on 1099 Form'),
  'Box10?': type('number').describe('Box 10 on 1099 Form'),
  'Box11?': type('number').describe('Box 11 on 1099 Form'),
  'Box13?': type('number').describe('Box 13 on 1099 Form'),
  'Box14?': type('number').describe('Box 14 on 1099 Form'),
  'Name?': type('string').describe('Contact name on 1099 Form'),
  'FederalTaxIDType?': type('string').describe('Contact Fed Tax ID type'),
  'City?': type('string').describe('Contact city on 1099 Form'),
  'Zip?': type('string').describe('Contact zip on 1099 Form'),
  'State?': type('string').describe('Contact State on 1099 Form'),
  'Email?': type('string').describe('Contact email on 1099 Form'),
  'StreetAddress?': type('string').describe('Contact address on 1099 Form'),
  'TaxID?': type('string').describe('Contact tax id on 1099 Form'),
  'ContactId?': type('string.uuid').describe('Contact contact id'),
  'LegalName?': type('string').describe('Contact legal name'),
  'BusinessName?': type('string').describe('Contact business name'),
  'FederalTaxClassification?': type(
    "'SOLE_PROPRIETOR' | 'PARTNERSHIP' | 'TRUST_OR_ESTATE' | 'NONPROFIT' | 'C_CORP' | 'S_CORP' | 'OTHER'",
  ).describe('Contact federal tax classification'),
})

export type TenNinetyNineContact = typeof TenNinetyNineContactSchema.infer

export const ReportSchema = type({
  'ReportName?': type('string').describe('See Prepayment Types'),
  'ReportType?': type("'AgedPayablesByContact'").describe('See Prepayment Types'),
  'ReportTitle?': type('string').describe('See Prepayment Types'),
  'ReportDate?': type('string').describe('Date of report'),
  'UpdatedDateUTC?': type('string').describe('Updated Date'),
  'Contacts?': type(TenNinetyNineContactSchema).array(),
})

export type Report = typeof ReportSchema.infer

export const ReportsSchema = type({ 'Reports?': type(ReportSchema).array() })

export type Reports = typeof ReportsSchema.infer

export const TaxComponentSchema = type({
  'Name?': type('string').describe('Name of Tax Component'),
  'Rate?': type('number').describe('Tax Rate (up to 4dp)'),
  'IsCompound?': type('boolean').describe('Boolean to describe if Tax rate is compounded.'),
  'IsNonRecoverable?': type('boolean').describe(
    'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
  ),
})

export type TaxComponent = typeof TaxComponentSchema.infer

export const TaxRateSchema = type({
  'Name?': type('string').describe('Name of tax rate'),
  'TaxType?': type('string').describe('The tax type'),
  'TaxComponents?': type(TaxComponentSchema).array().describe('See TaxComponents'),
  'Status?': type("'ACTIVE' | 'DELETED' | 'ARCHIVED' | 'PENDING'").describe('See Status Codes'),
  'ReportTaxType?': type
    .enumerated(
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
    )
    .describe('See ReportTaxTypes'),
  'CanApplyToAssets?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
  ),
  'CanApplyToEquity?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
  ),
  'CanApplyToExpenses?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
  ),
  'CanApplyToLiabilities?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
  ),
  'CanApplyToRevenue?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
  ),
  'DisplayTaxRate?': type('number').describe('Tax Rate (decimal to 4dp) e.g 12.5000'),
  'EffectiveRate?': type('number').describe('Effective Tax Rate (decimal to 4dp) e.g 12.5000'),
})

export type TaxRate = typeof TaxRateSchema.infer

export const TaxRatesSchema = type({ 'TaxRates?': type(TaxRateSchema).array() })

export type TaxRates = typeof TaxRatesSchema.infer

export const TaxTypeSchema = type
  .enumerated(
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
  )
  .describe('See Tax Types – can only be used on update calls')

export type TaxType = typeof TaxTypeSchema.infer

export const ConversionDateSchema = type({
  'Month?': type('number.integer').describe(
    'The month the organisation starts using Xero. Value is an integer between 1 and 12',
  ),
  'Year?': type('number.integer').describe(
    'The year the organisation starts using Xero. Value is an integer greater than 2006',
  ),
}).describe('The date when the organisation starts using Xero')

export type ConversionDate = typeof ConversionDateSchema.infer

export const BalanceDetailsSchema = type({
  'Balance?': type('number').describe(
    'The opening balances of the account. Debits are positive, credits are negative values',
  ),
  'CurrencyCode?': type('string').describe(
    'The currency of the balance (Not required for base currency)',
  ),
  'CurrencyRate?': type('number').describe(
    '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
  ),
}).describe('An array to specify multiple currency balances of an account')

export type BalanceDetails = typeof BalanceDetailsSchema.infer

export const ConversionBalancesSchema = type({
  'AccountCode?': type('string').describe('The account code for a account'),
  'Balance?': type('number').describe(
    'The opening balances of the account. Debits are positive, credits are negative values',
  ),
  'BalanceDetails?': type(BalanceDetailsSchema).array(),
}).describe('Balance supplied for each account that has a value as at the conversion date.')

export type ConversionBalances = typeof ConversionBalancesSchema.infer

export const SetupSchema = type({
  'ConversionDate?': ConversionDateSchema,
  'ConversionBalances?': type(ConversionBalancesSchema)
    .array()
    .describe('Balance supplied for each account that has a value as at the conversion date.'),
  'Accounts?': type(AccountSchema).array(),
})

export type Setup = typeof SetupSchema.infer

export const ImportSummaryAccountsSchema = type({
  'Total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of accounts in the org',
  ),
  'New?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of new accounts created',
  ),
  'Updated?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of accounts updated',
  ),
  'Deleted?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of accounts deleted',
  ),
  'Locked?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of locked accounts',
  ),
  'System?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of system accounts',
  ),
  'Errored?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of accounts that had an error',
  ),
  'Present?': 'boolean',
  'NewOrUpdated?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of new or updated accounts',
  ),
}).describe('A summary of the accounts changes')

export type ImportSummaryAccounts = typeof ImportSummaryAccountsSchema.infer

export const ImportSummaryOrganisationSchema = type({ 'Present?': 'boolean' })

export type ImportSummaryOrganisation = typeof ImportSummaryOrganisationSchema.infer

export const ImportSummarySchema = type({
  'Accounts?': ImportSummaryAccountsSchema,
  'Organisation?': ImportSummaryOrganisationSchema,
}).describe('A summary of the import from setup endpoint')

export type ImportSummary = typeof ImportSummarySchema.infer

export const ImportSummaryObjectSchema = type({ 'ImportSummary?': ImportSummarySchema })

export type ImportSummaryObject = typeof ImportSummaryObjectSchema.infer

export const TrackingCategoriesSchema = type({
  'TrackingCategories?': type(TrackingCategorySchema).array(),
})

export type TrackingCategories = typeof TrackingCategoriesSchema.infer

export const TrackingOptionsSchema = type({ 'Options?': type(TrackingOptionSchema).array() })

export type TrackingOptions = typeof TrackingOptionsSchema.infer

export const UsersSchema = type({ 'Users?': type(UserSchema).array() })

export type Users = typeof UsersSchema.infer

export const ElementSchema = type({
  'ValidationErrors?': type(ValidationErrorSchema)
    .array()
    .describe('Array of Validation Error message'),
  'BatchPaymentID?': type('string.uuid').describe(
    'Unique ID for batch payment object with validation error',
  ),
  'BankTransactionID?': 'string.uuid',
  'CreditNoteID?': 'string.uuid',
  'ContactID?': 'string.uuid',
  'InvoiceID?': 'string.uuid',
  'ItemID?': 'string.uuid',
  'PurchaseOrderID?': 'string.uuid',
})

export type Element = typeof ElementSchema.infer

export const ErrorSchema = type({
  'ErrorNumber?': type('number.integer').describe('Exception number'),
  'Type?': type('string').describe('Exception type'),
  'Message?': type('string').describe('Exception message'),
  'Elements?': type(ElementSchema).array().describe('Array of Elements of validation Errors'),
})

export type Error = typeof ErrorSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const SummarizeErrorsParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const UnitdpParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IfModifiedSinceParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const IdempotencyKeyParamsSchema = type('string')
export const AllowBackordersParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IncludeOnlineParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const SummaryOnlyParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const SearchTermParamsSchema = type('string')
export const FromDateParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const ToDateParamsSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)
export const PageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AccountIDParamsSchema = type('string.uuid')
export const AllocationIDParamsSchema = type('string.uuid')
export const AttachmentIDParamsSchema = type('string.uuid')
export const ContentTypeParamsSchema = type('string')
export const FileNameParamsSchema = type('string')
export const BatchPaymentIDParamsSchema = type('string.uuid')
export const BankTransactionIDParamsSchema = type('string.uuid')
export const BankTransferIDParamsSchema = type('string.uuid')
export const BrandingThemeIDParamsSchema = type('string.uuid')
export const BudgetIDParamsSchema = type('string.uuid')
export const ContactIDParamsSchema = type('string.uuid')
export const ContactGroupIDParamsSchema = type('string.uuid')
export const CreditNoteIDParamsSchema = type('string.uuid')
export const EmployeeIDParamsSchema = type('string.uuid')
export const ExpenseClaimIDParamsSchema = type('string.uuid')
export const InvoiceIDParamsSchema = type('string.uuid')
export const ItemIDParamsSchema = type('string.uuid')
export const JournalIDParamsSchema = type('string.uuid')
export const JournalNumberParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LinkedTransactionIDParamsSchema = type('string.uuid')
export const ManualJournalIDParamsSchema = type('string.uuid')
export const OrganisationIDParamsSchema = type('string.uuid')
export const OverpaymentIDParamsSchema = type('string.uuid')
export const PaymentIDParamsSchema = type('string.uuid')
export const PrepaymentIDParamsSchema = type('string.uuid')
export const PurchaseOrderIDParamsSchema = type('string.uuid')
export const QuoteIDParamsSchema = type('string.uuid')
export const ReceiptIDParamsSchema = type('string.uuid')
export const RepeatingInvoiceIDParamsSchema = type('string.uuid')
export const TrackingCategoryIDParamsSchema = type('string.uuid')
export const TrackingOptionIDParamsSchema = type('string.uuid')
export const UserIDParamsSchema = type('string.uuid')
export const TaxTypeParamsSchema = type('string')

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
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const putAccountsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AccountSchema['~standard'] },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const getAccountsAccountIDHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const postAccountsAccountIDHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AccountsSchema['~standard'] },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const deleteAccountsAccountIDHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const getAccountsAccountIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getAccountsAccountIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ AccountID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postAccountsAccountIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ AccountID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getBatchPaymentsHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': BatchPaymentsSchema['~standard'] },
})

export const putBatchPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BatchPaymentsSchema['~standard'] },
  response: { '~standard': BatchPaymentsSchema['~standard'] },
})

export const postBatchPaymentsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BatchPaymentDeleteSchema['~standard'] },
  response: { '~standard': BatchPaymentsSchema['~standard'] },
})

export const getBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: { '~standard': type({ BatchPaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BatchPaymentsSchema['~standard'] },
})

export const postBatchPaymentsBatchPaymentIDHandler = defineHandler({
  param: { '~standard': type({ BatchPaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BatchPaymentDeleteByUrlParamSchema['~standard'] },
  response: { '~standard': BatchPaymentsSchema['~standard'] },
})

export const getBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BatchPaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putBatchPaymentsBatchPaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BatchPaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getBankTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'References?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': BankTransactionsSchema['~standard'] },
})

export const putBankTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionsSchema['~standard'] },
  response: { '~standard': BankTransactionsSchema['~standard'] },
})

export const postBankTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionsSchema['~standard'] },
  response: { '~standard': BankTransactionsSchema['~standard'] },
})

export const getBankTransactionsBankTransactionIDHandler = defineHandler({
  param: { '~standard': type({ BankTransactionID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BankTransactionsSchema['~standard'] },
})

export const postBankTransactionsBankTransactionIDHandler = defineHandler({
  param: { '~standard': type({ BankTransactionID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransactionsSchema['~standard'] },
  response: { '~standard': BankTransactionsSchema['~standard'] },
})

export const getBankTransactionsBankTransactionIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ BankTransactionID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getBankTransactionsBankTransactionIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ BankTransactionID: 'string.uuid', AttachmentID: 'string.uuid' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ BankTransactionID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ BankTransactionID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postBankTransactionsBankTransactionIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ BankTransactionID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BankTransactionID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putBankTransactionsBankTransactionIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BankTransactionID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getBankTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': BankTransfersSchema['~standard'] },
})

export const putBankTransfersHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransfersSchema['~standard'] },
  response: { '~standard': BankTransfersSchema['~standard'] },
})

export const postBankTransfersHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransfersDeleteSchema['~standard'] },
  response: { '~standard': BankTransfersSchema['~standard'] },
})

export const getBankTransfersBankTransferIDHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BankTransfersSchema['~standard'] },
})

export const postBankTransfersBankTransferIDHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BankTransferDeleteByUrlParamSchema['~standard'] },
  response: { '~standard': BankTransfersSchema['~standard'] },
})

export const getBankTransfersBankTransferIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getBankTransfersBankTransferIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ BankTransferID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postBankTransfersBankTransferIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putBankTransfersBankTransferIDHistoryHandler = defineHandler({
  param: { '~standard': type({ BankTransferID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getBrandingThemesHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BrandingThemesSchema['~standard'] },
})

export const getBrandingThemesBrandingThemeIDHandler = defineHandler({
  param: { '~standard': type({ BrandingThemeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BrandingThemesSchema['~standard'] },
})

export const getBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: { '~standard': type({ BrandingThemeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PaymentServicesSchema['~standard'] },
})

export const postBrandingThemesBrandingThemeIDPaymentServicesHandler = defineHandler({
  param: { '~standard': type({ BrandingThemeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentServicesSchema['~standard'] },
  response: { '~standard': PaymentServicesSchema['~standard'] },
})

export const getBudgetsHandler = defineHandler({
  query: {
    '~standard': type({
      'IDs?': 'string',
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BudgetsSchema['~standard'] },
})

export const getBudgetsBudgetIDHandler = defineHandler({
  param: { '~standard': type({ BudgetID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BudgetsSchema['~standard'] },
})

export const getContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'IDs?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'searchTerm?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const putContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactsSchema['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const postContactsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactsSchema['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const getContactsContactNumberHandler = defineHandler({
  param: { '~standard': type({ ContactNumber: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const getContactsContactIDHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const postContactsContactIDHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactsSchema['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const getContactsContactIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getContactsContactIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ ContactID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postContactsContactIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getContactsContactIDCISSettingsHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': CISSettingsSchema['~standard'] },
})

export const getContactsContactIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putContactsContactIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ContactID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getContactGroupsHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ContactGroupsSchema['~standard'] },
})

export const putContactGroupsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactGroupsSchema['~standard'] },
  response: { '~standard': ContactGroupsSchema['~standard'] },
})

export const getContactGroupsContactGroupIDHandler = defineHandler({
  param: { '~standard': type({ ContactGroupID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ContactGroupsSchema['~standard'] },
})

export const postContactGroupsContactGroupIDHandler = defineHandler({
  param: { '~standard': type({ ContactGroupID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactGroupsSchema['~standard'] },
  response: { '~standard': ContactGroupsSchema['~standard'] },
})

export const putContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: { '~standard': type({ ContactGroupID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ContactsSchema['~standard'] },
  response: { '~standard': ContactsSchema['~standard'] },
})

export const deleteContactGroupsContactGroupIDContactsHandler = defineHandler({
  param: { '~standard': type({ ContactGroupID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const deleteContactGroupsContactGroupIDContactsContactIDHandler = defineHandler({
  param: {
    '~standard': type({ ContactGroupID: 'string.uuid', ContactID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getCreditNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': CreditNotesSchema['~standard'] },
})

export const putCreditNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': CreditNotesSchema['~standard'] },
  response: { '~standard': CreditNotesSchema['~standard'] },
})

export const postCreditNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': CreditNotesSchema['~standard'] },
  response: { '~standard': CreditNotesSchema['~standard'] },
})

export const getCreditNotesCreditNoteIDHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': CreditNotesSchema['~standard'] },
})

export const postCreditNotesCreditNoteIDHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': CreditNotesSchema['~standard'] },
  response: { '~standard': CreditNotesSchema['~standard'] },
})

export const getCreditNotesCreditNoteIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getCreditNotesCreditNoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ CreditNoteID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postCreditNotesCreditNoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getCreditNotesCreditNoteIDPdfHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const putCreditNotesCreditNoteIDAllocationsHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AllocationsSchema['~standard'] },
  response: { '~standard': AllocationsSchema['~standard'] },
})

export const deleteCreditNotesCreditNoteIDAllocationsAllocationIDHandler = defineHandler({
  param: {
    '~standard': type({ CreditNoteID: 'string.uuid', AllocationID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AllocationSchema['~standard'] },
})

export const getCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putCreditNotesCreditNoteIDHistoryHandler = defineHandler({
  param: { '~standard': type({ CreditNoteID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getCurrenciesHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': CurrenciesSchema['~standard'] },
})

export const putCurrenciesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': CurrencySchema['~standard'] },
  response: { '~standard': CurrenciesSchema['~standard'] },
})

export const getExpenseClaimsHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ExpenseClaimsSchema['~standard'] },
})

export const putExpenseClaimsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseClaimsSchema['~standard'] },
  response: { '~standard': ExpenseClaimsSchema['~standard'] },
})

export const getExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: { '~standard': type({ ExpenseClaimID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ExpenseClaimsSchema['~standard'] },
})

export const postExpenseClaimsExpenseClaimIDHandler = defineHandler({
  param: { '~standard': type({ ExpenseClaimID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ExpenseClaimsSchema['~standard'] },
  response: { '~standard': ExpenseClaimsSchema['~standard'] },
})

export const getExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ExpenseClaimID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putExpenseClaimsExpenseClaimIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ExpenseClaimID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'IDs?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'InvoiceNumbers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ContactIDs?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'Statuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdByMyApp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'summaryOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'searchTerm?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const putInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': InvoicesSchema['~standard'] },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const postInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': InvoicesSchema['~standard'] },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const getInvoicesInvoiceIDHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const postInvoicesInvoiceIDHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBackorders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': InvoicesSchema['~standard'] },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const getInvoicesInvoiceIDPdfHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getInvoicesInvoiceIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getInvoicesInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ InvoiceID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid', FileName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'IncludeOnline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postInvoicesInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getInvoicesInvoiceIDOnlineInvoiceHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': OnlineInvoicesSchema['~standard'] },
})

export const postInvoicesInvoiceIDEmailHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': RequestEmptySchema['~standard'] },
})

export const getInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putInvoicesInvoiceIDHistoryHandler = defineHandler({
  param: { '~standard': type({ InvoiceID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getInvoiceRemindersSettingsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': InvoiceRemindersSchema['~standard'] },
})

export const getItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const putItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ItemsSchema['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const postItemsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ItemsSchema['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const getItemsItemIDHandler = defineHandler({
  param: { '~standard': type({ ItemID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const postItemsItemIDHandler = defineHandler({
  param: { '~standard': type({ ItemID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ItemsSchema['~standard'] },
  response: { '~standard': ItemsSchema['~standard'] },
})

export const deleteItemsItemIDHandler = defineHandler({
  param: { '~standard': type({ ItemID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getItemsItemIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ItemID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putItemsItemIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ItemID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getJournalsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': JournalsSchema['~standard'] },
})

export const getJournalsJournalIDHandler = defineHandler({
  param: { '~standard': type({ JournalID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': JournalsSchema['~standard'] },
})

export const getJournalsJournalNumberHandler = defineHandler({
  param: {
    '~standard': type({
      JournalNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': JournalsSchema['~standard'] },
})

export const getLinkedTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'LinkedTransactionID?': 'string.uuid',
      'SourceTransactionID?': 'string.uuid',
      'ContactID?': 'string.uuid',
      'Status?': 'string',
      'TargetTransactionID?': 'string.uuid',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LinkedTransactionsSchema['~standard'] },
})

export const putLinkedTransactionsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': LinkedTransactionSchema['~standard'] },
  response: { '~standard': LinkedTransactionsSchema['~standard'] },
})

export const getLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: { '~standard': type({ LinkedTransactionID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LinkedTransactionsSchema['~standard'] },
})

export const postLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: { '~standard': type({ LinkedTransactionID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': LinkedTransactionsSchema['~standard'] },
  response: { '~standard': LinkedTransactionsSchema['~standard'] },
})

export const deleteLinkedTransactionsLinkedTransactionIDHandler = defineHandler({
  param: { '~standard': type({ LinkedTransactionID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getManualJournalsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ManualJournalsSchema['~standard'] },
})

export const putManualJournalsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ManualJournalsSchema['~standard'] },
  response: { '~standard': ManualJournalsSchema['~standard'] },
})

export const postManualJournalsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ManualJournalsSchema['~standard'] },
  response: { '~standard': ManualJournalsSchema['~standard'] },
})

export const getManualJournalsManualJournalIDHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ManualJournalsSchema['~standard'] },
})

export const postManualJournalsManualJournalIDHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ManualJournalsSchema['~standard'] },
  response: { '~standard': ManualJournalsSchema['~standard'] },
})

export const getManualJournalsManualJournalIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getManualJournalsManualJournalIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ ManualJournalID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postManualJournalsManualJournalIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putManualJournalsManualJournalIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ManualJournalID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getOrganisationHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': OrganisationsSchema['~standard'] },
})

export const getOrganisationActionsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ActionsSchema['~standard'] },
})

export const getOrganisationOrganisationIDCISSettingsHandler = defineHandler({
  param: { '~standard': type({ OrganisationID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': CISOrgSettingsSchema['~standard'] },
})

export const getOverpaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'References?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': OverpaymentsSchema['~standard'] },
})

export const getOverpaymentsOverpaymentIDHandler = defineHandler({
  param: { '~standard': type({ OverpaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': OverpaymentsSchema['~standard'] },
})

export const putOverpaymentsOverpaymentIDAllocationsHandler = defineHandler({
  param: { '~standard': type({ OverpaymentID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AllocationsSchema['~standard'] },
  response: { '~standard': AllocationsSchema['~standard'] },
})

export const deleteOverpaymentsOverpaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: {
    '~standard': type({ OverpaymentID: 'string.uuid', AllocationID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AllocationSchema['~standard'] },
})

export const getOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ OverpaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putOverpaymentsOverpaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ OverpaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const putPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentsSchema['~standard'] },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const postPaymentsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentSchema['~standard'] },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const getPaymentsPaymentIDHandler = defineHandler({
  param: { '~standard': type({ PaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const postPaymentsPaymentIDHandler = defineHandler({
  param: { '~standard': type({ PaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentDeleteSchema['~standard'] },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const getPaymentsPaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putPaymentsPaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getPaymentServicesHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PaymentServicesSchema['~standard'] },
})

export const putPaymentServicesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentServicesSchema['~standard'] },
  response: { '~standard': PaymentServicesSchema['~standard'] },
})

export const getPrepaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'InvoiceNumbers?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'References?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PrepaymentsSchema['~standard'] },
})

export const getPrepaymentsPrepaymentIDHandler = defineHandler({
  param: { '~standard': type({ PrepaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PrepaymentsSchema['~standard'] },
})

export const putPrepaymentsPrepaymentIDAllocationsHandler = defineHandler({
  param: { '~standard': type({ PrepaymentID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': AllocationsSchema['~standard'] },
  response: { '~standard': AllocationsSchema['~standard'] },
})

export const deletePrepaymentsPrepaymentIDAllocationsAllocationIDHandler = defineHandler({
  param: {
    '~standard': type({ PrepaymentID: 'string.uuid', AllocationID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AllocationSchema['~standard'] },
})

export const getPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PrepaymentID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putPrepaymentsPrepaymentIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PrepaymentID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getPurchaseOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'Status?': "'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'BILLED' | 'DELETED'",
      'DateFrom?': 'string',
      'DateTo?': 'string',
      'order?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const putPurchaseOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PurchaseOrdersSchema['~standard'] },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const postPurchaseOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PurchaseOrdersSchema['~standard'] },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDPdfHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const postPurchaseOrdersPurchaseOrderIDHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PurchaseOrdersSchema['~standard'] },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderNumberHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderNumber: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PurchaseOrdersSchema['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putPurchaseOrdersPurchaseOrderIDHistoryHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ PurchaseOrderID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ PurchaseOrderID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ExpiryDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ExpiryDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ContactID?': 'string.uuid',
      'Status?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': 'string',
      'QuoteNumber?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': QuotesSchema['~standard'] },
})

export const putQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': QuotesSchema['~standard'] },
  response: { '~standard': QuotesSchema['~standard'] },
})

export const postQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': QuotesSchema['~standard'] },
  response: { '~standard': QuotesSchema['~standard'] },
})

export const getQuotesQuoteIDHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': QuotesSchema['~standard'] },
})

export const postQuotesQuoteIDHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': QuotesSchema['~standard'] },
  response: { '~standard': QuotesSchema['~standard'] },
})

export const getQuotesQuoteIDHistoryHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putQuotesQuoteIDHistoryHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getQuotesQuoteIDPdfHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getQuotesQuoteIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getQuotesQuoteIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ QuoteID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postQuotesQuoteIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ QuoteID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getReceiptsHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ReceiptsSchema['~standard'] },
})

export const putReceiptsHandler = defineHandler({
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ReceiptsSchema['~standard'] },
  response: { '~standard': ReceiptsSchema['~standard'] },
})

export const getReceiptsReceiptIDHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReceiptsSchema['~standard'] },
})

export const postReceiptsReceiptIDHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ReceiptsSchema['~standard'] },
  response: { '~standard': ReceiptsSchema['~standard'] },
})

export const getReceiptsReceiptIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getReceiptsReceiptIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ ReceiptID: 'string.uuid', AttachmentID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postReceiptsReceiptIDAttachmentsFileNameHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid', FileName: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getReceiptsReceiptIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putReceiptsReceiptIDHistoryHandler = defineHandler({
  param: { '~standard': type({ ReceiptID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getRepeatingInvoicesHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': RepeatingInvoicesSchema['~standard'] },
})

export const putRepeatingInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': RepeatingInvoicesSchema['~standard'] },
  response: { '~standard': RepeatingInvoicesSchema['~standard'] },
})

export const postRepeatingInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': RepeatingInvoicesSchema['~standard'] },
  response: { '~standard': RepeatingInvoicesSchema['~standard'] },
})

export const getRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: { '~standard': type({ RepeatingInvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': RepeatingInvoicesSchema['~standard'] },
})

export const postRepeatingInvoicesRepeatingInvoiceIDHandler = defineHandler({
  param: { '~standard': type({ RepeatingInvoiceID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': RepeatingInvoicesSchema['~standard'] },
  response: { '~standard': RepeatingInvoicesSchema['~standard'] },
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsHandler = defineHandler({
  param: { '~standard': type({ RepeatingInvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentIDHandler = defineHandler({
  param: {
    '~standard': type({ RepeatingInvoiceID: 'string.uuid', AttachmentID: 'string.uuid' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string', contenttype: 'string' })['~standard'] },
})

export const putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileNameHandler = defineHandler({
  param: {
    '~standard': type({ RepeatingInvoiceID: 'string.uuid', FileName: 'string' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': AttachmentsSchema['~standard'] },
})

export const getRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: { '~standard': type({ RepeatingInvoiceID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const putRepeatingInvoicesRepeatingInvoiceIDHistoryHandler = defineHandler({
  param: { '~standard': type({ RepeatingInvoiceID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': HistoryRecordsSchema['~standard'] },
  response: { '~standard': HistoryRecordsSchema['~standard'] },
})

export const getReportsTenNinetyNineHandler = defineHandler({
  query: { '~standard': type({ 'reportYear?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportsSchema['~standard'] },
})

export const getReportsAgedPayablesByContactHandler = defineHandler({
  query: {
    '~standard': type({
      contactId: 'string.uuid',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsAgedReceivablesByContactHandler = defineHandler({
  query: {
    '~standard': type({
      contactId: 'string.uuid',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsBalanceSheetHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': "'MONTH' | 'QUARTER' | 'YEAR'",
      'trackingOptionID1?': 'string',
      'trackingOptionID2?': 'string',
      'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsBankSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsReportIDHandler = defineHandler({
  param: { '~standard': type({ ReportID: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsBudgetSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsExecutiveSummaryHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsProfitAndLossHandler = defineHandler({
  query: {
    '~standard': type({
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'periods?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeframe?': "'MONTH' | 'QUARTER' | 'YEAR'",
      'trackingCategoryID?': 'string',
      'trackingCategoryID2?': 'string',
      'trackingOptionID?': 'string',
      'trackingOptionID2?': 'string',
      'standardLayout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const getReportsTrialBalanceHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'paymentsOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReportWithRowsSchema['~standard'] },
})

export const postSetupHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': SetupSchema['~standard'] },
  response: { '~standard': ImportSummaryObjectSchema['~standard'] },
})

export const getTaxRatesHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TaxRatesSchema['~standard'] },
})

export const putTaxRatesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TaxRatesSchema['~standard'] },
  response: { '~standard': TaxRatesSchema['~standard'] },
})

export const postTaxRatesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TaxRatesSchema['~standard'] },
  response: { '~standard': TaxRatesSchema['~standard'] },
})

export const getTaxRatesTaxTypeHandler = defineHandler({
  param: { '~standard': type({ TaxType: 'string' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TaxRatesSchema['~standard'] },
})

export const getTrackingCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'where?': 'string',
      'order?': 'string',
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})

export const putTrackingCategoriesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TrackingCategorySchema['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})

export const getTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: { '~standard': type({ TrackingCategoryID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})

export const postTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: { '~standard': type({ TrackingCategoryID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TrackingCategorySchema['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})

export const deleteTrackingCategoriesTrackingCategoryIDHandler = defineHandler({
  param: { '~standard': type({ TrackingCategoryID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})

export const putTrackingCategoriesTrackingCategoryIDOptionsHandler = defineHandler({
  param: { '~standard': type({ TrackingCategoryID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TrackingOptionSchema['~standard'] },
  response: { '~standard': TrackingOptionsSchema['~standard'] },
})

export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler = defineHandler(
  {
    param: {
      '~standard': type({ TrackingCategoryID: 'string.uuid', TrackingOptionID: 'string.uuid' })[
        '~standard'
      ],
    },
    header: {
      '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
    },
    json: { '~standard': TrackingOptionSchema['~standard'] },
    response: { '~standard': TrackingOptionsSchema['~standard'] },
  },
)

export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionIDHandler =
  defineHandler({
    param: {
      '~standard': type({ TrackingCategoryID: 'string.uuid', TrackingOptionID: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
    response: { '~standard': TrackingOptionsSchema['~standard'] },
  })

export const getUsersHandler = defineHandler({
  query: { '~standard': type({ 'where?': 'string', 'order?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'xero-tenant-id': 'string',
      'if-modified-since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UsersSchema['~standard'] },
})

export const getUsersUserIDHandler = defineHandler({
  param: { '~standard': type({ UserID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': UsersSchema['~standard'] },
})
