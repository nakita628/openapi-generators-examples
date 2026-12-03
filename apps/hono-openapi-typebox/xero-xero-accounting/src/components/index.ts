import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const AddressForOrganisationSchema = Type.Object(
  {
    AddressType: Type.Optional(
      Type.Union([Type.Literal('POBOX'), Type.Literal('STREET'), Type.Literal('DELIVERY')], {
        description: 'define the type of address',
      }),
    ),
    AddressLine1: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine2: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine3: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine4: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    City: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
    Region: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
    PostalCode: Type.Optional(Type.String({ maxLength: 50, description: 'max length = 50' })),
    Country: Type.Optional(
      Type.String({ maxLength: 50, description: 'max length = 50, [A-Z], [a-z] only' }),
    ),
    AttentionTo: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
  },
  {
    ref: 'AddressForOrganisation',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/types' },
  },
)

export type AddressForOrganisation = Static<typeof AddressForOrganisationSchema>

export const AddressSchema = Type.Object(
  {
    AddressType: Type.Optional(
      Type.Union([Type.Literal('POBOX'), Type.Literal('STREET')], {
        description: 'define the type of address',
      }),
    ),
    AddressLine1: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine2: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine3: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    AddressLine4: Type.Optional(Type.String({ maxLength: 500, description: 'max length = 500' })),
    City: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
    Region: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
    PostalCode: Type.Optional(Type.String({ maxLength: 50, description: 'max length = 50' })),
    Country: Type.Optional(
      Type.String({ maxLength: 50, description: 'max length = 50, [A-Z], [a-z] only' }),
    ),
    AttentionTo: Type.Optional(Type.String({ maxLength: 255, description: 'max length = 255' })),
  },
  { ref: 'Address', externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } },
)

export type Address = Static<typeof AddressSchema>

export const PhoneSchema = Type.Object(
  {
    PhoneType: Type.Optional(
      Type.Union([
        Type.Literal('DEFAULT'),
        Type.Literal('DDI'),
        Type.Literal('MOBILE'),
        Type.Literal('FAX'),
        Type.Literal('OFFICE'),
      ]),
    ),
    PhoneNumber: Type.Optional(Type.String({ maxLength: 50, description: 'max length = 50' })),
    PhoneAreaCode: Type.Optional(Type.String({ maxLength: 10, description: 'max length = 10' })),
    PhoneCountryCode: Type.Optional(Type.String({ maxLength: 20, description: 'max length = 20' })),
  },
  { ref: 'Phone', externalDocs: { url: 'http://developer.xero.com/documentation/api/types' } },
)

export type Phone = Static<typeof PhoneSchema>

export const AccountTypeSchema = Type.Union(
  [
    Type.Literal('BANK'),
    Type.Literal('CURRENT'),
    Type.Literal('CURRLIAB'),
    Type.Literal('DEPRECIATN'),
    Type.Literal('DIRECTCOSTS'),
    Type.Literal('EQUITY'),
    Type.Literal('EXPENSE'),
    Type.Literal('FIXED'),
    Type.Literal('INVENTORY'),
    Type.Literal('LIABILITY'),
    Type.Literal('NONCURRENT'),
    Type.Literal('OTHERINCOME'),
    Type.Literal('OVERHEADS'),
    Type.Literal('PREPAYMENT'),
    Type.Literal('REVENUE'),
    Type.Literal('SALES'),
    Type.Literal('TERMLIAB'),
    Type.Literal('PAYG'),
  ],
  { ref: 'AccountType', description: 'See Account Types' },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const CurrencyCodeSchema = Type.Union(
  [
    Type.Literal('AED'),
    Type.Literal('AFN'),
    Type.Literal('ALL'),
    Type.Literal('AMD'),
    Type.Literal('ANG'),
    Type.Literal('AOA'),
    Type.Literal('ARS'),
    Type.Literal('AUD'),
    Type.Literal('AWG'),
    Type.Literal('AZN'),
    Type.Literal('BAM'),
    Type.Literal('BBD'),
    Type.Literal('BDT'),
    Type.Literal('BGN'),
    Type.Literal('BHD'),
    Type.Literal('BIF'),
    Type.Literal('BMD'),
    Type.Literal('BND'),
    Type.Literal('BOB'),
    Type.Literal('BRL'),
    Type.Literal('BSD'),
    Type.Literal('BTN'),
    Type.Literal('BWP'),
    Type.Literal('BYN'),
    Type.Literal('BYR'),
    Type.Literal('BZD'),
    Type.Literal('CAD'),
    Type.Literal('CDF'),
    Type.Literal('CHF'),
    Type.Literal('CLF'),
    Type.Literal('CLP'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CRC'),
    Type.Literal('CUC'),
    Type.Literal('CUP'),
    Type.Literal('CVE'),
    Type.Literal('CZK'),
    Type.Literal('DJF'),
    Type.Literal('DKK'),
    Type.Literal('DOP'),
    Type.Literal('DZD'),
    Type.Literal('EEK'),
    Type.Literal('EGP'),
    Type.Literal('ERN'),
    Type.Literal('ETB'),
    Type.Literal('EUR'),
    Type.Literal('FJD'),
    Type.Literal('FKP'),
    Type.Literal('GBP'),
    Type.Literal('GEL'),
    Type.Literal('GHS'),
    Type.Literal('GIP'),
    Type.Literal('GMD'),
    Type.Literal('GNF'),
    Type.Literal('GTQ'),
    Type.Literal('GYD'),
    Type.Literal('HKD'),
    Type.Literal('HNL'),
    Type.Literal('HRK'),
    Type.Literal('HTG'),
    Type.Literal('HUF'),
    Type.Literal('IDR'),
    Type.Literal('ILS'),
    Type.Literal('INR'),
    Type.Literal('IQD'),
    Type.Literal('IRR'),
    Type.Literal('ISK'),
    Type.Literal('JMD'),
    Type.Literal('JOD'),
    Type.Literal('JPY'),
    Type.Literal('KES'),
    Type.Literal('KGS'),
    Type.Literal('KHR'),
    Type.Literal('KMF'),
    Type.Literal('KPW'),
    Type.Literal('KRW'),
    Type.Literal('KWD'),
    Type.Literal('KYD'),
    Type.Literal('KZT'),
    Type.Literal('LAK'),
    Type.Literal('LBP'),
    Type.Literal('LKR'),
    Type.Literal('LRD'),
    Type.Literal('LSL'),
    Type.Literal('LTL'),
    Type.Literal('LVL'),
    Type.Literal('LYD'),
    Type.Literal('MAD'),
    Type.Literal('MDL'),
    Type.Literal('MGA'),
    Type.Literal('MKD'),
    Type.Literal('MMK'),
    Type.Literal('MNT'),
    Type.Literal('MOP'),
    Type.Literal('MRO'),
    Type.Literal('MRU'),
    Type.Literal('MUR'),
    Type.Literal('MVR'),
    Type.Literal('MWK'),
    Type.Literal('MXN'),
    Type.Literal('MXV'),
    Type.Literal('MYR'),
    Type.Literal('MZN'),
    Type.Literal('NAD'),
    Type.Literal('NGN'),
    Type.Literal('NIO'),
    Type.Literal('NOK'),
    Type.Literal('NPR'),
    Type.Literal('NZD'),
    Type.Literal('OMR'),
    Type.Literal('PAB'),
    Type.Literal('PEN'),
    Type.Literal('PGK'),
    Type.Literal('PHP'),
    Type.Literal('PKR'),
    Type.Literal('PLN'),
    Type.Literal('PYG'),
    Type.Literal('QAR'),
    Type.Literal('RON'),
    Type.Literal('RSD'),
    Type.Literal('RUB'),
    Type.Literal('RWF'),
    Type.Literal('SAR'),
    Type.Literal('SBD'),
    Type.Literal('SCR'),
    Type.Literal('SDG'),
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('SHP'),
    Type.Literal('SKK'),
    Type.Literal('SLE'),
    Type.Literal('SLL'),
    Type.Literal('SOS'),
    Type.Literal('SRD'),
    Type.Literal('STD'),
    Type.Literal('STN'),
    Type.Literal('SVC'),
    Type.Literal('SYP'),
    Type.Literal('SZL'),
    Type.Literal('THB'),
    Type.Literal('TJS'),
    Type.Literal('TMT'),
    Type.Literal('TND'),
    Type.Literal('TOP'),
    Type.Literal('TRY'),
    Type.Literal('TTD'),
    Type.Literal('TWD'),
    Type.Literal('TZS'),
    Type.Literal('UAH'),
    Type.Literal('UGX'),
    Type.Literal('USD'),
    Type.Literal('UYU'),
    Type.Literal('UZS'),
    Type.Literal('VEF'),
    Type.Literal('VES'),
    Type.Literal('VND'),
    Type.Literal('VUV'),
    Type.Literal('WST'),
    Type.Literal('XAF'),
    Type.Literal('XCD'),
    Type.Literal('XOF'),
    Type.Literal('XPF'),
    Type.Literal('YER'),
    Type.Literal('ZAR'),
    Type.Literal('ZMW'),
    Type.Literal('ZMK'),
    Type.Literal('ZWD'),
  ],
  {
    ref: 'CurrencyCode',
    description: '3 letter alpha code for the currency – see list of currency codes',
  },
)

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const ValidationErrorSchema = Type.Object(
  { Message: Type.Optional(Type.String({ description: 'Validation error message' })) },
  {
    ref: 'ValidationError',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const AccountSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.String({
        description:
          'Customer defined alpha numeric account code e.g 200 or SALES (max length = 10)',
        examples: [4400],
      }),
    ),
    Name: Type.Optional(
      Type.String({
        maxLength: 150,
        description: 'Name of account (max length = 150)',
        examples: ['Food Sales'],
      }),
    ),
    AccountID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for an account – specified as a string following  the endpoint name   e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    Type: Type.Optional(AccountTypeSchema),
    BankAccountNumber: Type.Optional(
      Type.String({ description: 'For bank accounts only (Account Type BANK)' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('DELETED')], {
        description:
          'Accounts with a status of ACTIVE can be updated to ARCHIVED. See Account Status Codes',
      }),
    ),
    Description: Type.Optional(
      Type.String({
        description:
          'Description of the Account. Valid for all types of accounts except bank accounts (max length = 4000)',
      }),
    ),
    BankAccountType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANK'),
          Type.Literal('CREDITCARD'),
          Type.Literal('PAYPAL'),
          Type.Literal('NONE'),
          Type.Literal(''),
        ],
        { description: 'For bank accounts only. See Bank Account types' },
      ),
    ),
    CurrencyCode: Type.Optional(CurrencyCodeSchema),
    TaxType: Type.Optional(Type.String({ description: 'The tax type from taxRates' })),
    EnablePaymentsToAccount: Type.Optional(
      Type.Boolean({
        description: 'Boolean – describes whether account can have payments applied to it',
      }),
    ),
    ShowInExpenseClaims: Type.Optional(
      Type.Boolean({
        description:
          'Boolean – describes whether account code is available for use with expense claims',
      }),
    ),
    Class: Type.Optional(
      Type.Union(
        [
          Type.Literal('ASSET'),
          Type.Literal('EQUITY'),
          Type.Literal('EXPENSE'),
          Type.Literal('LIABILITY'),
          Type.Literal('REVENUE'),
        ],
        { description: 'See Account Class Types', readOnly: true },
      ),
    ),
    SystemAccount: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEBTORS'),
          Type.Literal('CREDITORS'),
          Type.Literal('BANKCURRENCYGAIN'),
          Type.Literal('GST'),
          Type.Literal('GSTONIMPORTS'),
          Type.Literal('HISTORICAL'),
          Type.Literal('REALISEDCURRENCYGAIN'),
          Type.Literal('RETAINEDEARNINGS'),
          Type.Literal('ROUNDING'),
          Type.Literal('TRACKINGTRANSFERS'),
          Type.Literal('UNPAIDEXPCLM'),
          Type.Literal('UNREALISEDCURRENCYGAIN'),
          Type.Literal('WAGEPAYABLES'),
          Type.Literal('CISASSETS'),
          Type.Literal('CISASSET'),
          Type.Literal('CISLABOUR'),
          Type.Literal('CISLABOUREXPENSE'),
          Type.Literal('CISLABOURINCOME'),
          Type.Literal('CISLIABILITY'),
          Type.Literal('CISMATERIALS'),
          Type.Literal(''),
        ],
        {
          description:
            'If this is a system account then this element is returned. See System Account types. Note that non-system accounts may have this element set as either “” or null.',
          readOnly: true,
        },
      ),
    ),
    ReportingCode: Type.Optional(Type.String({ description: 'Shown if set' })),
    ReportingCodeName: Type.Optional(Type.String({ description: 'Shown if set', readOnly: true })),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'boolean to indicate if an account has an attachment (read only)',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    CreatedDateUTC: Type.Optional(
      Type.String({
        description:
          'Created date UTC format. Only returned by GET Accounts and GET Accounts/{AccountID}, not on POST or PUT responses',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    AddToWatchlist: Type.Optional(
      Type.Boolean({
        description:
          'Boolean – describes whether the account is shown in the watchlist widget on the dashboard',
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'Account',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounts/' },
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Object(
  { Accounts: Type.Optional(Type.Array(AccountSchema)) },
  { ref: 'Accounts' },
)

export type Accounts = Static<typeof AccountsSchema>

export const AttachmentSchema = Type.Object(
  {
    AttachmentID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID for the file',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    FileName: Type.Optional(
      Type.String({ description: 'Name of the file', examples: ['xero-dev.jpg'] }),
    ),
    Url: Type.Optional(
      Type.String({
        description: 'URL to the file on xero.com',
        examples: [
          'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
        ],
      }),
    ),
    MimeType: Type.Optional(Type.String({ description: 'Type of file', examples: ['image/jpg'] })),
    ContentLength: Type.Optional(Type.Integer({ description: 'Length of the file content' })),
    IncludeOnline: Type.Optional(
      Type.Boolean({ description: 'Include the file with the online invoice' }),
    ),
  },
  {
    ref: 'Attachment',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/attachments/' },
  },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentsSchema = Type.Object(
  { Attachments: Type.Optional(Type.Array(AttachmentSchema)) },
  { ref: 'Attachments' },
)

export type Attachments = Static<typeof AttachmentsSchema>

export const PaginationSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    pageCount: Type.Optional(Type.Integer()),
    itemCount: Type.Optional(Type.Integer()),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const ContactPersonSchema = Type.Object(
  {
    FirstName: Type.Optional(Type.String({ description: 'First name of person' })),
    LastName: Type.Optional(Type.String({ description: 'Last name of person' })),
    EmailAddress: Type.Optional(Type.String({ description: 'Email address of person' })),
    IncludeInEmails: Type.Optional(
      Type.Boolean({
        description:
          'boolean to indicate whether contact should be included on emails with invoices etc.',
      }),
    ),
  },
  {
    ref: 'ContactPerson',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' },
  },
)

export type ContactPerson = Static<typeof ContactPersonSchema>

export const SalesTrackingCategorySchema = Type.Object(
  {
    TrackingCategoryName: Type.Optional(
      Type.String({ description: 'The default sales tracking category name for contacts' }),
    ),
    TrackingOptionName: Type.Optional(
      Type.String({ description: 'The default purchase tracking category name for contacts' }),
    ),
  },
  {
    ref: 'SalesTrackingCategory',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  },
)

export type SalesTrackingCategory = Static<typeof SalesTrackingCategorySchema>

export const PaymentTermTypeSchema = Type.Union(
  [
    Type.Literal('DAYSAFTERBILLDATE'),
    Type.Literal('DAYSAFTERBILLMONTH'),
    Type.Literal('OFCURRENTMONTH'),
    Type.Literal('OFFOLLOWINGMONTH'),
  ],
  { ref: 'PaymentTermType' },
)

export type PaymentTermType = Static<typeof PaymentTermTypeSchema>

export const BillSchema = Type.Object(
  {
    Day: Type.Optional(Type.Integer({ description: 'Day of Month (0-31)' })),
    Type: Type.Optional(PaymentTermTypeSchema),
  },
  {
    ref: 'Bill',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  },
)

export type Bill = Static<typeof BillSchema>

export const PaymentTermSchema = Type.Object(
  { Bills: Type.Optional(BillSchema), Sales: Type.Optional(BillSchema) },
  {
    ref: 'PaymentTerm',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  },
)

export type PaymentTerm = Static<typeof PaymentTermSchema>

export const BrandingThemeSchema = Type.Object(
  {
    BrandingThemeID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
    Name: Type.Optional(Type.String({ description: 'Name of branding theme' })),
    LogoUrl: Type.Optional(
      Type.String({
        description: 'The location of the image file used as the logo on this branding theme',
      }),
    ),
    Type: Type.Optional(Type.Literal('INVOICE', { description: 'Always INVOICE' })),
    SortOrder: Type.Optional(
      Type.Integer({
        description:
          'Integer – ranked order of branding theme. The default branding theme has a value of 0',
      }),
    ),
    CreatedDateUTC: Type.Optional(
      Type.String({
        description: 'UTC timestamp of creation date of branding theme',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'BrandingTheme',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
  },
)

export type BrandingTheme = Static<typeof BrandingThemeSchema>

export const BatchPaymentDetailsSchema = Type.Object(
  {
    BankAccountNumber: Type.Optional(
      Type.String({
        description: 'Bank account number for use with Batch Payments',
        examples: ['123-456-1111111'],
      }),
    ),
    BankAccountName: Type.Optional(
      Type.String({
        description: 'Name of bank for use with Batch Payments',
        examples: ['ACME Bank'],
      }),
    ),
    Details: Type.Optional(
      Type.String({
        description:
          '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
        examples: ['Hello World'],
      }),
    ),
    Code: Type.Optional(
      Type.String({
        maxLength: 12,
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        examples: ['ABC'],
      }),
    ),
    Reference: Type.Optional(
      Type.String({
        maxLength: 12,
        description:
          '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
        examples: ['Foobar'],
      }),
    ),
  },
  {
    ref: 'BatchPaymentDetails',
    description: 'Bank details for use on a batch payment stored with each contact',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/Contact/' },
  },
)

export type BatchPaymentDetails = Static<typeof BatchPaymentDetailsSchema>

export const AccountsReceivableSchema = Type.Object(
  { Outstanding: Type.Optional(Type.Number()), Overdue: Type.Optional(Type.Number()) },
  { ref: 'AccountsReceivable' },
)

export type AccountsReceivable = Static<typeof AccountsReceivableSchema>

export const AccountsPayableSchema = Type.Object(
  { Outstanding: Type.Optional(Type.Number()), Overdue: Type.Optional(Type.Number()) },
  { ref: 'AccountsPayable' },
)

export type AccountsPayable = Static<typeof AccountsPayableSchema>

export const BalancesSchema = Type.Object(
  {
    AccountsReceivable: Type.Optional(AccountsReceivableSchema),
    AccountsPayable: Type.Optional(AccountsPayableSchema),
  },
  {
    ref: 'Balances',
    description:
      'The raw AccountsReceivable(sales invoices) and AccountsPayable(bills) outstanding and overdue amounts, not converted to base currency (read only)',
  },
)

export type Balances = Static<typeof BalancesSchema>

export const ContactSchema = Type.Cyclic(
  {
    ContactGroupSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.String({
            description:
              'The Name of the contact group. Required when creating a new contact  group',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
            description:
              'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
          }),
        ),
        ContactGroupID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
          }),
        ),
        Contacts: Type.Optional(
          Type.Array(Type.Ref('ContactSchema'), {
            description:
              'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' } },
    ),
    ContactSchema: Type.Object(
      {
        ContactID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
        MergedToContactID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
          }),
        ),
        ContactNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
          }),
        ),
        AccountNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
          }),
        ),
        ContactStatus: Type.Optional(
          Type.Union(
            [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('GDPRREQUEST')],
            { description: 'Current status of a contact – see contact status types' },
          ),
        ),
        Name: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Full name of contact/organisation (max length = 255)',
          }),
        ),
        FirstName: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'First name of contact person (max length = 255)',
          }),
        ),
        LastName: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Last name of contact person (max length = 255)',
          }),
        ),
        CompanyNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description: 'Company registration number (max length = 50)',
          }),
        ),
        EmailAddress: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'Email address of contact person (umlauts not supported) (max length  = 255)',
          }),
        ),
        ContactPersons: Type.Optional(
          Type.Array(ContactPersonSchema, { description: 'See contact persons' }),
        ),
        BankAccountDetails: Type.Optional(
          Type.String({ description: 'Bank account number of contact' }),
        ),
        TaxNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
          }),
        ),
        TaxNumberType: Type.Optional(
          Type.Union(
            [Type.Literal('SSN'), Type.Literal('EIN'), Type.Literal('ITIN'), Type.Literal('ATIN')],
            {
              description:
                'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
            },
          ),
        ),
        AccountsReceivableTaxType: Type.Optional(
          Type.String({ description: 'The tax type from TaxRates' }),
        ),
        AccountsPayableTaxType: Type.Optional(
          Type.String({ description: 'The tax type from TaxRates' }),
        ),
        Addresses: Type.Optional(
          Type.Array(AddressSchema, {
            description: 'Store certain address types for a contact – see address types',
          }),
        ),
        Phones: Type.Optional(
          Type.Array(PhoneSchema, {
            description: 'Store certain phone types for a contact – see phone types',
          }),
        ),
        IsSupplier: Type.Optional(
          Type.Boolean({
            description:
              'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
          }),
        ),
        IsCustomer: Type.Optional(
          Type.Boolean({
            description:
              'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
          }),
        ),
        SalesDefaultLineAmountType: Type.Optional(
          Type.Union([Type.Literal('INCLUSIVE'), Type.Literal('EXCLUSIVE'), Type.Literal('NONE')], {
            description:
              'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          }),
        ),
        PurchasesDefaultLineAmountType: Type.Optional(
          Type.Union([Type.Literal('INCLUSIVE'), Type.Literal('EXCLUSIVE'), Type.Literal('NONE')], {
            description:
              'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          }),
        ),
        DefaultCurrency: Type.Optional(CurrencyCodeSchema),
        XeroNetworkKey: Type.Optional(
          Type.String({ description: 'Store XeroNetworkKey for contacts.' }),
        ),
        SalesDefaultAccountCode: Type.Optional(
          Type.String({ description: 'The default sales account code for contacts' }),
        ),
        PurchasesDefaultAccountCode: Type.Optional(
          Type.String({ description: 'The default purchases account code for contacts' }),
        ),
        SalesTrackingCategories: Type.Optional(
          Type.Array(SalesTrackingCategorySchema, {
            description: 'The default sales tracking categories for contacts',
          }),
        ),
        PurchasesTrackingCategories: Type.Optional(
          Type.Array(SalesTrackingCategorySchema, {
            description: 'The default purchases tracking categories for contacts',
          }),
        ),
        TrackingCategoryName: Type.Optional(
          Type.String({
            description:
              'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
          }),
        ),
        TrackingCategoryOption: Type.Optional(
          Type.String({
            description:
              'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
          }),
        ),
        PaymentTerms: Type.Optional(PaymentTermSchema),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to contact',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        ContactGroups: Type.Optional(
          Type.Array(Type.Ref('ContactGroupSchema'), {
            description: 'Displays which contact groups a contact is included in',
          }),
        ),
        Website: Type.Optional(
          Type.String({ description: 'Website address for contact (read only)', readOnly: true }),
        ),
        BrandingTheme: Type.Optional(BrandingThemeSchema),
        BatchPayments: Type.Optional(BatchPaymentDetailsSchema),
        Discount: Type.Optional(
          Type.Number({
            description: 'The default discount rate for the contact (read only)',
            readOnly: true,
          }),
        ),
        Balances: Type.Optional(BalancesSchema),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays validation errors returned from the API',
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(Type.String({ description: 'Status of object' })),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } },
    ),
  },
  'ContactSchema',
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const ContactGroupSchema = Type.Cyclic(
  {
    ContactSchema: Type.Object(
      {
        ContactID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
        MergedToContactID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'ID for the destination of a merged contact. Only returned when using paging or when fetching a contact by ContactId or ContactNumber.',
          }),
        ),
        ContactNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'This can be updated via the API only i.e. This field is read only on the Xero contact screen, used to identify contacts in external systems (max length = 50). If the Contact Number is used, this is displayed as Contact Code in the Contacts UI in Xero.',
          }),
        ),
        AccountNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'A user defined account number. This can be updated via the API and the Xero UI (max length = 50)',
          }),
        ),
        ContactStatus: Type.Optional(
          Type.Union(
            [Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('GDPRREQUEST')],
            { description: 'Current status of a contact – see contact status types' },
          ),
        ),
        Name: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Full name of contact/organisation (max length = 255)',
          }),
        ),
        FirstName: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'First name of contact person (max length = 255)',
          }),
        ),
        LastName: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'Last name of contact person (max length = 255)',
          }),
        ),
        CompanyNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description: 'Company registration number (max length = 50)',
          }),
        ),
        EmailAddress: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'Email address of contact person (umlauts not supported) (max length  = 255)',
          }),
        ),
        ContactPersons: Type.Optional(
          Type.Array(ContactPersonSchema, { description: 'See contact persons' }),
        ),
        BankAccountDetails: Type.Optional(
          Type.String({ description: 'Bank account number of contact' }),
        ),
        TaxNumber: Type.Optional(
          Type.String({
            maxLength: 50,
            description:
              'Tax number of contact – this is also known as the ABN (Australia), GST Number (New Zealand), VAT Number (UK) or Tax ID Number (US and global) in the Xero UI depending on which regionalized version of Xero you are using (max length = 50)',
          }),
        ),
        TaxNumberType: Type.Optional(
          Type.Union(
            [Type.Literal('SSN'), Type.Literal('EIN'), Type.Literal('ITIN'), Type.Literal('ATIN')],
            {
              description:
                'Identifier of the regional type of tax number, such as US, UK, or other regional tax identifiers',
            },
          ),
        ),
        AccountsReceivableTaxType: Type.Optional(
          Type.String({ description: 'The tax type from TaxRates' }),
        ),
        AccountsPayableTaxType: Type.Optional(
          Type.String({ description: 'The tax type from TaxRates' }),
        ),
        Addresses: Type.Optional(
          Type.Array(AddressSchema, {
            description: 'Store certain address types for a contact – see address types',
          }),
        ),
        Phones: Type.Optional(
          Type.Array(PhoneSchema, {
            description: 'Store certain phone types for a contact – see phone types',
          }),
        ),
        IsSupplier: Type.Optional(
          Type.Boolean({
            description:
              'true or false – Boolean that describes if a contact that has any AP  invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts payable invoice is generated against this contact.',
          }),
        ),
        IsCustomer: Type.Optional(
          Type.Boolean({
            description:
              'true or false – Boolean that describes if a contact has any AR invoices entered against them. Cannot be set via PUT or POST – it is automatically set when an accounts receivable invoice is generated against this contact.',
          }),
        ),
        SalesDefaultLineAmountType: Type.Optional(
          Type.Union([Type.Literal('INCLUSIVE'), Type.Literal('EXCLUSIVE'), Type.Literal('NONE')], {
            description:
              'The default sales line amount type for a contact. Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          }),
        ),
        PurchasesDefaultLineAmountType: Type.Optional(
          Type.Union([Type.Literal('INCLUSIVE'), Type.Literal('EXCLUSIVE'), Type.Literal('NONE')], {
            description:
              'The default purchases line amount type for a contact Only available when summaryOnly parameter or paging is used, or when fetch by ContactId or ContactNumber.',
          }),
        ),
        DefaultCurrency: Type.Optional(CurrencyCodeSchema),
        XeroNetworkKey: Type.Optional(
          Type.String({ description: 'Store XeroNetworkKey for contacts.' }),
        ),
        SalesDefaultAccountCode: Type.Optional(
          Type.String({ description: 'The default sales account code for contacts' }),
        ),
        PurchasesDefaultAccountCode: Type.Optional(
          Type.String({ description: 'The default purchases account code for contacts' }),
        ),
        SalesTrackingCategories: Type.Optional(
          Type.Array(SalesTrackingCategorySchema, {
            description: 'The default sales tracking categories for contacts',
          }),
        ),
        PurchasesTrackingCategories: Type.Optional(
          Type.Array(SalesTrackingCategorySchema, {
            description: 'The default purchases tracking categories for contacts',
          }),
        ),
        TrackingCategoryName: Type.Optional(
          Type.String({
            description:
              'The name of the Tracking Category assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
          }),
        ),
        TrackingCategoryOption: Type.Optional(
          Type.String({
            description:
              'The name of the Tracking Option assigned to the contact under SalesTrackingCategories and PurchasesTrackingCategories',
          }),
        ),
        PaymentTerms: Type.Optional(PaymentTermSchema),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to contact',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        ContactGroups: Type.Optional(
          Type.Array(Type.Ref('ContactGroupSchema'), {
            description: 'Displays which contact groups a contact is included in',
          }),
        ),
        Website: Type.Optional(
          Type.String({ description: 'Website address for contact (read only)', readOnly: true }),
        ),
        BrandingTheme: Type.Optional(BrandingThemeSchema),
        BatchPayments: Type.Optional(BatchPaymentDetailsSchema),
        Discount: Type.Optional(
          Type.Number({
            description: 'The default discount rate for the contact (read only)',
            readOnly: true,
          }),
        ),
        Balances: Type.Optional(BalancesSchema),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays validation errors returned from the API',
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(Type.String({ description: 'Status of object' })),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' } },
    ),
    ContactGroupSchema: Type.Object(
      {
        Name: Type.Optional(
          Type.String({
            description:
              'The Name of the contact group. Required when creating a new contact  group',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
            description:
              'The Status of a contact group. To delete a contact group update the status to DELETED. Only contact groups with a status of ACTIVE are returned on GETs.',
          }),
        ),
        ContactGroupID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an contact group – specified as a string following the endpoint name. e.g. /297c2dc5-cc47-4afd-8ec8-74990b8761e9',
          }),
        ),
        Contacts: Type.Optional(
          Type.Array(Type.Ref('ContactSchema'), {
            description:
              'The ContactID and Name of Contacts in a contact group. Returned on GETs when the ContactGroupID is supplied in the URL.',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/contactgroups/' } },
    ),
  },
  'ContactGroupSchema',
  { ref: 'ContactGroup' },
)

export type ContactGroup = Static<typeof ContactGroupSchema>

export const LineItemItemSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.String({ maxLength: 30, description: 'User defined item code (max length = 30)' }),
    ),
    Name: Type.Optional(
      Type.String({ maxLength: 50, description: 'The name of the item (max length = 50)' }),
    ),
    ItemID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for an Item' }),
    ),
  },
  { ref: 'LineItemItem' },
)

export type LineItemItem = Static<typeof LineItemItemSchema>

export const LineItemTrackingSchema = Type.Object(
  {
    TrackingCategoryID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for a tracking category',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    TrackingOptionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for a tracking category option',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The name of the tracking category',
        examples: ['Region'],
      }),
    ),
    Option: Type.Optional(
      Type.String({ description: 'See Tracking Options', examples: ['North'] }),
    ),
  },
  {
    ref: 'LineItemTracking',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
  },
)

export type LineItemTracking = Static<typeof LineItemTrackingSchema>

export const TaxBreakdownComponentSchema = Type.Object(
  {
    TaxComponentId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique ID number of this component' }),
    ),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYSGST/USCOUNTRY'),
          Type.Literal('SYSGST/USSTATE'),
          Type.Literal('SYSGST/USCOUNTY'),
          Type.Literal('SYSGST/USCITY'),
          Type.Literal('SYSGST/USSPECIAL'),
        ],
        { description: 'The type of the jurisdiction' },
      ),
    ),
    Name: Type.Optional(Type.String({ description: 'The name of the jurisdiction' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'The percentage of the tax' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'The amount of the tax' })),
    TaxableAmount: Type.Optional(Type.Number({ description: 'The amount that is taxable' })),
    NonTaxableAmount: Type.Optional(Type.Number({ description: 'The amount that is not taxable' })),
    ExemptAmount: Type.Optional(Type.Number({ description: 'The amount that is exempt' })),
    StateAssignedNo: Type.Optional(
      Type.String({ description: 'The state assigned number of the jurisdiction' }),
    ),
    JurisdictionRegion: Type.Optional(
      Type.String({ description: 'Name identifying the region within the country' }),
    ),
  },
  { ref: 'TaxBreakdownComponent' },
)

export type TaxBreakdownComponent = Static<typeof TaxBreakdownComponentSchema>

export const LineItemSchema = Type.Object(
  {
    LineItemID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'LineItem unique ID',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    Description: Type.Optional(
      Type.String({
        description:
          'Description needs to be at least 1 char long. A line item with just a description (i.e no unit amount or quantity) can be created by specifying just a <Description> element that contains at least 1 character',
      }),
    ),
    Quantity: Type.Optional(Type.Number({ description: 'LineItem Quantity' })),
    UnitAmount: Type.Optional(Type.Number({ description: 'LineItem Unit Amount' })),
    ItemCode: Type.Optional(Type.String({ description: 'See Items' })),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts' })),
    AccountID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The associated account ID related to this line item',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    TaxType: Type.Optional(Type.String({ description: 'The tax type from TaxRates' })),
    TaxAmount: Type.Optional(
      Type.Number({
        description:
          'The tax amount is auto calculated as a percentage of the line amount (see below) based on the tax rate. This value can be overriden if the calculated <TaxAmount> is not correct.',
      }),
    ),
    Item: Type.Optional(LineItemItemSchema),
    LineAmount: Type.Optional(
      Type.Number({
        description:
          'If you wish to omit either the Quantity or UnitAmount you can provide a LineAmount and Xero will calculate the missing amount for you. The line amount reflects the discounted price if either a DiscountRate or DiscountAmount has been used i.e. LineAmount = Quantity * Unit Amount * ((100 - DiscountRate)/100) or LineAmount = (Quantity * UnitAmount) - DiscountAmount',
      }),
    ),
    Tracking: Type.Optional(
      Type.Array(LineItemTrackingSchema, {
        description:
          'Optional Tracking Category – see Tracking.  Any LineItem can have a  maximum of 2 <TrackingCategory> elements.',
      }),
    ),
    DiscountRate: Type.Optional(
      Type.Number({
        description:
          'Percentage discount being applied to a line item (only supported on  ACCREC invoices – ACC PAY invoices and credit notes in Xero do not support discounts',
      }),
    ),
    DiscountAmount: Type.Optional(
      Type.Number({
        description:
          'Discount amount being applied to a line item. Only supported on ACCREC invoices and quotes. ACCPAY invoices and credit notes in Xero do not support discounts.',
      }),
    ),
    RepeatingInvoiceID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for a Repeating Invoice',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    Taxability: Type.Optional(
      Type.Union(
        [
          Type.Literal('TAXABLE'),
          Type.Literal('NON_TAXABLE'),
          Type.Literal('EXEMPT'),
          Type.Literal('PART_TAXABLE'),
          Type.Literal('NOT_APPLICABLE'),
        ],
        { description: 'The type of taxability' },
      ),
    ),
    SalesTaxCodeId: Type.Optional(Type.Number({ description: 'The ID of the sales tax code' })),
    TaxBreakdown: Type.Optional(
      Type.Array(TaxBreakdownComponentSchema, {
        description: 'An array of tax components defined for this line item',
      }),
    ),
  },
  {
    ref: 'LineItem',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/invoices#post' },
  },
)

export type LineItem = Static<typeof LineItemSchema>

export const LineAmountTypesSchema = Type.Union(
  [Type.Literal('Exclusive'), Type.Literal('Inclusive'), Type.Literal('NoTax')],
  {
    ref: 'LineAmountTypes',
    description:
      'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  },
)

export type LineAmountTypes = Static<typeof LineAmountTypesSchema>

export const BankTransactionSchema = Type.Object(
  {
    Type: Type.Union(
      [
        Type.Literal('RECEIVE'),
        Type.Literal('RECEIVE-OVERPAYMENT'),
        Type.Literal('RECEIVE-PREPAYMENT'),
        Type.Literal('SPEND'),
        Type.Literal('SPEND-OVERPAYMENT'),
        Type.Literal('SPEND-PREPAYMENT'),
        Type.Literal('RECEIVE-TRANSFER'),
        Type.Literal('SPEND-TRANSFER'),
      ],
      { description: 'See Bank Transaction Types' },
    ),
    Contact: Type.Optional(ContactSchema),
    LineItems: Type.Array(LineItemSchema, { description: 'See LineItems' }),
    BankAccount: AccountSchema,
    IsReconciled: Type.Optional(
      Type.Boolean({ description: 'Boolean to show if transaction is reconciled' }),
    ),
    Date: Type.Optional(Type.String({ description: 'Date of transaction – YYYY-MM-DD' })),
    Reference: Type.Optional(
      Type.String({
        description:
          'Reference for the transaction. Only supported for SPEND and RECEIVE transactions.',
      }),
    ),
    CurrencyCode: Type.Optional(CurrencyCodeSchema),
    CurrencyRate: Type.Optional(
      Type.Number({
        description:
          'Exchange rate to base currency when money is spent or received. e.g.0.7500 Only used for bank transactions in non base currency. If this isn’t specified for non base currency accounts then either the user-defined rate (preference) or the XE.com day rate will be used. Setting currency is only supported on overpayments.',
      }),
    ),
    Url: Type.Optional(
      Type.String({ description: 'URL link to a source document – shown as “Go to App Name”' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED'), Type.Literal('VOIDED')], {
        description: 'See Bank Transaction Status Codes',
      }),
    ),
    LineAmountTypes: Type.Optional(LineAmountTypesSchema),
    SubTotal: Type.Optional(
      Type.Number({ description: 'Total of bank transaction excluding taxes' }),
    ),
    TotalTax: Type.Optional(Type.Number({ description: 'Total tax on bank transaction' })),
    Total: Type.Optional(Type.Number({ description: 'Total of bank transaction tax inclusive' })),
    BankTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for bank transaction',
        examples: ['00000000-0000-0000-0000-000000000000'],
      }),
    ),
    PrepaymentID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero generated unique identifier for a Prepayment. This will be returned on BankTransactions with a Type of SPEND-PREPAYMENT or RECEIVE-PREPAYMENT',
        examples: ['00000000-0000-0000-0000-000000000000'],
        readOnly: true,
      }),
    ),
    OverpaymentID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero generated unique identifier for an Overpayment. This will be returned on BankTransactions with a Type of SPEND-OVERPAYMENT or RECEIVE-OVERPAYMENT',
        examples: ['00000000-0000-0000-0000-000000000000'],
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate if a bank transaction has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    StatusAttributeString: Type.Optional(
      Type.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'BankTransaction',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/banktransactions/' },
  },
)

export type BankTransaction = Static<typeof BankTransactionSchema>

export const BankTransactionsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    BankTransactions: Type.Optional(Type.Array(BankTransactionSchema)),
  },
  { ref: 'BankTransactions' },
)

export type BankTransactions = Static<typeof BankTransactionsSchema>

export const TrackingReferenceSchema = Type.Object(
  {
    TrackingCategoryID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for a tracking category',
    }),
    TrackingOptionID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for a tracking category option',
    }),
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The name of the tracking category',
        readOnly: true,
      }),
    ),
    Option: Type.Optional(Type.String({ description: 'See Tracking Options', readOnly: true })),
  },
  {
    ref: 'TrackingReference',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  },
)

export type TrackingReference = Static<typeof TrackingReferenceSchema>

export const BankTransferSchema = Type.Object(
  {
    FromBankAccount: AccountSchema,
    ToBankAccount: AccountSchema,
    Amount: Type.Number({ description: 'amount of the transaction' }),
    Date: Type.Optional(Type.String({ description: 'The date of the Transfer YYYY-MM-DD' })),
    BankTransferID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identifier of the Bank Transfer',
        readOnly: true,
      }),
    ),
    CurrencyRate: Type.Optional(Type.Number({ description: 'The currency rate', readOnly: true })),
    FromBankTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Bank Transaction ID for the source account',
        readOnly: true,
      }),
    ),
    ToBankTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Bank Transaction ID for the destination account',
        readOnly: true,
      }),
    ),
    FromIsReconciled: Type.Optional(
      Type.Boolean({
        description:
          'The Bank Transaction boolean to show if it is reconciled for the source account',
        examples: ['false'],
        default: false,
      }),
    ),
    ToIsReconciled: Type.Optional(
      Type.Boolean({
        description:
          'The Bank Transaction boolean to show if it is reconciled for the destination account',
        examples: ['false'],
        default: false,
      }),
    ),
    Reference: Type.Optional(Type.String({ description: 'Reference for the transactions.' })),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate if a Bank Transfer has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    CreatedDateUTC: Type.Optional(
      Type.String({
        description: 'UTC timestamp of creation date of bank transfer',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
        description:
          'AUTHORISED or DELETED (read-only). New bank transfers will have a status of AUTHORISED.',
        readOnly: true,
      }),
    ),
    FromTracking: Type.Optional(
      Type.Array(TrackingReferenceSchema, {
        description:
          'Optional Tracking Category for the source account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      }),
    ),
    ToTracking: Type.Optional(
      Type.Array(TrackingReferenceSchema, {
        description:
          'Optional Tracking Category for the destination account – see Tracking. A bank transfer can have a maximum of 2 tracking categories per account.',
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'BankTransfer',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  },
)

export type BankTransfer = Static<typeof BankTransferSchema>

export const BankTransfersSchema = Type.Object(
  { BankTransfers: Type.Optional(Type.Array(BankTransferSchema)) },
  { ref: 'BankTransfers' },
)

export type BankTransfers = Static<typeof BankTransfersSchema>

export const BankTransferDeleteSchema = Type.Object(
  {
    BankTransferID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for a bank transfer',
    }),
    Status: Type.Optional(
      Type.String({ description: 'The status of the bank transfer.', default: 'DELETED' }),
    ),
  },
  {
    ref: 'BankTransferDelete',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  },
)

export type BankTransferDelete = Static<typeof BankTransferDeleteSchema>

export const BankTransferDeleteByUrlParamSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.String({ description: 'The status of the bank transfer.', default: 'DELETED' }),
    ),
  },
  {
    ref: 'BankTransferDeleteByUrlParam',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/bank-transfers/' },
  },
)

export type BankTransferDeleteByUrlParam = Static<typeof BankTransferDeleteByUrlParamSchema>

export const BankTransfersDeleteSchema = Type.Object(
  { BankTransfers: Type.Optional(Type.Array(BankTransferDeleteSchema)) },
  { ref: 'BankTransfersDelete' },
)

export type BankTransfersDelete = Static<typeof BankTransfersDeleteSchema>

export const InvoiceAddressSchema = Type.Object(
  {
    InvoiceAddressType: Type.Optional(
      Type.Union([Type.Literal('FROM'), Type.Literal('TO')], {
        description:
          'Indicates whether the address is defined as origin (FROM) or destination (TO)',
      }),
    ),
    AddressLine1: Type.Optional(Type.String({ description: 'First line of a physical address' })),
    AddressLine2: Type.Optional(Type.String({ description: 'Second line of a physical address' })),
    AddressLine3: Type.Optional(Type.String({ description: 'Third line of a physical address' })),
    AddressLine4: Type.Optional(Type.String({ description: 'Fourth line of a physical address' })),
    City: Type.Optional(Type.String({ description: 'City of a physical address' })),
    Region: Type.Optional(Type.String({ description: 'Region or state of a physical address' })),
    PostalCode: Type.Optional(Type.String({ description: 'Postal code of a physical address' })),
    Country: Type.Optional(Type.String({ description: 'Country of a physical address' })),
  },
  { ref: 'InvoiceAddress' },
)

export type InvoiceAddress = Static<typeof InvoiceAddressSchema>

export const BatchPaymentSchema = Type.Cyclic(
  {
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
  },
  'BatchPaymentSchema',
  { ref: 'BatchPayment' },
)

export type BatchPayment = Static<typeof BatchPaymentSchema>

export const PaymentSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
  },
  'PaymentSchema',
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const InvoiceSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
  },
  'InvoiceSchema',
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const PrepaymentSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
  },
  'PrepaymentSchema',
  { ref: 'Prepayment' },
)

export type Prepayment = Static<typeof PrepaymentSchema>

export const AllocationSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
  },
  'AllocationSchema',
  { ref: 'Allocation' },
)

export type Allocation = Static<typeof AllocationSchema>

export const OverpaymentSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
  },
  'OverpaymentSchema',
  { ref: 'Overpayment' },
)

export type Overpayment = Static<typeof OverpaymentSchema>

export const CreditNoteSchema = Type.Cyclic(
  {
    BatchPaymentSchema: Type.Object(
      {
        Account: Type.Optional(AccountSchema),
        Reference: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Code: Type.Optional(
          Type.String({
            maxLength: 12,
            description:
              '(NZ Only) Optional references for the batch payment transaction. It will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement you import into Xero.',
          }),
        ),
        Details: Type.Optional(
          Type.String({
            description:
              '(Non-NZ Only) These details are sent to the org’s bank as a reference for the batch payment transaction. They will also show with the batch payment transaction in the bank reconciliation Find & Match screen. Depending on your individual bank, the detail may also show on the bank statement imported into Xero. Maximum field length = 18',
          }),
        ),
        Narrative: Type.Optional(
          Type.String({
            maxLength: 18,
            description: '(UK Only) Only shows on the statement line in Xero. Max length =18',
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero generated unique identifier for the bank transaction (read-only)',
            readOnly: true,
          }),
        ),
        DateString: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'An array of payments' }),
        ),
        Type: Type.Optional(
          Type.Union([Type.Literal('PAYBATCH'), Type.Literal('RECBATCH')], {
            description:
              'PAYBATCH for bill payments or RECBATCH for sales invoice payments (read-only)',
            readOnly: true,
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description:
              'AUTHORISED or DELETED (read-only). New batch payments will have a status of AUTHORISED. It is not possible to delete batch payments via the API.',
            readOnly: true,
          }),
        ),
        TotalAmount: Type.Optional(
          Type.Number({
            description: 'The total of the payments that make up the batch (read-only)',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'Booelan that tells you if the batch payment has been reconciled (read-only)',
            readOnly: true,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/BatchPayments/' } },
    ),
    OverpaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-OVERPAYMENT'),
              Type.Literal('SPEND-OVERPAYMENT'),
              Type.Literal('AROVERPAYMENT'),
            ],
            { description: 'See Overpayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the overpayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Overpayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Overpayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the overpayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the overpayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the overpayment (subtotal + total tax)' }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the overpayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the overpayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        OverpaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency overpayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the overpayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a overpayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: 'An optional description for Overpayment',
            examples: ['Ref for payment'],
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/overpayments/' } },
    ),
    PrepaymentSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('RECEIVE-PREPAYMENT'),
              Type.Literal('SPEND-PREPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
              Type.Literal('APPREPAYMENT'),
            ],
            { description: 'See Prepayment Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({ description: 'The date the prepayment is created YYYY-MM-DD' }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('PAID'), Type.Literal('VOIDED')], {
            description: 'See Prepayment Status Codes',
          }),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Prepayment Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the prepayment excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the prepayment' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the prepayment(subtotal + total tax)' }),
        ),
        Reference: Type.Optional(
          Type.String({
            description: "Returns Invoice number field. Reference field isn't available.",
            readOnly: true,
          }),
        ),
        InvoiceNumber: Type.Optional(
          Type.String({
            description: 'Returns Invoice number for prepayment receive document only.',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the prepayment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the prepayment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        PrepaymentID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The unique identifier of the branding template applied to a receive prepayment',
            readOnly: true,
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency prepayment. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the prepayment' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a prepayment has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, { description: 'See Attachments' }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    InvoiceSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCPAY'),
              Type.Literal('ACCPAYCREDIT'),
              Type.Literal('APOVERPAYMENT'),
              Type.Literal('APPREPAYMENT'),
              Type.Literal('ACCREC'),
              Type.Literal('ACCRECCREDIT'),
              Type.Literal('AROVERPAYMENT'),
              Type.Literal('ARPREPAYMENT'),
            ],
            { description: 'See Invoice Types' },
          ),
        ),
        Contact: Type.Optional(ContactSchema),
        LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
        Date: Type.Optional(
          Type.String({
            description:
              'Date invoice was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        InvoiceNumber: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              'ACCREC – Unique alpha numeric code identifying invoice (when missing will auto-generate from your Organisation Invoice Settings) (max length = 255)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCREC only – additional reference number' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        Url: Type.Optional(
          Type.String({
            description:
              'URL link to a source document – shown as “Go to [appName]” in the Xero app',
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used. (max length = [18].[6])',
          }),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Invoice Status Codes' },
          ),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the invoice in the Xero app should be marked as “sent”. This can be set only on invoices that have been approved',
          }),
        ),
        ExpectedPaymentDate: Type.Optional(
          Type.String({
            description: 'Shown on sales invoices (Accounts Receivable) when this has been set',
          }),
        ),
        PlannedPaymentDate: Type.Optional(
          Type.String({ description: 'Shown on bills (Accounts Payable) when this has been set' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        SubTotal: Type.Optional(
          Type.Number({
            description:
              "Total of invoice excluding taxes. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can SubTotal be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with TotalTax and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalTax: Type.Optional(
          Type.Number({
            description:
              "Total tax on invoice. Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can TotalTax be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and Total, it is validated against the calculated line item totals (see RoundingAmount); it is ignored in all other cases. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        Total: Type.Optional(
          Type.Number({
            description:
              "Total of Invoice tax inclusive (i.e. SubTotal + TotalTax + RoundingAmount). Calculated automatically by Xero from the invoice's line items. Only for ACCPAY and ACCREC invoices, where this opt-in capability is enabled for your organisation, can Total be supplied on write – on a SUBMITTED or AUTHORISED invoice supplied together with SubTotal and TotalTax, it is validated against the calculated line item totals plus RoundingAmount; in all other cases this will be ignored if it does not equal the sum of the LineAmounts. This write behaviour, and the returned value reflecting it, only applies to the Create and Update endpoints (POST/PUT) and to retrieving a single invoice by ID (GET by ID) – it does not apply when listing invoices (GET)\n",
          }),
        ),
        TotalDiscount: Type.Optional(
          Type.Number({
            description: 'Total of discounts applied on the invoice line items',
            readOnly: true,
          }),
        ),
        RoundingAmount: Type.Optional(
          Type.Number({
            description:
              'An optional rounding adjustment added to SubTotal + TotalTax to give Total (i.e. Total = SubTotal + TotalTax + RoundingAmount). Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Not validated while the invoice is DRAFT. For SUBMITTED and AUTHORISED invoices, RoundingAmount is only applied when SubTotal, TotalTax and Total are all supplied together, and must be between -0.10 and 0.10 – values outside this range are rejected with a validation error (on DRAFT invoices, an out-of-range value is ignored instead). This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        EnteredTotal: Type.Optional(
          Type.Number({
            description:
              'The total amount as originally entered for the invoice, before any RoundingAmount adjustment is applied. Only applies to ACCPAY and ACCREC invoices, and only if this opt-in capability has been enabled for your organisation. Can only be set while the invoice is DRAFT; once the invoice is no longer DRAFT this reflects Total. This field is only settable and only returned via the Create and Update endpoints (POST/PUT) and when retrieving a single invoice by ID (GET by ID) – it is not returned when listing invoices (GET)\n',
          }),
        ),
        InvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for invoice',
          }),
        ),
        RepeatingInvoiceID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Xero generated unique identifier for repeating invoices',
          }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has an attachment',
            examples: ['false'],
            readOnly: true,
            default: false,
          }),
        ),
        IsDiscounted: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if an invoice has a discount',
            readOnly: true,
          }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments', readOnly: true }),
        ),
        Prepayments: Type.Optional(
          Type.Array(Type.Ref('PrepaymentSchema'), {
            description: 'See Prepayments',
            readOnly: true,
          }),
        ),
        Overpayments: Type.Optional(
          Type.Array(Type.Ref('OverpaymentSchema'), {
            description: 'See Overpayments',
            readOnly: true,
          }),
        ),
        AmountDue: Type.Optional(
          Type.Number({ description: 'Amount remaining to be paid on invoice', readOnly: true }),
        ),
        AmountPaid: Type.Optional(
          Type.Number({ description: 'Sum of payments received for invoice', readOnly: true }),
        ),
        FullyPaidOnDate: Type.Optional(
          Type.String({
            description:
              'The date the invoice was fully paid. Only returned on fully paid invoices',
            readOnly: true,
          }),
        ),
        AmountCredited: Type.Optional(
          Type.Number({
            description:
              'Sum of all credit notes, over-payments and pre-payments applied to invoice',
            readOnly: true,
          }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the invoice',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the invoice',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CreditNotes: Type.Optional(
          Type.Array(Type.Ref('CreditNoteSchema'), {
            description: 'Details of credit notes that have been applied to an invoice',
            readOnly: true,
          }),
        ),
        Attachments: Type.Optional(
          Type.Array(AttachmentSchema, {
            description: 'Displays array of attachments from the API',
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a invoice has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' } },
    ),
    PaymentSchema: Type.Object(
      {
        Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        InvoiceNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g.INV-4003',
          }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'Number of invoice or credit note you are applying payment to e.g. INV-4003',
          }),
        ),
        BatchPayment: Type.Optional(Type.Ref('BatchPaymentSchema')),
        Account: Type.Optional(AccountSchema),
        Code: Type.Optional(
          Type.String({
            description:
              'Code of account you are using to make the payment e.g. 001 (note- not all accounts have a code value)',
          }),
        ),
        Date: Type.Optional(
          Type.String({
            description: 'Date the payment is being made (YYYY-MM-DD) e.g. 2009-09-06',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'Exchange rate when payment is received. Only used for non base currency invoices and credit notes e.g. 0.7500',
          }),
        ),
        Amount: Type.Optional(
          Type.Number({
            description:
              'The amount of the payment. Must be less than or equal to the outstanding amount owing on the invoice e.g. 200.00',
          }),
        ),
        BankAmount: Type.Optional(
          Type.Number({
            description: 'The amount of the payment in the currency of the bank account.',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'An optional description for the payment e.g. Direct Debit' }),
        ),
        IsReconciled: Type.Optional(
          Type.Boolean({
            description:
              'An optional parameter for the payment. A boolean indicating whether you would like the payment to be created as reconciled when using PUT, or whether a payment has been reconciled when using GET',
          }),
        ),
        Status: Type.Optional(
          Type.Union([Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
            description: 'The status of the payment.',
          }),
        ),
        PaymentType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCRECPAYMENT'),
              Type.Literal('ACCPAYPAYMENT'),
              Type.Literal('ARCREDITPAYMENT'),
              Type.Literal('APCREDITPAYMENT'),
              Type.Literal('AROVERPAYMENTPAYMENT'),
              Type.Literal('ARPREPAYMENTPAYMENT'),
              Type.Literal('APPREPAYMENTPAYMENT'),
              Type.Literal('APOVERPAYMENTPAYMENT'),
            ],
            { description: 'See Payment Types.', readOnly: true },
          ),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the payment',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the payment',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        PaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The Xero identifier for an Payment e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BatchPaymentID: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Present if the payment was created as part of a batch.',
            examples: ['00000000-0000-0000-0000-000000000000'],
          }),
        ),
        BankAccountNumber: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Particulars: Type.Optional(
          Type.String({
            description: 'The suppliers bank account number the payment is being made to',
          }),
        ),
        Details: Type.Optional(
          Type.String({ description: "The information to appear on the supplier's bank account" }),
        ),
        HasAccount: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        HasValidationErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a contact has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' } },
    ),
    AllocationSchema: Type.Object(
      {
        AllocationID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        Invoice: Type.Ref('InvoiceSchema'),
        Overpayment: Type.Optional(Type.Ref('OverpaymentSchema')),
        Prepayment: Type.Optional(Type.Ref('PrepaymentSchema')),
        CreditNote: Type.Optional(Type.Ref('CreditNoteSchema')),
        Amount: Type.Number({ description: 'the amount being applied to the invoice' }),
        Date: Type.String({ description: 'the date the allocation is applied YYYY-MM-DD.' }),
        IsDeleted: Type.Optional(
          Type.Boolean({
            description: 'A flag that returns true when the allocation is succesfully deleted',
            readOnly: true,
          }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/prepayments/' } },
    ),
    CreditNoteSchema: Type.Object(
      {
        Type: Type.Optional(
          Type.Union([Type.Literal('ACCPAYCREDIT'), Type.Literal('ACCRECCREDIT')], {
            description: 'See Credit Note Types',
          }),
        ),
        Contact: Type.Optional(ContactSchema),
        Date: Type.Optional(
          Type.String({
            description:
              'The date the credit note is issued YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
          }),
        ),
        DueDate: Type.Optional(Type.String({ description: 'Date invoice is due – YYYY-MM-DD' })),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('DRAFT'),
              Type.Literal('SUBMITTED'),
              Type.Literal('DELETED'),
              Type.Literal('AUTHORISED'),
              Type.Literal('PAID'),
              Type.Literal('VOIDED'),
            ],
            { description: 'See Credit Note Status Codes' },
          ),
        ),
        LineAmountTypes: Type.Optional(LineAmountTypesSchema),
        LineItems: Type.Optional(
          Type.Array(LineItemSchema, { description: 'See Invoice Line Items' }),
        ),
        SubTotal: Type.Optional(
          Type.Number({ description: 'The subtotal of the credit note excluding taxes' }),
        ),
        TotalTax: Type.Optional(Type.Number({ description: 'The total tax on the credit note' })),
        Total: Type.Optional(
          Type.Number({ description: 'The total of the Credit Note(subtotal + total tax)' }),
        ),
        CISDeduction: Type.Optional(
          Type.Number({ description: 'CIS deduction for UK contractors', readOnly: true }),
        ),
        CISRate: Type.Optional(
          Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
        ),
        UpdatedDateUTC: Type.Optional(
          Type.String({
            description: 'UTC timestamp of last update to the credit note',
            examples: ['/Date(1573755038314)/'],
            readOnly: true,
          }),
        ),
        UpdatedDateUTCString: Type.Optional(
          Type.String({
            description: 'UTC ISO-8601 formatted timestamp of last update to the credit note',
            examples: ['2019-11-14T18:10:38Z'],
            readOnly: true,
          }),
        ),
        CurrencyCode: Type.Optional(CurrencyCodeSchema),
        FullyPaidOnDate: Type.Optional(
          Type.String({ description: 'Date when credit note was fully paid(UTC format)' }),
        ),
        CreditNoteID: Type.Optional(
          Type.String({ format: 'uuid', description: 'Xero generated unique identifier' }),
        ),
        CreditNoteNumber: Type.Optional(
          Type.String({
            description:
              'ACCRECCREDIT – Unique alpha numeric code identifying credit note (when missing will auto-generate from your Organisation Invoice Settings)',
          }),
        ),
        Reference: Type.Optional(
          Type.String({ description: 'ACCRECCREDIT only – additional reference number' }),
        ),
        SentToContact: Type.Optional(
          Type.Boolean({
            description:
              'Boolean to set whether the credit note in the Xero app should be marked as “sent”. This can be set only on credit notes that have been approved',
          }),
        ),
        CurrencyRate: Type.Optional(
          Type.Number({
            description:
              'The currency rate for a multicurrency invoice. If no rate is specified, the XE.com day rate is used',
          }),
        ),
        RemainingCredit: Type.Optional(
          Type.Number({ description: 'The remaining credit balance on the Credit Note' }),
        ),
        Allocations: Type.Optional(
          Type.Array(Type.Ref('AllocationSchema'), { description: 'See Allocations' }),
        ),
        AppliedAmount: Type.Optional(
          Type.Number({ description: 'The amount of applied to an invoice', examples: [2] }),
        ),
        Payments: Type.Optional(
          Type.Array(Type.Ref('PaymentSchema'), { description: 'See Payments' }),
        ),
        BrandingThemeID: Type.Optional(
          Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
        ),
        StatusAttributeString: Type.Optional(
          Type.String({ description: 'A string to indicate if a invoice status' }),
        ),
        HasAttachments: Type.Optional(
          Type.Boolean({
            description: 'boolean to indicate if a credit note has an attachment',
            examples: ['false'],
            default: false,
          }),
        ),
        HasErrors: Type.Optional(
          Type.Boolean({
            description: 'A boolean to indicate if a credit note has an validation errors',
            examples: ['false'],
            default: false,
          }),
        ),
        ValidationErrors: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of validation error messages from the API',
          }),
        ),
        Warnings: Type.Optional(
          Type.Array(ValidationErrorSchema, {
            description: 'Displays array of warning messages from the API',
          }),
        ),
        InvoiceAddresses: Type.Optional(
          Type.Array(InvoiceAddressSchema, {
            description: 'An array of addresses used to auto calculate sales tax',
          }),
        ),
      },
      { externalDocs: { url: 'http://developer.xero.com/documentation/api/credit-notes/' } },
    ),
  },
  'CreditNoteSchema',
  { ref: 'CreditNote' },
)

export type CreditNote = Static<typeof CreditNoteSchema>

export const BatchPaymentsSchema = Type.Object(
  { BatchPayments: Type.Optional(Type.Array(BatchPaymentSchema)) },
  { ref: 'BatchPayments' },
)

export type BatchPayments = Static<typeof BatchPaymentsSchema>

export const BatchPaymentDeleteSchema = Type.Object(
  {
    BatchPaymentID: Type.String({
      format: 'uuid',
      description: 'The Xero generated unique identifier for the bank transaction (read-only)',
    }),
    Status: Type.Optional(
      Type.String({ description: 'The status of the batch payment.', default: 'DELETED' }),
    ),
  },
  {
    ref: 'BatchPaymentDelete',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  },
)

export type BatchPaymentDelete = Static<typeof BatchPaymentDeleteSchema>

export const BatchPaymentDeleteByUrlParamSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.String({ description: 'The status of the batch payment.', default: 'DELETED' }),
    ),
  },
  {
    ref: 'BatchPaymentDeleteByUrlParam',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/accounting/batchpayments' },
  },
)

export type BatchPaymentDeleteByUrlParam = Static<typeof BatchPaymentDeleteByUrlParamSchema>

export const BrandingThemesSchema = Type.Object(
  { BrandingThemes: Type.Optional(Type.Array(BrandingThemeSchema)) },
  { ref: 'BrandingThemes' },
)

export type BrandingThemes = Static<typeof BrandingThemesSchema>

export const PaymentServiceSchema = Type.Object(
  {
    PaymentServiceID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier' }),
    ),
    PaymentServiceName: Type.Optional(Type.String({ description: 'Name of payment service' })),
    PaymentServiceUrl: Type.Optional(Type.String({ description: 'The custom payment URL' })),
    PayNowText: Type.Optional(
      Type.String({
        description:
          'The text displayed on the Pay Now button in Xero Online Invoicing. If this is not set it will default to Pay by credit card',
      }),
    ),
    PaymentServiceType: Type.Optional(
      Type.String({
        description: 'This will always be CUSTOM for payment services created via the API.',
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'PaymentService',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/branding-themes/' },
  },
)

export type PaymentService = Static<typeof PaymentServiceSchema>

export const PaymentServicesSchema = Type.Object(
  { PaymentServices: Type.Optional(Type.Array(PaymentServiceSchema)) },
  { ref: 'PaymentServices' },
)

export type PaymentServices = Static<typeof PaymentServicesSchema>

export const ContactsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Contacts: Type.Optional(Type.Array(ContactSchema)),
  },
  { ref: 'Contacts' },
)

export type Contacts = Static<typeof ContactsSchema>

export const BudgetBalanceSchema = Type.Object(
  {
    Period: Type.Optional(
      Type.String({ description: 'Period the amount applies to (e.g. “2019-08”)' }),
    ),
    Amount: Type.Optional(Type.Number({ description: 'LineItem Quantity' })),
  },
  { ref: 'BudgetBalance' },
)

export type BudgetBalance = Static<typeof BudgetBalanceSchema>

export const BudgetLineSchema = Type.Object(
  {
    AccountID: Type.Optional(Type.String({ format: 'uuid', description: 'See Accounts' })),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [90] })),
    BudgetBalances: Type.Optional(Type.Array(BudgetBalanceSchema)),
  },
  {
    ref: 'BudgetLine',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' },
  },
)

export type BudgetLine = Static<typeof BudgetLineSchema>

export const TrackingOptionSchema = Type.Object(
  {
    TrackingOptionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('DELETED')], {
        description: 'The status of a tracking option',
      }),
    ),
    TrackingCategoryID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Filter by a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
  },
  {
    ref: 'TrackingOption',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  },
)

export type TrackingOption = Static<typeof TrackingOptionSchema>

export const TrackingCategorySchema = Type.Object(
  {
    TrackingCategoryID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking category e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    TrackingOptionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The name of the tracking category e.g. Department, Region (max length = 100)',
      }),
    ),
    Option: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The option name of the tracking option e.g. East, West (max length = 100)',
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('ARCHIVED'), Type.Literal('DELETED')], {
        description: 'The status of a tracking category',
      }),
    ),
    Options: Type.Optional(
      Type.Array(TrackingOptionSchema, { description: 'See Tracking Options' }),
    ),
  },
  {
    ref: 'TrackingCategory',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tracking-categories/' },
  },
)

export type TrackingCategory = Static<typeof TrackingCategorySchema>

export const BudgetSchema = Type.Object(
  {
    BudgetID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
    CreatedIn: Type.Optional(
      Type.Union([Type.Literal('XERO_ANALYTICS'), Type.Literal('BUDGETS_MANAGER')], {
        description: 'The tool used to create the budget',
      }),
    ),
    Type: Type.Optional(
      Type.Union([Type.Literal('OVERALL'), Type.Literal('TRACKING')], {
        description: 'Type of Budget. OVERALL or TRACKING',
      }),
    ),
    Description: Type.Optional(
      Type.String({ maxLength: 255, description: 'The Budget description' }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'UTC timestamp of last update to budget',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    BudgetLines: Type.Optional(Type.Array(BudgetLineSchema)),
    Tracking: Type.Optional(Type.Array(TrackingCategorySchema)),
  },
  { ref: 'Budget', externalDocs: { url: 'http://developer.xero.com/documentation/api/budgets/' } },
)

export type Budget = Static<typeof BudgetSchema>

export const BudgetsSchema = Type.Object(
  { Budgets: Type.Optional(Type.Array(BudgetSchema)) },
  { ref: 'Budgets' },
)

export type Budgets = Static<typeof BudgetsSchema>

export const CISSettingSchema = Type.Object(
  {
    CISEnabled: Type.Optional(
      Type.Boolean({ description: 'Boolean that describes if the contact is a CIS Subcontractor' }),
    ),
    Rate: Type.Optional(
      Type.Number({
        description:
          'CIS Deduction rate for the contact if he is a subcontractor. If the contact is not CISEnabled, then the rate is not returned',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'CISSetting',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/contacts/' },
  },
)

export type CISSetting = Static<typeof CISSettingSchema>

export const CISSettingsSchema = Type.Object(
  { CISSettings: Type.Optional(Type.Array(CISSettingSchema)) },
  { ref: 'CISSettings' },
)

export type CISSettings = Static<typeof CISSettingsSchema>

export const CISOrgSettingSchema = Type.Object(
  {
    CISContractorEnabled: Type.Optional(
      Type.Boolean({
        description:
          'true or false - Boolean that describes if the organisation is a CIS Contractor',
      }),
    ),
    CISSubContractorEnabled: Type.Optional(
      Type.Boolean({
        description:
          'true or false - Boolean that describes if the organisation is a CIS SubContractor',
      }),
    ),
    Rate: Type.Optional(
      Type.Number({ description: 'CIS Deduction rate for the organisation', readOnly: true }),
    ),
  },
  {
    ref: 'CISOrgSetting',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/organisation' },
  },
)

export type CISOrgSetting = Static<typeof CISOrgSettingSchema>

export const CISOrgSettingsSchema = Type.Object(
  { CISSettings: Type.Optional(Type.Array(CISOrgSettingSchema)) },
  { ref: 'CISOrgSettings' },
)

export type CISOrgSettings = Static<typeof CISOrgSettingsSchema>

export const ContactGroupsSchema = Type.Object(
  { ContactGroups: Type.Optional(Type.Array(ContactGroupSchema)) },
  { ref: 'ContactGroups' },
)

export type ContactGroups = Static<typeof ContactGroupsSchema>

export const RequestEmptySchema = Type.Object(
  {
    Status: Type.Optional(
      Type.String({ description: 'Need at least one field to create an empty JSON payload' }),
    ),
  },
  {
    ref: 'RequestEmpty',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice/' },
  },
)

export type RequestEmpty = Static<typeof RequestEmptySchema>

export const CreditNotesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    CreditNotes: Type.Optional(Type.Array(CreditNoteSchema)),
  },
  { ref: 'CreditNotes' },
)

export type CreditNotes = Static<typeof CreditNotesSchema>

export const AllocationsSchema = Type.Object(
  { Allocations: Type.Optional(Type.Array(AllocationSchema)) },
  { ref: 'Allocations' },
)

export type Allocations = Static<typeof AllocationsSchema>

export const CurrencySchema = Type.Object(
  {
    Code: Type.Optional(CurrencyCodeSchema),
    Description: Type.Optional(Type.String({ description: 'Name of Currency' })),
  },
  {
    ref: 'Currency',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/currencies/' },
  },
)

export type Currency = Static<typeof CurrencySchema>

export const CurrenciesSchema = Type.Object(
  { Currencies: Type.Optional(Type.Array(CurrencySchema)) },
  { ref: 'Currencies' },
)

export type Currencies = Static<typeof CurrenciesSchema>

export const ExternalLinkSchema = Type.Object(
  {
    LinkType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Facebook'),
          Type.Literal('GooglePlus'),
          Type.Literal('LinkedIn'),
          Type.Literal('Twitter'),
          Type.Literal('Website'),
        ],
        { description: 'See External link types' },
      ),
    ),
    Url: Type.Optional(
      Type.String({ description: 'URL for service e.g. http://twitter.com/xeroapi' }),
    ),
    Description: Type.Optional(Type.String()),
  },
  {
    ref: 'ExternalLink',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  },
)

export type ExternalLink = Static<typeof ExternalLinkSchema>

export const EmployeeSchema = Type.Object(
  {
    EmployeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for an employee e.g. 297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE'),
          Type.Literal('ARCHIVED'),
          Type.Literal('GDPRREQUEST'),
          Type.Literal('DELETED'),
        ],
        { description: 'Current status of an employee – see contact status types' },
      ),
    ),
    FirstName: Type.Optional(
      Type.String({ maxLength: 255, description: 'First name of an employee (max length = 255)' }),
    ),
    LastName: Type.Optional(
      Type.String({ maxLength: 255, description: 'Last name of an employee (max length = 255)' }),
    ),
    ExternalLink: Type.Optional(ExternalLinkSchema),
    UpdatedDateUTC: Type.Optional(
      Type.String({ examples: ['/Date(1573755038314)/'], readOnly: true }),
    ),
    StatusAttributeString: Type.Optional(
      Type.String({ description: 'A string to indicate if a invoice status', examples: ['ERROR'] }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'Employee',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/employees/' },
  },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeesSchema = Type.Object(
  { Employees: Type.Optional(Type.Array(EmployeeSchema)) },
  { ref: 'Employees' },
)

export type Employees = Static<typeof EmployeesSchema>

export const UserSchema = Type.Object(
  {
    UserID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
    EmailAddress: Type.Optional(Type.String({ description: 'Email address of user' })),
    FirstName: Type.Optional(Type.String({ description: 'First name of user' })),
    LastName: Type.Optional(Type.String({ description: 'Last name of user' })),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Timestamp of last change to user',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    IsSubscriber: Type.Optional(
      Type.Boolean({ description: 'Boolean to indicate if user is the subscriber' }),
    ),
    OrganisationRole: Type.Optional(
      Type.Union(
        [
          Type.Literal('READONLY'),
          Type.Literal('INVOICEONLY'),
          Type.Literal('STANDARD'),
          Type.Literal('FINANCIALADVISER'),
          Type.Literal('MANAGEDCLIENT'),
          Type.Literal('CASHBOOKCLIENT'),
          Type.Literal('UNKNOWN'),
          Type.Literal('REMOVED'),
        ],
        {
          description:
            'User role that defines permissions in Xero and via API (READONLY, INVOICEONLY, STANDARD, FINANCIALADVISER, etc)',
        },
      ),
    ),
  },
  { ref: 'User', externalDocs: { url: 'http://developer.xero.com/documentation/api/users/' } },
)

export type User = Static<typeof UserSchema>

export const ReceiptSchema = Type.Object(
  {
    Date: Type.Optional(Type.String({ description: 'Date of receipt – YYYY-MM-DD' })),
    Contact: Type.Optional(ContactSchema),
    LineItems: Type.Optional(Type.Array(LineItemSchema)),
    User: Type.Optional(UserSchema),
    Reference: Type.Optional(Type.String({ description: 'Additional reference number' })),
    LineAmountTypes: Type.Optional(LineAmountTypesSchema),
    SubTotal: Type.Optional(Type.Number({ description: 'Total of receipt excluding taxes' })),
    TotalTax: Type.Optional(Type.Number({ description: 'Total tax on receipt' })),
    Total: Type.Optional(
      Type.Number({ description: 'Total of receipt tax inclusive (i.e. SubTotal + TotalTax)' }),
    ),
    ReceiptID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero generated unique identifier for receipt' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRAFT'),
          Type.Literal('SUBMITTED'),
          Type.Literal('AUTHORISED'),
          Type.Literal('DECLINED'),
          Type.Literal('VOIDED'),
        ],
        { description: 'Current status of receipt – see status types' },
      ),
    ),
    ReceiptNumber: Type.Optional(
      Type.String({
        description: 'Xero generated sequence number for receipt in current claim for a given user',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'boolean to indicate if a receipt has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    Url: Type.Optional(
      Type.String({
        description: 'URL link to a source document – shown as “Go to [appName]” in the Xero app',
        readOnly: true,
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  {
    ref: 'Receipt',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/receipts/' },
  },
)

export type Receipt = Static<typeof ReceiptSchema>

export const ExpenseClaimSchema = Type.Object(
  {
    ExpenseClaimID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for an expense claim',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUBMITTED'),
          Type.Literal('AUTHORISED'),
          Type.Literal('PAID'),
          Type.Literal('VOIDED'),
          Type.Literal('DELETED'),
        ],
        { description: 'Current status of an expense claim – see status types' },
      ),
    ),
    Payments: Type.Optional(Type.Array(PaymentSchema, { description: 'See Payments' })),
    User: Type.Optional(UserSchema),
    Receipts: Type.Optional(Type.Array(ReceiptSchema)),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Total: Type.Optional(
      Type.Number({ description: 'The total of an expense claim being paid', readOnly: true }),
    ),
    AmountDue: Type.Optional(
      Type.Number({
        description: 'The amount due to be paid for an expense claim',
        readOnly: true,
      }),
    ),
    AmountPaid: Type.Optional(
      Type.Number({ description: 'The amount still to pay for an expense claim', readOnly: true }),
    ),
    PaymentDueDate: Type.Optional(
      Type.String({
        description: 'The date when the expense claim is due to be paid YYYY-MM-DD',
        readOnly: true,
      }),
    ),
    ReportingDate: Type.Optional(
      Type.String({
        description: 'The date the expense claim will be reported in Xero YYYY-MM-DD',
        readOnly: true,
      }),
    ),
    ReceiptID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for the Receipt e.g. e59a2c7f-1306-4078-a0f3-73537afcbba9',
      }),
    ),
  },
  {
    ref: 'ExpenseClaim',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/expense-claims/' },
  },
)

export type ExpenseClaim = Static<typeof ExpenseClaimSchema>

export const ExpenseClaimsSchema = Type.Object(
  { ExpenseClaims: Type.Optional(Type.Array(ExpenseClaimSchema)) },
  { ref: 'ExpenseClaims' },
)

export type ExpenseClaims = Static<typeof ExpenseClaimsSchema>

export const HistoryRecordSchema = Type.Object(
  {
    Details: Type.Optional(Type.String({ description: 'details' })),
    Changes: Type.Optional(Type.String({ description: 'Name of branding theme' })),
    User: Type.Optional(Type.String({ description: 'has a value of 0' })),
    DateUTC: Type.Optional(
      Type.String({
        description: 'UTC timestamp of creation date of branding theme',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'HistoryRecord',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/history-and-notes' },
  },
)

export type HistoryRecord = Static<typeof HistoryRecordSchema>

export const HistoryRecordsSchema = Type.Object(
  { HistoryRecords: Type.Optional(Type.Array(HistoryRecordSchema)) },
  { ref: 'HistoryRecords' },
)

export type HistoryRecords = Static<typeof HistoryRecordsSchema>

export const InvoicesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Invoices: Type.Optional(Type.Array(InvoiceSchema)),
  },
  { ref: 'Invoices' },
)

export type Invoices = Static<typeof InvoicesSchema>

export const OnlineInvoiceSchema = Type.Object(
  { OnlineInvoiceUrl: Type.Optional(Type.String({ description: 'the URL to an online invoice' })) },
  {
    ref: 'OnlineInvoice',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/invoices/' },
  },
)

export type OnlineInvoice = Static<typeof OnlineInvoiceSchema>

export const OnlineInvoicesSchema = Type.Object(
  { OnlineInvoices: Type.Optional(Type.Array(OnlineInvoiceSchema)) },
  { ref: 'OnlineInvoices' },
)

export type OnlineInvoices = Static<typeof OnlineInvoicesSchema>

export const InvoiceReminderSchema = Type.Object(
  { Enabled: Type.Optional(Type.Boolean({ description: 'setting for on or off' })) },
  {
    ref: 'InvoiceReminder',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/invoice-reminders/' },
  },
)

export type InvoiceReminder = Static<typeof InvoiceReminderSchema>

export const InvoiceRemindersSchema = Type.Object(
  { InvoiceReminders: Type.Optional(Type.Array(InvoiceReminderSchema)) },
  { ref: 'InvoiceReminders' },
)

export type InvoiceReminders = Static<typeof InvoiceRemindersSchema>

export const PurchaseSchema = Type.Object(
  {
    UnitPrice: Type.Optional(
      Type.Number({
        description:
          'Unit Price of the item. By default UnitPrice is rounded to two decimal places. You can use 4 decimal places by adding the unitdp=4 querystring parameter to your request.',
      }),
    ),
    AccountCode: Type.Optional(
      Type.String({
        description:
          'Default account code to be used for purchased/sale. Not applicable to the purchase details of tracked items',
      }),
    ),
    COGSAccountCode: Type.Optional(
      Type.String({
        description:
          'Cost of goods sold account. Only applicable to the purchase details of tracked items.',
      }),
    ),
    TaxType: Type.Optional(Type.String({ description: 'The tax type from TaxRates' })),
  },
  { ref: 'Purchase', externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } },
)

export type Purchase = Static<typeof PurchaseSchema>

export const ItemSchema = Type.Object(
  {
    Code: Type.String({ maxLength: 30, description: 'User defined item code (max length = 30)' }),
    InventoryAssetAccountCode: Type.Optional(
      Type.String({
        description:
          'The inventory asset account for the item. The account must be of type INVENTORY. The  COGSAccountCode in PurchaseDetails is also required to create a tracked item',
      }),
    ),
    Name: Type.Optional(
      Type.String({ maxLength: 50, description: 'The name of the item (max length = 50)' }),
    ),
    IsSold: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value, defaults to true. When IsSold is true the item will be available on sales transactions in the Xero UI. If IsSold is updated to false then Description and SalesDetails values will be nulled.',
      }),
    ),
    IsPurchased: Type.Optional(
      Type.Boolean({
        description:
          'Boolean value, defaults to true. When IsPurchased is true the item is available for purchase transactions in the Xero UI. If IsPurchased is updated to false then PurchaseDescription and PurchaseDetails values will be nulled.',
      }),
    ),
    Description: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The sales description of the item (max length = 4000)',
      }),
    ),
    PurchaseDescription: Type.Optional(
      Type.String({
        maxLength: 4000,
        description: 'The purchase description of the item (max length = 4000)',
      }),
    ),
    PurchaseDetails: Type.Optional(PurchaseSchema),
    SalesDetails: Type.Optional(PurchaseSchema),
    IsTrackedAsInventory: Type.Optional(
      Type.Boolean({
        description:
          'True for items that are tracked as inventory. An item will be tracked as inventory if the InventoryAssetAccountCode and COGSAccountCode are set.',
      }),
    ),
    TotalCostPool: Type.Optional(
      Type.Number({
        description: 'The value of the item on hand. Calculated using average cost accounting.',
      }),
    ),
    QuantityOnHand: Type.Optional(
      Type.Number({
        description:
          'The quantity of the item on hand. This will be 0 if `QuantityOnBackOrder` is greater than 0.',
      }),
    ),
    QuantityAvailable: Type.Optional(
      Type.Number({
        description:
          'The quantity of the item available. This is equal to `QuantityOnHand` - `QuantityOnBackOrder`. This value will be negative if `QuantityOnBackOrder` is greater than 0.',
        readOnly: true,
      }),
    ),
    QuantityOnBackOrder: Type.Optional(
      Type.Number({
        description:
          'The quantity of the item on backorder. This will be 0 if `QuantityOnHand` is greater than 0.',
        readOnly: true,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date in UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    ItemID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for an Item' }),
    ),
    StatusAttributeString: Type.Optional(Type.String({ description: 'Status of object' })),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'Item', externalDocs: { url: 'http://developer.xero.com/documentation/api/items/' } },
)

export type Item = Static<typeof ItemSchema>

export const ItemsSchema = Type.Object(
  { Items: Type.Optional(Type.Array(ItemSchema)) },
  { ref: 'Items' },
)

export type Items = Static<typeof ItemsSchema>

export const JournalLineSchema = Type.Object(
  {
    JournalLineID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for Journal',
        examples: ['7be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
      }),
    ),
    AccountID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'See Accounts',
        examples: ['ceef66a5-a545-413b-9312-78a53caadbc4'],
      }),
    ),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [90] })),
    AccountType: Type.Optional(AccountTypeSchema),
    AccountName: Type.Optional(
      Type.String({ description: 'See AccountCodes', examples: ['Checking Account'] }),
    ),
    Description: Type.Optional(
      Type.String({
        description:
          'The description from the source transaction line item. Only returned if populated.',
        examples: ['My business checking account'],
      }),
    ),
    NetAmount: Type.Optional(
      Type.Number({
        description:
          'Net amount of journal line. This will be a positive value for a debit and negative for a credit',
        examples: [4130.98],
      }),
    ),
    GrossAmount: Type.Optional(
      Type.Number({
        description: 'Gross amount of journal line (NetAmount + TaxAmount).',
        examples: [4130.98],
      }),
    ),
    TaxAmount: Type.Optional(
      Type.Number({ description: 'Total tax on a journal line', examples: [0], readOnly: true }),
    ),
    TaxType: Type.Optional(Type.String({ description: 'The tax type from taxRates' })),
    TaxName: Type.Optional(Type.String({ description: 'see TaxRates', examples: ['Tax Exempt'] })),
    TrackingCategories: Type.Optional(
      Type.Array(TrackingCategorySchema, {
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      }),
    ),
  },
  {
    ref: 'JournalLine',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/journals#JournalLines' },
  },
)

export type JournalLine = Static<typeof JournalLineSchema>

export const JournalSchema = Type.Object(
  {
    JournalID: Type.Optional(Type.String({ format: 'uuid', description: 'Xero identifier' })),
    JournalDate: Type.Optional(Type.String({ description: 'Date the journal was posted' })),
    JournalNumber: Type.Optional(Type.Integer({ description: 'Xero generated journal number' })),
    CreatedDateUTC: Type.Optional(
      Type.String({
        description: 'Created date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Reference: Type.Optional(
      Type.String({ description: 'reference field for additional indetifying information' }),
    ),
    SourceID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The identifier for the source transaction (e.g. InvoiceID)',
      }),
    ),
    SourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCREC'),
          Type.Literal('ACCPAY'),
          Type.Literal('ACCRECCREDIT'),
          Type.Literal('ACCPAYCREDIT'),
          Type.Literal('ACCRECPAYMENT'),
          Type.Literal('ACCPAYPAYMENT'),
          Type.Literal('ARCREDITPAYMENT'),
          Type.Literal('APCREDITPAYMENT'),
          Type.Literal('CASHREC'),
          Type.Literal('CASHPAID'),
          Type.Literal('TRANSFER'),
          Type.Literal('ARPREPAYMENT'),
          Type.Literal('APPREPAYMENT'),
          Type.Literal('AROVERPAYMENT'),
          Type.Literal('APOVERPAYMENT'),
          Type.Literal('EXPCLAIM'),
          Type.Literal('EXPPAYMENT'),
          Type.Literal('MANJOURNAL'),
          Type.Literal('PAYSLIP'),
          Type.Literal('WAGEPAYABLE'),
          Type.Literal('INTEGRATEDPAYROLLPE'),
          Type.Literal('INTEGRATEDPAYROLLPT'),
          Type.Literal('EXTERNALSPENDMONEY'),
          Type.Literal('INTEGRATEDPAYROLLPTPAYMENT'),
          Type.Literal('INTEGRATEDPAYROLLCN'),
        ],
        {
          description: 'The journal source type. The type of transaction that created the journal',
        },
      ),
    ),
    JournalLines: Type.Optional(Type.Array(JournalLineSchema, { description: 'See JournalLines' })),
  },
  {
    ref: 'Journal',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/journals/' },
  },
)

export type Journal = Static<typeof JournalSchema>

export const JournalsSchema = Type.Object(
  {
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Journals: Type.Optional(Type.Array(JournalSchema)),
  },
  { ref: 'Journals' },
)

export type Journals = Static<typeof JournalsSchema>

export const LinkedTransactionSchema = Type.Object(
  {
    SourceTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Filter by the SourceTransactionID. Get all the linked transactions created from a particular ACCPAY invoice',
      }),
    ),
    SourceLineItemID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The line item identifier from the source transaction.',
      }),
    ),
    ContactID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
      }),
    ),
    TargetTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Filter by the TargetTransactionID. Get all the linked transactions  allocated to a particular ACCREC invoice',
      }),
    ),
    TargetLineItemID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The line item identifier from the target transaction. It is possible  to link multiple billable expenses to the same TargetLineItemID.',
      }),
    ),
    LinkedTransactionID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The Xero identifier for an Linked Transaction e.g./LinkedTransactions/297c2dc5-cc47-4afd-8ec8-74990b8761e9',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVED'),
          Type.Literal('DRAFT'),
          Type.Literal('ONDRAFT'),
          Type.Literal('BILLED'),
          Type.Literal('VOIDED'),
        ],
        {
          description:
            'Filter by the combination of ContactID and Status. Get all the linked transactions that have been assigned to a particular customer and have a particular status e.g. GET /LinkedTransactions?ContactID=4bb34b03-3378-4bb2-a0ed-6345abf3224e&Status=APPROVED.',
        },
      ),
    ),
    Type: Type.Optional(
      Type.Literal('BILLABLEEXPENSE', {
        description: 'This will always be BILLABLEEXPENSE. More types may be added in future.',
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'The last modified date in UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    SourceTransactionTypeCode: Type.Optional(
      Type.Union([Type.Literal('ACCPAY'), Type.Literal('SPEND')], {
        description:
          'The Type of the source tranasction. This will be ACCPAY if the linked transaction was created from an invoice and SPEND if it was created from a bank transaction.',
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  {
    ref: 'LinkedTransaction',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/linked-transactions/' },
  },
)

export type LinkedTransaction = Static<typeof LinkedTransactionSchema>

export const LinkedTransactionsSchema = Type.Object(
  { LinkedTransactions: Type.Optional(Type.Array(LinkedTransactionSchema)) },
  { ref: 'LinkedTransactions' },
)

export type LinkedTransactions = Static<typeof LinkedTransactionsSchema>

export const ManualJournalLineSchema = Type.Object(
  {
    LineAmount: Type.Optional(
      Type.Number({
        description: 'total for line. Debits are positive, credits are negative value',
        examples: [-2569],
      }),
    ),
    AccountCode: Type.Optional(Type.String({ description: 'See Accounts', examples: [720] })),
    AccountID: Type.Optional(Type.String({ format: 'uuid', description: 'See Accounts' })),
    Description: Type.Optional(
      Type.String({
        description: 'Description for journal line',
        examples: ['Coded incorrectly Office Equipment should be Computer Equipment'],
      }),
    ),
    TaxType: Type.Optional(Type.String({ description: 'The tax type from TaxRates' })),
    Tracking: Type.Optional(
      Type.Array(TrackingCategorySchema, {
        description:
          'Optional Tracking Category – see Tracking. Any JournalLine can have a maximum of 2 <TrackingCategory> elements.',
      }),
    ),
    TaxAmount: Type.Optional(
      Type.Number({
        description: 'The calculated tax amount based on the TaxType and LineAmount',
        examples: [0],
      }),
    ),
    IsBlank: Type.Optional(Type.Boolean({ description: 'is the line blank', examples: [false] })),
  },
  {
    ref: 'ManualJournalLine',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
  },
)

export type ManualJournalLine = Static<typeof ManualJournalLineSchema>

export const ManualJournalSchema = Type.Object(
  {
    Narration: Type.String({ description: 'Description of journal being posted' }),
    JournalLines: Type.Optional(
      Type.Array(ManualJournalLineSchema, { description: 'See JournalLines' }),
    ),
    Date: Type.Optional(Type.String({ description: 'Date journal was posted – YYYY-MM-DD' })),
    LineAmountTypes: Type.Optional(LineAmountTypesSchema),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRAFT'),
          Type.Literal('POSTED'),
          Type.Literal('DELETED'),
          Type.Literal('VOIDED'),
          Type.Literal('ARCHIVED'),
        ],
        { description: 'See Manual Journal Status Codes' },
      ),
    ),
    Url: Type.Optional(
      Type.String({
        description: 'Url link to a source document – shown as “Go to [appName]” in the Xero app',
      }),
    ),
    ShowOnCashBasisReports: Type.Optional(
      Type.Boolean({ description: 'Boolean – default is true if not specified' }),
    ),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate if a manual journal has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    ManualJournalID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for a Manual Journal' }),
    ),
    StatusAttributeString: Type.Optional(
      Type.String({ description: 'A string to indicate if a invoice status', examples: ['ERROR'] }),
    ),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  {
    ref: 'ManualJournal',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/manual-journals/' },
  },
)

export type ManualJournal = Static<typeof ManualJournalSchema>

export const ManualJournalsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    ManualJournals: Type.Optional(Type.Array(ManualJournalSchema)),
  },
  { ref: 'ManualJournals' },
)

export type ManualJournals = Static<typeof ManualJournalsSchema>

export const ActionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.String({
        description: 'Name of the actions for this organisation',
        examples: ['UseMulticurrency'],
      }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('ALLOWED'), Type.Literal('NOT-ALLOWED')], {
        description: 'Status of the action for this organisation',
      }),
    ),
  },
  {
    ref: 'Action',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  },
)

export type Action = Static<typeof ActionSchema>

export const ActionsSchema = Type.Object(
  { Actions: Type.Optional(Type.Array(ActionSchema)) },
  { ref: 'Actions' },
)

export type Actions = Static<typeof ActionsSchema>

export const CountryCodeSchema = Type.Union(
  [
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AF'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AM'),
    Type.Literal('AN'),
    Type.Literal('AO'),
    Type.Literal('AQ'),
    Type.Literal('AR'),
    Type.Literal('AS'),
    Type.Literal('AT'),
    Type.Literal('AU'),
    Type.Literal('AW'),
    Type.Literal('AZ'),
    Type.Literal('BA'),
    Type.Literal('BB'),
    Type.Literal('BD'),
    Type.Literal('BE'),
    Type.Literal('BF'),
    Type.Literal('BG'),
    Type.Literal('BH'),
    Type.Literal('BI'),
    Type.Literal('BJ'),
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
    Type.Literal('BW'),
    Type.Literal('BY'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CC'),
    Type.Literal('CD'),
    Type.Literal('CF'),
    Type.Literal('CG'),
    Type.Literal('CH'),
    Type.Literal('CI'),
    Type.Literal('CK'),
    Type.Literal('CL'),
    Type.Literal('CM'),
    Type.Literal('CN'),
    Type.Literal('CO'),
    Type.Literal('CR'),
    Type.Literal('CU'),
    Type.Literal('CV'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DJ'),
    Type.Literal('DK'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EC'),
    Type.Literal('EE'),
    Type.Literal('EG'),
    Type.Literal('EH'),
    Type.Literal('ER'),
    Type.Literal('ES'),
    Type.Literal('ET'),
    Type.Literal('FI'),
    Type.Literal('FJ'),
    Type.Literal('FK'),
    Type.Literal('FM'),
    Type.Literal('FO'),
    Type.Literal('FR'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GD'),
    Type.Literal('GE'),
    Type.Literal('GG'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('GN'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GT'),
    Type.Literal('GU'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IR'),
    Type.Literal('IS'),
    Type.Literal('IT'),
    Type.Literal('JE'),
    Type.Literal('JM'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KM'),
    Type.Literal('KN'),
    Type.Literal('KP'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KY'),
    Type.Literal('KZ'),
    Type.Literal('LA'),
    Type.Literal('LB'),
    Type.Literal('LC'),
    Type.Literal('LI'),
    Type.Literal('LK'),
    Type.Literal('LR'),
    Type.Literal('LS'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('LV'),
    Type.Literal('LY'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MF'),
    Type.Literal('MG'),
    Type.Literal('MH'),
    Type.Literal('MK'),
    Type.Literal('ML'),
    Type.Literal('MM'),
    Type.Literal('MN'),
    Type.Literal('MO'),
    Type.Literal('MP'),
    Type.Literal('MR'),
    Type.Literal('MS'),
    Type.Literal('MT'),
    Type.Literal('MU'),
    Type.Literal('MV'),
    Type.Literal('MW'),
    Type.Literal('MX'),
    Type.Literal('MY'),
    Type.Literal('MZ'),
    Type.Literal('NA'),
    Type.Literal('NC'),
    Type.Literal('NE'),
    Type.Literal('NG'),
    Type.Literal('NI'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NU'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PA'),
    Type.Literal('PE'),
    Type.Literal('PF'),
    Type.Literal('PG'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PL'),
    Type.Literal('PM'),
    Type.Literal('PN'),
    Type.Literal('PR'),
    Type.Literal('PS'),
    Type.Literal('PT'),
    Type.Literal('PW'),
    Type.Literal('PY'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RS'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SH'),
    Type.Literal('SI'),
    Type.Literal('SJ'),
    Type.Literal('SK'),
    Type.Literal('SL'),
    Type.Literal('SM'),
    Type.Literal('SN'),
    Type.Literal('SO'),
    Type.Literal('SR'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
    Type.Literal('SZ'),
    Type.Literal('TC'),
    Type.Literal('TD'),
    Type.Literal('TG'),
    Type.Literal('TH'),
    Type.Literal('TJ'),
    Type.Literal('TK'),
    Type.Literal('TL'),
    Type.Literal('TM'),
    Type.Literal('TN'),
    Type.Literal('TO'),
    Type.Literal('TR'),
    Type.Literal('TT'),
    Type.Literal('TV'),
    Type.Literal('TW'),
    Type.Literal('TZ'),
    Type.Literal('UA'),
    Type.Literal('UG'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VE'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WF'),
    Type.Literal('WS'),
    Type.Literal('XK'),
    Type.Literal('YE'),
    Type.Literal('YT'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'CountryCode' },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const TimeZoneSchema = Type.Union(
  [
    Type.Literal('AFGHANISTANSTANDARDTIME'),
    Type.Literal('ALASKANSTANDARDTIME'),
    Type.Literal('ALEUTIANSTANDARDTIME'),
    Type.Literal('ALTAISTANDARDTIME'),
    Type.Literal('ARABIANSTANDARDTIME'),
    Type.Literal('ARABICSTANDARDTIME'),
    Type.Literal('ARABSTANDARDTIME'),
    Type.Literal('ARGENTINASTANDARDTIME'),
    Type.Literal('ASTRAKHANSTANDARDTIME'),
    Type.Literal('ATLANTICSTANDARDTIME'),
    Type.Literal('AUSCENTRALSTANDARDTIME'),
    Type.Literal('AUSCENTRALWSTANDARDTIME'),
    Type.Literal('AUSEASTERNSTANDARDTIME'),
    Type.Literal('AZERBAIJANSTANDARDTIME'),
    Type.Literal('AZORESSTANDARDTIME'),
    Type.Literal('BAHIASTANDARDTIME'),
    Type.Literal('BANGLADESHSTANDARDTIME'),
    Type.Literal('BELARUSSTANDARDTIME'),
    Type.Literal('BOUGAINVILLESTANDARDTIME'),
    Type.Literal('CANADACENTRALSTANDARDTIME'),
    Type.Literal('CAPEVERDESTANDARDTIME'),
    Type.Literal('CAUCASUSSTANDARDTIME'),
    Type.Literal('CENAUSTRALIASTANDARDTIME'),
    Type.Literal('CENTRALAMERICASTANDARDTIME'),
    Type.Literal('CENTRALASIASTANDARDTIME'),
    Type.Literal('CENTRALBRAZILIANSTANDARDTIME'),
    Type.Literal('CENTRALEUROPEANSTANDARDTIME'),
    Type.Literal('CENTRALEUROPESTANDARDTIME'),
    Type.Literal('CENTRALPACIFICSTANDARDTIME'),
    Type.Literal('CENTRALSTANDARDTIME'),
    Type.Literal('CENTRALSTANDARDTIME(MEXICO)'),
    Type.Literal('CHATHAMISLANDSSTANDARDTIME'),
    Type.Literal('CHINASTANDARDTIME'),
    Type.Literal('CUBASTANDARDTIME'),
    Type.Literal('DATELINESTANDARDTIME'),
    Type.Literal('EAFRICASTANDARDTIME'),
    Type.Literal('EASTERISLANDSTANDARDTIME'),
    Type.Literal('EASTERNSTANDARDTIME'),
    Type.Literal('EASTERNSTANDARDTIME(MEXICO)'),
    Type.Literal('EAUSTRALIASTANDARDTIME'),
    Type.Literal('EEUROPESTANDARDTIME'),
    Type.Literal('EGYPTSTANDARDTIME'),
    Type.Literal('EKATERINBURGSTANDARDTIME'),
    Type.Literal('ESOUTHAMERICASTANDARDTIME'),
    Type.Literal('FIJISTANDARDTIME'),
    Type.Literal('FLESTANDARDTIME'),
    Type.Literal('GEORGIANSTANDARDTIME'),
    Type.Literal('GMTSTANDARDTIME'),
    Type.Literal('GREENLANDSTANDARDTIME'),
    Type.Literal('GREENWICHSTANDARDTIME'),
    Type.Literal('GTBSTANDARDTIME'),
    Type.Literal('HAITISTANDARDTIME'),
    Type.Literal('HAWAIIANSTANDARDTIME'),
    Type.Literal('INDIASTANDARDTIME'),
    Type.Literal('IRANSTANDARDTIME'),
    Type.Literal('ISRAELSTANDARDTIME'),
    Type.Literal('JORDANSTANDARDTIME'),
    Type.Literal('KALININGRADSTANDARDTIME'),
    Type.Literal('KAMCHATKASTANDARDTIME'),
    Type.Literal('KOREASTANDARDTIME'),
    Type.Literal('LIBYASTANDARDTIME'),
    Type.Literal('LINEISLANDSSTANDARDTIME'),
    Type.Literal('LORDHOWESTANDARDTIME'),
    Type.Literal('MAGADANSTANDARDTIME'),
    Type.Literal('MAGALLANESSTANDARDTIME'),
    Type.Literal('MARQUESASSTANDARDTIME'),
    Type.Literal('MAURITIUSSTANDARDTIME'),
    Type.Literal('MIDATLANTICSTANDARDTIME'),
    Type.Literal('MIDDLEEASTSTANDARDTIME'),
    Type.Literal('MONTEVIDEOSTANDARDTIME'),
    Type.Literal('MOROCCOSTANDARDTIME'),
    Type.Literal('MOUNTAINSTANDARDTIME'),
    Type.Literal('MOUNTAINSTANDARDTIME(MEXICO)'),
    Type.Literal('MYANMARSTANDARDTIME'),
    Type.Literal('NAMIBIASTANDARDTIME'),
    Type.Literal('NCENTRALASIASTANDARDTIME'),
    Type.Literal('NEPALSTANDARDTIME'),
    Type.Literal('NEWFOUNDLANDSTANDARDTIME'),
    Type.Literal('NEWZEALANDSTANDARDTIME'),
    Type.Literal('NORFOLKSTANDARDTIME'),
    Type.Literal('NORTHASIAEASTSTANDARDTIME'),
    Type.Literal('NORTHASIASTANDARDTIME'),
    Type.Literal('NORTHKOREASTANDARDTIME'),
    Type.Literal('OMSKSTANDARDTIME'),
    Type.Literal('PACIFICSASTANDARDTIME'),
    Type.Literal('PACIFICSTANDARDTIME'),
    Type.Literal('PACIFICSTANDARDTIME(MEXICO)'),
    Type.Literal('PAKISTANSTANDARDTIME'),
    Type.Literal('PARAGUAYSTANDARDTIME'),
    Type.Literal('QYZYLORDASTANDARDTIME'),
    Type.Literal('ROMANCESTANDARDTIME'),
    Type.Literal('RUSSIANSTANDARDTIME'),
    Type.Literal('RUSSIATIMEZONE10'),
    Type.Literal('RUSSIATIMEZONE11'),
    Type.Literal('RUSSIATIMEZONE3'),
    Type.Literal('SAEASTERNSTANDARDTIME'),
    Type.Literal('SAINTPIERRESTANDARDTIME'),
    Type.Literal('SAKHALINSTANDARDTIME'),
    Type.Literal('SAMOASTANDARDTIME'),
    Type.Literal('SAOTOMESTANDARDTIME'),
    Type.Literal('SAPACIFICSTANDARDTIME'),
    Type.Literal('SARATOVSTANDARDTIME'),
    Type.Literal('SAWESTERNSTANDARDTIME'),
    Type.Literal('SEASIASTANDARDTIME'),
    Type.Literal('SINGAPORESTANDARDTIME'),
    Type.Literal('SOUTHAFRICASTANDARDTIME'),
    Type.Literal('SOUTHSUDANSTANDARDTIME'),
    Type.Literal('SRILANKASTANDARDTIME'),
    Type.Literal('SUDANSTANDARDTIME'),
    Type.Literal('SYRIASTANDARDTIME'),
    Type.Literal('TAIPEISTANDARDTIME'),
    Type.Literal('TASMANIASTANDARDTIME'),
    Type.Literal('TOCANTINSSTANDARDTIME'),
    Type.Literal('TOKYOSTANDARDTIME'),
    Type.Literal('TOMSKSTANDARDTIME'),
    Type.Literal('TONGASTANDARDTIME'),
    Type.Literal('TRANSBAIKALSTANDARDTIME'),
    Type.Literal('TURKEYSTANDARDTIME'),
    Type.Literal('TURKSANDCAICOSSTANDARDTIME'),
    Type.Literal('ULAANBAATARSTANDARDTIME'),
    Type.Literal('USEASTERNSTANDARDTIME'),
    Type.Literal('USMOUNTAINSTANDARDTIME'),
    Type.Literal('UTC'),
    Type.Literal('UTC+12'),
    Type.Literal('UTC+13'),
    Type.Literal('UTC02'),
    Type.Literal('UTC08'),
    Type.Literal('UTC09'),
    Type.Literal('UTC11'),
    Type.Literal('VENEZUELASTANDARDTIME'),
    Type.Literal('VLADIVOSTOKSTANDARDTIME'),
    Type.Literal('VOLGOGRADSTANDARDTIME'),
    Type.Literal('WAUSTRALIASTANDARDTIME'),
    Type.Literal('WCENTRALAFRICASTANDARDTIME'),
    Type.Literal('WESTASIASTANDARDTIME'),
    Type.Literal('WESTBANKSTANDARDTIME'),
    Type.Literal('WESTPACIFICSTANDARDTIME'),
    Type.Literal('WEUROPESTANDARDTIME'),
    Type.Literal('WMONGOLIASTANDARDTIME'),
    Type.Literal('YAKUTSKSTANDARDTIME'),
    Type.Literal('YUKONSTANDARDTIME'),
  ],
  { ref: 'TimeZone', description: 'Timezone specifications' },
)

export type TimeZone = Static<typeof TimeZoneSchema>

export const OrganisationSchema = Type.Object(
  {
    OrganisationID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique Xero identifier',
        examples: ['8be9db36-3598-4755-ba5c-c2dbc8c4a7a2'],
      }),
    ),
    APIKey: Type.Optional(
      Type.String({ description: 'Display a unique key used for Xero-to-Xero transactions' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Display name of organisation shown in Xero' })),
    LegalName: Type.Optional(Type.String({ description: 'Organisation name shown on Reports' })),
    PaysTax: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if organisation is registered with a local tax authority i.e. true, false',
      }),
    ),
    Version: Type.Optional(
      Type.Union(
        [
          Type.Literal('AU'),
          Type.Literal('NZ'),
          Type.Literal('GLOBAL'),
          Type.Literal('UK'),
          Type.Literal('US'),
          Type.Literal('AUONRAMP'),
          Type.Literal('NZONRAMP'),
          Type.Literal('GLOBALONRAMP'),
          Type.Literal('UKONRAMP'),
          Type.Literal('USONRAMP'),
        ],
        { description: 'See Version Types' },
      ),
    ),
    OrganisationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNTING_PRACTICE'),
          Type.Literal('COMPANY'),
          Type.Literal('CHARITY'),
          Type.Literal('CLUB_OR_SOCIETY'),
          Type.Literal('INDIVIDUAL'),
          Type.Literal('LOOK_THROUGH_COMPANY'),
          Type.Literal('NOT_FOR_PROFIT'),
          Type.Literal('PARTNERSHIP'),
          Type.Literal('S_CORPORATION'),
          Type.Literal('SELF_MANAGED_SUPERANNUATION_FUND'),
          Type.Literal('SOLE_TRADER'),
          Type.Literal('SUPERANNUATION_FUND'),
          Type.Literal('TRUST'),
          Type.Literal('PERSONAL'),
          Type.Literal('SINGLEMEMBERLLC'),
          Type.Literal('CCORPORATIONLLC'),
          Type.Literal('PARTNERSHIPLLC'),
          Type.Literal('SCORPORATIONLLC'),
          Type.Literal('LLC'),
          Type.Literal('NOTLLC'),
          Type.Literal('UNSPECIFIED'),
        ],
        { description: 'Organisation Type' },
      ),
    ),
    BaseCurrency: Type.Optional(CurrencyCodeSchema),
    CountryCode: Type.Optional(CountryCodeSchema),
    IsDemoCompany: Type.Optional(
      Type.Boolean({ description: 'Boolean to describe if organisation is a demo company.' }),
    ),
    OrganisationStatus: Type.Optional(
      Type.String({
        description: 'Will be set to ACTIVE if you can connect to organisation via the Xero API',
      }),
    ),
    RegistrationNumber: Type.Optional(
      Type.String({ description: 'Shows for New Zealand, Australian and UK organisations' }),
    ),
    EmployerIdentificationNumber: Type.Optional(
      Type.String({ description: 'Shown if set. US Only.' }),
    ),
    TaxNumber: Type.Optional(
      Type.String({
        description:
          'Shown if set. Displays in the Xero UI as Tax File Number (AU), GST Number (NZ), VAT Number (UK) and Tax ID Number (US & Global).',
      }),
    ),
    FinancialYearEndDay: Type.Optional(Type.Integer({ description: 'Calendar day e.g. 0-31' })),
    FinancialYearEndMonth: Type.Optional(Type.Integer({ description: 'Calendar Month e.g. 1-12' })),
    SalesTaxBasis: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENTS'),
          Type.Literal('INVOICE'),
          Type.Literal('NONE'),
          Type.Literal('CASH'),
          Type.Literal('ACCRUAL'),
          Type.Literal('FLATRATECASH'),
          Type.Literal('FLATRATEACCRUAL'),
          Type.Literal('ACCRUALS'),
        ],
        { description: 'The accounting basis used for tax returns. See Sales Tax Basis' },
      ),
    ),
    SalesTaxPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('MONTHLY'),
          Type.Literal('QUARTERLY1'),
          Type.Literal('QUARTERLY2'),
          Type.Literal('QUARTERLY3'),
          Type.Literal('ANNUALLY'),
          Type.Literal('ONEMONTHS'),
          Type.Literal('TWOMONTHS'),
          Type.Literal('SIXMONTHS'),
          Type.Literal('1MONTHLY'),
          Type.Literal('2MONTHLY'),
          Type.Literal('3MONTHLY'),
          Type.Literal('6MONTHLY'),
          Type.Literal('QUARTERLY'),
          Type.Literal('YEARLY'),
          Type.Literal('NONE'),
        ],
        { description: 'The frequency with which tax returns are processed. See Sales Tax Period' },
      ),
    ),
    DefaultSalesTax: Type.Optional(
      Type.String({ description: 'The default for LineAmountTypes on sales transactions' }),
    ),
    DefaultPurchasesTax: Type.Optional(
      Type.String({ description: 'The default for LineAmountTypes on purchase transactions' }),
    ),
    PeriodLockDate: Type.Optional(Type.String({ description: 'Shown if set. See lock dates' })),
    EndOfYearLockDate: Type.Optional(Type.String({ description: 'Shown if set. See lock dates' })),
    CreatedDateUTC: Type.Optional(
      Type.String({
        description: 'Timestamp when the organisation was created in Xero',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Timezone: Type.Optional(TimeZoneSchema),
    OrganisationEntityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNTING_PRACTICE'),
          Type.Literal('COMPANY'),
          Type.Literal('CHARITY'),
          Type.Literal('CLUB_OR_SOCIETY'),
          Type.Literal('INDIVIDUAL'),
          Type.Literal('LOOK_THROUGH_COMPANY'),
          Type.Literal('NOT_FOR_PROFIT'),
          Type.Literal('PARTNERSHIP'),
          Type.Literal('S_CORPORATION'),
          Type.Literal('SELF_MANAGED_SUPERANNUATION_FUND'),
          Type.Literal('SOLE_TRADER'),
          Type.Literal('SUPERANNUATION_FUND'),
          Type.Literal('TRUST'),
          Type.Literal('PERSONAL'),
          Type.Literal('SINGLEMEMBERLLC'),
          Type.Literal('CCORPORATIONLLC'),
          Type.Literal('PARTNERSHIPLLC'),
          Type.Literal('SCORPORATIONLLC'),
          Type.Literal('LLC'),
          Type.Literal('NOTLLC'),
          Type.Literal('UNSPECIFIED'),
        ],
        { description: 'Organisation Entity Type' },
      ),
    ),
    ShortCode: Type.Optional(
      Type.String({ description: 'A unique identifier for the organisation. Potential uses.' }),
    ),
    Class: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEMO'),
          Type.Literal('TRIAL'),
          Type.Literal('STARTER'),
          Type.Literal('STANDARD'),
          Type.Literal('PREMIUM'),
          Type.Literal('PREMIUM_20'),
          Type.Literal('PREMIUM_50'),
          Type.Literal('PREMIUM_100'),
          Type.Literal('LEDGER'),
          Type.Literal('GST_CASHBOOK'),
          Type.Literal('NON_GST_CASHBOOK'),
          Type.Literal('ULTIMATE'),
          Type.Literal('LITE'),
          Type.Literal('ULTIMATE_10'),
          Type.Literal('ULTIMATE_20'),
          Type.Literal('ULTIMATE_50'),
          Type.Literal('ULTIMATE_100'),
          Type.Literal('IGNITE'),
          Type.Literal('GROW'),
          Type.Literal('COMPREHENSIVE'),
          Type.Literal('SIMPLE'),
          Type.Literal('BASICLITE'),
          Type.Literal('ULTRA'),
        ],
        {
          description:
            'Organisation Classes describe which plan the Xero organisation is on (e.g. DEMO, TRIAL, PREMIUM)',
        },
      ),
    ),
    Edition: Type.Optional(
      Type.Union([Type.Literal('BUSINESS'), Type.Literal('PARTNER')], {
        description:
          'BUSINESS or PARTNER. Partner edition organisations are sold exclusively through accounting partners and have restricted functionality (e.g. no access to invoicing)',
      }),
    ),
    LineOfBusiness: Type.Optional(
      Type.String({
        description: 'Description of business type as defined in Organisation settings',
      }),
    ),
    Addresses: Type.Optional(
      Type.Array(AddressForOrganisationSchema, {
        description: 'Address details for organisation – see Addresses',
      }),
    ),
    Phones: Type.Optional(
      Type.Array(PhoneSchema, { description: 'Phones details for organisation – see Phones' }),
    ),
    ExternalLinks: Type.Optional(
      Type.Array(ExternalLinkSchema, {
        description:
          'Organisation profile links for popular services such as Facebook,Twitter, GooglePlus and LinkedIn. You can also add link to your website here. Shown if Organisation settings  is updated in Xero. See ExternalLinks below',
      }),
    ),
    PaymentTerms: Type.Optional(PaymentTermSchema),
  },
  {
    ref: 'Organisation',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/organisation/' },
  },
)

export type Organisation = Static<typeof OrganisationSchema>

export const OrganisationsSchema = Type.Object(
  { Organisations: Type.Optional(Type.Array(OrganisationSchema)) },
  { ref: 'Organisations' },
)

export type Organisations = Static<typeof OrganisationsSchema>

export const OverpaymentsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Overpayments: Type.Optional(Type.Array(OverpaymentSchema)),
  },
  { ref: 'Overpayments' },
)

export type Overpayments = Static<typeof OverpaymentsSchema>

export const PaymentsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Payments: Type.Optional(Type.Array(PaymentSchema)),
  },
  { ref: 'Payments' },
)

export type Payments = Static<typeof PaymentsSchema>

export const PaymentDeleteSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.String({ description: 'The status of the payment.', default: 'DELETED' }),
    ),
  },
  {
    ref: 'PaymentDelete',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/payments/' },
  },
)

export type PaymentDelete = Static<typeof PaymentDeleteSchema>

export const PrepaymentsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Prepayments: Type.Optional(Type.Array(PrepaymentSchema)),
  },
  { ref: 'Prepayments' },
)

export type Prepayments = Static<typeof PrepaymentsSchema>

export const PurchaseOrderSchema = Type.Object(
  {
    Contact: Type.Optional(ContactSchema),
    LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
    Date: Type.Optional(
      Type.String({
        description:
          'Date purchase order was issued – YYYY-MM-DD. If the Date element is not specified then it will default to the current date based on the timezone setting of the organisation',
      }),
    ),
    DeliveryDate: Type.Optional(
      Type.String({ description: 'Date the goods are to be delivered – YYYY-MM-DD' }),
    ),
    LineAmountTypes: Type.Optional(LineAmountTypesSchema),
    PurchaseOrderNumber: Type.Optional(
      Type.String({
        description:
          'Unique alpha numeric code identifying purchase order (when missing will auto-generate from your Organisation Invoice Settings)',
      }),
    ),
    Reference: Type.Optional(Type.String({ description: 'Additional reference number' })),
    BrandingThemeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
    ),
    CurrencyCode: Type.Optional(CurrencyCodeSchema),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('DRAFT'),
          Type.Literal('SUBMITTED'),
          Type.Literal('AUTHORISED'),
          Type.Literal('BILLED'),
          Type.Literal('DELETED'),
        ],
        { description: 'See Purchase Order Status Codes' },
      ),
    ),
    SentToContact: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to set whether the purchase order should be marked as “sent”. This can be set only on purchase orders that have been approved or billed',
      }),
    ),
    DeliveryAddress: Type.Optional(
      Type.String({ description: 'The address the goods are to be delivered to' }),
    ),
    AttentionTo: Type.Optional(
      Type.String({ description: 'The person that the delivery is going to' }),
    ),
    Telephone: Type.Optional(
      Type.String({ description: 'The phone number for the person accepting the delivery' }),
    ),
    DeliveryInstructions: Type.Optional(
      Type.String({ description: 'A free text feild for instructions (500 characters max)' }),
    ),
    ExpectedArrivalDate: Type.Optional(
      Type.String({ description: 'The date the goods are expected to arrive.' }),
    ),
    PurchaseOrderID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for purchase order',
      }),
    ),
    CurrencyRate: Type.Optional(
      Type.Number({
        description:
          'The currency rate for a multicurrency purchase order. If no rate is specified, the XE.com day rate is used.',
      }),
    ),
    SubTotal: Type.Optional(
      Type.Number({ description: 'Total of purchase order excluding taxes', readOnly: true }),
    ),
    TotalTax: Type.Optional(
      Type.Number({ description: 'Total tax on purchase order', readOnly: true }),
    ),
    Total: Type.Optional(
      Type.Number({
        description: 'Total of Purchase Order tax inclusive (i.e. SubTotal + TotalTax)',
        readOnly: true,
      }),
    ),
    TotalDiscount: Type.Optional(
      Type.Number({
        description: 'Total of discounts applied on the purchase order line items',
        readOnly: true,
      }),
    ),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'boolean to indicate if a purchase order has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    StatusAttributeString: Type.Optional(
      Type.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
  },
  {
    ref: 'PurchaseOrder',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/purchase-orders/' },
  },
)

export type PurchaseOrder = Static<typeof PurchaseOrderSchema>

export const PurchaseOrdersSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    Warnings: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of warning messages from the API',
      }),
    ),
    PurchaseOrders: Type.Optional(Type.Array(PurchaseOrderSchema)),
  },
  { ref: 'PurchaseOrders' },
)

export type PurchaseOrders = Static<typeof PurchaseOrdersSchema>

export const QuoteStatusCodesSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('SENT'),
    Type.Literal('DECLINED'),
    Type.Literal('ACCEPTED'),
    Type.Literal('INVOICED'),
    Type.Literal('DELETED'),
  ],
  { ref: 'QuoteStatusCodes', description: 'The status of the quote.' },
)

export type QuoteStatusCodes = Static<typeof QuoteStatusCodesSchema>

export const QuoteLineAmountTypesSchema = Type.Union(
  [Type.Literal('EXCLUSIVE'), Type.Literal('INCLUSIVE'), Type.Literal('NOTAX')],
  {
    ref: 'QuoteLineAmountTypes',
    description:
      'Line amounts are exclusive of tax by default if you don’t specify this element. See Line Amount Types',
  },
)

export type QuoteLineAmountTypes = Static<typeof QuoteLineAmountTypesSchema>

export const QuoteSchema = Type.Object(
  {
    QuoteID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'QuoteID GUID is automatically generated and is returned after create or GET.',
      }),
    ),
    QuoteNumber: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Unique alpha numeric code identifying a quote (Max Length = 255)',
      }),
    ),
    Reference: Type.Optional(
      Type.String({ maxLength: 4000, description: 'Additional reference number' }),
    ),
    Terms: Type.Optional(Type.String({ maxLength: 4000, description: 'Terms of the quote' })),
    Contact: Type.Optional(ContactSchema),
    LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
    Date: Type.Optional(
      Type.String({
        description:
          'Date quote was issued – YYYY-MM-DD. If the Date element is not specified it will default to the current date based on the timezone setting of the organisation',
      }),
    ),
    DateString: Type.Optional(
      Type.String({ description: 'Date the quote was issued (YYYY-MM-DD)' }),
    ),
    ExpiryDate: Type.Optional(Type.String({ description: 'Date the quote expires – YYYY-MM-DD.' })),
    ExpiryDateString: Type.Optional(
      Type.String({ description: 'Date the quote expires – YYYY-MM-DD.' }),
    ),
    Status: Type.Optional(QuoteStatusCodesSchema),
    CurrencyCode: Type.Optional(CurrencyCodeSchema),
    CurrencyRate: Type.Optional(
      Type.Number({ description: 'The currency rate for a multicurrency quote' }),
    ),
    SubTotal: Type.Optional(
      Type.Number({ description: 'Total of quote excluding taxes.', readOnly: true }),
    ),
    TotalTax: Type.Optional(Type.Number({ description: 'Total tax on quote', readOnly: true })),
    Total: Type.Optional(
      Type.Number({
        description:
          'Total of Quote tax inclusive (i.e. SubTotal + TotalTax). This will be ignored if it doesn’t equal the sum of the LineAmounts',
        readOnly: true,
      }),
    ),
    TotalDiscount: Type.Optional(
      Type.Number({
        description: 'Total of discounts applied on the quote line items',
        readOnly: true,
      }),
    ),
    Title: Type.Optional(Type.String({ maxLength: 100, description: 'Title text for the quote' })),
    Summary: Type.Optional(
      Type.String({ maxLength: 3000, description: 'Summary text for the quote' }),
    ),
    BrandingThemeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
    ),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Last modified date UTC format',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    LineAmountTypes: Type.Optional(QuoteLineAmountTypesSchema),
    StatusAttributeString: Type.Optional(
      Type.String({ description: 'A string to indicate if a invoice status' }),
    ),
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Displays array of validation error messages from the API',
      }),
    ),
  },
  { ref: 'Quote', externalDocs: { url: 'http://developer.xero.com/documentation/api/Quotes/' } },
)

export type Quote = Static<typeof QuoteSchema>

export const QuotesSchema = Type.Object(
  { Quotes: Type.Optional(Type.Array(QuoteSchema)) },
  { ref: 'Quotes' },
)

export type Quotes = Static<typeof QuotesSchema>

export const ReceiptsSchema = Type.Object(
  { Receipts: Type.Optional(Type.Array(ReceiptSchema)) },
  { ref: 'Receipts' },
)

export type Receipts = Static<typeof ReceiptsSchema>

export const ScheduleSchema = Type.Object(
  {
    Period: Type.Optional(
      Type.Integer({
        description: 'Integer used with the unit e.g. 1 (every 1 week), 2 (every 2 months)',
      }),
    ),
    Unit: Type.Optional(
      Type.Union([Type.Literal('WEEKLY'), Type.Literal('MONTHLY')], {
        description: 'One of the following - WEEKLY or MONTHLY',
      }),
    ),
    DueDate: Type.Optional(
      Type.Integer({
        description:
          'Integer used with due date type e.g 20 (of following month), 31 (of current month)',
      }),
    ),
    DueDateType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAYSAFTERBILLDATE'),
          Type.Literal('DAYSAFTERBILLMONTH'),
          Type.Literal('DAYSAFTERINVOICEDATE'),
          Type.Literal('DAYSAFTERINVOICEMONTH'),
          Type.Literal('OFCURRENTMONTH'),
          Type.Literal('OFFOLLOWINGMONTH'),
        ],
        { description: 'the payment terms' },
      ),
    ),
    StartDate: Type.Optional(
      Type.String({
        description:
          'Date the first invoice of the current version of the repeating schedule was generated (changes when repeating invoice is edited)',
      }),
    ),
    NextScheduledDate: Type.Optional(
      Type.String({
        description: 'The calendar date of the next invoice in the schedule to be generated',
      }),
    ),
    EndDate: Type.Optional(
      Type.String({
        description: 'Invoice end date – only returned if the template has an end date set',
      }),
    ),
  },
  {
    ref: 'Schedule',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const RepeatingInvoiceSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Union([Type.Literal('ACCPAY'), Type.Literal('ACCREC')], {
        description: 'See Invoice Types',
      }),
    ),
    Contact: Type.Optional(ContactSchema),
    Schedule: Type.Optional(ScheduleSchema),
    LineItems: Type.Optional(Type.Array(LineItemSchema, { description: 'See LineItems' })),
    LineAmountTypes: Type.Optional(LineAmountTypesSchema),
    Reference: Type.Optional(
      Type.String({ description: 'ACCREC only – additional reference number' }),
    ),
    BrandingThemeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'See BrandingThemes' }),
    ),
    CurrencyCode: Type.Optional(CurrencyCodeSchema),
    Status: Type.Optional(
      Type.Union([Type.Literal('DRAFT'), Type.Literal('AUTHORISED'), Type.Literal('DELETED')], {
        description: 'One of the following - DRAFT or AUTHORISED – See Invoice Status Codes',
      }),
    ),
    SubTotal: Type.Optional(Type.Number({ description: 'Total of invoice excluding taxes' })),
    TotalTax: Type.Optional(Type.Number({ description: 'Total tax on invoice' })),
    Total: Type.Optional(
      Type.Number({ description: 'Total of Invoice tax inclusive (i.e. SubTotal + TotalTax)' }),
    ),
    RepeatingInvoiceID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for repeating invoice template',
      }),
    ),
    ID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero generated unique identifier for repeating invoice template',
      }),
    ),
    HasAttachments: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate if an invoice has an attachment',
        examples: ['false'],
        readOnly: true,
        default: false,
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Displays array of attachments from the API' }),
    ),
    ApprovedForSending: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate whether the invoice has been approved for sending',
        examples: ['false'],
        default: false,
      }),
    ),
    SendCopy: Type.Optional(
      Type.Boolean({
        description: "Boolean to indicate whether a copy is sent to sender's email",
        examples: ['false'],
        default: false,
      }),
    ),
    MarkAsSent: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate whether the invoice in the Xero app displays as "sent"',
        examples: ['false'],
        default: false,
      }),
    ),
    IncludePDF: Type.Optional(
      Type.Boolean({
        description: 'Boolean to indicate whether to include PDF attachment',
        examples: ['false'],
        default: false,
      }),
    ),
  },
  {
    ref: 'RepeatingInvoice',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/repeating-invoices/' },
  },
)

export type RepeatingInvoice = Static<typeof RepeatingInvoiceSchema>

export const RepeatingInvoicesSchema = Type.Object(
  { RepeatingInvoices: Type.Optional(Type.Array(RepeatingInvoiceSchema)) },
  { ref: 'RepeatingInvoices' },
)

export type RepeatingInvoices = Static<typeof RepeatingInvoicesSchema>

export const RowTypeSchema = Type.Union(
  [
    Type.Literal('Header'),
    Type.Literal('Section'),
    Type.Literal('Row'),
    Type.Literal('SummaryRow'),
  ],
  { ref: 'RowType' },
)

export type RowType = Static<typeof RowTypeSchema>

export const ReportAttributeSchema = Type.Object(
  { Id: Type.Optional(Type.String()), Value: Type.Optional(Type.String()) },
  {
    ref: 'ReportAttribute',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' },
  },
)

export type ReportAttribute = Static<typeof ReportAttributeSchema>

export const ReportCellSchema = Type.Object(
  {
    Value: Type.Optional(Type.String()),
    Attributes: Type.Optional(Type.Array(ReportAttributeSchema)),
  },
  { ref: 'ReportCell' },
)

export type ReportCell = Static<typeof ReportCellSchema>

export const ReportRowSchema = Type.Object(
  {
    RowType: Type.Optional(RowTypeSchema),
    Title: Type.Optional(Type.String()),
    Cells: Type.Optional(Type.Array(ReportCellSchema)),
  },
  { ref: 'ReportRow' },
)

export type ReportRow = Static<typeof ReportRowSchema>

export const ReportRowsSchema = Type.Object(
  {
    RowType: Type.Optional(RowTypeSchema),
    Title: Type.Optional(Type.String()),
    Cells: Type.Optional(Type.Array(ReportCellSchema)),
    Rows: Type.Optional(Type.Array(ReportRowSchema)),
  },
  { ref: 'ReportRows' },
)

export type ReportRows = Static<typeof ReportRowsSchema>

export const ReportFieldsSchema = Type.Object(
  {
    FieldID: Type.Optional(Type.String()),
    Description: Type.Optional(Type.String()),
    Value: Type.Optional(Type.String()),
  },
  { ref: 'ReportFields' },
)

export type ReportFields = Static<typeof ReportFieldsSchema>

export const ReportWithRowSchema = Type.Object(
  {
    ReportID: Type.Optional(Type.String({ description: 'ID of the Report' })),
    ReportName: Type.Optional(Type.String({ description: 'Name of the report' })),
    ReportTitle: Type.Optional(Type.String({ description: 'Title of the report' })),
    ReportType: Type.Optional(
      Type.String({ description: 'The type of report (BalanceSheet,ProfitLoss, etc)' }),
    ),
    ReportTitles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Report titles array (3 to 4 strings with the report name, orgnisation name and time frame of report)',
      }),
    ),
    ReportDate: Type.Optional(Type.String({ description: 'Date of report' })),
    Rows: Type.Optional(Type.Array(ReportRowsSchema)),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Updated Date',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Fields: Type.Optional(Type.Array(ReportFieldsSchema)),
  },
  {
    ref: 'ReportWithRow',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' },
  },
)

export type ReportWithRow = Static<typeof ReportWithRowSchema>

export const ReportWithRowsSchema = Type.Object(
  { Reports: Type.Optional(Type.Array(ReportWithRowSchema)) },
  { ref: 'ReportWithRows' },
)

export type ReportWithRows = Static<typeof ReportWithRowsSchema>

export const TenNinetyNineContactSchema = Type.Object(
  {
    Box1: Type.Optional(Type.Number({ description: 'Box 1 on 1099 Form' })),
    Box2: Type.Optional(Type.Number({ description: 'Box 2 on 1099 Form' })),
    Box3: Type.Optional(Type.Number({ description: 'Box 3 on 1099 Form' })),
    Box4: Type.Optional(Type.Number({ description: 'Box 4 on 1099 Form' })),
    Box5: Type.Optional(Type.Number({ description: 'Box 5 on 1099 Form' })),
    Box6: Type.Optional(Type.Number({ description: 'Box 6 on 1099 Form' })),
    Box7: Type.Optional(Type.Number({ description: 'Box 7 on 1099 Form' })),
    Box8: Type.Optional(Type.Number({ description: 'Box 8 on 1099 Form' })),
    Box9: Type.Optional(Type.Number({ description: 'Box 9 on 1099 Form' })),
    Box10: Type.Optional(Type.Number({ description: 'Box 10 on 1099 Form' })),
    Box11: Type.Optional(Type.Number({ description: 'Box 11 on 1099 Form' })),
    Box13: Type.Optional(Type.Number({ description: 'Box 13 on 1099 Form' })),
    Box14: Type.Optional(Type.Number({ description: 'Box 14 on 1099 Form' })),
    Name: Type.Optional(Type.String({ description: 'Contact name on 1099 Form' })),
    FederalTaxIDType: Type.Optional(Type.String({ description: 'Contact Fed Tax ID type' })),
    City: Type.Optional(Type.String({ description: 'Contact city on 1099 Form' })),
    Zip: Type.Optional(Type.String({ description: 'Contact zip on 1099 Form' })),
    State: Type.Optional(Type.String({ description: 'Contact State on 1099 Form' })),
    Email: Type.Optional(Type.String({ description: 'Contact email on 1099 Form' })),
    StreetAddress: Type.Optional(Type.String({ description: 'Contact address on 1099 Form' })),
    TaxID: Type.Optional(Type.String({ description: 'Contact tax id on 1099 Form' })),
    ContactId: Type.Optional(Type.String({ format: 'uuid', description: 'Contact contact id' })),
    LegalName: Type.Optional(Type.String({ description: 'Contact legal name' })),
    BusinessName: Type.Optional(Type.String({ description: 'Contact business name' })),
    FederalTaxClassification: Type.Optional(
      Type.Union(
        [
          Type.Literal('SOLE_PROPRIETOR'),
          Type.Literal('PARTNERSHIP'),
          Type.Literal('TRUST_OR_ESTATE'),
          Type.Literal('NONPROFIT'),
          Type.Literal('C_CORP'),
          Type.Literal('S_CORP'),
          Type.Literal('OTHER'),
        ],
        { description: 'Contact federal tax classification' },
      ),
    ),
  },
  { ref: 'TenNinetyNineContact' },
)

export type TenNinetyNineContact = Static<typeof TenNinetyNineContactSchema>

export const ReportSchema = Type.Object(
  {
    ReportName: Type.Optional(Type.String({ description: 'See Prepayment Types' })),
    ReportType: Type.Optional(
      Type.Literal('AgedPayablesByContact', { description: 'See Prepayment Types' }),
    ),
    ReportTitle: Type.Optional(Type.String({ description: 'See Prepayment Types' })),
    ReportDate: Type.Optional(Type.String({ description: 'Date of report' })),
    UpdatedDateUTC: Type.Optional(
      Type.String({
        description: 'Updated Date',
        examples: ['/Date(1573755038314)/'],
        readOnly: true,
      }),
    ),
    Contacts: Type.Optional(Type.Array(TenNinetyNineContactSchema)),
  },
  { ref: 'Report', externalDocs: { url: 'http://developer.xero.com/documentation/api/reports/' } },
)

export type Report = Static<typeof ReportSchema>

export const ReportsSchema = Type.Object(
  { Reports: Type.Optional(Type.Array(ReportSchema)) },
  { ref: 'Reports' },
)

export type Reports = Static<typeof ReportsSchema>

export const TaxComponentSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name of Tax Component' })),
    Rate: Type.Optional(Type.Number({ description: 'Tax Rate (up to 4dp)' })),
    IsCompound: Type.Optional(
      Type.Boolean({ description: 'Boolean to describe if Tax rate is compounded.' }),
    ),
    IsNonRecoverable: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate is non-recoverable. Non-recoverable rates are only applicable to Canadian organisations',
      }),
    ),
  },
  {
    ref: 'TaxComponent',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' },
  },
)

export type TaxComponent = Static<typeof TaxComponentSchema>

export const TaxRateSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name of tax rate' })),
    TaxType: Type.Optional(Type.String({ description: 'The tax type' })),
    TaxComponents: Type.Optional(
      Type.Array(TaxComponentSchema, { description: 'See TaxComponents' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVE'),
          Type.Literal('DELETED'),
          Type.Literal('ARCHIVED'),
          Type.Literal('PENDING'),
        ],
        { description: 'See Status Codes' },
      ),
    ),
    ReportTaxType: Type.Optional(
      Type.Union(
        [
          Type.Literal('AVALARA'),
          Type.Literal('BASEXCLUDED'),
          Type.Literal('CAPITALSALESOUTPUT'),
          Type.Literal('CAPITALEXPENSESINPUT'),
          Type.Literal('ECOUTPUT'),
          Type.Literal('ECOUTPUTSERVICES'),
          Type.Literal('ECINPUT'),
          Type.Literal('ECACQUISITIONS'),
          Type.Literal('EXEMPTEXPENSES'),
          Type.Literal('EXEMPTINPUT'),
          Type.Literal('EXEMPTOUTPUT'),
          Type.Literal('GSTONIMPORTS'),
          Type.Literal('INPUT'),
          Type.Literal('INPUTTAXED'),
          Type.Literal('MOSSSALES'),
          Type.Literal('NONE'),
          Type.Literal('NONEOUTPUT'),
          Type.Literal('OUTPUT'),
          Type.Literal('PURCHASESINPUT'),
          Type.Literal('SALESOUTPUT'),
          Type.Literal('EXEMPTCAPITAL'),
          Type.Literal('EXEMPTEXPORT'),
          Type.Literal('CAPITALEXINPUT'),
          Type.Literal('GSTONCAPIMPORTS'),
          Type.Literal('GSTONCAPITALIMPORTS'),
          Type.Literal('REVERSECHARGES'),
          Type.Literal('PAYMENTS'),
          Type.Literal('INVOICE'),
          Type.Literal('CASH'),
          Type.Literal('ACCRUAL'),
          Type.Literal('FLATRATECASH'),
          Type.Literal('FLATRATEACCRUAL'),
          Type.Literal('ACCRUALS'),
          Type.Literal('TXCA'),
          Type.Literal('SRCAS'),
          Type.Literal('DSOUTPUT'),
          Type.Literal('BLINPUT2'),
          Type.Literal('EPINPUT'),
          Type.Literal('IMINPUT2'),
          Type.Literal('MEINPUT'),
          Type.Literal('IGDSINPUT2'),
          Type.Literal('ESN33OUTPUT'),
          Type.Literal('OPINPUT'),
          Type.Literal('OSOUTPUT'),
          Type.Literal('TXN33INPUT'),
          Type.Literal('TXESSINPUT'),
          Type.Literal('TXREINPUT'),
          Type.Literal('TXPETINPUT'),
          Type.Literal('NRINPUT'),
          Type.Literal('ES33OUTPUT'),
          Type.Literal('ZERORATEDINPUT'),
          Type.Literal('ZERORATEDOUTPUT'),
          Type.Literal('DRCHARGESUPPLY'),
          Type.Literal('DRCHARGE'),
          Type.Literal('CAPINPUT'),
          Type.Literal('CAPIMPORTS'),
          Type.Literal('IMINPUT'),
          Type.Literal('INPUT2'),
          Type.Literal('CIUINPUT'),
          Type.Literal('SRINPUT'),
          Type.Literal('OUTPUT2'),
          Type.Literal('SROUTPUT'),
          Type.Literal('CAPOUTPUT'),
          Type.Literal('SROUTPUT2'),
          Type.Literal('CIUOUTPUT'),
          Type.Literal('ZROUTPUT'),
          Type.Literal('ZREXPORT'),
          Type.Literal('ACC28PLUS'),
          Type.Literal('ACCUPTO28'),
          Type.Literal('OTHEROUTPUT'),
          Type.Literal('SHOUTPUT'),
          Type.Literal('ZRINPUT'),
          Type.Literal('BADDEBT'),
          Type.Literal('OTHERINPUT'),
          Type.Literal('BADDEBTRELIEF'),
          Type.Literal('IGDSINPUT3'),
          Type.Literal('SROVR'),
          Type.Literal('TOURISTREFUND'),
          Type.Literal('TXRCN33'),
          Type.Literal('TXRCRE'),
          Type.Literal('TXRCESS'),
          Type.Literal('TXRCTS'),
          Type.Literal('CAPEXINPUT'),
          Type.Literal('UNDEFINED'),
          Type.Literal('CAPEXOUTPUT'),
          Type.Literal('ZEROEXPOUTPUT'),
          Type.Literal('GOODSIMPORT'),
          Type.Literal('NONEINPUT'),
          Type.Literal('NOTREPORTED'),
          Type.Literal('SROVRRS'),
          Type.Literal('SROVRLVG'),
          Type.Literal('SRLVG'),
          Type.Literal('IM'),
          Type.Literal('IMESS'),
          Type.Literal('IMN33'),
          Type.Literal('IMRE'),
          Type.Literal('BADDEBTRECOVERY'),
          Type.Literal('USSALESTAX'),
          Type.Literal('BLINPUT3'),
        ],
        { description: 'See ReportTaxTypes' },
      ),
    ),
    CanApplyToAssets: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate can be used for asset accounts i.e.  true,false',
        readOnly: true,
      }),
    ),
    CanApplyToEquity: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate can be used for equity accounts i.e true,false',
        readOnly: true,
      }),
    ),
    CanApplyToExpenses: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate can be used for expense accounts  i.e. true,false',
        readOnly: true,
      }),
    ),
    CanApplyToLiabilities: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate can be used for liability accounts  i.e. true,false',
        readOnly: true,
      }),
    ),
    CanApplyToRevenue: Type.Optional(
      Type.Boolean({
        description:
          'Boolean to describe if tax rate can be used for revenue accounts i.e. true,false',
        readOnly: true,
      }),
    ),
    DisplayTaxRate: Type.Optional(
      Type.Number({ description: 'Tax Rate (decimal to 4dp) e.g 12.5000', readOnly: true }),
    ),
    EffectiveRate: Type.Optional(
      Type.Number({
        description: 'Effective Tax Rate (decimal to 4dp) e.g 12.5000',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TaxRate',
    externalDocs: { url: 'http://developer.xero.com/documentation/api/tax-rates/' },
  },
)

export type TaxRate = Static<typeof TaxRateSchema>

export const TaxRatesSchema = Type.Object(
  { TaxRates: Type.Optional(Type.Array(TaxRateSchema)) },
  { ref: 'TaxRates' },
)

export type TaxRates = Static<typeof TaxRatesSchema>

export const TaxTypeSchema = Type.Union(
  [
    Type.Literal('OUTPUT'),
    Type.Literal('INPUT'),
    Type.Literal('CAPEXINPUT'),
    Type.Literal('EXEMPTEXPORT'),
    Type.Literal('EXEMPTEXPENSES'),
    Type.Literal('EXEMPTCAPITAL'),
    Type.Literal('EXEMPTOUTPUT'),
    Type.Literal('INPUTTAXED'),
    Type.Literal('BASEXCLUDED'),
    Type.Literal('GSTONCAPIMPORTS'),
    Type.Literal('GSTONIMPORTS'),
    Type.Literal('NONE'),
    Type.Literal('INPUT2'),
    Type.Literal('ZERORATED'),
    Type.Literal('OUTPUT2'),
    Type.Literal('CAPEXINPUT2'),
    Type.Literal('CAPEXOUTPUT'),
    Type.Literal('CAPEXOUTPUT2'),
    Type.Literal('CAPEXSRINPUT'),
    Type.Literal('CAPEXSROUTPUT'),
    Type.Literal('ECACQUISITIONS'),
    Type.Literal('ECZRINPUT'),
    Type.Literal('ECZROUTPUT'),
    Type.Literal('ECZROUTPUTSERVICES'),
    Type.Literal('EXEMPTINPUT'),
    Type.Literal('REVERSECHARGES'),
    Type.Literal('RRINPUT'),
    Type.Literal('RROUTPUT'),
    Type.Literal('SRINPUT'),
    Type.Literal('SROUTPUT'),
    Type.Literal('ZERORATEDINPUT'),
    Type.Literal('ZERORATEDOUTPUT'),
    Type.Literal('BLINPUT'),
    Type.Literal('DSOUTPUT'),
    Type.Literal('EPINPUT'),
    Type.Literal('ES33OUTPUT'),
    Type.Literal('ESN33OUTPUT'),
    Type.Literal('IGDSINPUT2'),
    Type.Literal('IMINPUT2'),
    Type.Literal('MEINPUT'),
    Type.Literal('NRINPUT'),
    Type.Literal('OPINPUT'),
    Type.Literal('OSOUTPUT'),
    Type.Literal('TXESSINPUT'),
    Type.Literal('TXN33INPUT'),
    Type.Literal('TXPETINPUT'),
    Type.Literal('TXREINPUT'),
    Type.Literal('INPUT3'),
    Type.Literal('INPUT4'),
    Type.Literal('OUTPUT3'),
    Type.Literal('OUTPUT4'),
    Type.Literal('SROUTPUT2'),
    Type.Literal('TXCA'),
    Type.Literal('SRCAS'),
    Type.Literal('BLINPUT2'),
    Type.Literal('DRCHARGESUPPLY20'),
    Type.Literal('DRCHARGE20'),
    Type.Literal('DRCHARGESUPPLY5'),
    Type.Literal('DRCHARGE5'),
    Type.Literal('BADDEBTRELIEF'),
    Type.Literal('IGDSINPUT3'),
    Type.Literal('SROVR'),
    Type.Literal('TOURISTREFUND'),
    Type.Literal('TXRCN33'),
    Type.Literal('TXRCRE'),
    Type.Literal('TXRCESS'),
    Type.Literal('TXRCTS'),
    Type.Literal('OUTPUTY23'),
    Type.Literal('DSOUTPUTY23'),
    Type.Literal('INPUTY23'),
    Type.Literal('IMINPUT2Y23'),
    Type.Literal('IGDSINPUT2Y23'),
    Type.Literal('TXPETINPUTY23'),
    Type.Literal('TXESSINPUTY23'),
    Type.Literal('TXN33INPUTY23'),
    Type.Literal('TXREINPUTY23'),
    Type.Literal('TXCAY23'),
    Type.Literal('BADDEBTRELIEFY23'),
    Type.Literal('IGDSINPUT3Y23'),
    Type.Literal('SROVRRSY23'),
    Type.Literal('SROVRLVGY23'),
    Type.Literal('SRLVGY23'),
    Type.Literal('TXRCN33Y23'),
    Type.Literal('TXRCREY23'),
    Type.Literal('TXRCESSY23'),
    Type.Literal('TXRCTSY23'),
    Type.Literal('IM'),
    Type.Literal('IMY23'),
    Type.Literal('IMESS'),
    Type.Literal('IMESSY23'),
    Type.Literal('IMN33'),
    Type.Literal('IMN33Y23'),
    Type.Literal('IMRE'),
    Type.Literal('IMREY23'),
    Type.Literal('BADDEBTRECOVERY'),
    Type.Literal('BADDEBTRECOVERYY23'),
    Type.Literal('OUTPUTY24'),
    Type.Literal('DSOUTPUTY24'),
    Type.Literal('INPUTY24'),
    Type.Literal('IGDSINPUT2Y24'),
    Type.Literal('TXPETINPUTY24'),
    Type.Literal('TXESSINPUTY24'),
    Type.Literal('TXN33INPUTY24'),
    Type.Literal('TXREINPUTY24'),
    Type.Literal('TXCAY24'),
    Type.Literal('BADDEBTRELIEFY24'),
    Type.Literal('IGDSINPUT3Y24'),
    Type.Literal('SROVRRSY24'),
    Type.Literal('SROVRLVGY24'),
    Type.Literal('SRLVGY24'),
    Type.Literal('TXRCTSY24'),
    Type.Literal('TXRCESSY24'),
    Type.Literal('TXRCN33Y24'),
    Type.Literal('TXRCREY24'),
    Type.Literal('IMY24'),
    Type.Literal('IMESSY24'),
    Type.Literal('IMN33Y24'),
    Type.Literal('IMREY24'),
    Type.Literal('BADDEBTRECOVERYY24'),
    Type.Literal('OSOUTPUT2'),
    Type.Literal('BLINPUT3'),
    Type.Literal('BLINPUT3Y23'),
    Type.Literal('BLINPUT3Y24'),
  ],
  { ref: 'TaxType', description: 'See Tax Types – can only be used on update calls' },
)

export type TaxType = Static<typeof TaxTypeSchema>

export const ConversionDateSchema = Type.Object(
  {
    Month: Type.Optional(
      Type.Integer({
        description:
          'The month the organisation starts using Xero. Value is an integer between 1 and 12',
        examples: [1],
      }),
    ),
    Year: Type.Optional(
      Type.Integer({
        description:
          'The year the organisation starts using Xero. Value is an integer greater than 2006',
        examples: [2020],
      }),
    ),
  },
  { ref: 'ConversionDate', description: 'The date when the organisation starts using Xero' },
)

export type ConversionDate = Static<typeof ConversionDateSchema>

export const BalanceDetailsSchema = Type.Object(
  {
    Balance: Type.Optional(
      Type.Number({
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      }),
    ),
    CurrencyCode: Type.Optional(
      Type.String({ description: 'The currency of the balance (Not required for base currency)' }),
    ),
    CurrencyRate: Type.Optional(
      Type.Number({
        description:
          '(Optional) Exchange rate to base currency when money is spent or received. If not specified, XE rate for the day is applied',
      }),
    ),
  },
  {
    ref: 'BalanceDetails',
    description: 'An array to specify multiple currency balances of an account',
  },
)

export type BalanceDetails = Static<typeof BalanceDetailsSchema>

export const ConversionBalancesSchema = Type.Object(
  {
    AccountCode: Type.Optional(Type.String({ description: 'The account code for a account' })),
    Balance: Type.Optional(
      Type.Number({
        description:
          'The opening balances of the account. Debits are positive, credits are negative values',
      }),
    ),
    BalanceDetails: Type.Optional(Type.Array(BalanceDetailsSchema)),
  },
  {
    ref: 'ConversionBalances',
    description: 'Balance supplied for each account that has a value as at the conversion date.',
  },
)

export type ConversionBalances = Static<typeof ConversionBalancesSchema>

export const SetupSchema = Type.Object(
  {
    ConversionDate: Type.Optional(ConversionDateSchema),
    ConversionBalances: Type.Optional(
      Type.Array(ConversionBalancesSchema, {
        description:
          'Balance supplied for each account that has a value as at the conversion date.',
      }),
    ),
    Accounts: Type.Optional(Type.Array(AccountSchema)),
  },
  {
    ref: 'Setup',
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  },
)

export type Setup = Static<typeof SetupSchema>

export const ImportSummaryAccountsSchema = Type.Object(
  {
    Total: Type.Optional(Type.Integer({ description: 'The total number of accounts in the org' })),
    New: Type.Optional(Type.Integer({ description: 'The number of new accounts created' })),
    Updated: Type.Optional(Type.Integer({ description: 'The number of accounts updated' })),
    Deleted: Type.Optional(Type.Integer({ description: 'The number of accounts deleted' })),
    Locked: Type.Optional(Type.Integer({ description: 'The number of locked accounts' })),
    System: Type.Optional(Type.Integer({ description: 'The number of system accounts' })),
    Errored: Type.Optional(
      Type.Integer({ description: 'The number of accounts that had an error' }),
    ),
    Present: Type.Optional(Type.Boolean()),
    NewOrUpdated: Type.Optional(
      Type.Integer({ description: 'The number of new or updated accounts' }),
    ),
  },
  { ref: 'ImportSummaryAccounts', description: 'A summary of the accounts changes' },
)

export type ImportSummaryAccounts = Static<typeof ImportSummaryAccountsSchema>

export const ImportSummaryOrganisationSchema = Type.Object(
  { Present: Type.Optional(Type.Boolean()) },
  { ref: 'ImportSummaryOrganisation' },
)

export type ImportSummaryOrganisation = Static<typeof ImportSummaryOrganisationSchema>

export const ImportSummarySchema = Type.Object(
  {
    Accounts: Type.Optional(ImportSummaryAccountsSchema),
    Organisation: Type.Optional(ImportSummaryOrganisationSchema),
  },
  {
    ref: 'ImportSummary',
    description: 'A summary of the import from setup endpoint',
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  },
)

export type ImportSummary = Static<typeof ImportSummarySchema>

export const ImportSummaryObjectSchema = Type.Object(
  { ImportSummary: Type.Optional(ImportSummarySchema) },
  {
    ref: 'ImportSummaryObject',
    externalDocs: { url: 'https://developer.xero.com/documentation/api-guides/conversions' },
  },
)

export type ImportSummaryObject = Static<typeof ImportSummaryObjectSchema>

export const TrackingCategoriesSchema = Type.Object(
  { TrackingCategories: Type.Optional(Type.Array(TrackingCategorySchema)) },
  { ref: 'TrackingCategories' },
)

export type TrackingCategories = Static<typeof TrackingCategoriesSchema>

export const TrackingOptionsSchema = Type.Object(
  { Options: Type.Optional(Type.Array(TrackingOptionSchema)) },
  { ref: 'TrackingOptions' },
)

export type TrackingOptions = Static<typeof TrackingOptionsSchema>

export const UsersSchema = Type.Object(
  { Users: Type.Optional(Type.Array(UserSchema)) },
  { ref: 'Users' },
)

export type Users = Static<typeof UsersSchema>

export const ElementSchema = Type.Object(
  {
    ValidationErrors: Type.Optional(
      Type.Array(ValidationErrorSchema, { description: 'Array of Validation Error message' }),
    ),
    BatchPaymentID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID for batch payment object with validation error',
      }),
    ),
    BankTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
    CreditNoteID: Type.Optional(Type.String({ format: 'uuid' })),
    ContactID: Type.Optional(Type.String({ format: 'uuid' })),
    InvoiceID: Type.Optional(Type.String({ format: 'uuid' })),
    ItemID: Type.Optional(Type.String({ format: 'uuid' })),
    PurchaseOrderID: Type.Optional(Type.String({ format: 'uuid' })),
  },
  {
    ref: 'Element',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type Element = Static<typeof ElementSchema>

export const ErrorSchema = Type.Object(
  {
    ErrorNumber: Type.Optional(Type.Integer({ description: 'Exception number' })),
    Type: Type.Optional(Type.String({ description: 'Exception type' })),
    Message: Type.Optional(Type.String({ description: 'Exception message' })),
    Elements: Type.Optional(
      Type.Array(ElementSchema, { description: 'Array of Elements of validation Errors' }),
    ),
  },
  {
    ref: 'Error',
    externalDocs: { url: 'https://developer.xero.com/documentation/api/http-response-codes' },
  },
)

export type Error = Static<typeof ErrorSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SummarizeErrorsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const UnitdpParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IfModifiedSinceParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date-time' })),
)
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AllowBackordersParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IncludeOnlineParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const SummaryOnlyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const SearchTermParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromDateParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const ToDateParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AccountIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const AllocationIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const AttachmentIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const ContentTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FileNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BatchPaymentIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const BankTransactionIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const BankTransferIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const BrandingThemeIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const BudgetIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ContactIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ContactGroupIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const CreditNoteIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const EmployeeIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ExpenseClaimIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const InvoiceIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ItemIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const JournalIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const JournalNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LinkedTransactionIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const ManualJournalIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const OrganisationIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const OverpaymentIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const PaymentIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const PrepaymentIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const PurchaseOrderIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const QuoteIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ReceiptIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const RepeatingInvoiceIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const TrackingCategoryIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const TrackingOptionIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const UserIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const TaxTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
      schema: resolver(toStandardSchemaV1(HistoryRecordsSchema)),
      example: { HistoryRecords: [{ Details: 'Hello World' }] },
    },
  },
}

export const _400ErrorResponse = {
  description: 'A failed request due to validation error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const HistoryRecordCreatedResponse = {
  description: 'Success - return response of type HistoryRecords array of HistoryRecord objects',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(HistoryRecordsSchema)),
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
      schema: resolver(toStandardSchemaV1(HistoryRecordsSchema)),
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
