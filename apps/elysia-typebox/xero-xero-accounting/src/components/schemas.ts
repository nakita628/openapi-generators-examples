import { t } from 'elysia'

export const AddressForOrganisationSchema = t.Object(
  {
    AddressType: t.Optional(
      t.UnionEnum(['POBOX', 'STREET', 'DELIVERY'], {
        description: 'define the type of address',
        default: undefined,
      }),
    ),
    AddressLine1: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine2: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine3: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine4: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    City: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
    Region: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
    PostalCode: t.Optional(t.String({ maxLength: 50, description: 'max length = 50' })),
    Country: t.Optional(
      t.String({ maxLength: 50, description: 'max length = 50, [A-Z], [a-z] only' }),
    ),
    AttentionTo: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } },
)

export const AddressSchema = t.Object(
  {
    AddressType: t.Optional(
      t.UnionEnum(['POBOX', 'STREET'], {
        description: 'define the type of address',
        default: undefined,
      }),
    ),
    AddressLine1: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine2: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine3: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine4: t.Optional(t.String({ maxLength: 500, description: 'max length = 500' })),
    City: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
    Region: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
    PostalCode: t.Optional(t.String({ maxLength: 50, description: 'max length = 50' })),
    Country: t.Optional(
      t.String({ maxLength: 50, description: 'max length = 50, [A-Z], [a-z] only' }),
    ),
    AttentionTo: t.Optional(t.String({ maxLength: 255, description: 'max length = 255' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } },
)

export const PhoneSchema = t.Object(
  {
    PhoneType: t.Optional(
      t.UnionEnum(['DEFAULT', 'DDI', 'MOBILE', 'FAX', 'OFFICE'], { default: undefined }),
    ),
    PhoneNumber: t.Optional(t.String({ maxLength: 50, description: 'max length = 50' })),
    PhoneAreaCode: t.Optional(t.String({ maxLength: 10, description: 'max length = 10' })),
    PhoneCountryCode: t.Optional(t.String({ maxLength: 20, description: 'max length = 20' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } },
)

export const AccountTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'See Account Types', default: undefined },
)

export const CurrencyCodeSchema = t.UnionEnum(
  [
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
  ],
  {
    description: '3 letter alpha code for the currency – see list of currency codes',
    default: undefined,
  },
)

export const ValidationErrorSchema = t.Object(
  { Message: t.Optional(t.String({ description: 'Validation error message' })) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)

export const AccountSchema = t.Object(
  {
    Code: t.Optional(
      t.String({
        example: 4400,
        description:
          'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
      }),
    ),
    Name: t.Optional(
      t.String({
        maxLength: 150,
        example: 'Food Sales',
        description: 'Name of account (max length = 150)',
      }),
    ),
    AccountID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description:
          'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Type: t.Optional(AccountTypeSchema),
    BankAccountNumber: t.Optional(
      t.String({ description: 'For bank accounts only (Account Type BANK)' }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED', 'DELETED'], {
        description:
          'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
        default: undefined,
      }),
    ),
    Description: t.Optional(
      t.String({
        description:
          'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
      }),
    ),
    BankAccountType: t.Optional(
      t.UnionEnum(['BANK', 'CREDITCARD', 'PAYPAL', 'NONE', ''], {
        description: 'For bank accounts only. See Bank Account types',
        default: undefined,
      }),
    ),
    CurrencyCode: t.Optional(CurrencyCodeSchema),
    TaxType: t.Optional(t.String({ description: 'The tax type from taxRates' })),
    EnablePaymentsToAccount: t.Optional(
      t.Boolean({
        description: 'Boolean – describes whether account can have payments applied to it',
      }),
    ),
    ShowInExpenseClaims: t.Optional(
      t.Boolean({
        description:
          'Boolean – describes whether account code is available for use with expense claims',
      }),
    ),
    Class: t.ReadonlyOptional(
      t.UnionEnum(['ASSET', 'EQUITY', 'EXPENSE', 'LIABILITY', 'REVENUE'], {
        description: 'See Account Class Types',
        readOnly: true,
        default: undefined,
      }),
    ),
    SystemAccount: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    ReportingCode: t.Optional(t.String({ description: 'Shown if set' })),
    ReportingCodeName: t.ReadonlyOptional(
      t.String({ description: 'Shown if set', readOnly: true }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'boolean to indicate if an account has an attachment (read only)',
        default: 'false',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    CreatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description:
          'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
        readOnly: true,
      }),
    ),
    AddToWatchlist: t.Optional(
      t.Boolean({
        description:
          'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/accounts/' } },
)

export const AccountsSchema = t.Object({ Accounts: t.Optional(t.Array(AccountSchema)) })

export const AttachmentSchema = t.Object(
  {
    AttachmentID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'Unique ID for the file',
      }),
    ),
    FileName: t.Optional(t.String({ example: 'xero-dev.jpg', description: 'Name of the file' })),
    Url: t.Optional(
      t.String({
        example:
          'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
        description: 'URL to the file on xero.com',
      }),
    ),
    MimeType: t.Optional(t.String({ example: 'image/jpg', description: 'Type of file' })),
    ContentLength: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Length of the file content' }),
    ),
    IncludeOnline: t.Optional(
      t.Boolean({ description: 'Include the file with the online invoice' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/attachments/' } },
)

export const AttachmentsSchema = t.Object({ Attachments: t.Optional(t.Array(AttachmentSchema)) })

export const PaginationSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pageCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  itemCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ContactPersonSchema = t.Object(
  {
    FirstName: t.Optional(t.String({ description: 'First name of person' })),
    LastName: t.Optional(t.String({ description: 'Last name of person' })),
    EmailAddress: t.Optional(t.String({ description: 'Email address of person' })),
    IncludeInEmails: t.Optional(
      t.Boolean({
        description:
          'boolean to indicate whether contact should be included on emails with invoices etc.',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } },
)

export const SalesTrackingCategorySchema = t.Object(
  {
    TrackingCategoryName: t.Optional(
      t.String({ description: 'The default sales tracking category name for contacts' }),
    ),
    TrackingOptionName: t.Optional(
      t.String({ description: 'The default purchase tracking category name for contacts' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' } },
)

export const PaymentTermTypeSchema = t.UnionEnum(
  ['DAYSAFTERBILLDATE', 'DAYSAFTERBILLMONTH', 'OFCURRENTMONTH', 'OFFOLLOWINGMONTH'],
  { default: undefined },
)

export const BillSchema = t.Object(
  {
    Day: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Day of Month (0-31)' })),
    Type: t.Optional(PaymentTermTypeSchema),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } },
)

export const PaymentTermSchema = t.Object(
  { Bills: t.Optional(BillSchema), Sales: t.Optional(BillSchema) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } },
)

export const BrandingThemeSchema = t.Object(
  {
    BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    Name: t.Optional(t.String({ description: 'Name of branding theme' })),
    LogoUrl: t.Optional(
      t.String({
        description: 'The location of the image file used as the logo on this branding theme',
      }),
    ),
    Type: t.Optional(t.Literal('INVOICE', { description: 'Always INVOICE' })),
    SortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer – ranked order of branding theme. The default branding theme has a value of 0',
      }),
    ),
    CreatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'UTC timestamp of creation date of branding theme',
        readOnly: true,
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' } },
)

export const BatchPaymentDetailsSchema = t.Object(
  {
    BankAccountNumber: t.Optional(
      t.String({
        example: '123-456-1111111',
        description: 'Bank account number for use with Batch Payments',
      }),
    ),
    BankAccountName: t.Optional(
      t.String({ example: 'ACME Bank', description: 'Name of bank for use with Batch Payments' }),
    ),
    Details: t.Optional(
      t.String({
        example: 'Hello World',
        description:
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
      }),
    ),
    Code: t.Optional(
      t.String({
        maxLength: 12,
        example: 'ABC',
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      }),
    ),
    Reference: t.Optional(
      t.String({
        maxLength: 12,
        example: 'Foobar',
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
      }),
    ),
  },
  {
    externalDocs: { url: 'http://developer.xero.com/documentation/api/Contact/' },
    description: 'Bank details for use on a batch payment stored with each contact',
  },
)

export const AccountsReceivableSchema = t.Object({
  Outstanding: t.Optional(t.Number({ format: 'double' })),
  Overdue: t.Optional(t.Number({ format: 'double' })),
})

export const AccountsPayableSchema = t.Object({
  Outstanding: t.Optional(t.Number({ format: 'double' })),
  Overdue: t.Optional(t.Number({ format: 'double' })),
})

export const BalancesSchema = t.Object(
  {
    AccountsReceivable: t.Optional(AccountsReceivableSchema),
    AccountsPayable: t.Optional(AccountsPayableSchema),
  },
  {
    description:
      'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
  },
)

export const ContactSchema = t.Recursive((Self) =>
  t.Object(
    {
      ContactID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
      MergedToContactID: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
        }),
      ),
      ContactNumber: t.Optional(
        t.String({
          maxLength: 50,
          description:
            'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
        }),
      ),
      AccountNumber: t.Optional(
        t.String({
          maxLength: 50,
          description:
            'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
        }),
      ),
      ContactStatus: t.Optional(
        t.UnionEnum(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST'], {
          description: 'Current status of a contact – see contact status types',
          default: undefined,
        }),
      ),
      Name: t.Optional(
        t.String({
          maxLength: 255,
          description: 'Full name of contact/organisation (max length = 255)',
        }),
      ),
      FirstName: t.Optional(
        t.String({
          maxLength: 255,
          description: 'First name of contact person (max length = 255)',
        }),
      ),
      LastName: t.Optional(
        t.String({ maxLength: 255, description: 'Last name of contact person (max length = 255)' }),
      ),
      CompanyNumber: t.Optional(
        t.String({ maxLength: 50, description: 'Company registration number (max length = 50)' }),
      ),
      EmailAddress: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'Email address of contact person (umlauts not supported) (max length  = 255)',
        }),
      ),
      ContactPersons: t.Optional(
        t.Array(ContactPersonSchema, { description: 'See contact persons' }),
      ),
      BankAccountDetails: t.Optional(t.String({ description: 'Bank account number of contact' })),
      TaxNumber: t.Optional(
        t.String({
          maxLength: 50,
          description:
            'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
        }),
      ),
      TaxNumberType: t.Optional(
        t.UnionEnum(['SSN', 'EIN', 'ITIN', 'ATIN'], {
          description:
            'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
          default: undefined,
        }),
      ),
      AccountsReceivableTaxType: t.Optional(
        t.String({ description: 'The tax type from TaxRates' }),
      ),
      AccountsPayableTaxType: t.Optional(t.String({ description: 'The tax type from TaxRates' })),
      Addresses: t.Optional(
        t.Array(AddressSchema, {
          description: 'Store certain address types for a contact – see address types',
        }),
      ),
      Phones: t.Optional(
        t.Array(PhoneSchema, {
          description: 'Store certain phone types for a contact – see phone types',
        }),
      ),
      IsSupplier: t.Optional(
        t.Boolean({
          description:
            'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
        }),
      ),
      IsCustomer: t.Optional(
        t.Boolean({
          description:
            'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
        }),
      ),
      SalesDefaultLineAmountType: t.Optional(
        t.UnionEnum(['INCLUSIVE', 'EXCLUSIVE', 'NONE'], {
          description:
            'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          default: undefined,
        }),
      ),
      PurchasesDefaultLineAmountType: t.Optional(
        t.UnionEnum(['INCLUSIVE', 'EXCLUSIVE', 'NONE'], {
          description:
            'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          default: undefined,
        }),
      ),
      DefaultCurrency: t.Optional(CurrencyCodeSchema),
      XeroNetworkKey: t.Optional(t.String({ description: 'Store XeroNetworkKey for contacts.' })),
      SalesDefaultAccountCode: t.Optional(
        t.String({ description: 'The default sales account code for contacts' }),
      ),
      PurchasesDefaultAccountCode: t.Optional(
        t.String({ description: 'The default purchases account code for contacts' }),
      ),
      SalesTrackingCategories: t.Optional(
        t.Array(SalesTrackingCategorySchema, {
          description: 'The default sales tracking categories for contacts',
        }),
      ),
      PurchasesTrackingCategories: t.Optional(
        t.Array(SalesTrackingCategorySchema, {
          description: 'The default purchases tracking categories for contacts',
        }),
      ),
      TrackingCategoryName: t.Optional(
        t.String({
          description:
            'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
        }),
      ),
      TrackingCategoryOption: t.Optional(
        t.String({
          description:
            'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
        }),
      ),
      PaymentTerms: t.Optional(PaymentTermSchema),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to contact',
          readOnly: true,
        }),
      ),
      ContactGroups: t.Optional(
        t.Array(
          t.Object(
            {
              Name: t.Optional(
                t.String({
                  description:
                    'The Name of the contact group. Required when creating a new contact  group',
                }),
              ),
              Status: t.Optional(
                t.UnionEnum(['ACTIVE', 'DELETED'], {
                  description:
                    'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
                  default: undefined,
                }),
              ),
              ContactGroupID: t.Optional(
                t.String({
                  format: 'uuid',
                  description:
                    'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
                }),
              ),
              Contacts: t.Optional(
                t.Array(Self, {
                  description:
                    'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
                }),
              ),
            },
            { externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' } },
          ),
          { description: 'Displays which contact groups a contact is included in' },
        ),
      ),
      Website: t.ReadonlyOptional(
        t.String({ description: 'Website address for contact (read only)', readOnly: true }),
      ),
      BrandingTheme: t.Optional(BrandingThemeSchema),
      BatchPayments: t.Optional(BatchPaymentDetailsSchema),
      Discount: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'The default discount rate for the contact (read only)',
          readOnly: true,
        }),
      ),
      Balances: t.Optional(BalancesSchema),
      Attachments: t.Optional(
        t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
      ),
      HasAttachments: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a contact has an attachment',
          default: 'false',
        }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays validation errors returned from the API',
        }),
      ),
      HasValidationErrors: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a contact has an validation errors',
          default: 'false',
        }),
      ),
      StatusAttributeString: t.Optional(t.String({ description: 'Status of object' })),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } },
  ),
)

export const ContactGroupSchema = t.Object(
  {
    Name: t.Optional(
      t.String({
        description: 'The Name of the contact group. Required when creating a new contact  group',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'DELETED'], {
        description:
          'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
        default: undefined,
      }),
    ),
    ContactGroupID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Contacts: t.Optional(
      t.Array(ContactSchema, {
        description:
          'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' } },
)

export const LineItemItemSchema = t.Object({
  Code: t.Optional(
    t.String({ maxLength: 30, description: 'User defined item code (max length = 30)' }),
  ),
  Name: t.Optional(
    t.String({ maxLength: 50, description: 'The name of the item (max length = 50)' }),
  ),
  ItemID: t.Optional(t.String({ format: 'uuid', description: 'The Xero identifier for an Item' })),
})

export const LineItemTrackingSchema = t.Object(
  {
    TrackingCategoryID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'The Xero identifier for a tracking category',
      }),
    ),
    TrackingOptionID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'The Xero identifier for a tracking category option',
      }),
    ),
    Name: t.Optional(
      t.String({
        maxLength: 100,
        example: 'Region',
        description: 'The name of the tracking category',
      }),
    ),
    Option: t.Optional(t.String({ example: 'North', description: 'See Tracking Options' })),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' } },
)

export const TaxBreakdownComponentSchema = t.Object({
  TaxComponentId: t.Optional(
    t.String({ format: 'uuid', description: 'The unique ID number of this component' }),
  ),
  Type: t.Optional(
    t.UnionEnum(
      [
        'SYSGST/USCOUNTRY',
        'SYSGST/USSTATE',
        'SYSGST/USCOUNTY',
        'SYSGST/USCITY',
        'SYSGST/USSPECIAL',
      ],
      { description: 'The type of the jurisdiction', default: undefined },
    ),
  ),
  Name: t.Optional(t.String({ description: 'The name of the jurisdiction' })),
  TaxPercentage: t.Optional(t.Number({ description: 'The percentage of the tax' })),
  TaxAmount: t.Optional(t.Number({ description: 'The amount of the tax' })),
  TaxableAmount: t.Optional(t.Number({ description: 'The amount that is taxable' })),
  NonTaxableAmount: t.Optional(t.Number({ description: 'The amount that is not taxable' })),
  ExemptAmount: t.Optional(t.Number({ description: 'The amount that is exempt' })),
  StateAssignedNo: t.Optional(
    t.String({ description: 'The state assigned number of the jurisdiction' }),
  ),
  JurisdictionRegion: t.Optional(
    t.String({ description: 'Name identifying the region within the country' }),
  ),
})

export const LineItemSchema = t.Object(
  {
    LineItemID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'LineItem unique ID',
      }),
    ),
    Description: t.Optional(
      t.String({
        description:
          'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
      }),
    ),
    Quantity: t.Optional(t.Number({ format: 'double', description: 'LineItem Quantity' })),
    UnitAmount: t.Optional(t.Number({ format: 'double', description: 'LineItem Unit Amount' })),
    ItemCode: t.Optional(t.String({ description: 'See Items' })),
    AccountCode: t.Optional(t.String({ description: 'See Accounts' })),
    AccountID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'The associated account ID related to this line item',
      }),
    ),
    TaxType: t.Optional(t.String({ description: 'The tax type from TaxRates' })),
    TaxAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
      }),
    ),
    Item: t.Optional(LineItemItemSchema),
    LineAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
      }),
    ),
    Tracking: t.Optional(
      t.Array(LineItemTrackingSchema, {
        description:
          'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
      }),
    ),
    DiscountRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
      }),
    ),
    DiscountAmount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
      }),
    ),
    RepeatingInvoiceID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'The Xero identifier for a Repeating Invoice',
      }),
    ),
    Taxability: t.Optional(
      t.UnionEnum(['TAXABLE', 'NON_TAXABLE', 'EXEMPT', 'PART_TAXABLE', 'NOT_APPLICABLE'], {
        description: 'The type of taxability',
        default: undefined,
      }),
    ),
    SalesTaxCodeId: t.Optional(t.Number({ description: 'The ID of the sales tax code' })),
    TaxBreakdown: t.Optional(
      t.Array(TaxBreakdownComponentSchema, {
        description: 'An array of tax components defined for this line item',
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' } },
)

export const LineAmountTypesSchema = t.UnionEnum(['Exclusive', 'Inclusive', 'NoTax'], {
  description:
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  default: undefined,
})

export const BankTransactionSchema = t.Object(
  {
    Type: t.UnionEnum(
      [
        'RECEIVE',
        'RECEIVE-OVERPAYMENT',
        'RECEIVE-PREPAYMENT',
        'SPEND',
        'SPEND-OVERPAYMENT',
        'SPEND-PREPAYMENT',
        'RECEIVE-TRANSFER',
        'SPEND-TRANSFER',
      ],
      { description: 'See Bank Transaction Types', default: undefined },
    ),
    Contact: t.Optional(ContactSchema),
    LineItems: t.Array(LineItemSchema, { description: 'See LineItems' }),
    BankAccount: AccountSchema,
    IsReconciled: t.Optional(
      t.Boolean({ description: 'Boolean to show if transaction is reconciled' }),
    ),
    Date: t.Optional(t.String({ description: 'Date of transaction – YYYY-MM-DD' })),
    Reference: t.Optional(
      t.String({
        description:
          'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
      }),
    ),
    CurrencyCode: t.Optional(CurrencyCodeSchema),
    CurrencyRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
      }),
    ),
    Url: t.Optional(
      t.String({ description: 'URL link to a source document – shown as “Go to App Name”' }),
    ),
    Status: t.Optional(
      t.UnionEnum(['AUTHORISED', 'DELETED', 'VOIDED'], {
        description: 'See Bank Transaction Status Codes',
        default: undefined,
      }),
    ),
    LineAmountTypes: t.Optional(LineAmountTypesSchema),
    SubTotal: t.Optional(
      t.Number({ format: 'double', description: 'Total of bank transaction excluding taxes' }),
    ),
    TotalTax: t.Optional(
      t.Number({ format: 'double', description: 'Total tax on bank transaction' }),
    ),
    Total: t.Optional(
      t.Number({ format: 'double', description: 'Total of bank transaction tax inclusive' }),
    ),
    BankTransactionID: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description: 'Xero generated unique identifier for bank transaction',
      }),
    ),
    PrepaymentID: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description:
          'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
        readOnly: true,
      }),
    ),
    OverpaymentID: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-0000-000000000000',
        description:
          'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate if a bank transaction has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    StatusAttributeString: t.Optional(
      t.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/banktransactions/' } },
)

export const BankTransactionsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  BankTransactions: t.Optional(t.Array(BankTransactionSchema)),
})

export const TrackingReferenceSchema = t.Object(
  {
    TrackingCategoryID: t.String({
      format: 'uuid',
      description: 'The Xero identifier for a tracking category',
    }),
    TrackingOptionID: t.String({
      format: 'uuid',
      description: 'The Xero identifier for a tracking category option',
    }),
    Name: t.ReadonlyOptional(
      t.String({
        maxLength: 100,
        description: 'The name of the tracking category',
        readOnly: true,
      }),
    ),
    Option: t.ReadonlyOptional(t.String({ description: 'See Tracking Options', readOnly: true })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' } },
)

export const BankTransferSchema = t.Object(
  {
    FromBankAccount: AccountSchema,
    ToBankAccount: AccountSchema,
    Amount: t.Number({ format: 'double', description: 'amount of the transaction' }),
    Date: t.Optional(t.String({ description: 'The date of the Transfer YYYY-MM-DD' })),
    BankTransferID: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'The identifier of the Bank Transfer',
        readOnly: true,
      }),
    ),
    CurrencyRate: t.ReadonlyOptional(
      t.Number({ format: 'double', description: 'The currency rate', readOnly: true }),
    ),
    FromBankTransactionID: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'The Bank Transaction ID for the source account',
        readOnly: true,
      }),
    ),
    ToBankTransactionID: t.ReadonlyOptional(
      t.String({
        format: 'uuid',
        description: 'The Bank Transaction ID for the destination account',
        readOnly: true,
      }),
    ),
    FromIsReconciled: t.Optional(
      t.Boolean({
        example: 'false',
        description:
          'The Bank Transaction boolean to show if it is reconciled for the source account',
        default: 'false',
      }),
    ),
    ToIsReconciled: t.Optional(
      t.Boolean({
        example: 'false',
        description:
          'The Bank Transaction boolean to show if it is reconciled for the destination account',
        default: 'false',
      }),
    ),
    Reference: t.Optional(t.String({ description: 'Reference for the transactions.' })),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate if a Bank Transfer has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    CreatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'UTC timestamp of creation date of bank transfer',
        readOnly: true,
      }),
    ),
    Status: t.ReadonlyOptional(
      t.UnionEnum(['AUTHORISED', 'DELETED'], {
        description:
          'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
        readOnly: true,
        default: undefined,
      }),
    ),
    FromTracking: t.Optional(
      t.Array(TrackingReferenceSchema, {
        description:
          'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      }),
    ),
    ToTracking: t.Optional(
      t.Array(TrackingReferenceSchema, {
        description:
          'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } },
)

export const BankTransfersSchema = t.Object({
  BankTransfers: t.Optional(t.Array(BankTransferSchema)),
})

export const BankTransferDeleteSchema = t.Object(
  {
    BankTransferID: t.String({
      format: 'uuid',
      description: 'The Xero identifier for a bank transfer',
    }),
    Status: t.String({ description: 'The status of the bank transfer.', default: 'DELETED' }),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } },
)

export const BankTransferDeleteByUrlParamSchema = t.Object(
  { Status: t.String({ description: 'The status of the bank transfer.', default: 'DELETED' }) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' } },
)

export const BankTransfersDeleteSchema = t.Object({
  BankTransfers: t.Optional(t.Array(BankTransferDeleteSchema)),
})

export const InvoiceAddressSchema = t.Object({
  InvoiceAddressType: t.Optional(
    t.UnionEnum(['FROM', 'TO'], {
      description: 'Indicates whether the address is defined as origin (FROM) or destination (TO)',
      default: undefined,
    }),
  ),
  AddressLine1: t.Optional(t.String({ description: 'First line of a physical address' })),
  AddressLine2: t.Optional(t.String({ description: 'Second line of a physical address' })),
  AddressLine3: t.Optional(t.String({ description: 'Third line of a physical address' })),
  AddressLine4: t.Optional(t.String({ description: 'Fourth line of a physical address' })),
  City: t.Optional(t.String({ description: 'City of a physical address' })),
  Region: t.Optional(t.String({ description: 'Region or state of a physical address' })),
  PostalCode: t.Optional(t.String({ description: 'Postal code of a physical address' })),
  Country: t.Optional(t.String({ description: 'Country of a physical address' })),
})

const CreditNoteModule = t.Module({
  CreditNote: t.Object(
    {
      Type: t.Optional(
        t.UnionEnum(['ACCPAYCREDIT', 'ACCRECCREDIT'], {
          description: 'See Credit Note Types',
          default: undefined,
        }),
      ),
      Contact: t.Optional(ContactSchema),
      Date: t.Optional(
        t.String({
          description:
            'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
        }),
      ),
      DueDate: t.Optional(t.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
      Status: t.Optional(
        t.UnionEnum(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED'], {
          description: 'See Credit Note Status Codes',
          default: undefined,
        }),
      ),
      LineAmountTypes: t.Optional(LineAmountTypesSchema),
      LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See Invoice Line Items' })),
      SubTotal: t.Optional(
        t.Number({
          format: 'double',
          description: 'The subtotal of the credit note excluding taxes',
        }),
      ),
      TotalTax: t.Optional(
        t.Number({ format: 'double', description: 'The total tax on the credit note' }),
      ),
      Total: t.Optional(
        t.Number({
          format: 'double',
          description: 'The total of the Credit Note(subtotal + total tax)',
        }),
      ),
      CISDeduction: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'CIS deduction for UK contractors',
          readOnly: true,
        }),
      ),
      CISRate: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'CIS Deduction rate for the organisation',
          readOnly: true,
        }),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the credit note',
          readOnly: true,
        }),
      ),
      UpdatedDateUTCString: t.ReadonlyOptional(
        t.String({
          example: '2019-11-14T18:10:38Z',
          description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
          readOnly: true,
        }),
      ),
      CurrencyCode: t.Optional(CurrencyCodeSchema),
      FullyPaidOnDate: t.Optional(
        t.String({ description: 'Date when credit note was fully paid(UTC format)' }),
      ),
      CreditNoteID: t.Optional(
        t.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
      ),
      CreditNoteNumber: t.Optional(
        t.String({
          description:
            'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
        }),
      ),
      Reference: t.Optional(
        t.String({ description: 'ACCRECCREDIT only – additional reference number' }),
      ),
      SentToContact: t.Optional(
        t.Boolean({
          description:
            'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
        }),
      ),
      CurrencyRate: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
        }),
      ),
      RemainingCredit: t.Optional(
        t.Number({
          format: 'double',
          description: 'The remaining credit balance on the Credit Note',
        }),
      ),
      Allocations: t.Optional(t.Array(t.Ref('Allocation'), { description: 'See Allocations' })),
      AppliedAmount: t.Optional(
        t.Number({
          format: 'double',
          example: 2,
          description: 'The amount of applied to an invoice',
        }),
      ),
      Payments: t.Optional(t.Array(t.Ref('Payment'), { description: 'See Payments' })),
      BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'See BrandingThemes' })),
      StatusAttributeString: t.Optional(
        t.String({ description: 'A string to indicate if a invoice status' }),
      ),
      HasAttachments: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'boolean to indicate if a credit note has an attachment',
          default: 'false',
        }),
      ),
      HasErrors: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a credit note has an validation errors',
          default: 'false',
        }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of validation error messages from the API',
        }),
      ),
      Warnings: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of warning messages from the API',
        }),
      ),
      InvoiceAddresses: t.Optional(
        t.Array(InvoiceAddressSchema, {
          description: 'An array of addresses used to auto calculate sales tax',
        }),
      ),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
  ),
  Overpayment: t.Object(
    {
      Type: t.Optional(
        t.UnionEnum(['RECEIVE-OVERPAYMENT', 'SPEND-OVERPAYMENT', 'AROVERPAYMENT'], {
          description: 'See Overpayment Types',
          default: undefined,
        }),
      ),
      Contact: t.Optional(ContactSchema),
      Date: t.Optional(t.String({ description: 'The date the overpayment is created YYYY-MM-DD' })),
      Status: t.Optional(
        t.UnionEnum(['AUTHORISED', 'PAID', 'VOIDED'], {
          description: 'See Overpayment Status Codes',
          default: undefined,
        }),
      ),
      LineAmountTypes: t.Optional(LineAmountTypesSchema),
      LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See Overpayment Line Items' })),
      SubTotal: t.Optional(
        t.Number({
          format: 'double',
          description: 'The subtotal of the overpayment excluding taxes',
        }),
      ),
      TotalTax: t.Optional(
        t.Number({ format: 'double', description: 'The total tax on the overpayment' }),
      ),
      Total: t.Optional(
        t.Number({
          format: 'double',
          description: 'The total of the overpayment (subtotal + total tax)',
        }),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the overpayment',
          readOnly: true,
        }),
      ),
      UpdatedDateUTCString: t.ReadonlyOptional(
        t.String({
          example: '2019-11-14T18:10:38Z',
          description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
          readOnly: true,
        }),
      ),
      CurrencyCode: t.Optional(CurrencyCodeSchema),
      OverpaymentID: t.Optional(
        t.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
      ),
      CurrencyRate: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
        }),
      ),
      RemainingCredit: t.Optional(
        t.Number({
          format: 'double',
          description: 'The remaining credit balance on the overpayment',
        }),
      ),
      Allocations: t.Optional(t.Array(t.Ref('Allocation'), { description: 'See Allocations' })),
      AppliedAmount: t.Optional(
        t.Number({
          format: 'double',
          example: 2,
          description: 'The amount of applied to an invoice',
        }),
      ),
      Payments: t.Optional(t.Array(t.Ref('Payment'), { description: 'See Payments' })),
      HasAttachments: t.ReadonlyOptional(
        t.Boolean({
          example: 'false',
          description: 'boolean to indicate if a overpayment has an attachment',
          default: 'false',
          readOnly: true,
        }),
      ),
      Reference: t.Optional(
        t.String({
          example: 'Ref for payment',
          description: 'An optional description for Overpayment',
        }),
      ),
      Attachments: t.Optional(t.Array(AttachmentSchema, { description: 'See Attachments' })),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
  ),
  Allocation: t.Object(
    {
      AllocationID: t.Optional(
        t.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
      ),
      Invoice: t.Ref('Invoice'),
      Overpayment: t.Optional(t.Ref('Overpayment')),
      Prepayment: t.Optional(t.Ref('Prepayment')),
      CreditNote: t.Optional(t.Ref('CreditNote')),
      Amount: t.Number({
        format: 'double',
        description: 'the amount being applied to the invoice',
      }),
      Date: t.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
      IsDeleted: t.ReadonlyOptional(
        t.Boolean({
          description: 'A flag that returns true when the allocation is succesfully deleted',
          readOnly: true,
        }),
      ),
      StatusAttributeString: t.Optional(
        t.String({ description: 'A string to indicate if a invoice status' }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of validation error messages from the API',
        }),
      ),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
  ),
  Prepayment: t.Object(
    {
      Type: t.Optional(
        t.UnionEnum(['RECEIVE-PREPAYMENT', 'SPEND-PREPAYMENT', 'ARPREPAYMENT', 'APPREPAYMENT'], {
          description: 'See Prepayment Types',
          default: undefined,
        }),
      ),
      Contact: t.Optional(ContactSchema),
      Date: t.Optional(t.String({ description: 'The date the prepayment is created YYYY-MM-DD' })),
      Status: t.Optional(
        t.UnionEnum(['AUTHORISED', 'PAID', 'VOIDED'], {
          description: 'See Prepayment Status Codes',
          default: undefined,
        }),
      ),
      LineAmountTypes: t.Optional(LineAmountTypesSchema),
      LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See Prepayment Line Items' })),
      SubTotal: t.Optional(
        t.Number({
          format: 'double',
          description: 'The subtotal of the prepayment excluding taxes',
        }),
      ),
      TotalTax: t.Optional(
        t.Number({ format: 'double', description: 'The total tax on the prepayment' }),
      ),
      Total: t.Optional(
        t.Number({
          format: 'double',
          description: 'The total of the prepayment(subtotal + total tax)',
        }),
      ),
      Reference: t.ReadonlyOptional(
        t.String({
          description: "Returns Invoice number field. Reference field isn't available.",
          readOnly: true,
        }),
      ),
      InvoiceNumber: t.ReadonlyOptional(
        t.String({
          description: 'Returns Invoice number for prepayment receive document only.',
          readOnly: true,
        }),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the prepayment',
          readOnly: true,
        }),
      ),
      UpdatedDateUTCString: t.ReadonlyOptional(
        t.String({
          example: '2019-11-14T18:10:38Z',
          description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
          readOnly: true,
        }),
      ),
      CurrencyCode: t.Optional(CurrencyCodeSchema),
      PrepaymentID: t.Optional(
        t.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
      ),
      BrandingThemeID: t.ReadonlyOptional(
        t.String({
          format: 'uuid',
          description:
            'The unique identifier of the branding template applied to a receive prepayment',
          readOnly: true,
        }),
      ),
      CurrencyRate: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
        }),
      ),
      RemainingCredit: t.Optional(
        t.Number({
          format: 'double',
          description: 'The remaining credit balance on the prepayment',
        }),
      ),
      Allocations: t.Optional(t.Array(t.Ref('Allocation'), { description: 'See Allocations' })),
      Payments: t.Optional(t.Array(t.Ref('Payment'), { description: 'See Payments' })),
      AppliedAmount: t.Optional(
        t.Number({
          format: 'double',
          example: 2,
          description: 'The amount of applied to an invoice',
        }),
      ),
      HasAttachments: t.ReadonlyOptional(
        t.Boolean({
          example: 'false',
          description: 'boolean to indicate if a prepayment has an attachment',
          default: 'false',
          readOnly: true,
        }),
      ),
      Attachments: t.Optional(t.Array(AttachmentSchema, { description: 'See Attachments' })),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
  ),
  Invoice: t.Object(
    {
      Type: t.Optional(
        t.UnionEnum(
          [
            'ACCPAY',
            'ACCPAYCREDIT',
            'APOVERPAYMENT',
            'APPREPAYMENT',
            'ACCREC',
            'ACCRECCREDIT',
            'AROVERPAYMENT',
            'ARPREPAYMENT',
          ],
          { description: 'See Invoice Types', default: undefined },
        ),
      ),
      Contact: t.Optional(ContactSchema),
      LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See LineItems' })),
      Date: t.Optional(
        t.String({
          description:
            'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
        }),
      ),
      DueDate: t.Optional(t.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
      LineAmountTypes: t.Optional(LineAmountTypesSchema),
      InvoiceNumber: t.Optional(
        t.String({
          maxLength: 255,
          description:
            'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
        }),
      ),
      Reference: t.Optional(t.String({ description: 'ACCREC only – additional reference number' })),
      BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'See BrandingThemes' })),
      Url: t.Optional(
        t.String({
          description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
        }),
      ),
      CurrencyCode: t.Optional(CurrencyCodeSchema),
      CurrencyRate: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
        }),
      ),
      Status: t.Optional(
        t.UnionEnum(['DRAFT', 'SUBMITTED', 'DELETED', 'AUTHORISED', 'PAID', 'VOIDED'], {
          description: 'See Invoice Status Codes',
          default: undefined,
        }),
      ),
      SentToContact: t.Optional(
        t.Boolean({
          description:
            'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
        }),
      ),
      ExpectedPaymentDate: t.Optional(
        t.String({
          description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
        }),
      ),
      PlannedPaymentDate: t.Optional(
        t.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
      ),
      CISDeduction: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'CIS deduction for UK contractors',
          readOnly: true,
        }),
      ),
      CISRate: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'CIS Deduction rate for the organisation',
          readOnly: true,
        }),
      ),
      SubTotal: t.Optional(
        t.Number({
          format: 'double',
          description:
            "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        }),
      ),
      TotalTax: t.Optional(
        t.Number({
          format: 'double',
          description:
            "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        }),
      ),
      Total: t.Optional(
        t.Number({
          format: 'double',
          description:
            "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
        }),
      ),
      TotalDiscount: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'Total of discounts applied on the invoice line items',
          readOnly: true,
        }),
      ),
      RoundingAmount: t.Optional(
        t.Number({
          format: 'double',
          description:
            'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
        }),
      ),
      EnteredTotal: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
        }),
      ),
      InvoiceID: t.Optional(
        t.String({ format: 'uuid', description: 'Xero generated unique identifier for invoice' }),
      ),
      RepeatingInvoiceID: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Xero generated unique identifier for repeating invoices',
        }),
      ),
      HasAttachments: t.ReadonlyOptional(
        t.Boolean({
          example: 'false',
          description: 'boolean to indicate if an invoice has an attachment',
          default: 'false',
          readOnly: true,
        }),
      ),
      IsDiscounted: t.ReadonlyOptional(
        t.Boolean({
          description: 'boolean to indicate if an invoice has a discount',
          readOnly: true,
        }),
      ),
      Payments: t.ReadonlyOptional(
        t.Array(t.Ref('Payment'), { description: 'See Payments', readOnly: true }),
      ),
      Prepayments: t.ReadonlyOptional(
        t.Array(t.Ref('Prepayment'), { description: 'See Prepayments', readOnly: true }),
      ),
      Overpayments: t.ReadonlyOptional(
        t.Array(t.Ref('Overpayment'), { description: 'See Overpayments', readOnly: true }),
      ),
      AmountDue: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'Amount remaining to be paid on invoice',
          readOnly: true,
        }),
      ),
      AmountPaid: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'Sum of payments received for invoice',
          readOnly: true,
        }),
      ),
      FullyPaidOnDate: t.ReadonlyOptional(
        t.String({
          description: 'The date the invoice was fully paid. Only returned on fully paid invoices',
          readOnly: true,
        }),
      ),
      AmountCredited: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'Sum of all credit notes, over-payments and pre-payments applied to invoice',
          readOnly: true,
        }),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the invoice',
          readOnly: true,
        }),
      ),
      UpdatedDateUTCString: t.ReadonlyOptional(
        t.String({
          example: '2019-11-14T18:10:38Z',
          description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
          readOnly: true,
        }),
      ),
      CreditNotes: t.ReadonlyOptional(
        t.Array(t.Ref('CreditNote'), {
          description: 'Details of credit notes that have been applied to an invoice',
          readOnly: true,
        }),
      ),
      Attachments: t.Optional(
        t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
      ),
      HasErrors: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a invoice has an validation errors',
          default: 'false',
        }),
      ),
      StatusAttributeString: t.Optional(
        t.String({ description: 'A string to indicate if a invoice status' }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of validation error messages from the API',
        }),
      ),
      Warnings: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of warning messages from the API',
        }),
      ),
      InvoiceAddresses: t.Optional(
        t.Array(InvoiceAddressSchema, {
          description: 'An array of addresses used to auto calculate sales tax',
        }),
      ),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
  ),
  Payment: t.Object(
    {
      Invoice: t.Optional(t.Ref('Invoice')),
      CreditNote: t.Optional(t.Ref('CreditNote')),
      Prepayment: t.Optional(t.Ref('Prepayment')),
      Overpayment: t.Optional(t.Ref('Overpayment')),
      InvoiceNumber: t.Optional(
        t.String({
          description: 'Number of invoice or credit note you are applying payment to e.g.INV-4003',
        }),
      ),
      CreditNoteNumber: t.Optional(
        t.String({
          description: 'Number of invoice or credit note you are applying payment to e.g. INV-4003',
        }),
      ),
      BatchPayment: t.Optional(t.Ref('BatchPayment')),
      Account: t.Optional(AccountSchema),
      Code: t.Optional(
        t.String({
          description:
            'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
        }),
      ),
      Date: t.Optional(
        t.String({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' }),
      ),
      CurrencyRate: t.Optional(
        t.Number({
          format: 'double',
          description:
            'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
        }),
      ),
      Amount: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
        }),
      ),
      BankAmount: t.Optional(
        t.Number({
          format: 'double',
          description: 'The amount of the payment in the currency of the bank account.',
        }),
      ),
      Reference: t.Optional(
        t.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
      ),
      IsReconciled: t.Optional(
        t.Boolean({
          description:
            'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
        }),
      ),
      Status: t.Optional(
        t.UnionEnum(['AUTHORISED', 'DELETED'], {
          description: 'The status of the payment.',
          default: undefined,
        }),
      ),
      PaymentType: t.ReadonlyOptional(
        t.UnionEnum(
          [
            'ACCRECPAYMENT',
            'ACCPAYPAYMENT',
            'ARCREDITPAYMENT',
            'APCREDITPAYMENT',
            'AROVERPAYMENTPAYMENT',
            'ARPREPAYMENTPAYMENT',
            'APPREPAYMENTPAYMENT',
            'APOVERPAYMENTPAYMENT',
          ],
          { description: 'See Payment Types.', readOnly: true, default: undefined },
        ),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the payment',
          readOnly: true,
        }),
      ),
      UpdatedDateUTCString: t.ReadonlyOptional(
        t.String({
          example: '2019-11-14T18:10:38Z',
          description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
          readOnly: true,
        }),
      ),
      PaymentID: t.Optional(
        t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000000',
          description:
            'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        }),
      ),
      BatchPaymentID: t.Optional(
        t.String({
          format: 'uuid',
          example: '00000000-0000-0000-0000-000000000000',
          description: 'Present if the payment was created as part of a batch.',
        }),
      ),
      BankAccountNumber: t.Optional(
        t.String({ description: 'The suppliers bank account number the payment is being made to' }),
      ),
      Particulars: t.Optional(
        t.String({ description: 'The suppliers bank account number the payment is being made to' }),
      ),
      Details: t.Optional(
        t.String({ description: "The information to appear on the supplier's bank account" }),
      ),
      HasAccount: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a contact has an validation errors',
          default: 'false',
        }),
      ),
      HasValidationErrors: t.Optional(
        t.Boolean({
          example: 'false',
          description: 'A boolean to indicate if a contact has an validation errors',
          default: 'false',
        }),
      ),
      StatusAttributeString: t.Optional(
        t.String({ description: 'A string to indicate if a invoice status' }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of validation error messages from the API',
        }),
      ),
      Warnings: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of warning messages from the API',
        }),
      ),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
  ),
  BatchPayment: t.Object(
    {
      Account: t.Optional(AccountSchema),
      Reference: t.Optional(
        t.String({
          maxLength: 255,
          description:
            '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        }),
      ),
      Particulars: t.Optional(
        t.String({
          maxLength: 12,
          description:
            '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        }),
      ),
      Code: t.Optional(
        t.String({
          maxLength: 12,
          description:
            '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        }),
      ),
      Details: t.Optional(
        t.String({
          description:
            '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
        }),
      ),
      Narrative: t.Optional(
        t.String({
          maxLength: 18,
          description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
        }),
      ),
      BatchPaymentID: t.ReadonlyOptional(
        t.String({
          format: 'uuid',
          description: 'The Xero generated unique identifier for the bank transaction (read-only)',
          readOnly: true,
        }),
      ),
      DateString: t.Optional(
        t.String({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' }),
      ),
      Date: t.Optional(
        t.String({ description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06' }),
      ),
      Amount: t.Optional(
        t.Number({
          format: 'double',
          description:
            'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
        }),
      ),
      Payments: t.Optional(t.Array(t.Ref('Payment'), { description: 'An array of payments' })),
      Type: t.ReadonlyOptional(
        t.UnionEnum(['PAYBATCH', 'RECBATCH'], {
          description:
            'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
          readOnly: true,
          default: undefined,
        }),
      ),
      Status: t.ReadonlyOptional(
        t.UnionEnum(['AUTHORISED', 'DELETED'], {
          description:
            'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
          readOnly: true,
          default: undefined,
        }),
      ),
      TotalAmount: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description: 'The total of the payments that make up the batch (read-only)',
          readOnly: true,
        }),
      ),
      UpdatedDateUTC: t.ReadonlyOptional(
        t.String({
          example: '/Date(1573755038314)/',
          description: 'UTC timestamp of last update to the payment',
          readOnly: true,
        }),
      ),
      IsReconciled: t.ReadonlyOptional(
        t.Boolean({
          description:
            'Booelan that tells you if the batch payment has been reconciled (read-only)',
          readOnly: true,
        }),
      ),
      ValidationErrors: t.Optional(
        t.Array(ValidationErrorSchema, {
          description: 'Displays array of validation error messages from the API',
        }),
      ),
    },
    { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
  ),
})

export const CreditNoteSchema = CreditNoteModule.Import('CreditNote')

export const OverpaymentSchema = CreditNoteModule.Import('Overpayment')

export const AllocationSchema = CreditNoteModule.Import('Allocation')

export const PrepaymentSchema = CreditNoteModule.Import('Prepayment')

export const InvoiceSchema = CreditNoteModule.Import('Invoice')

export const PaymentSchema = CreditNoteModule.Import('Payment')

export const BatchPaymentSchema = CreditNoteModule.Import('BatchPayment')

export const BatchPaymentsSchema = t.Object({
  BatchPayments: t.Optional(t.Array(BatchPaymentSchema)),
})

export const BatchPaymentDeleteSchema = t.Object(
  {
    BatchPaymentID: t.String({
      format: 'uuid',
      description: 'The Xero generated unique identifier for the bank transaction (read-only)',
    }),
    Status: t.String({ description: 'The status of the batch payment.', default: 'DELETED' }),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' } },
)

export const BatchPaymentDeleteByUrlParamSchema = t.Object(
  { Status: t.String({ description: 'The status of the batch payment.', default: 'DELETED' }) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' } },
)

export const BrandingThemesSchema = t.Object({
  BrandingThemes: t.Optional(t.Array(BrandingThemeSchema)),
})

export const PaymentServiceSchema = t.Object(
  {
    PaymentServiceID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    PaymentServiceName: t.Optional(t.String({ description: 'Name of payment service' })),
    PaymentServiceUrl: t.Optional(t.String({ description: 'The custom payment URL' })),
    PayNowText: t.Optional(
      t.String({
        description:
          'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
      }),
    ),
    PaymentServiceType: t.Optional(
      t.String({
        description: 'This will always be CUSTOM for payment services created via the API.',
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' } },
)

export const PaymentServicesSchema = t.Object({
  PaymentServices: t.Optional(t.Array(PaymentServiceSchema)),
})

export const ContactsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Contacts: t.Optional(t.Array(ContactSchema)),
})

export const BudgetBalanceSchema = t.Object({
  Period: t.Optional(t.String({ description: 'Period the amount applies to (e.g. “2019-08”)' })),
  Amount: t.Optional(t.Number({ format: 'double', description: 'LineItem Quantity' })),
})

export const BudgetLineSchema = t.Object(
  {
    AccountID: t.Optional(t.String({ format: 'uuid', description: 'See Accounts' })),
    AccountCode: t.Optional(t.String({ example: 90, description: 'See Accounts' })),
    BudgetBalances: t.Optional(t.Array(BudgetBalanceSchema)),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } },
)

export const TrackingOptionSchema = t.Object(
  {
    TrackingOptionID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
      }),
    ),
    Name: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED', 'DELETED'], {
        description: 'The status of a tracking option',
        default: undefined,
      }),
    ),
    TrackingCategoryID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' } },
)

export const TrackingCategorySchema = t.Object(
  {
    TrackingCategoryID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    TrackingOptionID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
      }),
    ),
    Name: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The name of the tracking category e.g. Department, Region (max length = 100)',
      }),
    ),
    Option: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The option name of the tracking option e.g. East, West (max length = 100)',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED', 'DELETED'], {
        description: 'The status of a tracking category',
        default: undefined,
      }),
    ),
    Options: t.Optional(t.Array(TrackingOptionSchema, { description: 'See Tracking Options' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' } },
)

export const BudgetSchema = t.Object(
  {
    BudgetID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    CreatedIn: t.Optional(
      t.UnionEnum(['XERO_ANALYTICS', 'BUDGETS_MANAGER'], {
        description: 'The tool used to create the budget',
        default: undefined,
      }),
    ),
    Type: t.Optional(
      t.UnionEnum(['OVERALL', 'TRACKING'], {
        description: 'Type of Budget. OVERALL or TRACKING',
        default: undefined,
      }),
    ),
    Description: t.Optional(t.String({ maxLength: 255, description: 'The Budget description' })),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'UTC timestamp of last update to budget',
        readOnly: true,
      }),
    ),
    BudgetLines: t.Optional(t.Array(BudgetLineSchema)),
    Tracking: t.Optional(t.Array(TrackingCategorySchema)),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } },
)

export const BudgetsSchema = t.Object({ Budgets: t.Optional(t.Array(BudgetSchema)) })

export const CISSettingSchema = t.Object(
  {
    CISEnabled: t.Optional(
      t.Boolean({ description: 'Boolean that describes if the contact is a CIS Subcontractor' }),
    ),
    Rate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
        readOnly: true,
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } },
)

export const CISSettingsSchema = t.Object({ CISSettings: t.Optional(t.Array(CISSettingSchema)) })

export const CISOrgSettingSchema = t.Object(
  {
    CISContractorEnabled: t.Optional(
      t.Boolean({
        description:
          'true or false - Boolean that describes if the organisation is a CIS Contractor',
      }),
    ),
    CISSubContractorEnabled: t.Optional(
      t.Boolean({
        description:
          'true or false - Boolean that describes if the organisation is a CIS SubContractor',
      }),
    ),
    Rate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'CIS Deduction rate for the organisation',
        readOnly: true,
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/organisation' } },
)

export const CISOrgSettingsSchema = t.Object({
  CISSettings: t.Optional(t.Array(CISOrgSettingSchema)),
})

export const ContactGroupsSchema = t.Object({
  ContactGroups: t.Optional(t.Array(ContactGroupSchema)),
})

export const RequestEmptySchema = t.Object(
  {
    Status: t.Optional(
      t.String({ description: 'Need at least one field to create an empty JSON payload' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice/' } },
)

export const CreditNotesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  CreditNotes: t.Optional(t.Array(CreditNoteSchema)),
})

export const AllocationsSchema = t.Object({ Allocations: t.Optional(t.Array(AllocationSchema)) })

export const CurrencySchema = t.Object(
  {
    Code: t.Optional(CurrencyCodeSchema),
    Description: t.Optional(t.String({ description: 'Name of Currency' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/currencies/' } },
)

export const CurrenciesSchema = t.Object({ Currencies: t.Optional(t.Array(CurrencySchema)) })

export const ExternalLinkSchema = t.Object(
  {
    LinkType: t.Optional(
      t.UnionEnum(['Facebook', 'GooglePlus', 'LinkedIn', 'Twitter', 'Website'], {
        description: 'See External link types',
        default: undefined,
      }),
    ),
    Url: t.Optional(t.String({ description: 'URL for service e.g. http://twitter.com/xeroapi' })),
    Description: t.Optional(t.String()),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } },
)

export const EmployeeSchema = t.Object(
  {
    EmployeeID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'ARCHIVED', 'GDPRREQUEST', 'DELETED'], {
        description: 'Current status of an employee – see contact status types',
        default: undefined,
      }),
    ),
    FirstName: t.Optional(
      t.String({ maxLength: 255, description: 'First name of an employee (max length = 255)' }),
    ),
    LastName: t.Optional(
      t.String({ maxLength: 255, description: 'Last name of an employee (max length = 255)' }),
    ),
    ExternalLink: t.Optional(ExternalLinkSchema),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({ example: '/Date(1573755038314)/', readOnly: true }),
    ),
    StatusAttributeString: t.Optional(
      t.String({ example: 'ERROR', description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/employees/' } },
)

export const EmployeesSchema = t.Object({ Employees: t.Optional(t.Array(EmployeeSchema)) })

export const UserSchema = t.Object(
  {
    UserID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    EmailAddress: t.Optional(t.String({ description: 'Email address of user' })),
    FirstName: t.Optional(t.String({ description: 'First name of user' })),
    LastName: t.Optional(t.String({ description: 'Last name of user' })),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Timestamp of last change to user',
        readOnly: true,
      }),
    ),
    IsSubscriber: t.Optional(
      t.Boolean({ description: 'Boolean to indicate if user is the subscriber' }),
    ),
    OrganisationRole: t.Optional(
      t.UnionEnum(
        [
          'READONLY',
          'INVOICEONLY',
          'STANDARD',
          'FINANCIALADVISER',
          'MANAGEDCLIENT',
          'CASHBOOKCLIENT',
          'UNKNOWN',
          'REMOVED',
        ],
        {
          description:
            'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
          default: undefined,
        },
      ),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/users/' } },
)

export const ReceiptSchema = t.Object(
  {
    Date: t.Optional(t.String({ description: 'Date of receipt – YYYY-MM-DD' })),
    Contact: t.Optional(ContactSchema),
    LineItems: t.Optional(t.Array(LineItemSchema)),
    User: t.Optional(UserSchema),
    Reference: t.Optional(t.String({ description: 'Additional reference number' })),
    LineAmountTypes: t.Optional(LineAmountTypesSchema),
    SubTotal: t.Optional(
      t.Number({ format: 'double', description: 'Total of receipt excluding taxes' }),
    ),
    TotalTax: t.Optional(t.Number({ format: 'double', description: 'Total tax on receipt' })),
    Total: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total of receipt tax inclusive (i.e. SubTotal + TotalTax)',
      }),
    ),
    ReceiptID: t.Optional(
      t.String({ format: 'uuid', description: 'Xero generated unique identifier for receipt' }),
    ),
    Status: t.Optional(
      t.UnionEnum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'DECLINED', 'VOIDED'], {
        description: 'Current status of receipt – see status types',
        default: undefined,
      }),
    ),
    ReceiptNumber: t.ReadonlyOptional(
      t.String({
        description: 'Xero generated sequence number for receipt in current claim for a given user',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'boolean to indicate if a receipt has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    Url: t.ReadonlyOptional(
      t.String({
        description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
        readOnly: true,
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Warnings: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/receipts/' } },
)

export const ExpenseClaimSchema = t.Object(
  {
    ExpenseClaimID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for an expense claim',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['SUBMITTED', 'AUTHORISED', 'PAID', 'VOIDED', 'DELETED'], {
        description: 'Current status of an expense claim – see status types',
        default: undefined,
      }),
    ),
    Payments: t.Optional(t.Array(PaymentSchema, { description: 'See Payments' })),
    User: t.Optional(UserSchema),
    Receipts: t.Optional(t.Array(ReceiptSchema)),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    Total: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'The total of an expense claim being paid',
        readOnly: true,
      }),
    ),
    AmountDue: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'The amount due to be paid for an expense claim',
        readOnly: true,
      }),
    ),
    AmountPaid: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'The amount still to pay for an expense claim',
        readOnly: true,
      }),
    ),
    PaymentDueDate: t.ReadonlyOptional(
      t.String({
        description: 'The date when the expense claim is due to be paid YYYY-MM-DD',
        readOnly: true,
      }),
    ),
    ReportingDate: t.ReadonlyOptional(
      t.String({
        description: 'The date the expense claim will be reported in Xero YYYY-MM-DD',
        readOnly: true,
      }),
    ),
    ReceiptID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/expense-claims/' } },
)

export const ExpenseClaimsSchema = t.Object({
  ExpenseClaims: t.Optional(t.Array(ExpenseClaimSchema)),
})

export const HistoryRecordSchema = t.Object(
  {
    Details: t.Optional(t.String({ description: 'details' })),
    Changes: t.Optional(t.String({ description: 'Name of branding theme' })),
    User: t.Optional(t.String({ description: 'has a value of 0' })),
    DateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'UTC timestamp of creation date of branding theme',
        readOnly: true,
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/history-and-notes' } },
)

export const HistoryRecordsSchema = t.Object({
  HistoryRecords: t.Optional(t.Array(HistoryRecordSchema)),
})

export const InvoicesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Invoices: t.Optional(t.Array(InvoiceSchema)),
})

export const OnlineInvoiceSchema = t.Object(
  { OnlineInvoiceUrl: t.Optional(t.String({ description: 'the URL to an online invoice' })) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
)

export const OnlineInvoicesSchema = t.Object({
  OnlineInvoices: t.Optional(t.Array(OnlineInvoiceSchema)),
})

export const InvoiceReminderSchema = t.Object(
  { Enabled: t.Optional(t.Boolean({ description: 'setting for on or off' })) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice-reminders/' } },
)

export const InvoiceRemindersSchema = t.Object({
  InvoiceReminders: t.Optional(t.Array(InvoiceReminderSchema)),
})

export const PurchaseSchema = t.Object(
  {
    UnitPrice: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
      }),
    ),
    AccountCode: t.Optional(
      t.String({
        description:
          'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
      }),
    ),
    COGSAccountCode: t.Optional(
      t.String({
        description:
          'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
      }),
    ),
    TaxType: t.Optional(t.String({ description: 'The tax type from TaxRates' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } },
)

export const ItemSchema = t.Object(
  {
    Code: t.String({ maxLength: 30, description: 'User defined item code (max length = 30)' }),
    InventoryAssetAccountCode: t.Optional(
      t.String({
        description:
          'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
      }),
    ),
    Name: t.Optional(
      t.String({ maxLength: 50, description: 'The name of the item (max length = 50)' }),
    ),
    IsSold: t.Optional(
      t.Boolean({
        description:
          'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
      }),
    ),
    IsPurchased: t.Optional(
      t.Boolean({
        description:
          'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
      }),
    ),
    Description: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The sales description of the item (max length = 4000)',
      }),
    ),
    PurchaseDescription: t.Optional(
      t.String({
        maxLength: 4000,
        description: 'The purchase description of the item (max length = 4000)',
      }),
    ),
    PurchaseDetails: t.Optional(PurchaseSchema),
    SalesDetails: t.Optional(PurchaseSchema),
    IsTrackedAsInventory: t.Optional(
      t.Boolean({
        description:
          'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
      }),
    ),
    TotalCostPool: t.Optional(
      t.Number({
        format: 'double',
        description: 'The value of the item on hand. Calculated using average cost accounting.',
      }),
    ),
    QuantityOnHand: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
      }),
    ),
    QuantityAvailable: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
        readOnly: true,
      }),
    ),
    QuantityOnBackOrder: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date in UTC format',
        readOnly: true,
      }),
    ),
    ItemID: t.Optional(
      t.String({ format: 'uuid', description: 'The Xero identifier for an Item' }),
    ),
    StatusAttributeString: t.Optional(t.String({ description: 'Status of object' })),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } },
)

export const ItemsSchema = t.Object({ Items: t.Optional(t.Array(ItemSchema)) })

export const JournalLineSchema = t.Object(
  {
    JournalLineID: t.Optional(
      t.String({
        format: 'uuid',
        example: '7be9db36-3598-4755-ba5c-c2dbc8c4a7a2',
        description: 'Xero identifier for Journal',
      }),
    ),
    AccountID: t.Optional(
      t.String({
        format: 'uuid',
        example: 'ceef66a5-a545-413b-9312-78a53caadbc4',
        description: 'See Accounts',
      }),
    ),
    AccountCode: t.Optional(t.String({ example: 90, description: 'See Accounts' })),
    AccountType: t.Optional(AccountTypeSchema),
    AccountName: t.Optional(
      t.String({ example: 'Checking Account', description: 'See AccountCodes' }),
    ),
    Description: t.Optional(
      t.String({
        example: 'My business checking account',
        description:
          'The description from the source transaction line item. Only returned if populated.',
      }),
    ),
    NetAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 4130.98,
        description:
          'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
      }),
    ),
    GrossAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 4130.98,
        description: 'Gross amount of journal line (NetAmount + TaxAmount).',
      }),
    ),
    TaxAmount: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        example: 0,
        description: 'Total tax on a journal line',
        readOnly: true,
      }),
    ),
    TaxType: t.Optional(t.String({ description: 'The tax type from taxRates' })),
    TaxName: t.Optional(t.String({ example: 'Tax Exempt', description: 'see TaxRates' })),
    TrackingCategories: t.Optional(
      t.Array(TrackingCategorySchema, {
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/journals#JournalLines' } },
)

export const JournalSchema = t.Object(
  {
    JournalID: t.Optional(t.String({ format: 'uuid', description: 'Xero identifier' })),
    JournalDate: t.Optional(t.String({ description: 'Date the journal was posted' })),
    JournalNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Xero generated journal number' }),
    ),
    CreatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Created date UTC format',
        readOnly: true,
      }),
    ),
    Reference: t.Optional(
      t.String({ description: 'reference field for additional indetifying information' }),
    ),
    SourceID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The identifier for the source transaction (e.g. InvoiceID)',
      }),
    ),
    SourceType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The journal source type. The type of transaction that created the journal',
          default: undefined,
        },
      ),
    ),
    JournalLines: t.Optional(t.Array(JournalLineSchema, { description: 'See JournalLines' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/journals/' } },
)

export const JournalsSchema = t.Object({
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Journals: t.Optional(t.Array(JournalSchema)),
})

export const LinkedTransactionSchema = t.Object(
  {
    SourceTransactionID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
      }),
    ),
    SourceLineItemID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The line item identifier from the source transaction.',
      }),
    ),
    ContactID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
      }),
    ),
    TargetTransactionID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
      }),
    ),
    TargetLineItemID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
      }),
    ),
    LinkedTransactionID: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['APPROVED', 'DRAFT', 'ONDRAFT', 'BILLED', 'VOIDED'], {
        description:
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
        default: undefined,
      }),
    ),
    Type: t.Optional(
      t.Literal('BILLABLEEXPENSE', {
        description: 'This will always be BILLABLEEXPENSE. More types may be added in future.',
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'The last modified date in UTC format',
        readOnly: true,
      }),
    ),
    SourceTransactionTypeCode: t.Optional(
      t.UnionEnum(['ACCPAY', 'SPEND'], {
        description:
          'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
        default: undefined,
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/linked-transactions/' } },
)

export const LinkedTransactionsSchema = t.Object({
  LinkedTransactions: t.Optional(t.Array(LinkedTransactionSchema)),
})

export const ManualJournalLineSchema = t.Object(
  {
    LineAmount: t.Optional(
      t.Number({
        format: 'double',
        example: -2569,
        description: 'total for line. Debits are positive, credits are negative value',
      }),
    ),
    AccountCode: t.Optional(t.String({ example: 720, description: 'See Accounts' })),
    AccountID: t.Optional(t.String({ format: 'uuid', description: 'See Accounts' })),
    Description: t.Optional(
      t.String({
        example: 'Coded incorrectly Office Equipment should be Computer Equipment',
        description: 'Description for journal line',
      }),
    ),
    TaxType: t.Optional(t.String({ description: 'The tax type from TaxRates' })),
    Tracking: t.Optional(
      t.Array(TrackingCategorySchema, {
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      }),
    ),
    TaxAmount: t.Optional(
      t.Number({
        format: 'double',
        example: 0,
        description: 'The calculated tax amount based on the TaxType and LineAmount',
      }),
    ),
    IsBlank: t.Optional(t.Boolean({ example: false, description: 'is the line blank' })),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' } },
)

export const ManualJournalSchema = t.Object(
  {
    Narration: t.String({ description: 'Description of journal being posted' }),
    JournalLines: t.Optional(t.Array(ManualJournalLineSchema, { description: 'See JournalLines' })),
    Date: t.Optional(t.String({ description: 'Date journal was posted – YYYY-MM-DD' })),
    LineAmountTypes: t.Optional(LineAmountTypesSchema),
    Status: t.Optional(
      t.UnionEnum(['DRAFT', 'POSTED', 'DELETED', 'VOIDED', 'ARCHIVED'], {
        description: 'See Manual Journal Status Codes',
        default: undefined,
      }),
    ),
    Url: t.Optional(
      t.String({
        description: 'Url link to a source document – shown as “Go to [appName]” in the Xero app',
      }),
    ),
    ShowOnCashBasisReports: t.Optional(
      t.Boolean({ description: 'Boolean – default is true if not specified' }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate if a manual journal has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    ManualJournalID: t.Optional(
      t.String({ format: 'uuid', description: 'The Xero identifier for a Manual Journal' }),
    ),
    StatusAttributeString: t.Optional(
      t.String({ example: 'ERROR', description: 'A string to indicate if a invoice status' }),
    ),
    Warnings: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' } },
)

export const ManualJournalsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  ManualJournals: t.Optional(t.Array(ManualJournalSchema)),
})

export const ActionSchema = t.Object(
  {
    Name: t.Optional(
      t.String({
        example: 'UseMulticurrency',
        description: 'Name of the actions for this organisation',
      }),
    ),
    Status: t.Optional(
      t.UnionEnum(['ALLOWED', 'NOT-ALLOWED'], {
        description: 'Status of the action for this organisation',
        default: undefined,
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } },
)

export const ActionsSchema = t.Object({ Actions: t.Optional(t.Array(ActionSchema)) })

export const CountryCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TimeZoneSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Timezone specifications', default: undefined },
)

export const OrganisationSchema = t.Object(
  {
    OrganisationID: t.Optional(
      t.String({
        format: 'uuid',
        example: '8be9db36-3598-4755-ba5c-c2dbc8c4a7a2',
        description: 'Unique Xero identifier',
      }),
    ),
    APIKey: t.Optional(
      t.String({ description: 'Display a unique key used for Xero-to-Xero transactions' }),
    ),
    Name: t.Optional(t.String({ description: 'Display name of organisation shown in Xero' })),
    LegalName: t.Optional(t.String({ description: 'Organisation name shown on Reports' })),
    PaysTax: t.Optional(
      t.Boolean({
        description:
          'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
      }),
    ),
    Version: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'See Version Types', default: undefined },
      ),
    ),
    OrganisationType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Organisation Type', default: undefined },
      ),
    ),
    BaseCurrency: t.Optional(CurrencyCodeSchema),
    CountryCode: t.Optional(CountryCodeSchema),
    IsDemoCompany: t.Optional(
      t.Boolean({ description: 'Boolean to describe if organisation is a demo company.' }),
    ),
    OrganisationStatus: t.Optional(
      t.String({
        description: 'Will be set to ACTIVE if you can connect to organisation via the Xero API',
      }),
    ),
    RegistrationNumber: t.Optional(
      t.String({ description: 'Shows for New Zealand, Australian and UK organisations' }),
    ),
    EmployerIdentificationNumber: t.Optional(t.String({ description: 'Shown if set. US Only.' })),
    TaxNumber: t.Optional(
      t.String({
        description:
          'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
      }),
    ),
    FinancialYearEndDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Calendar day e.g. 0-31' }),
    ),
    FinancialYearEndMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Calendar Month e.g. 1-12' }),
    ),
    SalesTaxBasis: t.Optional(
      t.UnionEnum(
        [
          'PAYMENTS',
          'INVOICE',
          'NONE',
          'CASH',
          'ACCRUAL',
          'FLATRATECASH',
          'FLATRATEACCRUAL',
          'ACCRUALS',
        ],
        {
          description: 'The accounting basis used for tax returns. See Sales Tax Basis',
          default: undefined,
        },
      ),
    ),
    SalesTaxPeriod: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The frequency with which tax returns are processed. See Sales Tax Period',
          default: undefined,
        },
      ),
    ),
    DefaultSalesTax: t.Optional(
      t.String({ description: 'The default for LineAmountTypes on sales transactions' }),
    ),
    DefaultPurchasesTax: t.Optional(
      t.String({ description: 'The default for LineAmountTypes on purchase transactions' }),
    ),
    PeriodLockDate: t.Optional(t.String({ description: 'Shown if set. See lock dates' })),
    EndOfYearLockDate: t.Optional(t.String({ description: 'Shown if set. See lock dates' })),
    CreatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Timestamp when the organisation was created in Xero',
        readOnly: true,
      }),
    ),
    Timezone: t.Optional(TimeZoneSchema),
    OrganisationEntityType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Organisation Entity Type', default: undefined },
      ),
    ),
    ShortCode: t.Optional(
      t.String({ description: 'A unique identifier for the organisation. Potential uses.' }),
    ),
    Class: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
          default: undefined,
        },
      ),
    ),
    Edition: t.Optional(
      t.UnionEnum(['BUSINESS', 'PARTNER'], {
        description:
          'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
        default: undefined,
      }),
    ),
    LineOfBusiness: t.Optional(
      t.String({ description: 'Description of business type as defined in Organisation settings' }),
    ),
    Addresses: t.Optional(
      t.Array(AddressForOrganisationSchema, {
        description: 'Address details for organisation – see Addresses',
      }),
    ),
    Phones: t.Optional(
      t.Array(PhoneSchema, { description: 'Phones details for organisation – see Phones' }),
    ),
    ExternalLinks: t.Optional(
      t.Array(ExternalLinkSchema, {
        description:
          'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
      }),
    ),
    PaymentTerms: t.Optional(PaymentTermSchema),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' } },
)

export const OrganisationsSchema = t.Object({
  Organisations: t.Optional(t.Array(OrganisationSchema)),
})

export const OverpaymentsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Overpayments: t.Optional(t.Array(OverpaymentSchema)),
})

export const PaymentsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Payments: t.Optional(t.Array(PaymentSchema)),
})

export const PaymentDeleteSchema = t.Object(
  { Status: t.String({ description: 'The status of the payment.', default: 'DELETED' }) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
)

export const PrepaymentsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  Prepayments: t.Optional(t.Array(PrepaymentSchema)),
})

export const PurchaseOrderSchema = t.Object(
  {
    Contact: t.Optional(ContactSchema),
    LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See LineItems' })),
    Date: t.Optional(
      t.String({
        description:
          'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
      }),
    ),
    DeliveryDate: t.Optional(
      t.String({ description: 'Date the goods are to be delivered – YYYY-MM-DD' }),
    ),
    LineAmountTypes: t.Optional(LineAmountTypesSchema),
    PurchaseOrderNumber: t.Optional(
      t.String({
        description:
          'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
      }),
    ),
    Reference: t.Optional(t.String({ description: 'Additional reference number' })),
    BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'See BrandingThemes' })),
    CurrencyCode: t.Optional(CurrencyCodeSchema),
    Status: t.Optional(
      t.UnionEnum(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED'], {
        description: 'See Purchase Order Status Codes',
        default: undefined,
      }),
    ),
    SentToContact: t.Optional(
      t.Boolean({
        description:
          'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
      }),
    ),
    DeliveryAddress: t.Optional(
      t.String({ description: 'The address the goods are to be delivered to' }),
    ),
    AttentionTo: t.Optional(t.String({ description: 'The person that the delivery is going to' })),
    Telephone: t.Optional(
      t.String({ description: 'The phone number for the person accepting the delivery' }),
    ),
    DeliveryInstructions: t.Optional(
      t.String({ description: 'A free text feild for instructions (500 characters max)' }),
    ),
    ExpectedArrivalDate: t.Optional(
      t.String({ description: 'The date the goods are expected to arrive.' }),
    ),
    PurchaseOrderID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for purchase order',
      }),
    ),
    CurrencyRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
      }),
    ),
    SubTotal: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Total of purchase order excluding taxes',
        readOnly: true,
      }),
    ),
    TotalTax: t.ReadonlyOptional(
      t.Number({ format: 'double', description: 'Total tax on purchase order', readOnly: true }),
    ),
    Total: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)',
        readOnly: true,
      }),
    ),
    TotalDiscount: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Total of discounts applied on the purchase order line items',
        readOnly: true,
      }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'boolean to indicate if a purchase order has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    StatusAttributeString: t.Optional(
      t.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Warnings: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/purchase-orders/' } },
)

export const PurchaseOrdersSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  Warnings: t.Optional(
    t.Array(ValidationErrorSchema, {
      description: 'Displays array of warning messages from the API',
    }),
  ),
  PurchaseOrders: t.Optional(t.Array(PurchaseOrderSchema)),
})

export const QuoteStatusCodesSchema = t.UnionEnum(
  ['DRAFT', 'SENT', 'DECLINED', 'ACCEPTED', 'INVOICED', 'DELETED'],
  { description: 'The status of the quote.', default: undefined },
)

export const QuoteLineAmountTypesSchema = t.UnionEnum(['EXCLUSIVE', 'INCLUSIVE', 'NOTAX'], {
  description:
    'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  default: undefined,
})

export const QuoteSchema = t.Object(
  {
    QuoteID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'QuoteID GUID is automatically generated and is returned after create or GET.',
      }),
    ),
    QuoteNumber: t.Optional(
      t.String({
        maxLength: 255,
        description: 'Unique alpha numeric code identifying a quote (Max Length = 255)',
      }),
    ),
    Reference: t.Optional(
      t.String({ maxLength: 4000, description: 'Additional reference number' }),
    ),
    Terms: t.Optional(t.String({ maxLength: 4000, description: 'Terms of the quote' })),
    Contact: t.Optional(ContactSchema),
    LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See LineItems' })),
    Date: t.Optional(
      t.String({
        description:
          'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
      }),
    ),
    DateString: t.Optional(t.String({ description: 'Date the quote was issued (YYYY-MM-DD)' })),
    ExpiryDate: t.Optional(t.String({ description: 'Date the quote expires – YYYY-MM-DD.' })),
    ExpiryDateString: t.Optional(t.String({ description: 'Date the quote expires – YYYY-MM-DD.' })),
    Status: t.Optional(QuoteStatusCodesSchema),
    CurrencyCode: t.Optional(CurrencyCodeSchema),
    CurrencyRate: t.Optional(
      t.Number({ format: 'double', description: 'The currency rate for a multicurrency quote' }),
    ),
    SubTotal: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Total of quote excluding taxes.',
        readOnly: true,
      }),
    ),
    TotalTax: t.ReadonlyOptional(
      t.Number({ format: 'double', description: 'Total tax on quote', readOnly: true }),
    ),
    Total: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description:
          'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
        readOnly: true,
      }),
    ),
    TotalDiscount: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Total of discounts applied on the quote line items',
        readOnly: true,
      }),
    ),
    Title: t.Optional(t.String({ maxLength: 100, description: 'Title text for the quote' })),
    Summary: t.Optional(t.String({ maxLength: 3000, description: 'Summary text for the quote' })),
    BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'See BrandingThemes' })),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({
        example: '/Date(1573755038314)/',
        description: 'Last modified date UTC format',
        readOnly: true,
      }),
    ),
    LineAmountTypes: t.Optional(QuoteLineAmountTypesSchema),
    StatusAttributeString: t.Optional(
      t.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/Quotes/' } },
)

export const QuotesSchema = t.Object({ Quotes: t.Optional(t.Array(QuoteSchema)) })

export const ReceiptsSchema = t.Object({ Receipts: t.Optional(t.Array(ReceiptSchema)) })

export const ScheduleSchema = t.Object(
  {
    Period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)',
      }),
    ),
    Unit: t.Optional(
      t.UnionEnum(['WEEKLY', 'MONTHLY'], {
        description: 'One of the following - WEEKLY or MONTHLY',
        default: undefined,
      }),
    ),
    DueDate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
      }),
    ),
    DueDateType: t.Optional(
      t.UnionEnum(
        [
          'DAYSAFTERBILLDATE',
          'DAYSAFTERBILLMONTH',
          'DAYSAFTERINVOICEDATE',
          'DAYSAFTERINVOICEMONTH',
          'OFCURRENTMONTH',
          'OFFOLLOWINGMONTH',
        ],
        { description: 'the payment terms', default: undefined },
      ),
    ),
    StartDate: t.Optional(
      t.String({
        description:
          'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
      }),
    ),
    NextScheduledDate: t.Optional(
      t.String({
        description: 'The calendar date of the next invoice in the schedule to be generated',
      }),
    ),
    EndDate: t.Optional(
      t.String({
        description: 'Invoice end date – only returned if the template has an end date set',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' } },
)

export const RepeatingInvoiceSchema = t.Object(
  {
    Type: t.Optional(
      t.UnionEnum(['ACCPAY', 'ACCREC'], { description: 'See Invoice Types', default: undefined }),
    ),
    Contact: t.Optional(ContactSchema),
    Schedule: t.Optional(ScheduleSchema),
    LineItems: t.Optional(t.Array(LineItemSchema, { description: 'See LineItems' })),
    LineAmountTypes: t.Optional(LineAmountTypesSchema),
    Reference: t.Optional(t.String({ description: 'ACCREC only – additional reference number' })),
    BrandingThemeID: t.Optional(t.String({ format: 'uuid', description: 'See BrandingThemes' })),
    CurrencyCode: t.Optional(CurrencyCodeSchema),
    Status: t.Optional(
      t.UnionEnum(['DRAFT', 'AUTHORISED', 'DELETED'], {
        description: 'One of the following - DRAFT or AUTHORISED – See Invoice Status Codes',
        default: undefined,
      }),
    ),
    SubTotal: t.Optional(
      t.Number({ format: 'double', description: 'Total of invoice excluding taxes' }),
    ),
    TotalTax: t.Optional(t.Number({ format: 'double', description: 'Total tax on invoice' })),
    Total: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)',
      }),
    ),
    RepeatingInvoiceID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for repeating invoice template',
      }),
    ),
    ID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for repeating invoice template',
      }),
    ),
    HasAttachments: t.ReadonlyOptional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate if an invoice has an attachment',
        default: 'false',
        readOnly: true,
      }),
    ),
    Attachments: t.Optional(
      t.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
    ApprovedForSending: t.Optional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate whether the invoice has been approved for sending',
        default: 'false',
      }),
    ),
    SendCopy: t.Optional(
      t.Boolean({
        example: 'false',
        description: "Boolean to indicate whether a copy is sent to sender's email",
        default: 'false',
      }),
    ),
    MarkAsSent: t.Optional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate whether the invoice in the Xero app displays as "sent"',
        default: 'false',
      }),
    ),
    IncludePDF: t.Optional(
      t.Boolean({
        example: 'false',
        description: 'Boolean to indicate whether to include PDF attachment',
        default: 'false',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' } },
)

export const RepeatingInvoicesSchema = t.Object({
  RepeatingInvoices: t.Optional(t.Array(RepeatingInvoiceSchema)),
})

export const RowTypeSchema = t.UnionEnum(['Header', 'Section', 'Row', 'SummaryRow'], {
  default: undefined,
})

export const ReportAttributeSchema = t.Object(
  { Id: t.Optional(t.String()), Value: t.Optional(t.String()) },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } },
)

export const ReportCellSchema = t.Object({
  Value: t.Optional(t.String()),
  Attributes: t.Optional(t.Array(ReportAttributeSchema)),
})

export const ReportRowSchema = t.Object({
  RowType: t.Optional(RowTypeSchema),
  Title: t.Optional(t.String()),
  Cells: t.Optional(t.Array(ReportCellSchema)),
})

export const ReportRowsSchema = t.Object({
  RowType: t.Optional(RowTypeSchema),
  Title: t.Optional(t.String()),
  Cells: t.Optional(t.Array(ReportCellSchema)),
  Rows: t.Optional(t.Array(ReportRowSchema)),
})

export const ReportFieldsSchema = t.Object({
  FieldID: t.Optional(t.String()),
  Description: t.Optional(t.String()),
  Value: t.Optional(t.String()),
})

export const ReportWithRowSchema = t.Object(
  {
    ReportID: t.Optional(t.String({ description: 'ID of the Report' })),
    ReportName: t.Optional(t.String({ description: 'Name of the report' })),
    ReportTitle: t.Optional(t.String({ description: 'Title of the report' })),
    ReportType: t.Optional(
      t.String({ description: 'The type of report (BalanceSheet,ProfitLoss, etc)' }),
    ),
    ReportTitles: t.Optional(
      t.Array(t.String(), {
        description:
          'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
      }),
    ),
    ReportDate: t.Optional(t.String({ description: 'Date of report' })),
    Rows: t.Optional(t.Array(ReportRowsSchema)),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({ example: '/Date(1573755038314)/', description: 'Updated Date', readOnly: true }),
    ),
    Fields: t.Optional(t.Array(ReportFieldsSchema)),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } },
)

export const ReportWithRowsSchema = t.Object({ Reports: t.Optional(t.Array(ReportWithRowSchema)) })

export const TenNinetyNineContactSchema = t.Object({
  Box1: t.Optional(t.Number({ format: 'double', description: 'Box 1 on 1099 Form' })),
  Box2: t.Optional(t.Number({ format: 'double', description: 'Box 2 on 1099 Form' })),
  Box3: t.Optional(t.Number({ format: 'double', description: 'Box 3 on 1099 Form' })),
  Box4: t.Optional(t.Number({ format: 'double', description: 'Box 4 on 1099 Form' })),
  Box5: t.Optional(t.Number({ format: 'double', description: 'Box 5 on 1099 Form' })),
  Box6: t.Optional(t.Number({ format: 'double', description: 'Box 6 on 1099 Form' })),
  Box7: t.Optional(t.Number({ format: 'double', description: 'Box 7 on 1099 Form' })),
  Box8: t.Optional(t.Number({ format: 'double', description: 'Box 8 on 1099 Form' })),
  Box9: t.Optional(t.Number({ format: 'double', description: 'Box 9 on 1099 Form' })),
  Box10: t.Optional(t.Number({ format: 'double', description: 'Box 10 on 1099 Form' })),
  Box11: t.Optional(t.Number({ format: 'double', description: 'Box 11 on 1099 Form' })),
  Box13: t.Optional(t.Number({ format: 'double', description: 'Box 13 on 1099 Form' })),
  Box14: t.Optional(t.Number({ format: 'double', description: 'Box 14 on 1099 Form' })),
  Name: t.Optional(t.String({ description: 'Contact name on 1099 Form' })),
  FederalTaxIDType: t.Optional(t.String({ description: 'Contact Fed Tax ID type' })),
  City: t.Optional(t.String({ description: 'Contact city on 1099 Form' })),
  Zip: t.Optional(t.String({ description: 'Contact zip on 1099 Form' })),
  State: t.Optional(t.String({ description: 'Contact State on 1099 Form' })),
  Email: t.Optional(t.String({ description: 'Contact email on 1099 Form' })),
  StreetAddress: t.Optional(t.String({ description: 'Contact address on 1099 Form' })),
  TaxID: t.Optional(t.String({ description: 'Contact tax id on 1099 Form' })),
  ContactId: t.Optional(t.String({ format: 'uuid', description: 'Contact contact id' })),
  LegalName: t.Optional(t.String({ description: 'Contact legal name' })),
  BusinessName: t.Optional(t.String({ description: 'Contact business name' })),
  FederalTaxClassification: t.Optional(
    t.UnionEnum(
      [
        'SOLE_PROPRIETOR',
        'PARTNERSHIP',
        'TRUST_OR_ESTATE',
        'NONPROFIT',
        'C_CORP',
        'S_CORP',
        'OTHER',
      ],
      { description: 'Contact federal tax classification', default: undefined },
    ),
  ),
})

export const ReportSchema = t.Object(
  {
    ReportName: t.Optional(t.String({ description: 'See Prepayment Types' })),
    ReportType: t.Optional(
      t.Literal('AgedPayablesByContact', { description: 'See Prepayment Types' }),
    ),
    ReportTitle: t.Optional(t.String({ description: 'See Prepayment Types' })),
    ReportDate: t.Optional(t.String({ description: 'Date of report' })),
    UpdatedDateUTC: t.ReadonlyOptional(
      t.String({ example: '/Date(1573755038314)/', description: 'Updated Date', readOnly: true }),
    ),
    Contacts: t.Optional(t.Array(TenNinetyNineContactSchema)),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } },
)

export const ReportsSchema = t.Object({ Reports: t.Optional(t.Array(ReportSchema)) })

export const TaxComponentSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Name of Tax Component' })),
    Rate: t.Optional(t.Number({ format: 'double', description: 'Tax Rate (up to 4dp)' })),
    IsCompound: t.Optional(
      t.Boolean({ description: 'Boolean to describe if Tax rate is compounded.' }),
    ),
    IsNonRecoverable: t.Optional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } },
)

export const TaxRateSchema = t.Object(
  {
    Name: t.Optional(t.String({ description: 'Name of tax rate' })),
    TaxType: t.Optional(t.String({ description: 'The tax type' })),
    TaxComponents: t.Optional(t.Array(TaxComponentSchema, { description: 'See TaxComponents' })),
    Status: t.Optional(
      t.UnionEnum(['ACTIVE', 'DELETED', 'ARCHIVED', 'PENDING'], {
        description: 'See Status Codes',
        default: undefined,
      }),
    ),
    ReportTaxType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'See ReportTaxTypes', default: undefined },
      ),
    ),
    CanApplyToAssets: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
        readOnly: true,
      }),
    ),
    CanApplyToEquity: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
        readOnly: true,
      }),
    ),
    CanApplyToExpenses: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
        readOnly: true,
      }),
    ),
    CanApplyToLiabilities: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
        readOnly: true,
      }),
    ),
    CanApplyToRevenue: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
        readOnly: true,
      }),
    ),
    DisplayTaxRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Tax Rate (decimal to 4dp) e.g 12.5000',
        readOnly: true,
      }),
    ),
    EffectiveRate: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Effective Tax Rate (decimal to 4dp) e.g 12.5000',
        readOnly: true,
      }),
    ),
  },
  { externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' } },
)

export const TaxRatesSchema = t.Object({ TaxRates: t.Optional(t.Array(TaxRateSchema)) })

export const TaxTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'See Tax Types – can only be used on update calls', default: undefined },
)

export const ConversionDateSchema = t.Object(
  {
    Month: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The month the organisation starts using Xero. Value is an integer between 1 and 12',
      }),
    ),
    Year: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2020,
        description:
          'The year the organisation starts using Xero. Value is an integer greater than 2006',
      }),
    ),
  },
  { description: 'The date when the organisation starts using Xero' },
)

export const BalanceDetailsSchema = t.Object(
  {
    Balance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      }),
    ),
    CurrencyCode: t.Optional(
      t.String({ description: 'The currency of the balance (Not required for base currency)' }),
    ),
    CurrencyRate: t.Optional(
      t.Number({
        format: 'double',
        description:
          '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
      }),
    ),
  },
  { description: 'An array to specify multiple currency balances of an account' },
)

export const ConversionBalancesSchema = t.Object(
  {
    AccountCode: t.Optional(t.String({ description: 'The account code for a account' })),
    Balance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      }),
    ),
    BalanceDetails: t.Optional(t.Array(BalanceDetailsSchema)),
  },
  { description: 'Balance supplied for each account that has a value as at the conversion date.' },
)

export const SetupSchema = t.Object(
  {
    ConversionDate: t.Optional(ConversionDateSchema),
    ConversionBalances: t.Optional(
      t.Array(ConversionBalancesSchema, {
        description:
          'Balance supplied for each account that has a value as at the conversion date.',
      }),
    ),
    Accounts: t.Optional(t.Array(AccountSchema)),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' } },
)

export const ImportSummaryAccountsSchema = t.Object(
  {
    Total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of accounts in the org',
      }),
    ),
    New: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of new accounts created',
      }),
    ),
    Updated: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of accounts updated',
      }),
    ),
    Deleted: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of accounts deleted',
      }),
    ),
    Locked: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of locked accounts',
      }),
    ),
    System: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of system accounts',
      }),
    ),
    Errored: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of accounts that had an error',
      }),
    ),
    Present: t.Optional(t.Boolean()),
    NewOrUpdated: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of new or updated accounts',
      }),
    ),
  },
  { description: 'A summary of the accounts changes' },
)

export const ImportSummaryOrganisationSchema = t.Object({ Present: t.Optional(t.Boolean()) })

export const ImportSummarySchema = t.Object(
  {
    Accounts: t.Optional(ImportSummaryAccountsSchema),
    Organisation: t.Optional(ImportSummaryOrganisationSchema),
  },
  {
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
    description: 'A summary of the import from setup endpoint',
  },
)

export const ImportSummaryObjectSchema = t.Object(
  { ImportSummary: t.Optional(ImportSummarySchema) },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' } },
)

export const TrackingCategoriesSchema = t.Object({
  TrackingCategories: t.Optional(t.Array(TrackingCategorySchema)),
})

export const TrackingOptionsSchema = t.Object({
  Options: t.Optional(t.Array(TrackingOptionSchema)),
})

export const UsersSchema = t.Object({ Users: t.Optional(t.Array(UserSchema)) })

export const ElementSchema = t.Object(
  {
    ValidationErrors: t.Optional(
      t.Array(ValidationErrorSchema, { description: 'Array of Validation Error message' }),
    ),
    BatchPaymentID: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Unique ID for batch payment object with validation error',
      }),
    ),
    BankTransactionID: t.Optional(t.String({ format: 'uuid' })),
    CreditNoteID: t.Optional(t.String({ format: 'uuid' })),
    ContactID: t.Optional(t.String({ format: 'uuid' })),
    InvoiceID: t.Optional(t.String({ format: 'uuid' })),
    ItemID: t.Optional(t.String({ format: 'uuid' })),
    PurchaseOrderID: t.Optional(t.String({ format: 'uuid' })),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)

export const ErrorSchema = t.Object(
  {
    ErrorNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Exception number' }),
    ),
    Type: t.Optional(t.String({ description: 'Exception type' })),
    Message: t.Optional(t.String({ description: 'Exception message' })),
    Elements: t.Optional(
      t.Array(ElementSchema, { description: 'Array of Elements of validation Errors' }),
    ),
  },
  { externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' } },
)
