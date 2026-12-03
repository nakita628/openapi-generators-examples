import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const LinkedLedgerAccountSchema = type(
  type({
    'code?': type('string | null').describe('The code assigned to the account.'),
    'id?': type('string').describe('The unique identifier for the account.'),
    'name?': type('string | null').describe('The name of the account.'),
    'nominal_code?': type('string | null').describe('The nominal code of the account.'),
  }),
)
  .or('null')
  .configure({ ref: 'LinkedLedgerAccount' })

export type LinkedLedgerAccount = typeof LinkedLedgerAccountSchema.infer

export const RowVersionSchema = type('string | null')
  .describe(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  )
  .configure({ ref: 'RowVersion' })

export type RowVersion = typeof RowVersionSchema.infer

export const AddressSchema = type({
  'city?': type('string | null').describe('Name of city.'),
  'contact_name?': 'string | null',
  'country?': type('string | null').describe('country code according to ISO 3166-1 alpha-2.'),
  'county?': type('string | null').describe(
    'Address field that holds a sublocality, such as a county',
  ),
  'email?': 'string | null',
  'fax?': 'string | null',
  'id?': 'string | null',
  'latitude?': 'string | null',
  'line1?': type('string | null').describe(
    'Line 1 of the address e.g. number, street, suite, apt #, etc.',
  ),
  'line2?': type('string | null').describe('Line 2 of the address'),
  'line3?': type('string | null').describe('Line 3 of the address'),
  'line4?': type('string | null').describe('Line 4 of the address'),
  'longitude?': 'string | null',
  'name?': 'string | null',
  'phone_number?': 'string | null',
  'postal_code?': type('string | null').describe('Zip code or equivalent.'),
  'row_version?': RowVersionSchema,
  'salutation?': 'string | null',
  'state?': type('string | null').describe('Name of state'),
  'street_number?': type('string | null').describe('Street number'),
  'string?': 'string | null',
  'type?': "'primary' | 'secondary' | 'home' | 'office' | 'shipping' | 'billing' | 'other'",
  'website?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const CurrencySchema = type(
  type.enumerated(
    'UNKNOWN_CURRENCY',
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
    'BOV',
    'BRL',
    'BSD',
    'BTN',
    'BWP',
    'BYR',
    'BZD',
    'CAD',
    'CDF',
    'CHE',
    'CHF',
    'CHW',
    'CLF',
    'CLP',
    'CNY',
    'COP',
    'COU',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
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
    'SLL',
    'SOS',
    'SRD',
    'SSP',
    'STD',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMT',
    'TND',
    'TOP',
    'TRC',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'USN',
    'USS',
    'UYI',
    'UYU',
    'UZS',
    'VEF',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XAG',
    'XAU',
    'XBA',
    'XBB',
    'XBC',
    'XBD',
    'XCD',
    'XDR',
    'XOF',
    'XPD',
    'XPF',
    'XPT',
    'XTS',
    'XXX',
    'YER',
    'ZAR',
    'ZMK',
    'ZMW',
    'BTC',
    'ETH',
  ),
)
  .or('null')
  .describe(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  )
  .configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const BankAccountSchema = type({
  'account_name?': type('string | null').describe(
    'The name which you used in opening your bank account.',
  ),
  'account_number?': type('string | null').describe(
    'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
  ),
  'account_type?': type("'bank_account' | 'credit_card' | 'other' | null").describe(
    'The type of bank account.',
  ),
  'bank_code?': type('string | null').describe(
    'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
  ),
  'bic?': 'string | null',
  'branch_identifier?': type('string | null').describe(
    'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
  ),
  'bsb_number?': type('string | null').describe(
    'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
  ),
  'currency?': CurrencySchema,
  'iban?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'BankAccount' })

export type BankAccount = typeof BankAccountSchema.infer

export const CompanyNameSchema = type('string | null')
  .describe('The name of the company.')
  .configure({ ref: 'CompanyName' })

export type CompanyName = typeof CompanyNameSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('The date and time when the object was created.')
  .configure({ ref: 'CreatedAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null')
  .describe('The user who created the object.')
  .configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const DownstreamIdSchema = type('string | null')
  .describe('The third-party API ID of original entity')
  .configure({ ref: 'DownstreamId' })

export type DownstreamId = typeof DownstreamIdSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
}).configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const FirstNameSchema = type('string | null')
  .describe('The first name of the person.')
  .configure({ ref: 'FirstName' })

export type FirstName = typeof FirstNameSchema.infer

export const IdSchema = type('string')
  .describe('A unique identifier for an object.')
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const LastNameSchema = type('string | null')
  .describe('The last name of the person.')
  .configure({ ref: 'LastName' })

export type LastName = typeof LastNameSchema.infer

export const MiddleNameSchema = type('string | null')
  .describe('Middle name of the person.')
  .configure({ ref: 'MiddleName' })

export type MiddleName = typeof MiddleNameSchema.infer

export const LinkedParentCustomerSchema = type(
  type({
    id: type('string').describe('The parent ID of the customer this entity is linked to.'),
    'name?': type('string').describe('The name of the parent customer.'),
  }),
)
  .or('null')
  .describe('The parent customer this entity is linked to.')
  .configure({ ref: 'LinkedParentCustomer' })

export type LinkedParentCustomer = typeof LinkedParentCustomerSchema.infer

export const PhoneNumberSchema = type({
  'area_code?': 'string | null',
  'country_code?': 'string | null',
  'extension?': 'string | null',
  'id?': 'string | null',
  number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?':
    "'primary' | 'secondary' | 'home' | 'work' | 'office' | 'mobile' | 'assistant' | 'fax' | 'direct-dial-in' | 'personal' | 'other'",
  '+': 'reject',
}).configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const SuffixSchema = type('string | null').configure({ ref: 'Suffix' })

export type Suffix = typeof SuffixSchema.infer

export const TaxNumberSchema = type('string | null').configure({ ref: 'TaxNumber' })

export type TaxNumber = typeof TaxNumberSchema.infer

export const LinkedTaxRateSchema = type({
  'code?': type('string | null').describe('Tax rate code'),
  'id?': type('string | null').describe('The ID of the object.'),
  'name?': type('string | null').describe('Name of the tax rate'),
  'rate?': type('number | null').describe('Rate of the tax rate'),
}).configure({ ref: 'LinkedTaxRate' })

export type LinkedTaxRate = typeof LinkedTaxRateSchema.infer

export const TitleSchema = type('string | null')
  .describe('The job title of the person.')
  .configure({ ref: 'Title' })

export type Title = typeof TitleSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')
  .configure({ ref: 'UpdatedAt' })

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null')
  .describe('The user who last updated the object.')
  .configure({ ref: 'UpdatedBy' })

export type UpdatedBy = typeof UpdatedBySchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'Website' })

export type Website = typeof WebsiteSchema.infer

export const AccountingCustomerSchema = type({
  'account?': LinkedLedgerAccountSchema,
  'addresses?': type(AddressSchema).array(),
  'bank_accounts?': type(BankAccountSchema).array(),
  'company_name?': CompanyNameSchema,
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'display_id?': type('string | null').describe('Display ID'),
  'display_name?': type('string | null').describe('Display name'),
  'downstream_id?': DownstreamIdSchema,
  'emails?': type(EmailSchema).array(),
  'first_name?': FirstNameSchema,
  id: IdSchema,
  'individual?': type('boolean | null').describe('Is this an individual or business customer'),
  'last_name?': LastNameSchema,
  'middle_name?': MiddleNameSchema,
  'notes?': type('string | null').describe('Some notes about this customer'),
  'parent?': LinkedParentCustomerSchema,
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'project?': type('boolean | null').describe('If true, indicates this is a Project.'),
  'row_version?': RowVersionSchema,
  'status?': type(
    "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
  ).describe('Customer status'),
  'suffix?': SuffixSchema,
  'tax_number?': TaxNumberSchema,
  'tax_rate?': LinkedTaxRateSchema,
  'title?': TitleSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
}).configure({ ref: 'AccountingCustomer' })

export type AccountingCustomer = typeof AccountingCustomerSchema.infer

export const AccountingEventTypeSchema = type
  .enumerated(
    '*',
    'accounting.customer.created',
    'accounting.customer.updated',
    'accounting.customer.deleted',
    'accounting.invoice.created',
    'accounting.invoice.updated',
    'accounting.invoice.deleted',
    'accounting.invoice_item.created',
    'accounting.invoice_item.updated',
    'accounting.invoice_item.deleted',
    'accounting.ledger_account.created',
    'accounting.ledger_account.updated',
    'accounting.ledger_account.deleted',
    'accounting.tax_rate.created',
    'accounting.tax_rate.updated',
    'accounting.tax_rate.deleted',
    'accounting.bill.created',
    'accounting.bill.updated',
    'accounting.bill.deleted',
    'accounting.payment.created',
    'accounting.payment.updated',
    'accounting.payment.deleted',
    'accounting.supplier.created',
    'accounting.supplier.updated',
    'accounting.supplier.deleted',
  )
  .configure({ ref: 'AccountingEventType' })

export type AccountingEventType = typeof AccountingEventTypeSchema.infer

export const AccountingWebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
)
  .and(type({ 'event_type?': AccountingEventTypeSchema }))
  .configure({ ref: 'AccountingWebhookEvent' })

export type AccountingWebhookEvent = typeof AccountingWebhookEventSchema.infer

export const ActiveSchema = type('boolean | null').configure({ ref: 'Active' })

export type Active = typeof ActiveSchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'BadRequestResponse' })

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const BalanceSheetSchema = type({
  assets: type({
    current_assets: type({
      accounts: type(
        type({
          'id?': IdSchema,
          'name?': type('string').describe('The name of the current asset account'),
          'value?': type('number').describe('The value of the current asset'),
        }),
      ).array(),
      total: type('number').describe('Total current assets'),
    }),
    fixed_assets: type({
      accounts: type(
        type({
          'id?': IdSchema,
          'name?': type('string').describe('The name of the fixed asset account'),
          'value?': type('number').describe('The value of the fixed asset'),
        }),
      ).array(),
      total: type('number').describe('Total fixed assets'),
    }),
    total: type('number').describe('Total assets'),
  }),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date of the report'),
  equity: type({
    items: type(
      type({
        'id?': IdSchema,
        'name?': type('string').describe('The type of the equity'),
        'value?': type('number').describe('The equity amount'),
      }),
    ).array(),
    total: type('number').describe('Total equity'),
  }),
  'id?': IdSchema,
  liabilities: type({
    accounts: type(
      type({
        'id?': IdSchema,
        'name?': type('string').describe('The name of the liability account'),
        'value?': type('number').describe('The value of the liability'),
      }),
    ).array(),
    total: type('number').describe('Total liabilities'),
  }),
  report_name: type('string').describe('The name of the report'),
  start_date: type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date of the report'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'BalanceSheet' })

export type BalanceSheet = typeof BalanceSheetSchema.infer

export const BalanceSheetFilterSchema = type({
  'end_date?': type('string').describe(
    'Filter by end date. If end date is given, start date is required.',
  ),
  'start_date?': type('string').describe(
    'Filter by start date. If start date is given, end date is required.',
  ),
  '+': 'reject',
}).configure({ ref: 'BalanceSheetFilter' })

export type BalanceSheetFilter = typeof BalanceSheetFilterSchema.infer

export const CurrencyRateSchema = type('number | null')
  .describe('Currency Exchange Rate at the time entity was recorded/generated.')
  .configure({ ref: 'CurrencyRate' })

export type CurrencyRate = typeof CurrencyRateSchema.infer

export const LinkedInvoiceItemSchema = type({
  'code?': type('string | null').describe('User defined item code'),
  'id?': type('string | null').describe(
    'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
  ),
  'name?': type('string | null').describe('User defined item name'),
}).configure({ ref: 'LinkedInvoiceItem' })

export type LinkedInvoiceItem = typeof LinkedInvoiceItemSchema.infer

export const QuantitySchema = type('number | null').configure({ ref: 'Quantity' })

export type Quantity = typeof QuantitySchema.infer

export const UnitOfMeasureSchema = type('string | null')
  .describe('Description of the unit type the item is sold as, ie: kg, hour.')
  .configure({ ref: 'UnitOfMeasure' })

export type UnitOfMeasure = typeof UnitOfMeasureSchema.infer

export const UnitPriceSchema = type('number | null').configure({ ref: 'UnitPrice' })

export type UnitPrice = typeof UnitPriceSchema.infer

export const BillLineItemSchema = type({
  'code?': type('string | null').describe('User defined item code'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'department_id?': type('string | null').describe('Department id'),
  'description?': type('string | null').describe('User defined description'),
  'discount_percentage?': type('number | null').describe('Discount percentage'),
  'id?': IdSchema,
  'item?': LinkedInvoiceItemSchema,
  'ledger_account?': LinkedLedgerAccountSchema,
  'line_number?': type('number.integer | null').describe('Line number in the invoice'),
  'location_id?': type('string | null').describe('Location id'),
  'quantity?': QuantitySchema,
  'row_id?': type('string').describe('Row ID'),
  'row_version?': RowVersionSchema,
  'tax_amount?': type('number | null').describe('Tax amount'),
  'tax_rate?': LinkedTaxRateSchema,
  'total_amount?': type('number | null').describe('Total amount of the line item'),
  'type?': type("'expense_item' | 'expense_account' | null").describe('Bill Line Item type'),
  'unit_of_measure?': UnitOfMeasureSchema,
  'unit_price?': UnitPriceSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'BillLineItem' })

export type BillLineItem = typeof BillLineItemSchema.infer

export const LinkedSupplierSchema = type(
  type({
    'address?': AddressSchema,
    'company_name?': type('string | null').describe('The company name of the supplier.'),
    'display_name?': type('string | null').describe('The display name of the supplier.'),
    id: type('string').describe('The ID of the supplier this entity is linked to.'),
  }),
)
  .or('null')
  .describe('The supplier this entity is linked to.')
  .configure({ ref: 'LinkedSupplier' })

export type LinkedSupplier = typeof LinkedSupplierSchema.infer

export const TaxInclusiveSchema = type('boolean | null')
  .describe('Amounts are including tax')
  .configure({ ref: 'TaxInclusive' })

export type TaxInclusive = typeof TaxInclusiveSchema.infer

export const BillSchema = type({
  'balance?': type('number | null').describe('Balance of bill due.'),
  'bill_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date bill was issued - YYYY-MM-DD.'),
  'bill_number?': 'string | null',
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'currency_rate?': CurrencyRateSchema,
  'deposit?': type('number | null').describe('Amount of deposit made to this bill.'),
  'downstream_id?': DownstreamIdSchema,
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
  ),
  'id?': IdSchema,
  'ledger_account?': LinkedLedgerAccountSchema,
  'line_items?': type(BillLineItemSchema).array(),
  'notes?': 'string | null',
  'paid_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
    ),
  'po_number?': type('string | null').describe(
    'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
  ),
  'reference?': type('string | null').describe('Optional bill reference.'),
  'row_version?': RowVersionSchema,
  'status?': type(
    "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
  ).describe('Invoice status'),
  'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
  'supplier?': LinkedSupplierSchema,
  'tax_code?': type('string | null').describe(
    'Applicable tax id/code override if tax is not supplied on a line item basis.',
  ),
  'tax_inclusive?': TaxInclusiveSchema,
  'terms?': type('string | null').describe('Terms of payment.'),
  'total?': type('number | null').describe('Total amount of bill, including tax.'),
  'total_tax?': type('number | null').describe('Total tax amount applied to this bill.'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Bill' })

export type Bill = typeof BillSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'")
  .describe('The direction in which to sort the results')
  .configure({ ref: 'SortDirection' })

export type SortDirection = typeof SortDirectionSchema.infer

export const BillsSortSchema = type({
  'by?': type("'updated_at'").describe('The field on which to sort the Bills'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
}).configure({ ref: 'BillsSort' })

export type BillsSort = typeof BillsSortSchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
}).configure({ ref: 'CustomField' })

export type CustomField = typeof CustomFieldSchema.infer

export const SocialLinkSchema = type({
  'id?': 'string | null',
  'type?': 'string | null',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
}).configure({ ref: 'SocialLink' })

export type SocialLink = typeof SocialLinkSchema.infer

export const TagsSchema = type('string[]').configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const CompanySchema = type({
  'abn_branch?': type('string | null').describe(
    'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
  ),
  'abn_or_tfn?': type('string | null').describe(
    'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
  ),
  'acn?': type('string | null').describe(
    'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
  ),
  'addresses?': type(AddressSchema).array(),
  'annual_revenue?': type('string | null').describe('Annual revenue'),
  'bank_accounts?': type(BankAccountSchema).array(),
  'birthday?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date of birth of the person.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string | null',
  'currency?': CurrencySchema,
  'custom_fields?': type(CustomFieldSchema).array(),
  'deleted?': 'boolean',
  'description?': 'string | null',
  'emails?': type(EmailSchema).array(),
  'fax?': 'string | null',
  'first_name?': FirstNameSchema,
  'id?': 'string',
  'image?': 'string | null',
  'industry?': type('string | null').describe('Industry'),
  'interaction_count?': 'number.integer | null',
  'last_activity_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_name?': LastNameSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'number_of_employees?': type('string | null').describe('Number of employees'),
  'owner_id?': 'string',
  'ownership?': type('string | null').describe('Ownership'),
  'parent_id?': type('string').describe('Parent ID'),
  'payee_number?': 'string | null',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'read_only?': 'boolean | null',
  'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
  'sales_tax_number?': 'string | null',
  'salutation?': type('string | null').describe(
    "A formal salutation for the person. For example, 'Mr', 'Mrs'",
  ),
  'social_links?': type(SocialLinkSchema).array(),
  'status?': 'string | null',
  'tags?': TagsSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_by?': 'string | null',
  'vat_number?': type('string | null').describe('VAT number'),
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
}).configure({ ref: 'Company' })

export type Company = typeof CompanySchema.infer

export const LanguageSchema = type('string | null')
  .describe('language code according to ISO 639-1. For the United States - EN')
  .configure({ ref: 'Language' })

export type Language = typeof LanguageSchema.infer

export const SalesTaxNumberSchema = type('string | null').configure({ ref: 'SalesTaxNumber' })

export type SalesTaxNumber = typeof SalesTaxNumberSchema.infer

export const CompanyInfoSchema = type({
  'addresses?': type(AddressSchema).array(),
  'automated_sales_tax?': type('boolean').describe(
    'Whether sales tax is calculated automatically for the company',
  ),
  'company_name?': CompanyNameSchema,
  'company_start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date when company file was created'),
  'country?': type('string | null').describe('country code according to ISO 3166-1 alpha-2.'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'default_sales_tax?': LinkedTaxRateSchema,
  'emails?': type(EmailSchema).array(),
  'fiscal_year_start_month?': type(
    "'January' | 'February' | 'March' | 'April' | 'May' | 'June' | 'July' | 'August' | 'September' | 'October' | 'November' | 'December'",
  ).describe('The start month of fiscal year.'),
  'id?': IdSchema,
  'language?': LanguageSchema,
  'legal_name?': type('string').describe('The legal name of the company'),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'row_version?': RowVersionSchema,
  'sales_tax_enabled?': type('boolean').describe('Whether sales tax is enabled for the company'),
  'sales_tax_number?': SalesTaxNumberSchema,
  'status?': type("'active' | 'inactive'").describe(
    'Based on the status some functionality is enabled or disabled.',
  ),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'CompanyInfo' })

export type CompanyInfo = typeof CompanyInfoSchema.infer

export const ContactSchema = type({
  'active?': 'boolean | null',
  'addresses?': type(AddressSchema).array(),
  'birthday?': 'string | null',
  'company_id?': 'string | null',
  'company_name?': 'string | null',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'current_balance?': 'number | null',
  'custom_fields?': type(CustomFieldSchema).array(),
  'department?': 'string | null',
  'description?': 'string | null',
  'email_domain?': 'string | null',
  'emails?': type(EmailSchema).array(),
  'fax?': 'string | null',
  'first_call_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'first_email_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'first_name?': 'string | null',
  'gender?': "'male' | 'female' | 'unisex' | null",
  'id?': 'string',
  'image?': 'string | null',
  'language?': type('string | null').describe(
    'language code according to ISO 639-1. For the United States - EN',
  ),
  'last_activity_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_name?': 'string | null',
  'lead_id?': 'string | null',
  'lead_source?': 'string | null',
  'middle_name?': 'string | null',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'owner_id?': 'string | null',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
  'prefix?': 'string | null',
  'social_links?': type(SocialLinkSchema).array(),
  'status?': 'string | null',
  'suffix?': 'string | null',
  'tags?': TagsSchema,
  'title?': 'string | null',
  'type?': "'customer' | 'supplier' | 'employee' | 'personal' | null",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
}).configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
}).configure({ ref: 'UnifiedId' })

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateBillResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateBillResponse' })

export type CreateBillResponse = typeof CreateBillResponseSchema.infer

export const CreateCreditNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateCreditNoteResponse' })

export type CreateCreditNoteResponse = typeof CreateCreditNoteResponseSchema.infer

export const CreateCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateCustomerResponse' })

export type CreateCustomerResponse = typeof CreateCustomerResponseSchema.infer

export const CreateInvoiceItemResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateInvoiceItemResponse' })

export type CreateInvoiceItemResponse = typeof CreateInvoiceItemResponseSchema.infer

export const InvoiceResponseSchema = type({
  'downstream_id?': DownstreamIdSchema,
  'id?': IdSchema,
}).configure({ ref: 'InvoiceResponse' })

export type InvoiceResponse = typeof InvoiceResponseSchema.infer

export const CreateInvoiceResponseSchema = type({
  data: InvoiceResponseSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateInvoiceResponse' })

export type CreateInvoiceResponse = typeof CreateInvoiceResponseSchema.infer

export const CreateJournalEntryResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateJournalEntryResponse' })

export type CreateJournalEntryResponse = typeof CreateJournalEntryResponseSchema.infer

export const CreateLedgerAccountResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateLedgerAccountResponse' })

export type CreateLedgerAccountResponse = typeof CreateLedgerAccountResponseSchema.infer

export const CreatePaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreatePaymentResponse' })

export type CreatePaymentResponse = typeof CreatePaymentResponseSchema.infer

export const CreateSupplierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateSupplierResponse' })

export type CreateSupplierResponse = typeof CreateSupplierResponseSchema.infer

export const CreateTaxRateResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateTaxRateResponse' })

export type CreateTaxRateResponse = typeof CreateTaxRateResponseSchema.infer

export const LinkedCustomerSchema = type(
  type({
    'company_name?': type('string | null').describe('The company name of the customer.'),
    'display_id?': type('string | null').describe('The display ID of the customer.'),
    'display_name?': type('string | null').describe('The display name of the customer.'),
    id: type('string').describe('The ID of the customer this entity is linked to.'),
    'name?': type('string').describe(
      'The name of the customer. Deprecated, use display_name instead.',
    ),
  }),
)
  .or('null')
  .describe('The customer this entity is linked to.')
  .configure({ ref: 'LinkedCustomer' })

export type LinkedCustomer = typeof LinkedCustomerSchema.infer

export const InvoiceLineItemSchema = type({
  'code?': type('string | null').describe('User defined item code'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'department_id?': type('string | null').describe('Department id'),
  'description?': type('string | null').describe('User defined description'),
  'discount_amount?': type('number | null').describe(
    'Discount amount applied to the line item when supported downstream.',
  ),
  'discount_percentage?': type('number | null').describe(
    'Discount percentage applied to the line item when supported downstream.',
  ),
  'id?': IdSchema,
  'item?': LinkedInvoiceItemSchema,
  'ledger_account?': LinkedLedgerAccountSchema,
  'line_number?': type('number.integer | null').describe('Line number in the invoice'),
  'location_id?': type('string | null').describe('Location id'),
  'quantity?': QuantitySchema,
  'row_id?': type('string').describe('Row ID'),
  'row_version?': RowVersionSchema,
  'tax_amount?': type('number | null').describe('Tax amount'),
  'tax_rate?': LinkedTaxRateSchema,
  'total_amount?': type('number | null').describe('Total amount of the line item'),
  'type?': type("'sales_item' | 'discount' | 'info' | 'sub_total' | null").describe('Item type'),
  'unit_of_measure?': UnitOfMeasureSchema,
  'unit_price?': UnitPriceSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'InvoiceLineItem' })

export type InvoiceLineItem = typeof InvoiceLineItemSchema.infer

export const CreditNoteSchema = type({
  'account?': LinkedLedgerAccountSchema,
  'allocations?': type(
    type({
      'amount?': type('number | null').describe(
        'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
      ),
      'code?': 'string',
      'id?': type('string').describe(
        'Unique identifier of entity this payment should be attributed to.',
      ),
      'type?': type(
        "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
      ).describe('Type of entity this payment should be attributed to.'),
    }),
  ).array(),
  'balance?': type('number | null').describe(
    'The balance reflecting any payments made against the transaction.',
  ),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'currency_rate?': CurrencyRateSchema,
  'customer?': LinkedCustomerSchema,
  'date_issued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
  'date_paid?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
  id: type('string').describe('Unique identifier representing the entity'),
  'line_items?': type(InvoiceLineItemSchema).array(),
  'note?': type('string | null').describe('Optional note to be associated with the credit note.'),
  'number?': type('string | null').describe('Credit note number.'),
  'reference?': type('string | null').describe(
    'Optional reference message ie: Debit remittance detail.',
  ),
  'remaining_credit?': type('number | null').describe(
    'Indicates the total credit amount still available to apply towards the payment.',
  ),
  'row_version?': RowVersionSchema,
  'status?': type("'draft' | 'authorised' | 'paid' | 'voided' | 'deleted'").describe(
    'Status of credit notes',
  ),
  'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
  'tax_code?': type('string | null').describe(
    'Applicable tax id/code override if tax is not supplied on a line item basis.',
  ),
  'tax_inclusive?': TaxInclusiveSchema,
  'terms?': type('string | null').describe('Optional terms to be associated with the credit note.'),
  total_amount: type('number').describe('Amount of transaction'),
  'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
  'type?': type("'accounts_receivable_credit' | 'accounts_payable_credit'").describe(
    'Type of payment',
  ),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'CreditNote' })

export type CreditNote = typeof CreditNoteSchema.infer

export const CustomersFilterSchema = type({
  'company_name?': type('string').describe('Company Name of customer to search for'),
  'display_name?': type('string').describe('Display Name of customer to search for'),
  'email?': type('string').describe('Email of customer to search for'),
  'first_name?': type('string').describe('First name of customer to search for'),
  'last_name?': type('string').describe('Last name of customer to search for'),
  '+': 'reject',
}).configure({ ref: 'CustomersFilter' })

export type CustomersFilter = typeof CustomersFilterSchema.infer

export const DeleteBillResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteBillResponse' })

export type DeleteBillResponse = typeof DeleteBillResponseSchema.infer

export const DeleteCreditNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteCreditNoteResponse' })

export type DeleteCreditNoteResponse = typeof DeleteCreditNoteResponseSchema.infer

export const DeleteCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteCustomerResponse' })

export type DeleteCustomerResponse = typeof DeleteCustomerResponseSchema.infer

export const DeleteTaxRateResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteTaxRateResponse' })

export type DeleteTaxRateResponse = typeof DeleteTaxRateResponseSchema.infer

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export type DeleteInvoiceItemResponse = typeof DeleteInvoiceItemResponseSchema.infer

export const DeleteInvoiceResponseSchema = type({
  data: InvoiceResponseSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteInvoiceResponse' })

export type DeleteInvoiceResponse = typeof DeleteInvoiceResponseSchema.infer

export const DeleteJournalEntryResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteJournalEntryResponse' })

export type DeleteJournalEntryResponse = typeof DeleteJournalEntryResponseSchema.infer

export const DeleteLedgerAccountResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteLedgerAccountResponse' })

export type DeleteLedgerAccountResponse = typeof DeleteLedgerAccountResponseSchema.infer

export const DeletePaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeletePaymentResponse' })

export type DeletePaymentResponse = typeof DeletePaymentResponseSchema.infer

export const DeleteSupplierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteSupplierResponse' })

export type DeleteSupplierResponse = typeof DeleteSupplierResponseSchema.infer

export const GetBalanceSheetResponseSchema = type({
  data: BalanceSheetSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetBalanceSheetResponse' })

export type GetBalanceSheetResponse = typeof GetBalanceSheetResponseSchema.infer

export const GetBillResponseSchema = type({
  data: BillSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetBillResponse' })

export type GetBillResponse = typeof GetBillResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
})
  .describe('Links to navigate to previous or next pages through the API')
  .configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
})
  .describe('Response metadata')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const GetBillsResponseSchema = type({
  data: type(BillSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetBillsResponse' })

export type GetBillsResponse = typeof GetBillsResponseSchema.infer

export const GetCompanyInfoResponseSchema = type({
  data: CompanyInfoSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetCompanyInfoResponse' })

export type GetCompanyInfoResponse = typeof GetCompanyInfoResponseSchema.infer

export const GetCreditNoteResponseSchema = type({
  data: CreditNoteSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetCreditNoteResponse' })

export type GetCreditNoteResponse = typeof GetCreditNoteResponseSchema.infer

export const GetCreditNotesResponseSchema = type({
  data: type(CreditNoteSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetCreditNotesResponse' })

export type GetCreditNotesResponse = typeof GetCreditNotesResponseSchema.infer

export const GetCustomerResponseSchema = type({
  data: AccountingCustomerSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetCustomerResponse' })

export type GetCustomerResponse = typeof GetCustomerResponseSchema.infer

export const GetCustomersResponseSchema = type({
  data: type(AccountingCustomerSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetCustomersResponse' })

export type GetCustomersResponse = typeof GetCustomersResponseSchema.infer

export const InvoiceItemSchema = type({
  'active?': ActiveSchema,
  'asset_account?': LinkedLedgerAccountSchema,
  'code?': type('string | null').describe('User defined item code'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string | null').describe('A short description of the item'),
  'expense_account?': LinkedLedgerAccountSchema,
  'id?': type('string').describe('The ID of the item.'),
  'income_account?': LinkedLedgerAccountSchema,
  'inventory_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
  'name?': type('string | null').describe('Item name'),
  'purchase_details?': type({
    'tax_inclusive?': TaxInclusiveSchema,
    'tax_rate?': LinkedTaxRateSchema,
    'unit_of_measure?': UnitOfMeasureSchema,
    'unit_price?': UnitPriceSchema,
  }),
  'purchased?': type('boolean | null').describe('Item is available for purchase transactions'),
  'quantity?': QuantitySchema,
  'row_version?': RowVersionSchema,
  'sales_details?': type({
    'tax_inclusive?': TaxInclusiveSchema,
    'tax_rate?': LinkedTaxRateSchema,
    'unit_of_measure?': UnitOfMeasureSchema,
    'unit_price?': UnitPriceSchema,
  }),
  'sold?': type('boolean | null').describe('Item will be available on sales transactions'),
  'taxable?': type('boolean | null').describe('If true, transactions for this item are taxable'),
  'tracked?': type('boolean | null').describe('Item is inventoried'),
  'type?': type("'inventory' | 'service' | 'other' | null").describe('Item type'),
  'unit_price?': UnitPriceSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'InvoiceItem' })

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const GetInvoiceItemResponseSchema = type({
  data: InvoiceItemSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetInvoiceItemResponse' })

export type GetInvoiceItemResponse = typeof GetInvoiceItemResponseSchema.infer

export const GetInvoiceItemsResponseSchema = type({
  data: type(InvoiceItemSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetInvoiceItemsResponse' })

export type GetInvoiceItemsResponse = typeof GetInvoiceItemsResponseSchema.infer

export const InvoiceSchema = type({
  'balance?': type('number | null').describe('Balance of invoice due.'),
  'billing_address?': AddressSchema,
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'currency_rate?': CurrencyRateSchema,
  'customer?': LinkedCustomerSchema,
  'customer_memo?': type('string | null').describe('Customer memo'),
  'deposit?': type('number | null').describe('Amount of deposit made to this invoice.'),
  'discount_amount?': type('number | null').describe('Discount amount applied to this invoice.'),
  'discount_percentage?': type('number | null').describe(
    'Discount percentage applied to this invoice.',
  ),
  'downstream_id?': DownstreamIdSchema,
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
    ),
  'id?': IdSchema,
  'invoice_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date invoice was issued - YYYY-MM-DD.'),
  'invoice_sent?': type('boolean').describe('Invoice sent to contact/customer.'),
  'line_items?': type(InvoiceLineItemSchema).array(),
  'number?': type('string | null').describe('Invoice number.'),
  'po_number?': type('string | null').describe(
    'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
  ),
  'reference?': type('string | null').describe('Optional invoice reference.'),
  'row_version?': RowVersionSchema,
  'shipping_address?': AddressSchema,
  'source_document_url?': type('string | null').describe(
    "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
  ),
  'status?': type(
    "'draft' | 'submitted' | 'authorised' | 'partially_paid' | 'paid' | 'void' | 'credit' | 'deleted' | null",
  ).describe('Invoice status'),
  'sub_total?': type('number | null').describe('Sub-total amount, normally before tax.'),
  'tax_code?': type('string | null').describe(
    'Applicable tax id/code override if tax is not supplied on a line item basis.',
  ),
  'tax_inclusive?': TaxInclusiveSchema,
  'template_id?': type('string | null').describe('Optional invoice template'),
  'terms?': type('string | null').describe('Terms of payment.'),
  'total?': type('number | null').describe('Total amount of invoice, including tax.'),
  'total_tax?': type('number | null').describe('Total tax amount applied to this invoice.'),
  'type?': type(
    "'standard' | 'credit' | 'service' | 'product' | 'supplier' | 'other' | null",
  ).describe('Invoice type'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const GetInvoiceResponseSchema = type({
  data: InvoiceSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetInvoiceResponse' })

export type GetInvoiceResponse = typeof GetInvoiceResponseSchema.infer

export const GetInvoicesResponseSchema = type({
  data: type(InvoiceSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetInvoicesResponse' })

export type GetInvoicesResponse = typeof GetInvoicesResponseSchema.infer

export const LinkedTrackingCategorySchema = type(
  type({
    'id?': type('string').describe('The unique identifier for the tracking category.'),
    'name?': type('string | null').describe('The name of the tracking category.'),
  }),
)
  .or('null')
  .configure({ ref: 'LinkedTrackingCategory' })

export type LinkedTrackingCategory = typeof LinkedTrackingCategorySchema.infer

export const JournalEntryLineItemSchema = type({
  'department_id?': IdSchema,
  'description?': type('string | null').describe('User defined description'),
  'id?': IdSchema,
  ledger_account: LinkedLedgerAccountSchema,
  'location_id?': IdSchema,
  'tax_amount?': type('number | null').describe('Tax amount'),
  'tax_rate?': LinkedTaxRateSchema,
  total_amount: type('number | null').describe(
    'Debit entries are considered positive, and credit entries are considered negative.',
  ),
  'tracking_category?': LinkedTrackingCategorySchema,
  type: type("'debit' | 'credit'").describe(
    'Debit entries are considered positive, and credit entries are considered negative.',
  ),
  '+': 'reject',
}).configure({ ref: 'JournalEntryLineItem' })

export type JournalEntryLineItem = typeof JournalEntryLineItemSchema.infer

export const JournalEntrySchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'currency_rate?': CurrencyRateSchema,
  'id?': IdSchema,
  'journal_symbol?': type('string | null').describe(
    'Journal symbol of the entry. For example IND for indirect costs',
  ),
  'line_items?': type(type(JournalEntryLineItemSchema).array())
    .and(type('unknown[] >= 2'))
    .describe('Requires a minimum of 2 line items that sum to 0'),
  'memo?': type('string | null').describe('Reference for the journal entry.'),
  'posted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
  ),
  'row_version?': RowVersionSchema,
  'title?': type('string | null').describe('Journal entry title'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'JournalEntry' })

export type JournalEntry = typeof JournalEntrySchema.infer

export const GetJournalEntriesResponseSchema = type({
  data: type(JournalEntrySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetJournalEntriesResponse' })

export type GetJournalEntriesResponse = typeof GetJournalEntriesResponseSchema.infer

export const GetJournalEntryResponseSchema = type({
  data: JournalEntrySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetJournalEntryResponse' })

export type GetJournalEntryResponse = typeof GetJournalEntryResponseSchema.infer

export const LedgerAccountSchema = type({
  'active?': type('boolean | null').describe('Whether the account is active or not.'),
  'bank_account?': BankAccountSchema,
  'categories?': type(
    type({ 'id?': 'string', 'name?': type('string').describe('The name of the category.') }),
  )
    .array()
    .describe('The categories of the account.'),
  'classification?': type(
    "'asset' | 'equity' | 'expense' | 'liability' | 'revenue' | 'income' | 'other_income' | 'other_expense' | 'costs_of_sales' | null",
  ).describe('The classification of account.'),
  'code?': type('string | null').describe('The code assigned to the account.'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'current_balance?': type('number | null').describe('The current balance of the account.'),
  'description?': type('string | null').describe('The description of the account.'),
  'display_id?': type('string').describe(
    'The human readable display ID used when displaying the account',
  ),
  'fully_qualified_name?': type('string | null').describe(
    'The fully qualified name of the account.',
  ),
  'header?': type('boolean | null').describe('Whether the account is a header or not.'),
  'id?': IdSchema,
  'last_reconciliation_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Reconciliation Date means the last calendar day of each Reconciliation Period.'),
  'level?': 'number | null',
  'name?': type('string | null').describe('The name of the account.'),
  'nominal_code?': type('string | null').describe('The nominal code of the ledger account.'),
  'opening_balance?': type('number | null').describe('The opening balance of the account.'),
  'parent_account?': type({
    'display_id?': type('string').describe(
      'The human readable display ID used when displaying the parent account',
    ),
    'id?': type('string').describe('The ID of the parent account.'),
    'name?': type('string').describe('The name of the parent account.'),
  }),
  'row_version?': RowVersionSchema,
  'status?': type("'active' | 'inactive' | 'archived' | null").describe(
    'The status of the account.',
  ),
  'sub_account?': type('boolean | null').describe('Whether the account is a sub account or not.'),
  'sub_accounts?': type(
    type({
      'account_sub_name?': type('string').describe('The name of the sub account.'),
      'id?': type('string').describe('The ID of the sub account.'),
    }),
  )
    .array()
    .describe('The sub accounts of the account.'),
  'sub_type?': type('string | null').describe('The sub type of account.'),
  'tax_rate?': LinkedTaxRateSchema,
  'tax_type?': type('string | null').describe('The tax type of the account.'),
  'type?': type
    .enumerated(
      'accounts_receivable',
      'revenue',
      'sales',
      'other_income',
      'bank',
      'current_asset',
      'fixed_asset',
      'non_current_asset',
      'other_asset',
      'balancesheet',
      'equity',
      'expense',
      'other_expense',
      'costs_of_sales',
      'accounts_payable',
      'credit_card',
      'current_liability',
      'non_current_liability',
      'other_liability',
    )
    .describe('The type of account.'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'delete',
}).configure({ ref: 'LedgerAccount' })

export type LedgerAccount = typeof LedgerAccountSchema.infer

export const GetLedgerAccountResponseSchema = type({
  data: LedgerAccountSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetLedgerAccountResponse' })

export type GetLedgerAccountResponse = typeof GetLedgerAccountResponseSchema.infer

export const GetLedgerAccountsResponseSchema = type({
  data: type(LedgerAccountSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetLedgerAccountsResponse' })

export type GetLedgerAccountsResponse = typeof GetLedgerAccountsResponseSchema.infer

export const PaymentSchema = type({
  'account?': LinkedLedgerAccountSchema,
  'accounts_receivable_account_id?': type('string | null').describe(
    'Unique identifier for the account to allocate payment to.',
  ),
  'accounts_receivable_account_type?': type('string | null').describe(
    'Type of accounts receivable account.',
  ),
  'allocations?': type(
    type({
      'amount?': type('number | null').describe(
        'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
      ),
      'code?': 'string',
      'id?': type('string').describe(
        'Unique identifier of entity this payment should be attributed to.',
      ),
      'type?': type(
        "'invoice' | 'order' | 'expense' | 'credit_memo' | 'over_payment' | 'pre_payment'",
      ).describe('Type of entity this payment should be attributed to.'),
    }),
  ).array(),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'currency_rate?': CurrencyRateSchema,
  'customer?': LinkedCustomerSchema,
  'display_id?': type('string | null').describe('Payment id to be displayed.'),
  'downstream_id?': DownstreamIdSchema,
  id: type('string').describe('Unique identifier representing the entity'),
  'note?': type('string | null').describe('Optional note to be associated with the payment.'),
  'payment_method?': type('string | null').describe('Payment method name'),
  'payment_method_id?': type('string | null').describe('Unique identifier for the payment method.'),
  'payment_method_reference?': type('string | null').describe(
    'Optional reference message returned by payment method on processing',
  ),
  'reconciled?': type('boolean').describe('Payment has been reconciled'),
  'reference?': type('string | null').describe(
    'Optional payment reference message ie: Debit remittance detail.',
  ),
  'row_version?': RowVersionSchema,
  'status?': type("'authorised' | 'paid' | 'voided' | 'deleted'").describe('Status of payment'),
  'supplier?': LinkedSupplierSchema,
  total_amount: type('number').describe('Amount of payment'),
  transaction_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
  'type?': type(
    "'accounts_receivable' | 'accounts_payable' | 'accounts_receivable_credit' | 'accounts_payable_credit' | 'accounts_receivable_overpayment' | 'accounts_payable_overpayment' | 'accounts_receivable_prepayment' | 'accounts_payable_prepayment'",
  ).describe('Type of payment'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const GetPaymentResponseSchema = type({
  data: PaymentSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetPaymentResponse' })

export type GetPaymentResponse = typeof GetPaymentResponseSchema.infer

export const GetPaymentsResponseSchema = type({
  data: type(PaymentSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetPaymentsResponse' })

export type GetPaymentsResponse = typeof GetPaymentsResponseSchema.infer

export const ProfitAndLossRecordSchema = type({
  'id?': 'string | null',
  'title?': 'string | null',
  type: 'string',
  'value?': 'number | null',
}).configure({ ref: 'ProfitAndLossRecord' })

export type ProfitAndLossRecord = typeof ProfitAndLossRecordSchema.infer

export const ProfitAndLossRecordsSchema = scope({
  ProfitAndLossRecordSchema: ProfitAndLossRecordSchema,
  ProfitAndLossSectionSchema: {
    'id?': 'string | null',
    'records?': 'ProfitAndLossRecordsSchema',
    'title?': 'string | null',
    'total?': 'number | null',
    type: 'string',
  },
  ProfitAndLossRecordsSchema: [
    ['ProfitAndLossSectionSchema | ProfitAndLossRecordSchema', '[]'],
    '|',
    'null',
  ],
})
  .export()
  .ProfitAndLossRecordsSchema.configure({ ref: 'ProfitAndLossRecords' })

export type ProfitAndLossRecords = typeof ProfitAndLossRecordsSchema.infer

export const ProfitAndLossSectionSchema = scope({
  ProfitAndLossRecordSchema: ProfitAndLossRecordSchema,
  ProfitAndLossSectionSchema: {
    'id?': 'string | null',
    'records?': 'ProfitAndLossRecordsSchema',
    'title?': 'string | null',
    'total?': 'number | null',
    type: 'string',
  },
  ProfitAndLossRecordsSchema: [
    ['ProfitAndLossSectionSchema | ProfitAndLossRecordSchema', '[]'],
    '|',
    'null',
  ],
})
  .export()
  .ProfitAndLossSectionSchema.configure({ ref: 'ProfitAndLossSection' })

export type ProfitAndLossSection = typeof ProfitAndLossSectionSchema.infer

export const ProfitAndLossSchema = type({
  currency: 'string',
  'customer_id?': type('string').describe('Customer id'),
  'end_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date of the report'),
  expenses: type({
    records: ProfitAndLossRecordsSchema,
    total: type('number | null').describe('Total expense'),
  }),
  'gross_profit?': type(
    type({
      records: ProfitAndLossRecordsSchema,
      total: type('number | null').describe('Total gross profit'),
    }),
  ).or('null'),
  'id?': IdSchema,
  income: type({
    records: ProfitAndLossRecordsSchema,
    total: type('number | null').describe('Total income'),
  }),
  'net_income?': type(
    type({
      records: ProfitAndLossRecordsSchema,
      total: type('number | null').describe('Total net income'),
    }),
  ).or('null'),
  'net_operating_income?': type(
    type({
      records: ProfitAndLossRecordsSchema,
      total: type('number | null').describe('Total net operating income'),
    }),
  ).or('null'),
  report_name: type('string').describe('The name of the report'),
  'start_date?': type('string')
    .and(/^\d{4}-\d{2}-\d{2}$/)
    .describe('The start date of the report'),
  '+': 'reject',
}).configure({ ref: 'ProfitAndLoss' })

export type ProfitAndLoss = typeof ProfitAndLossSchema.infer

export const GetProfitAndLossResponseSchema = type({
  data: ProfitAndLossSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetProfitAndLossResponse' })

export type GetProfitAndLossResponse = typeof GetProfitAndLossResponseSchema.infer

export const SupplierSchema = type({
  'account?': LinkedLedgerAccountSchema,
  'addresses?': type(AddressSchema).array(),
  'bank_accounts?': type(BankAccountSchema).array(),
  'company_name?': CompanyNameSchema,
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'currency?': CurrencySchema,
  'display_id?': type('string | null').describe('Display ID'),
  'display_name?': type('string | null').describe('Display name'),
  'downstream_id?': DownstreamIdSchema,
  'emails?': type(EmailSchema).array(),
  'first_name?': FirstNameSchema,
  id: IdSchema,
  'individual?': type('boolean | null').describe('Is this an individual or business supplier'),
  'last_name?': LastNameSchema,
  'middle_name?': MiddleNameSchema,
  'notes?': type('string | null').describe('Some notes about this supplier'),
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'row_version?': RowVersionSchema,
  'status?': type(
    "'active' | 'inactive' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null",
  ).describe('Supplier status'),
  'suffix?': SuffixSchema,
  'tax_number?': TaxNumberSchema,
  'tax_rate?': LinkedTaxRateSchema,
  'title?': TitleSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
}).configure({ ref: 'Supplier' })

export type Supplier = typeof SupplierSchema.infer

export const GetSupplierResponseSchema = type({
  data: SupplierSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetSupplierResponse' })

export type GetSupplierResponse = typeof GetSupplierResponseSchema.infer

export const GetSuppliersResponseSchema = type({
  data: type(SupplierSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetSuppliersResponse' })

export type GetSuppliersResponse = typeof GetSuppliersResponseSchema.infer

export const TaxRateSchema = type({
  'code?': type('string | null').describe('Tax code assigned to identify this tax rate.'),
  'components?': type(
    type(
      type({
        'compound?': 'boolean | null',
        'id?': 'string | null',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'rate?': 'number | null',
      }),
    ).array(),
  ).or('null'),
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string | null').describe('Description of tax rate'),
  'effective_tax_rate?': type('number | null').describe('Effective tax rate'),
  'id?': type('string | null').describe('ID assigned to identify this tax rate.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Name assigned to identify this tax rate.'),
  'original_tax_rate_id?': type('string | null').describe(
    'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
  ),
  'report_tax_type?': type('string | null').describe(
    'Report Tax type to aggregate tax collected or paid for reporting purposes',
  ),
  'row_version?': RowVersionSchema,
  'status?': type("'active' | 'inactive' | 'archived' | null").describe('Tax rate status'),
  'tax_payable_account_id?': type('string | null').describe(
    'Unique identifier for the account for tax collected.',
  ),
  'tax_remitted_account_id?': type('string | null').describe(
    'Unique identifier for the account for tax remitted.',
  ),
  'total_tax_rate?': type('number | null').describe(
    'Not compounded sum of the components of a tax rate',
  ),
  'type?': type('string | null').describe(
    'Tax type used to indicate the source of tax collected or paid',
  ),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'TaxRate' })

export type TaxRate = typeof TaxRateSchema.infer

export const GetTaxRateResponseSchema = type({
  data: TaxRateSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetTaxRateResponse' })

export type GetTaxRateResponse = typeof GetTaxRateResponseSchema.infer

export const GetTaxRatesResponseSchema = type({
  data: type(TaxRateSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetTaxRatesResponse' })

export type GetTaxRatesResponse = typeof GetTaxRatesResponseSchema.infer

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemAssetAccount = typeof InvoiceItemAssetAccountSchema.infer

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemExpenseAccount = typeof InvoiceItemExpenseAccountSchema.infer

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemIncomeAccount = typeof InvoiceItemIncomeAccountSchema.infer

export const InvoiceItemsFilterSchema = type({
  'name?': type('string').describe('Name of Invoice Items to search for'),
  '+': 'reject',
}).configure({ ref: 'InvoiceItemsFilter' })

export type InvoiceItemsFilter = typeof InvoiceItemsFilterSchema.infer

export const InvoicesSortSchema = type({
  'by?': type("'updated_at'").describe('The field on which to sort the Invoices'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
}).configure({ ref: 'InvoicesSort' })

export type InvoicesSort = typeof InvoicesSortSchema.infer

export const LedgerAccountsSchema = type(LedgerAccountSchema)
  .array()
  .configure({ ref: 'LedgerAccounts' })

export type LedgerAccounts = typeof LedgerAccountsSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotFoundResponse' })

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotImplementedResponse' })

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PassThroughQuerySchema = type({
  'example_downstream_property?': type('string').describe(
    'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
  ),
  '+': 'delete',
}).configure({ ref: 'PassThroughQuery' })

export type PassThroughQuery = typeof PassThroughQuerySchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const ProfitAndLossFilterSchema = type({
  'customer_id?': type('string').describe('Filter by customer id'),
  'end_date?': type('string').describe(
    'Filter by end date. If end date is given, start date is required.',
  ),
  'start_date?': type('string').describe(
    'Filter by start date. If start date is given, end date is required.',
  ),
  '+': 'reject',
}).configure({ ref: 'ProfitAndLossFilter' })

export type ProfitAndLossFilter = typeof ProfitAndLossFilterSchema.infer

export const SuppliersFilterSchema = type({
  'company_name?': type('string').describe('Company Name of supplier to search for'),
  'email?': type('string').describe('Email of supplier to search for'),
  '+': 'reject',
}).configure({ ref: 'SuppliersFilter' })

export type SuppliersFilter = typeof SuppliersFilterSchema.infer

export const TaxRatesFilterSchema = type({
  'assets?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for asset accounts',
  ),
  'equity?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for equity accounts',
  ),
  'expenses?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for expense accounts',
  ),
  'liabilities?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for liability accounts',
  ),
  'revenue?': type('boolean').describe(
    'Boolean to describe if tax rate can be used for revenue accounts',
  ),
  '+': 'reject',
}).configure({ ref: 'TaxRatesFilter' })

export type TaxRatesFilter = typeof TaxRatesFilterSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnprocessableResponse' })

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateBillResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateBillResponse' })

export type UpdateBillResponse = typeof UpdateBillResponseSchema.infer

export const UpdateCreditNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateCreditNoteResponse' })

export type UpdateCreditNoteResponse = typeof UpdateCreditNoteResponseSchema.infer

export const UpdateCustomerResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateCustomerResponse' })

export type UpdateCustomerResponse = typeof UpdateCustomerResponseSchema.infer

export const UpdateInvoiceItemsResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateInvoiceItemsResponse' })

export type UpdateInvoiceItemsResponse = typeof UpdateInvoiceItemsResponseSchema.infer

export const UpdateInvoiceResponseSchema = type({
  data: InvoiceResponseSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateInvoiceResponse' })

export type UpdateInvoiceResponse = typeof UpdateInvoiceResponseSchema.infer

export const UpdateJournalEntryResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateJournalEntryResponse' })

export type UpdateJournalEntryResponse = typeof UpdateJournalEntryResponseSchema.infer

export const UpdateLedgerAccountResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateLedgerAccountResponse' })

export type UpdateLedgerAccountResponse = typeof UpdateLedgerAccountResponseSchema.infer

export const UpdatePaymentResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdatePaymentResponse' })

export type UpdatePaymentResponse = typeof UpdatePaymentResponseSchema.infer

export const UpdateSupplierResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateSupplierResponse' })

export type UpdateSupplierResponse = typeof UpdateSupplierResponseSchema.infer

export const UpdateTaxRateResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateTaxRateResponse' })

export type UpdateTaxRateResponse = typeof UpdateTaxRateResponseSchema.infer

export const ApplicationIdParamsSchema = resolver(type('string'))
export const BalanceSheetFilterParamsSchema = resolver(BalanceSheetFilterSchema)
export const BillsSortParamsSchema = resolver(BillsSortSchema)
export const ConsumerIdParamsSchema = resolver(type('string'))
export const CursorParamsSchema = resolver(type('string | null'))
export const CustomersFilterParamsSchema = resolver(CustomersFilterSchema)
export const FieldsParamsSchema = resolver(type('string | null'))
export const IdParamsSchema = resolver(type('string'))
export const InvoiceItemsFilterParamsSchema = resolver(InvoiceItemsFilterSchema)
export const InvoicesSortParamsSchema = resolver(InvoicesSortSchema)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 200'),
)
export const PassThroughParamsSchema = resolver(PassThroughQuerySchema)
export const ProfitAndLossFilterParamsSchema = resolver(ProfitAndLossFilterSchema)
export const RawParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ServiceIdParamsSchema = resolver(type('string'))
export const SuppliersFilterParamsSchema = resolver(SuppliersFilterSchema)
export const TaxRatesFilterParamsSchema = resolver(TaxRatesFilterSchema)

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CompanyInfoResponse = {
  content: { 'application/json': { schema: resolver(CompanyInfoSchema) } },
  description: 'Company Info',
}
export const CreateBillResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateBillResponseSchema) } },
  description: 'Bill created',
}
export const CreateCreditNoteResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateCreditNoteResponseSchema) } },
  description: 'Credit Note created',
}
export const CreateCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateCustomerResponseSchema) } },
  description: 'Customers',
}
export const CreateInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateInvoiceItemResponseSchema) } },
  description: 'InvoiceItems',
}
export const CreateInvoiceResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateInvoiceResponseSchema) } },
  description: 'Invoice created',
}
export const CreateJournalEntryResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateJournalEntryResponseSchema) } },
  description: 'JournalEntries',
}
export const CreateLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateLedgerAccountResponseSchema) } },
  description: 'LedgerAccount created',
}
export const CreatePaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(CreatePaymentResponseSchema) } },
  description: 'Payment created',
}
export const CreateSupplierResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateSupplierResponseSchema) } },
  description: 'Supplier created',
}
export const CreateTaxRateResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateTaxRateResponseSchema) } },
  description: 'TaxRate created',
}
export const DeleteBillResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteBillResponseSchema) } },
  description: 'Bill deleted',
}
export const DeleteCreditNoteResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteCreditNoteResponseSchema) } },
  description: 'Credit Note deleted',
}
export const DeleteCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteCustomerResponseSchema) } },
  description: 'Customers',
}
export const DeleteInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteTaxRateResponseSchema) } },
  description: 'InvoiceItems',
}
export const DeleteInvoiceResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteInvoiceResponseSchema) } },
  description: 'Invoice deleted',
}
export const DeleteJournalEntryResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteJournalEntryResponseSchema) } },
  description: 'JournalEntries',
}
export const DeleteLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteLedgerAccountResponseSchema) } },
  description: 'LedgerAccount deleted',
}
export const DeletePaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(DeletePaymentResponseSchema) } },
  description: 'Payment deleted',
}
export const DeleteSupplierResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteSupplierResponseSchema) } },
  description: 'Supplier deleted',
}
export const DeleteTaxRateResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteTaxRateResponseSchema) } },
  description: 'TaxRates deleted',
}
export const GetBalanceSheetResponseResponse = {
  content: { 'application/json': { schema: resolver(GetBalanceSheetResponseSchema) } },
  description: 'BalanceSheet',
}
export const GetBillResponseResponse = {
  content: { 'application/json': { schema: resolver(GetBillResponseSchema) } },
  description: 'Bill',
}
export const GetBillsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetBillsResponseSchema) } },
  description: 'Bills',
}
export const GetCompanyInfoResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCompanyInfoResponseSchema) } },
  description: 'CompanyInfo',
}
export const GetCreditNoteResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCreditNoteResponseSchema) } },
  description: 'Credit Note',
}
export const GetCreditNotesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCreditNotesResponseSchema) } },
  description: 'Credit Notes',
}
export const GetCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCustomerResponseSchema) } },
  description: 'Customer',
}
export const GetCustomersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetCustomersResponseSchema) } },
  description: 'Customers',
}
export const GetInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: resolver(GetInvoiceItemResponseSchema) } },
  description: 'InvoiceItems',
}
export const GetInvoiceItemsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetInvoiceItemsResponseSchema) } },
  description: 'InvoiceItems',
}
export const GetInvoiceResponseResponse = {
  content: { 'application/json': { schema: resolver(GetInvoiceResponseSchema) } },
  description: 'Invoice',
}
export const GetInvoicesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetInvoicesResponseSchema) } },
  description: 'Invoices',
}
export const GetJournalEntriesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetJournalEntriesResponseSchema) } },
  description: 'JournalEntry',
}
export const GetJournalEntryResponseResponse = {
  content: { 'application/json': { schema: resolver(GetJournalEntryResponseSchema) } },
  description: 'JournalEntries',
}
export const GetLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLedgerAccountResponseSchema) } },
  description: 'LedgerAccount',
}
export const GetLedgerAccountsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetLedgerAccountsResponseSchema) } },
  description: 'LedgerAccounts',
}
export const GetPaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(GetPaymentResponseSchema) } },
  description: 'Payment',
}
export const GetPaymentsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetPaymentsResponseSchema) } },
  description: 'Payments',
}
export const GetProfitAndLossResponseResponse = {
  content: { 'application/json': { schema: resolver(GetProfitAndLossResponseSchema) } },
  description: 'Profit & Loss Report',
}
export const GetSupplierResponseResponse = {
  content: { 'application/json': { schema: resolver(GetSupplierResponseSchema) } },
  description: 'Supplier',
}
export const GetSuppliersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetSuppliersResponseSchema) } },
  description: 'Suppliers',
}
export const GetTaxRateResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTaxRateResponseSchema) } },
  description: 'TaxRate',
}
export const GetTaxRatesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetTaxRatesResponseSchema) } },
  description: 'TaxRates',
}
export const JournalEntryResponse = {
  content: { 'application/json': { schema: resolver(JournalEntrySchema) } },
  description: 'JournalEntries',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateBillResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateBillResponseSchema) } },
  description: 'Bill Updated',
}
export const UpdateCreditNoteResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateCreditNoteResponseSchema) } },
  description: 'Credit Note updated',
}
export const UpdateCustomerResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateCustomerResponseSchema) } },
  description: 'Customers',
}
export const UpdateInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateInvoiceItemsResponseSchema) } },
  description: 'InvoiceItems',
}
export const UpdateInvoiceResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateInvoiceResponseSchema) } },
  description: 'Invoice updated',
}
export const UpdateJournalEntryResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateJournalEntryResponseSchema) } },
  description: 'JournalEntries',
}
export const UpdateLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateLedgerAccountResponseSchema) } },
  description: 'LedgerAccount updated',
}
export const UpdatePaymentResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdatePaymentResponseSchema) } },
  description: 'Payment Updated',
}
export const UpdateSupplierResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateSupplierResponseSchema) } },
  description: 'Supplier updated',
}
export const UpdateTaxRateResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateTaxRateResponseSchema) } },
  description: 'TaxRate updated',
}
