import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LinkedLedgerAccountSchema = v.nullable(
  v.partial(
    v.object({
      code: v.pipe(
        v.nullable(v.string()),
        v.description('The code assigned to the account.'),
        v.metadata({ examples: ['453'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the account.'),
        v.metadata({ examples: ['123456'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the account.'),
        v.metadata({ examples: ['Bank account'], readOnly: true }),
      ),
      nominal_code: v.pipe(
        v.nullable(v.string()),
        v.description('The nominal code of the account.'),
        v.metadata({ examples: ['N091'] }),
      ),
    }),
  ),
)

export type LinkedLedgerAccount = v.InferOutput<typeof LinkedLedgerAccountSchema>

export const RowVersionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  ),
  v.metadata({ examples: ['1-12345'] }),
)

export type RowVersion = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(
      v.nullable(v.string()),
      v.description('Name of city.'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
    county: v.pipe(
      v.nullable(v.string()),
      v.description('Address field that holds a sublocality, such as a county'),
      v.metadata({ examples: ['Santa Clara'] }),
    ),
    email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
    id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
    latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
    line1: v.pipe(
      v.nullable(v.string()),
      v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
      v.metadata({ examples: ['Main street'] }),
    ),
    line2: v.pipe(
      v.nullable(v.string()),
      v.description('Line 2 of the address'),
      v.metadata({ examples: ['apt #'] }),
    ),
    line3: v.pipe(
      v.nullable(v.string()),
      v.description('Line 3 of the address'),
      v.metadata({ examples: ['Suite #'] }),
    ),
    line4: v.pipe(
      v.nullable(v.string()),
      v.description('Line 4 of the address'),
      v.metadata({ examples: ['delivery instructions'] }),
    ),
    longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
    phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
    postal_code: v.pipe(
      v.nullable(v.string()),
      v.description('Zip code or equivalent.'),
      v.metadata({ examples: ['94104'] }),
    ),
    row_version: RowVersionSchema,
    salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('Name of state'),
      v.metadata({ examples: ['CA'] }),
    ),
    street_number: v.pipe(
      v.nullable(v.string()),
      v.description('Street number'),
      v.metadata({ examples: ['25'] }),
    ),
    string: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
    ),
    type: v.pipe(
      v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
    website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
  }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CurrencySchema = v.pipe(
  v.nullable(
    v.picklist([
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
    ]),
  ),
  v.description(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const BankAccountSchema = v.partial(
  v.strictObject({
    account_name: v.pipe(
      v.nullable(v.string()),
      v.description('The name which you used in opening your bank account.'),
      v.metadata({ examples: ['SPACEX LLC'] }),
    ),
    account_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
      ),
      v.metadata({ examples: ['123465'] }),
    ),
    account_type: v.pipe(
      v.nullable(v.picklist(['bank_account', 'credit_card', 'other'])),
      v.description('The type of bank account.'),
      v.metadata({ examples: ['credit_card'] }),
    ),
    bank_code: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
      ),
      v.metadata({ examples: ['BNH'] }),
    ),
    bic: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['AUDSCHGGXXX'] })),
    branch_identifier: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
      ),
      v.metadata({ examples: ['001'] }),
    ),
    bsb_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
      ),
      v.metadata({ examples: ['062-001'] }),
    ),
    currency: CurrencySchema,
    iban: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CH2989144532982975332'] })),
  }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const CompanyNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The name of the company.'),
  v.metadata({ examples: ['SpaceX'] }),
)

export type CompanyName = v.InferOutput<typeof CompanyNameSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time when the object was created.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who created the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const DownstreamIdSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The third-party API ID of original entity'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type DownstreamId = v.InferOutput<typeof DownstreamIdSchema>

export const EmailSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    v.metadata({ examples: ['elon@musk.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type Email = v.InferOutput<typeof EmailSchema>

export const FirstNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The first name of the person.'),
  v.metadata({ examples: ['Elon'] }),
)

export type FirstName = v.InferOutput<typeof FirstNameSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const LastNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The last name of the person.'),
  v.metadata({ examples: ['Musk'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

export const MiddleNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Middle name of the person.'),
  v.metadata({ examples: ['D.'] }),
)

export type MiddleName = v.InferOutput<typeof MiddleNameSchema>

export const LinkedParentCustomerSchema = v.pipe(
  v.nullable(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The parent ID of the customer this entity is linked to.'),
        v.metadata({ examples: ['12345'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the parent customer.'),
          v.metadata({ examples: ['Windsurf Shop'] }),
        ),
      ),
    }),
  ),
  v.description('The parent customer this entity is linked to.'),
)

export type LinkedParentCustomer = v.InferOutput<typeof LinkedParentCustomerSchema>

export const PhoneNumberSchema = v.strictObject({
  area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
  country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
  extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  number: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['111-111-1111'] }),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'primary',
        'secondary',
        'home',
        'work',
        'office',
        'mobile',
        'assistant',
        'fax',
        'direct-dial-in',
        'personal',
        'other',
      ]),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const SuffixSchema = v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Jr.'] }))

export type Suffix = v.InferOutput<typeof SuffixSchema>

export const TaxNumberSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['US123945459'] }),
)

export type TaxNumber = v.InferOutput<typeof TaxNumberSchema>

export const LinkedTaxRateSchema = v.partial(
  v.object({
    code: v.pipe(
      v.nullable(v.string()),
      v.description('Tax rate code'),
      v.metadata({ examples: ['N-T'], readOnly: true }),
    ),
    id: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the object.'),
      v.metadata({ examples: ['123456'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of the tax rate'),
      v.metadata({ examples: ['GST on Purchases'], readOnly: true }),
    ),
    rate: v.pipe(
      v.nullable(v.number()),
      v.description('Rate of the tax rate'),
      v.metadata({ examples: [10], readOnly: true }),
    ),
  }),
)

export type LinkedTaxRate = v.InferOutput<typeof LinkedTaxRateSchema>

export const TitleSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The job title of the person.'),
  v.metadata({ examples: ['CEO'] }),
)

export type Title = v.InferOutput<typeof TitleSchema>

export const UpdatedAtSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  v.description('The date and time when the object was last updated.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who last updated the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const WebsiteSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['http://example.com'] }),
  ),
})

export type Website = v.InferOutput<typeof WebsiteSchema>

export const AccountingCustomerSchema = v.strictObject({
  account: v.optional(LinkedLedgerAccountSchema),
  addresses: v.optional(v.array(AddressSchema)),
  bank_accounts: v.optional(v.array(BankAccountSchema)),
  company_name: v.optional(CompanyNameSchema),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  display_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Display ID'),
      v.metadata({ examples: ['EMP00101'] }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Display name'),
      v.metadata({ examples: ['Windsurf Shop'] }),
    ),
  ),
  downstream_id: v.optional(DownstreamIdSchema),
  emails: v.optional(v.array(EmailSchema)),
  first_name: v.optional(FirstNameSchema),
  id: IdSchema,
  individual: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Is this an individual or business customer'),
      v.metadata({ examples: [true] }),
    ),
  ),
  last_name: v.optional(LastNameSchema),
  middle_name: v.optional(MiddleNameSchema),
  notes: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Some notes about this customer'),
      v.metadata({ examples: ['Some notes about this customer'] }),
    ),
  ),
  parent: v.optional(LinkedParentCustomerSchema),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  project: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('If true, indicates this is a Project.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  row_version: v.optional(RowVersionSchema),
  status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])),
      v.description('Customer status'),
      v.metadata({ examples: ['active'] }),
    ),
  ),
  suffix: v.optional(SuffixSchema),
  tax_number: v.optional(TaxNumberSchema),
  tax_rate: v.optional(LinkedTaxRateSchema),
  title: v.optional(TitleSchema),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type AccountingCustomer = v.InferOutput<typeof AccountingCustomerSchema>

export const AccountingEventTypeSchema = v.picklist([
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
])

export type AccountingEventType = v.InferOutput<typeof AccountingEventTypeSchema>

export const AccountingWebhookEventSchema = v.intersect([
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.string(),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
  ),
  v.partial(v.object({ event_type: AccountingEventTypeSchema })),
])

export type AccountingWebhookEvent = v.InferOutput<typeof AccountingWebhookEventSchema>

export const ActiveSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type Active = v.InferOutput<typeof ActiveSchema>

export const BadRequestResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
        v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestValidationError'] }),
    ),
  }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const BalanceSheetSchema = v.strictObject({
  assets: v.pipe(
    v.object({
      current_assets: v.object({
        accounts: v.array(
          v.partial(
            v.object({
              id: IdSchema,
              name: v.pipe(
                v.string(),
                v.description('The name of the current asset account'),
                v.metadata({ examples: ['Accounts Receivable (A/R)'] }),
              ),
              value: v.pipe(
                v.number(),
                v.description('The value of the current asset'),
                v.metadata({ examples: [10000] }),
              ),
            }),
          ),
        ),
        total: v.pipe(
          v.number(),
          v.description('Total current assets'),
          v.metadata({ examples: [100000] }),
        ),
      }),
      fixed_assets: v.object({
        accounts: v.array(
          v.partial(
            v.object({
              id: IdSchema,
              name: v.pipe(
                v.string(),
                v.description('The name of the fixed asset account'),
                v.metadata({ examples: ['Accounts Receivable (A/R)'] }),
              ),
              value: v.pipe(
                v.number(),
                v.description('The value of the fixed asset'),
                v.metadata({ examples: [10000] }),
              ),
            }),
          ),
        ),
        total: v.pipe(
          v.number(),
          v.description('Total fixed assets'),
          v.metadata({ examples: [100000] }),
        ),
      }),
      total: v.pipe(v.number(), v.description('Total assets'), v.metadata({ examples: [100000] })),
    }),
    v.metadata({
      examples: [
        {
          current_assets: {
            accounts: [
              { id: '1', name: 'Accounts Receivable (A/R)', value: 10000 },
              { id: '2', name: 'Accounts Payable (A/P)', value: 10000 },
            ],
            total: 100000,
          },
          fixed_assets: {
            accounts: [
              { id: '1', name: 'Accounts Receivable (A/R)', value: 10000 },
              { id: '2', name: 'Accounts Payable (A/P)', value: 10000 },
            ],
            total: 100000,
          },
          total: 200000,
        },
      ],
    }),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  end_date: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The start date of the report'),
      v.metadata({ examples: ['2017-01-01'] }),
    ),
  ),
  equity: v.pipe(
    v.object({
      items: v.array(
        v.partial(
          v.object({
            id: IdSchema,
            name: v.pipe(
              v.string(),
              v.description('The type of the equity'),
              v.metadata({ examples: ['Retained Earnings'] }),
            ),
            value: v.pipe(
              v.number(),
              v.description('The equity amount'),
              v.metadata({ examples: [10000] }),
            ),
          }),
        ),
      ),
      total: v.pipe(v.number(), v.description('Total equity'), v.metadata({ examples: [100000] })),
    }),
    v.metadata({
      examples: [{ items: [{ id: '1', name: 'Retained Earnings', value: 10000 }], total: 200000 }],
    }),
  ),
  id: v.optional(IdSchema),
  liabilities: v.pipe(
    v.object({
      accounts: v.array(
        v.partial(
          v.object({
            id: IdSchema,
            name: v.pipe(
              v.string(),
              v.description('The name of the liability account'),
              v.metadata({ examples: ['Accounts Payable (A/P)'] }),
            ),
            value: v.pipe(
              v.number(),
              v.description('The value of the liability'),
              v.metadata({ examples: [10000] }),
            ),
          }),
        ),
      ),
      total: v.pipe(
        v.number(),
        v.description('Total liabilities'),
        v.metadata({ examples: [100000] }),
      ),
    }),
    v.metadata({
      examples: [
        { accounts: [{ id: '1', name: 'Accounts Payable (A/P)', value: 10000 }], total: 200000 },
      ],
    }),
  ),
  report_name: v.pipe(
    v.string(),
    v.description('The name of the report'),
    v.metadata({ examples: ['BalanceSheet'] }),
  ),
  start_date: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
    v.description('The start date of the report'),
    v.metadata({ examples: ['2017-01-01'] }),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type BalanceSheet = v.InferOutput<typeof BalanceSheetSchema>

export const BalanceSheetFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      end_date: v.pipe(
        v.string(),
        v.description('Filter by end date. If end date is given, start date is required.'),
        v.metadata({ examples: ['2021-12-31'] }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('Filter by start date. If start date is given, end date is required.'),
        v.metadata({ examples: ['2021-01-01'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ end_date: '2021-12-31', start_date: '2021-01-01' }] }),
)

export type BalanceSheetFilter = v.InferOutput<typeof BalanceSheetFilterSchema>

export const CurrencyRateSchema = v.pipe(
  v.nullable(v.number()),
  v.description('Currency Exchange Rate at the time entity was recorded/generated.'),
  v.metadata({ examples: [0.69] }),
)

export type CurrencyRate = v.InferOutput<typeof CurrencyRateSchema>

export const LinkedInvoiceItemSchema = v.partial(
  v.object({
    code: v.pipe(
      v.nullable(v.string()),
      v.description('User defined item code'),
      v.metadata({ examples: ['120-C'], readOnly: true }),
    ),
    id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
      ),
      v.metadata({ examples: ['12344'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('User defined item name'),
      v.metadata({ examples: ['Model Y'], readOnly: true }),
    ),
  }),
)

export type LinkedInvoiceItem = v.InferOutput<typeof LinkedInvoiceItemSchema>

export const QuantitySchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))

export type Quantity = v.InferOutput<typeof QuantitySchema>

export const UnitOfMeasureSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Description of the unit type the item is sold as, ie: kg, hour.'),
  v.metadata({ examples: ['pc.'] }),
)

export type UnitOfMeasure = v.InferOutput<typeof UnitOfMeasureSchema>

export const UnitPriceSchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [27500.5] }))

export type UnitPrice = v.InferOutput<typeof UnitPriceSchema>

export const BillLineItemSchema = v.partial(
  v.strictObject({
    code: v.pipe(
      v.nullable(v.string()),
      v.description('User defined item code'),
      v.metadata({ examples: ['120-C'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    department_id: v.pipe(
      v.nullable(v.string()),
      v.description('Department id'),
      v.metadata({ examples: ['1234'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('User defined description'),
      v.metadata({
        examples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    discount_percentage: v.pipe(
      v.nullable(v.number()),
      v.description('Discount percentage'),
      v.metadata({ examples: [0.01] }),
    ),
    id: IdSchema,
    item: LinkedInvoiceItemSchema,
    ledger_account: LinkedLedgerAccountSchema,
    line_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Line number in the invoice'),
      v.metadata({ examples: [1] }),
    ),
    location_id: v.pipe(
      v.nullable(v.string()),
      v.description('Location id'),
      v.metadata({ examples: ['1234'] }),
    ),
    quantity: QuantitySchema,
    row_id: v.pipe(v.string(), v.description('Row ID'), v.metadata({ examples: ['12345'] })),
    row_version: RowVersionSchema,
    tax_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Tax amount'),
      v.metadata({ examples: [27500] }),
    ),
    tax_rate: LinkedTaxRateSchema,
    total_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Total amount of the line item'),
      v.metadata({ examples: [27500] }),
    ),
    type: v.pipe(
      v.nullable(v.picklist(['expense_item', 'expense_account'])),
      v.description('Bill Line Item type'),
      v.metadata({ examples: ['expense_account'] }),
    ),
    unit_of_measure: UnitOfMeasureSchema,
    unit_price: UnitPriceSchema,
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type BillLineItem = v.InferOutput<typeof BillLineItemSchema>

export const LinkedSupplierSchema = v.pipe(
  v.nullable(
    v.object({
      address: v.optional(AddressSchema),
      company_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The company name of the supplier.'),
          v.metadata({ examples: ['The boring company'], readOnly: true }),
        ),
      ),
      display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The display name of the supplier.'),
          v.metadata({ examples: ['Windsurf Shop'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the supplier this entity is linked to.'),
        v.metadata({ examples: ['12345'] }),
      ),
    }),
  ),
  v.description('The supplier this entity is linked to.'),
)

export type LinkedSupplier = v.InferOutput<typeof LinkedSupplierSchema>

export const TaxInclusiveSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Amounts are including tax'),
  v.metadata({ examples: [true] }),
)

export type TaxInclusive = v.InferOutput<typeof TaxInclusiveSchema>

export const BillSchema = v.partial(
  v.strictObject({
    balance: v.pipe(
      v.nullable(v.number()),
      v.description('Balance of bill due.'),
      v.metadata({ examples: [27500] }),
    ),
    bill_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date bill was issued - YYYY-MM-DD.'),
      v.metadata({ examples: ['2020-09-30'] }),
    ),
    bill_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10001'] })),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    currency_rate: CurrencyRateSchema,
    deposit: v.pipe(
      v.nullable(v.number()),
      v.description('Amount of deposit made to this bill.'),
      v.metadata({ examples: [0] }),
    ),
    downstream_id: DownstreamIdSchema,
    due_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
      ),
      v.metadata({ examples: ['2020-10-30'] }),
    ),
    id: IdSchema,
    ledger_account: LinkedLedgerAccountSchema,
    line_items: v.array(BillLineItemSchema),
    notes: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['Some notes about this bill.'] }),
    ),
    paid_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
      ),
      v.metadata({ examples: ['2020-10-30'] }),
    ),
    po_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      v.metadata({ examples: ['90000117'] }),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description('Optional bill reference.'),
      v.metadata({ examples: ['123456'] }),
    ),
    row_version: RowVersionSchema,
    status: v.pipe(
      v.nullable(
        v.picklist([
          'draft',
          'submitted',
          'authorised',
          'partially_paid',
          'paid',
          'void',
          'credit',
          'deleted',
        ]),
      ),
      v.description('Invoice status'),
      v.metadata({ examples: ['draft'] }),
    ),
    sub_total: v.pipe(
      v.nullable(v.number()),
      v.description('Sub-total amount, normally before tax.'),
      v.metadata({ examples: [27500] }),
    ),
    supplier: LinkedSupplierSchema,
    tax_code: v.pipe(
      v.nullable(v.string()),
      v.description('Applicable tax id/code override if tax is not supplied on a line item basis.'),
      v.metadata({ examples: ['1234'] }),
    ),
    tax_inclusive: TaxInclusiveSchema,
    terms: v.pipe(
      v.nullable(v.string()),
      v.description('Terms of payment.'),
      v.metadata({ examples: ['Net 30 days'] }),
    ),
    total: v.pipe(
      v.nullable(v.number()),
      v.description('Total amount of bill, including tax.'),
      v.metadata({ examples: [27500] }),
    ),
    total_tax: v.pipe(
      v.nullable(v.number()),
      v.description('Total tax amount applied to this bill.'),
      v.metadata({ examples: [2500] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type Bill = v.InferOutput<typeof BillSchema>

export const SortDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('The direction in which to sort the results'),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const BillsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.literal('updated_at'),
        v.description('The field on which to sort the Bills'),
        v.metadata({ examples: ['updated_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'updated_at', direction: 'desc' }] }),
)

export type BillsSort = v.InferOutput<typeof BillsSortSchema>

export const CustomFieldSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('More information about the custom field'),
      v.metadata({ examples: ['Employee Level'] }),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the custom field.'),
      v.metadata({ examples: ['employee_level'] }),
    ),
  ),
  value: v.optional(
    v.union([
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
      v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
      v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      v.array(v.string()),
    ]),
  ),
})

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const SocialLinkSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
  ),
})

export type SocialLink = v.InferOutput<typeof SocialLinkSchema>

export const TagsSchema = v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CompanySchema = v.strictObject({
  abn_branch: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
      ),
      v.metadata({ examples: ['123'] }),
    ),
  ),
  abn_or_tfn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
      ),
      v.metadata({ examples: ['46 115 614 695'] }),
    ),
  ),
  acn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
      ),
      v.metadata({ examples: ['XXX XXX XXX'] }),
    ),
  ),
  addresses: v.optional(v.array(AddressSchema)),
  annual_revenue: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Annual revenue'),
      v.metadata({ examples: ['+$35m'] }),
    ),
  ),
  bank_accounts: v.optional(v.array(BankAccountSchema)),
  birthday: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date of birth of the person.'),
      v.metadata({ examples: ['2000-08-12'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  created_by: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
  ),
  currency: v.optional(CurrencySchema),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({
        examples: [
          'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
        ],
      }),
    ),
  ),
  emails: v.optional(v.array(EmailSchema)),
  fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
  first_name: v.optional(FirstNameSchema),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  image: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['https://www.spacex.com/static/images/share.jpg'] }),
    ),
  ),
  industry: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Industry'),
      v.metadata({ examples: ['Apparel'] }),
    ),
  ),
  interaction_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ examples: [1], readOnly: true }),
    ),
  ),
  last_activity_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  last_name: v.optional(LastNameSchema),
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
  number_of_employees: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Number of employees'),
      v.metadata({ examples: ['500-1000'] }),
    ),
  ),
  owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  ownership: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Ownership'),
      v.metadata({ examples: ['Public'] }),
    ),
  ),
  parent_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Parent ID'),
      v.metadata({ examples: ['22345'], readOnly: true }),
    ),
  ),
  payee_number: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['78932EN'] }))),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  read_only: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
  row_type: v.optional(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Customer Account'] })),
      }),
    ),
  ),
  sales_tax_number: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12456EN'] })),
  ),
  salutation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
      v.metadata({ examples: ['Mr'] }),
    ),
  ),
  social_links: v.optional(v.array(SocialLinkSchema)),
  status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Open'] }))),
  tags: v.optional(TagsSchema),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  updated_by: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
  ),
  vat_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('VAT number'),
      v.metadata({ examples: ['BE0689615164'] }),
    ),
  ),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type Company = v.InferOutput<typeof CompanySchema>

export const LanguageSchema = v.pipe(
  v.nullable(v.string()),
  v.description('language code according to ISO 639-1. For the United States - EN'),
  v.metadata({ examples: ['EN'] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const SalesTaxNumberSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['111.222.333'] }),
)

export type SalesTaxNumber = v.InferOutput<typeof SalesTaxNumberSchema>

export const CompanyInfoSchema = v.partial(
  v.strictObject({
    addresses: v.array(AddressSchema),
    automated_sales_tax: v.pipe(
      v.boolean(),
      v.description('Whether sales tax is calculated automatically for the company'),
    ),
    company_name: CompanyNameSchema,
    company_start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date when company file was created'),
      v.metadata({ examples: ['2015-06-05'] }),
    ),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    default_sales_tax: LinkedTaxRateSchema,
    emails: v.array(EmailSchema),
    fiscal_year_start_month: v.pipe(
      v.picklist([
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ]),
      v.description('The start month of fiscal year.'),
      v.metadata({ examples: ['January'] }),
    ),
    id: IdSchema,
    language: LanguageSchema,
    legal_name: v.pipe(
      v.string(),
      v.description('The legal name of the company'),
      v.metadata({ examples: ['SpaceX Inc.'] }),
    ),
    phone_numbers: v.array(PhoneNumberSchema),
    row_version: RowVersionSchema,
    sales_tax_enabled: v.pipe(
      v.boolean(),
      v.description('Whether sales tax is enabled for the company'),
    ),
    sales_tax_number: SalesTaxNumberSchema,
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('Based on the status some functionality is enabled or disabled.'),
      v.metadata({ examples: ['active'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type CompanyInfo = v.InferOutput<typeof CompanyInfoSchema>

export const ContactSchema = v.strictObject({
  active: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
  addresses: v.optional(v.array(AddressSchema)),
  birthday: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2000-08-12'] }))),
  company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] }))),
  company_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
  ),
  current_balance: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [10.5] }))),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  department: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Engineering'] }))),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Internal champion'] })),
  ),
  email_domain: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['gmail.com'] }))),
  emails: v.optional(v.array(EmailSchema)),
  fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
  first_call_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  first_email_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
  gender: v.optional(
    v.pipe(
      v.nullable(v.picklist(['male', 'female', 'unisex'])),
      v.metadata({ examples: ['female'] }),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  image: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['https://unavatar.io/elon-musk'], deprecated: true }),
    ),
  ),
  language: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('language code according to ISO 639-1. For the United States - EN'),
      v.metadata({ examples: ['EN'] }),
    ),
  ),
  last_activity_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
  lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['34567'] }))),
  lead_source: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] }))),
  middle_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] }))),
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['Elon Musk'] })),
  owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  photo_url: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The URL of the photo of a person.'),
      v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
    ),
  ),
  prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr.'] }))),
  social_links: v.optional(v.array(SocialLinkSchema)),
  status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['open'] }))),
  suffix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['PhD'] }))),
  tags: v.optional(TagsSchema),
  title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
  type: v.optional(
    v.pipe(
      v.nullable(v.picklist(['customer', 'supplier', 'employee', 'personal'])),
      v.metadata({ examples: ['personal'] }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
  ),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type Contact = v.InferOutput<typeof ContactSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateBillResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['bills'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateBillResponse = v.InferOutput<typeof CreateBillResponseSchema>

export const CreateCreditNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['credit-notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateCreditNoteResponse = v.InferOutput<typeof CreateCreditNoteResponseSchema>

export const CreateCustomerResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['customers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateCustomerResponse = v.InferOutput<typeof CreateCustomerResponseSchema>

export const CreateInvoiceItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoice-items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateInvoiceItemResponse = v.InferOutput<typeof CreateInvoiceItemResponseSchema>

export const InvoiceResponseSchema = v.partial(
  v.object({ downstream_id: DownstreamIdSchema, id: IdSchema }),
)

export type InvoiceResponse = v.InferOutput<typeof InvoiceResponseSchema>

export const CreateInvoiceResponseSchema = v.object({
  data: InvoiceResponseSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoices'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateInvoiceResponse = v.InferOutput<typeof CreateInvoiceResponseSchema>

export const CreateJournalEntryResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['journal-entries'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateJournalEntryResponse = v.InferOutput<typeof CreateJournalEntryResponseSchema>

export const CreateLedgerAccountResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ledger-accounts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateLedgerAccountResponse = v.InferOutput<typeof CreateLedgerAccountResponseSchema>

export const CreatePaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreatePaymentResponse = v.InferOutput<typeof CreatePaymentResponseSchema>

export const CreateSupplierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateSupplierResponse = v.InferOutput<typeof CreateSupplierResponseSchema>

export const CreateTaxRateResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['tax-rates'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateTaxRateResponse = v.InferOutput<typeof CreateTaxRateResponseSchema>

export const LinkedCustomerSchema = v.pipe(
  v.nullable(
    v.object({
      company_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The company name of the customer.'),
          v.metadata({ examples: ['The boring company'], readOnly: true }),
        ),
      ),
      display_id: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The display ID of the customer.'),
          v.metadata({ examples: ['CUST00101'], readOnly: true }),
        ),
      ),
      display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The display name of the customer.'),
          v.metadata({ examples: ['Windsurf Shop'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The ID of the customer this entity is linked to.'),
        v.metadata({ examples: ['12345'] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the customer. Deprecated, use display_name instead.'),
          v.metadata({ examples: ['Windsurf Shop'], deprecated: true }),
        ),
      ),
    }),
  ),
  v.description('The customer this entity is linked to.'),
)

export type LinkedCustomer = v.InferOutput<typeof LinkedCustomerSchema>

export const InvoiceLineItemSchema = v.partial(
  v.strictObject({
    code: v.pipe(
      v.nullable(v.string()),
      v.description('User defined item code'),
      v.metadata({ examples: ['120-C'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    department_id: v.pipe(
      v.nullable(v.string()),
      v.description('Department id'),
      v.metadata({ examples: ['1234'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('User defined description'),
      v.metadata({
        examples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    discount_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Discount amount applied to the line item when supported downstream.'),
      v.metadata({ examples: [19.99] }),
    ),
    discount_percentage: v.pipe(
      v.nullable(v.number()),
      v.description('Discount percentage applied to the line item when supported downstream.'),
      v.metadata({ examples: [0.01] }),
    ),
    id: IdSchema,
    item: LinkedInvoiceItemSchema,
    ledger_account: LinkedLedgerAccountSchema,
    line_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Line number in the invoice'),
      v.metadata({ examples: [1] }),
    ),
    location_id: v.pipe(
      v.nullable(v.string()),
      v.description('Location id'),
      v.metadata({ examples: ['1234'] }),
    ),
    quantity: QuantitySchema,
    row_id: v.pipe(v.string(), v.description('Row ID'), v.metadata({ examples: ['12345'] })),
    row_version: RowVersionSchema,
    tax_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Tax amount'),
      v.metadata({ examples: [27500] }),
    ),
    tax_rate: LinkedTaxRateSchema,
    total_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Total amount of the line item'),
      v.metadata({ examples: [27500] }),
    ),
    type: v.pipe(
      v.nullable(v.picklist(['sales_item', 'discount', 'info', 'sub_total'])),
      v.description('Item type'),
      v.metadata({ examples: ['sales_item'] }),
    ),
    unit_of_measure: UnitOfMeasureSchema,
    unit_price: UnitPriceSchema,
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type InvoiceLineItem = v.InferOutput<typeof InvoiceLineItemSchema>

export const CreditNoteSchema = v.strictObject({
  account: v.optional(LinkedLedgerAccountSchema),
  allocations: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(
            v.nullable(v.number()),
            v.description(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            v.metadata({ examples: [49.99] }),
          ),
          code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
          id: v.pipe(
            v.string(),
            v.description('Unique identifier of entity this payment should be attributed to.'),
            v.metadata({ examples: ['123456'] }),
          ),
          type: v.pipe(
            v.picklist([
              'invoice',
              'order',
              'expense',
              'credit_memo',
              'over_payment',
              'pre_payment',
            ]),
            v.description('Type of entity this payment should be attributed to.'),
          ),
        }),
      ),
    ),
  ),
  balance: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('The balance reflecting any payments made against the transaction.'),
      v.metadata({ examples: [27500] }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  currency_rate: v.optional(CurrencyRateSchema),
  customer: v.optional(LinkedCustomerSchema),
  date_issued: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD'),
      v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
    ),
  ),
  date_paid: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD'),
      v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique identifier representing the entity'),
    v.metadata({ examples: ['123456'], readOnly: true }),
  ),
  line_items: v.optional(v.array(InvoiceLineItemSchema)),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional note to be associated with the credit note.'),
      v.metadata({ examples: ['Some notes about this credit note'] }),
    ),
  ),
  number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Credit note number.'),
      v.metadata({ examples: ['OIT00546'] }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reference message ie: Debit remittance detail.'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  remaining_credit: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Indicates the total credit amount still available to apply towards the payment.',
      ),
      v.metadata({ examples: [27500] }),
    ),
  ),
  row_version: v.optional(RowVersionSchema),
  status: v.optional(
    v.pipe(
      v.picklist(['draft', 'authorised', 'paid', 'voided', 'deleted']),
      v.description('Status of credit notes'),
      v.metadata({ examples: ['authorised'] }),
    ),
  ),
  sub_total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('Sub-total amount, normally before tax.'),
      v.metadata({ examples: [27500] }),
    ),
  ),
  tax_code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Applicable tax id/code override if tax is not supplied on a line item basis.'),
      v.metadata({ examples: ['1234'] }),
    ),
  ),
  tax_inclusive: v.optional(TaxInclusiveSchema),
  terms: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional terms to be associated with the credit note.'),
      v.metadata({ examples: ['Some terms about this credit note'] }),
    ),
  ),
  total_amount: v.pipe(
    v.number(),
    v.description('Amount of transaction'),
    v.metadata({ examples: [49.99] }),
  ),
  total_tax: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('Total tax amount applied to this invoice.'),
      v.metadata({ examples: [2500] }),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.picklist(['accounts_receivable_credit', 'accounts_payable_credit']),
      v.description('Type of payment'),
      v.metadata({ examples: ['accounts_receivable_credit'] }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type CreditNote = v.InferOutput<typeof CreditNoteSchema>

export const CustomersFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      company_name: v.pipe(
        v.string(),
        v.description('Company Name of customer to search for'),
        v.metadata({ examples: ['SpaceX'] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('Display Name of customer to search for'),
        v.metadata({ examples: ['Techno King'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email of customer to search for'),
        v.metadata({ examples: ['elon@spacex.com'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name of customer to search for'),
        v.metadata({ examples: ['Elon'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name of customer to search for'),
        v.metadata({ examples: ['Musk'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        company_name: 'SpaceX',
        display_name: 'Elon Musk',
        email: 'elon@musk.com',
        first_name: 'Elon',
        last_name: 'Musk',
      },
    ],
  }),
)

export type CustomersFilter = v.InferOutput<typeof CustomersFilterSchema>

export const DeleteBillResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['bills'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteBillResponse = v.InferOutput<typeof DeleteBillResponseSchema>

export const DeleteCreditNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['credit-notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteCreditNoteResponse = v.InferOutput<typeof DeleteCreditNoteResponseSchema>

export const DeleteCustomerResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['customers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteCustomerResponse = v.InferOutput<typeof DeleteCustomerResponseSchema>

export const DeleteTaxRateResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['tax-rates'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteTaxRateResponse = v.InferOutput<typeof DeleteTaxRateResponseSchema>

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export type DeleteInvoiceItemResponse = v.InferOutput<typeof DeleteInvoiceItemResponseSchema>

export const DeleteInvoiceResponseSchema = v.object({
  data: InvoiceResponseSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoices'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteInvoiceResponse = v.InferOutput<typeof DeleteInvoiceResponseSchema>

export const DeleteJournalEntryResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['journal-entries'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteJournalEntryResponse = v.InferOutput<typeof DeleteJournalEntryResponseSchema>

export const DeleteLedgerAccountResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ledger-accounts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteLedgerAccountResponse = v.InferOutput<typeof DeleteLedgerAccountResponseSchema>

export const DeletePaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeletePaymentResponse = v.InferOutput<typeof DeletePaymentResponseSchema>

export const DeleteSupplierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['suppliers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteSupplierResponse = v.InferOutput<typeof DeleteSupplierResponseSchema>

export const GetBalanceSheetResponseSchema = v.object({
  data: BalanceSheetSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['BalanceSheets'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetBalanceSheetResponse = v.InferOutput<typeof GetBalanceSheetResponseSchema>

export const GetBillResponseSchema = v.object({
  data: BillSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['bills'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetBillResponse = v.InferOutput<typeof GetBillResponseSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(
        v.string(),
        v.description('Link to navigate to the current page through the API'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
      ),
      next: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
      ),
    }),
  ),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetBillsResponseSchema = v.object({
  data: v.array(BillSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['bills'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetBillsResponse = v.InferOutput<typeof GetBillsResponseSchema>

export const GetCompanyInfoResponseSchema = v.object({
  data: CompanyInfoSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['company-info'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCompanyInfoResponse = v.InferOutput<typeof GetCompanyInfoResponseSchema>

export const GetCreditNoteResponseSchema = v.object({
  data: CreditNoteSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['credit-notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCreditNoteResponse = v.InferOutput<typeof GetCreditNoteResponseSchema>

export const GetCreditNotesResponseSchema = v.object({
  data: v.array(CreditNoteSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['credit-notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCreditNotesResponse = v.InferOutput<typeof GetCreditNotesResponseSchema>

export const GetCustomerResponseSchema = v.object({
  data: AccountingCustomerSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['customers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCustomerResponse = v.InferOutput<typeof GetCustomerResponseSchema>

export const GetCustomersResponseSchema = v.object({
  data: v.array(AccountingCustomerSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['customers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCustomersResponse = v.InferOutput<typeof GetCustomersResponseSchema>

export const InvoiceItemSchema = v.partial(
  v.strictObject({
    active: ActiveSchema,
    asset_account: LinkedLedgerAccountSchema,
    code: v.pipe(
      v.nullable(v.string()),
      v.description('User defined item code'),
      v.metadata({ examples: ['120-C'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    description: v.pipe(
      v.nullable(v.string()),
      v.description('A short description of the item'),
      v.metadata({
        examples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    expense_account: LinkedLedgerAccountSchema,
    id: v.pipe(
      v.string(),
      v.description('The ID of the item.'),
      v.metadata({ examples: ['123456'], readOnly: true }),
    ),
    income_account: LinkedLedgerAccountSchema,
    inventory_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('The date of opening balance if inventory item is tracked - YYYY-MM-DD.'),
      v.metadata({ examples: ['2020-10-30'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Item name'),
      v.metadata({ examples: ['Model Y'] }),
    ),
    purchase_details: v.partial(
      v.object({
        tax_inclusive: TaxInclusiveSchema,
        tax_rate: LinkedTaxRateSchema,
        unit_of_measure: UnitOfMeasureSchema,
        unit_price: UnitPriceSchema,
      }),
    ),
    purchased: v.pipe(
      v.nullable(v.boolean()),
      v.description('Item is available for purchase transactions'),
      v.metadata({ examples: [true] }),
    ),
    quantity: QuantitySchema,
    row_version: RowVersionSchema,
    sales_details: v.partial(
      v.object({
        tax_inclusive: TaxInclusiveSchema,
        tax_rate: LinkedTaxRateSchema,
        unit_of_measure: UnitOfMeasureSchema,
        unit_price: UnitPriceSchema,
      }),
    ),
    sold: v.pipe(
      v.nullable(v.boolean()),
      v.description('Item will be available on sales transactions'),
      v.metadata({ examples: [true] }),
    ),
    taxable: v.pipe(
      v.nullable(v.boolean()),
      v.description('If true, transactions for this item are taxable'),
      v.metadata({ examples: [true] }),
    ),
    tracked: v.pipe(
      v.nullable(v.boolean()),
      v.description('Item is inventoried'),
      v.metadata({ examples: [true] }),
    ),
    type: v.pipe(
      v.nullable(v.picklist(['inventory', 'service', 'other'])),
      v.description('Item type'),
      v.metadata({ examples: ['inventory'] }),
    ),
    unit_price: UnitPriceSchema,
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const GetInvoiceItemResponseSchema = v.object({
  data: InvoiceItemSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoice-items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetInvoiceItemResponse = v.InferOutput<typeof GetInvoiceItemResponseSchema>

export const GetInvoiceItemsResponseSchema = v.object({
  data: v.array(InvoiceItemSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoice-items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetInvoiceItemsResponse = v.InferOutput<typeof GetInvoiceItemsResponseSchema>

export const InvoiceSchema = v.partial(
  v.strictObject({
    balance: v.pipe(
      v.nullable(v.number()),
      v.description('Balance of invoice due.'),
      v.metadata({ examples: [27500] }),
    ),
    billing_address: AddressSchema,
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    currency_rate: CurrencyRateSchema,
    customer: LinkedCustomerSchema,
    customer_memo: v.pipe(
      v.nullable(v.string()),
      v.description('Customer memo'),
      v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
    ),
    deposit: v.pipe(
      v.nullable(v.number()),
      v.description('Amount of deposit made to this invoice.'),
      v.metadata({ examples: [0] }),
    ),
    discount_amount: v.pipe(
      v.nullable(v.number()),
      v.description('Discount amount applied to this invoice.'),
      v.metadata({ examples: [25] }),
    ),
    discount_percentage: v.pipe(
      v.nullable(v.number()),
      v.description('Discount percentage applied to this invoice.'),
      v.metadata({ examples: [5.5] }),
    ),
    downstream_id: DownstreamIdSchema,
    due_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
      ),
      v.metadata({ examples: ['2020-09-30'] }),
    ),
    id: IdSchema,
    invoice_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date invoice was issued - YYYY-MM-DD.'),
      v.metadata({ examples: ['2020-09-30'] }),
    ),
    invoice_sent: v.pipe(
      v.boolean(),
      v.description('Invoice sent to contact/customer.'),
      v.metadata({ examples: [true] }),
    ),
    line_items: v.array(InvoiceLineItemSchema),
    number: v.pipe(
      v.nullable(v.string()),
      v.description('Invoice number.'),
      v.metadata({ examples: ['OIT00546'] }),
    ),
    po_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      ),
      v.metadata({ examples: ['90000117'] }),
    ),
    reference: v.pipe(
      v.nullable(v.string()),
      v.description('Optional invoice reference.'),
      v.metadata({ examples: ['123456'] }),
    ),
    row_version: RowVersionSchema,
    shipping_address: AddressSchema,
    source_document_url: v.pipe(
      v.nullable(v.string()),
      v.description(
        "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
      ),
      v.metadata({ examples: ['https://www.invoicesolution.com/invoice/123456'] }),
    ),
    status: v.pipe(
      v.nullable(
        v.picklist([
          'draft',
          'submitted',
          'authorised',
          'partially_paid',
          'paid',
          'void',
          'credit',
          'deleted',
        ]),
      ),
      v.description('Invoice status'),
      v.metadata({ examples: ['draft'] }),
    ),
    sub_total: v.pipe(
      v.nullable(v.number()),
      v.description('Sub-total amount, normally before tax.'),
      v.metadata({ examples: [27500] }),
    ),
    tax_code: v.pipe(
      v.nullable(v.string()),
      v.description('Applicable tax id/code override if tax is not supplied on a line item basis.'),
      v.metadata({ examples: ['1234'] }),
    ),
    tax_inclusive: TaxInclusiveSchema,
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('Optional invoice template'),
      v.metadata({ examples: ['123456'] }),
    ),
    terms: v.pipe(
      v.nullable(v.string()),
      v.description('Terms of payment.'),
      v.metadata({ examples: ['Net 30 days'] }),
    ),
    total: v.pipe(
      v.nullable(v.number()),
      v.description('Total amount of invoice, including tax.'),
      v.metadata({ examples: [27500] }),
    ),
    total_tax: v.pipe(
      v.nullable(v.number()),
      v.description('Total tax amount applied to this invoice.'),
      v.metadata({ examples: [2500] }),
    ),
    type: v.pipe(
      v.nullable(v.picklist(['standard', 'credit', 'service', 'product', 'supplier', 'other'])),
      v.description('Invoice type'),
      v.metadata({ examples: ['service'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const GetInvoiceResponseSchema = v.object({
  data: InvoiceSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoices'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetInvoiceResponse = v.InferOutput<typeof GetInvoiceResponseSchema>

export const GetInvoicesResponseSchema = v.object({
  data: v.array(InvoiceSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoices'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetInvoicesResponse = v.InferOutput<typeof GetInvoicesResponseSchema>

export const LinkedTrackingCategorySchema = v.nullable(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the tracking category.'),
        v.metadata({ examples: ['123456'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the tracking category.'),
        v.metadata({ examples: ['New York'] }),
      ),
    }),
  ),
)

export type LinkedTrackingCategory = v.InferOutput<typeof LinkedTrackingCategorySchema>

export const JournalEntryLineItemSchema = v.strictObject({
  department_id: v.optional(IdSchema),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('User defined description'),
      v.metadata({
        examples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
  ),
  id: v.optional(IdSchema),
  ledger_account: LinkedLedgerAccountSchema,
  location_id: v.optional(IdSchema),
  tax_amount: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Tax amount'), v.metadata({ examples: [27500] })),
  ),
  tax_rate: v.optional(LinkedTaxRateSchema),
  total_amount: v.pipe(
    v.nullable(v.number()),
    v.description(
      'Debit entries are considered positive, and credit entries are considered negative.',
    ),
    v.metadata({ examples: [27500] }),
  ),
  tracking_category: v.optional(LinkedTrackingCategorySchema),
  type: v.pipe(
    v.picklist(['debit', 'credit']),
    v.description(
      'Debit entries are considered positive, and credit entries are considered negative.',
    ),
    v.metadata({ examples: ['debit'] }),
  ),
})

export type JournalEntryLineItem = v.InferOutput<typeof JournalEntryLineItemSchema>

export const JournalEntrySchema = v.partial(
  v.strictObject({
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    currency_rate: CurrencyRateSchema,
    id: IdSchema,
    journal_symbol: v.pipe(
      v.nullable(v.string()),
      v.description('Journal symbol of the entry. For example IND for indirect costs'),
      v.metadata({ examples: ['IND'] }),
    ),
    line_items: v.pipe(
      v.pipe(v.array(JournalEntryLineItemSchema), v.minLength(2)),
      v.description('Requires a minimum of 2 line items that sum to 0'),
    ),
    memo: v.pipe(
      v.nullable(v.string()),
      v.description('Reference for the journal entry.'),
      v.metadata({ examples: ['Thank you for your business and have a great day!'] }),
    ),
    posted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
    ),
    row_version: RowVersionSchema,
    title: v.pipe(
      v.nullable(v.string()),
      v.description('Journal entry title'),
      v.metadata({
        examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
      }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type JournalEntry = v.InferOutput<typeof JournalEntrySchema>

export const GetJournalEntriesResponseSchema = v.object({
  data: v.array(JournalEntrySchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['journal-entries'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetJournalEntriesResponse = v.InferOutput<typeof GetJournalEntriesResponseSchema>

export const GetJournalEntryResponseSchema = v.object({
  data: JournalEntrySchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['journal-entries'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetJournalEntryResponse = v.InferOutput<typeof GetJournalEntryResponseSchema>

export const LedgerAccountSchema = v.partial(
  v.looseObject({
    active: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the account is active or not.'),
      v.metadata({ examples: [true] }),
    ),
    bank_account: BankAccountSchema,
    categories: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
            name: v.pipe(
              v.string(),
              v.description('The name of the category.'),
              v.metadata({ examples: ['Finance Charges Expense'], readOnly: true }),
            ),
          }),
        ),
      ),
      v.description('The categories of the account.'),
      v.metadata({ readOnly: true }),
    ),
    classification: v.pipe(
      v.nullable(
        v.picklist([
          'asset',
          'equity',
          'expense',
          'liability',
          'revenue',
          'income',
          'other_income',
          'other_expense',
          'costs_of_sales',
        ]),
      ),
      v.description('The classification of account.'),
      v.metadata({ examples: ['asset'] }),
    ),
    code: v.pipe(
      v.nullable(v.string()),
      v.description('The code assigned to the account.'),
      v.metadata({ examples: ['453'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    current_balance: v.pipe(
      v.nullable(v.number()),
      v.description('The current balance of the account.'),
      v.metadata({ examples: [20000] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the account.'),
      v.metadata({ examples: ['Main checking account'] }),
    ),
    display_id: v.pipe(
      v.string(),
      v.description('The human readable display ID used when displaying the account'),
      v.metadata({ examples: ['1-12345'] }),
    ),
    fully_qualified_name: v.pipe(
      v.nullable(v.string()),
      v.description('The fully qualified name of the account.'),
      v.metadata({ examples: ['Asset.Bank.Checking_Account'] }),
    ),
    header: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the account is a header or not.'),
      v.metadata({ examples: [true] }),
    ),
    id: IdSchema,
    last_reconciliation_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'Reconciliation Date means the last calendar day of each Reconciliation Period.',
      ),
      v.metadata({ examples: ['2020-09-30'] }),
    ),
    level: v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] })),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the account.'),
      v.metadata({ examples: ['Bank account'] }),
    ),
    nominal_code: v.pipe(
      v.nullable(v.string()),
      v.description('The nominal code of the ledger account.'),
      v.metadata({ examples: ['N091'], deprecated: true }),
    ),
    opening_balance: v.pipe(
      v.nullable(v.number()),
      v.description('The opening balance of the account.'),
      v.metadata({ examples: [75000] }),
    ),
    parent_account: v.partial(
      v.object({
        display_id: v.pipe(
          v.string(),
          v.description('The human readable display ID used when displaying the parent account'),
          v.metadata({ examples: ['1-1100'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The ID of the parent account.'),
          v.metadata({ examples: ['12345'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the parent account.'),
          v.metadata({ examples: ['Bank Accounts'] }),
        ),
      }),
    ),
    row_version: RowVersionSchema,
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'archived'])),
      v.description('The status of the account.'),
      v.metadata({ examples: ['active'] }),
    ),
    sub_account: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether the account is a sub account or not.'),
      v.metadata({ examples: [false] }),
    ),
    sub_accounts: v.pipe(
      v.array(
        v.partial(
          v.object({
            account_sub_name: v.pipe(
              v.string(),
              v.description('The name of the sub account.'),
              v.metadata({ examples: ['Petty Cash'], readOnly: true }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the sub account.'),
              v.metadata({ examples: ['12345'], readOnly: true }),
            ),
          }),
        ),
      ),
      v.description('The sub accounts of the account.'),
      v.metadata({ readOnly: true }),
    ),
    sub_type: v.pipe(
      v.nullable(v.string()),
      v.description('The sub type of account.'),
      v.metadata({ examples: ['CHECKING_ACCOUNT'] }),
    ),
    tax_rate: LinkedTaxRateSchema,
    tax_type: v.pipe(
      v.nullable(v.string()),
      v.description('The tax type of the account.'),
      v.metadata({ examples: ['NONE'] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of account.'),
      v.metadata({ examples: ['bank'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type LedgerAccount = v.InferOutput<typeof LedgerAccountSchema>

export const GetLedgerAccountResponseSchema = v.object({
  data: LedgerAccountSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ledger-accounts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLedgerAccountResponse = v.InferOutput<typeof GetLedgerAccountResponseSchema>

export const GetLedgerAccountsResponseSchema = v.object({
  data: v.array(LedgerAccountSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ledger-accounts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLedgerAccountsResponse = v.InferOutput<typeof GetLedgerAccountsResponseSchema>

export const PaymentSchema = v.strictObject({
  account: v.optional(LinkedLedgerAccountSchema),
  accounts_receivable_account_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier for the account to allocate payment to.'),
      v.metadata({ examples: ['123456'], deprecated: true }),
    ),
  ),
  accounts_receivable_account_type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Type of accounts receivable account.'),
      v.metadata({ examples: ['Account'], deprecated: true }),
    ),
  ),
  allocations: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(
            v.nullable(v.number()),
            v.description(
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            ),
            v.metadata({ examples: [49.99] }),
          ),
          code: v.pipe(v.string(), v.metadata({ examples: ['N091'], readOnly: true })),
          id: v.pipe(
            v.string(),
            v.description('Unique identifier of entity this payment should be attributed to.'),
            v.metadata({ examples: ['123456'] }),
          ),
          type: v.pipe(
            v.picklist([
              'invoice',
              'order',
              'expense',
              'credit_memo',
              'over_payment',
              'pre_payment',
            ]),
            v.description('Type of entity this payment should be attributed to.'),
          ),
        }),
      ),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  currency_rate: v.optional(CurrencyRateSchema),
  customer: v.optional(LinkedCustomerSchema),
  display_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Payment id to be displayed.'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  downstream_id: v.optional(DownstreamIdSchema),
  id: v.pipe(
    v.string(),
    v.description('Unique identifier representing the entity'),
    v.metadata({ examples: ['123456'], readOnly: true }),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional note to be associated with the payment.'),
      v.metadata({ examples: ['Some notes about this payment'] }),
    ),
  ),
  payment_method: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Payment method name'),
      v.metadata({ examples: ['Credit Card'] }),
    ),
  ),
  payment_method_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier for the payment method.'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  payment_method_reference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional reference message returned by payment method on processing'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  reconciled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Payment has been reconciled'),
      v.metadata({ examples: [true] }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Optional payment reference message ie: Debit remittance detail.'),
      v.metadata({ examples: ['123456'] }),
    ),
  ),
  row_version: v.optional(RowVersionSchema),
  status: v.optional(
    v.pipe(
      v.picklist(['authorised', 'paid', 'voided', 'deleted']),
      v.description('Status of payment'),
      v.metadata({ examples: ['authorised'] }),
    ),
  ),
  supplier: v.optional(LinkedSupplierSchema),
  total_amount: v.pipe(
    v.number(),
    v.description('Amount of payment'),
    v.metadata({ examples: [49.99] }),
  ),
  transaction_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD'),
    v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] }),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'accounts_receivable',
        'accounts_payable',
        'accounts_receivable_credit',
        'accounts_payable_credit',
        'accounts_receivable_overpayment',
        'accounts_payable_overpayment',
        'accounts_receivable_prepayment',
        'accounts_payable_prepayment',
      ]),
      v.description('Type of payment'),
      v.metadata({ examples: ['accounts_receivable'] }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type Payment = v.InferOutput<typeof PaymentSchema>

export const GetPaymentResponseSchema = v.object({
  data: PaymentSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPaymentResponse = v.InferOutput<typeof GetPaymentResponseSchema>

export const GetPaymentsResponseSchema = v.object({
  data: v.array(PaymentSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPaymentsResponse = v.InferOutput<typeof GetPaymentsResponseSchema>

export const ProfitAndLossRecordSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123abc'] }))),
    title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Income'] }))),
    type: v.pipe(v.string(), v.metadata({ examples: ['Record'] })),
    value: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [23992.34] }))),
  }),
  v.metadata({ examples: [{ type: 'Record' }] }),
)

export type ProfitAndLossRecord = v.InferOutput<typeof ProfitAndLossRecordSchema>

type ProfitAndLossRecordsType =
  | (
      | v.InferOutput<typeof ProfitAndLossSectionSchema>
      | v.InferOutput<typeof ProfitAndLossRecordSchema>
    )[]
  | null

export const ProfitAndLossRecordsSchema: v.GenericSchema<ProfitAndLossRecordsType> = v.nullable(
  v.array(v.union([v.lazy(() => ProfitAndLossSectionSchema), ProfitAndLossRecordSchema])),
)

export type ProfitAndLossRecords = v.InferOutput<typeof ProfitAndLossRecordsSchema>

type ProfitAndLossSectionType = {
  id?: (string | null) | undefined
  records?: v.InferOutput<typeof ProfitAndLossRecordsSchema> | undefined
  title?: (string | null) | undefined
  total?: (number | null) | undefined
  type: string
}

export const ProfitAndLossSectionSchema: v.GenericSchema<ProfitAndLossSectionType> = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123abc'] }))),
    records: v.optional(v.lazy(() => ProfitAndLossRecordsSchema)),
    title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Income'] }))),
    total: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [23992.34] }))),
    type: v.pipe(v.string(), v.metadata({ examples: ['Section'] })),
  }),
  v.metadata({ examples: [{ total: 200000 }] }),
)

export type ProfitAndLossSection = v.InferOutput<typeof ProfitAndLossSectionSchema>

export const ProfitAndLossSchema = v.strictObject({
  currency: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
  customer_id: v.optional(
    v.pipe(v.string(), v.description('Customer id'), v.metadata({ examples: ['123'] })),
  ),
  end_date: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The start date of the report'),
      v.metadata({ examples: ['2017-01-01'] }),
    ),
  ),
  expenses: v.pipe(
    v.object({
      records: ProfitAndLossRecordsSchema,
      total: v.pipe(
        v.nullable(v.number()),
        v.description('Total expense'),
        v.metadata({ examples: [100000] }),
      ),
    }),
    v.metadata({
      examples: [
        {
          records: [
            { amount: 10000, id: '123', name: 'Expense 1' },
            { amount: 20000, id: '456', name: 'Expense 2' },
          ],
          total: 200000,
        },
      ],
    }),
  ),
  gross_profit: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          records: ProfitAndLossRecordsSchema,
          total: v.pipe(
            v.nullable(v.number()),
            v.description('Total gross profit'),
            v.metadata({ examples: [100000] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ total: 200000 }] }),
    ),
  ),
  id: v.optional(IdSchema),
  income: v.pipe(
    v.object({
      records: ProfitAndLossRecordsSchema,
      total: v.pipe(
        v.nullable(v.number()),
        v.description('Total income'),
        v.metadata({ examples: [100000] }),
      ),
    }),
    v.metadata({
      examples: [
        {
          records: [
            { amount: 10000, id: '123', name: 'Income 1' },
            { amount: 20000, id: '456', name: 'Income 2' },
          ],
          total: 200000,
        },
      ],
    }),
  ),
  net_income: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          records: ProfitAndLossRecordsSchema,
          total: v.pipe(
            v.nullable(v.number()),
            v.description('Total net income'),
            v.metadata({ examples: [100000] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ total: 200000 }] }),
    ),
  ),
  net_operating_income: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          records: ProfitAndLossRecordsSchema,
          total: v.pipe(
            v.nullable(v.number()),
            v.description('Total net operating income'),
            v.metadata({ examples: [100000] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ total: 200000 }] }),
    ),
  ),
  report_name: v.pipe(
    v.string(),
    v.description('The name of the report'),
    v.metadata({ examples: ['ProfitAndLoss'] }),
  ),
  start_date: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
      v.description('The start date of the report'),
      v.metadata({ examples: ['2017-01-01'] }),
    ),
  ),
})

export type ProfitAndLoss = v.InferOutput<typeof ProfitAndLossSchema>

export const GetProfitAndLossResponseSchema = v.object({
  data: ProfitAndLossSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ProfitAndLosses'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetProfitAndLossResponse = v.InferOutput<typeof GetProfitAndLossResponseSchema>

export const SupplierSchema = v.strictObject({
  account: v.optional(LinkedLedgerAccountSchema),
  addresses: v.optional(v.array(AddressSchema)),
  bank_accounts: v.optional(v.array(BankAccountSchema)),
  company_name: v.optional(CompanyNameSchema),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  display_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Display ID'),
      v.metadata({ examples: ['EMP00101'] }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Display name'),
      v.metadata({ examples: ['Windsurf Shop'] }),
    ),
  ),
  downstream_id: v.optional(DownstreamIdSchema),
  emails: v.optional(v.array(EmailSchema)),
  first_name: v.optional(FirstNameSchema),
  id: IdSchema,
  individual: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('Is this an individual or business supplier'),
      v.metadata({ examples: [true] }),
    ),
  ),
  last_name: v.optional(LastNameSchema),
  middle_name: v.optional(MiddleNameSchema),
  notes: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Some notes about this supplier'),
      v.metadata({ examples: ['Some notes about this supplier'] }),
    ),
  ),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  row_version: v.optional(RowVersionSchema),
  status: v.optional(
    v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])),
      v.description('Supplier status'),
      v.metadata({ examples: ['active'] }),
    ),
  ),
  suffix: v.optional(SuffixSchema),
  tax_number: v.optional(TaxNumberSchema),
  tax_rate: v.optional(LinkedTaxRateSchema),
  title: v.optional(TitleSchema),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type Supplier = v.InferOutput<typeof SupplierSchema>

export const GetSupplierResponseSchema = v.object({
  data: SupplierSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['suppliers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetSupplierResponse = v.InferOutput<typeof GetSupplierResponseSchema>

export const GetSuppliersResponseSchema = v.object({
  data: v.array(SupplierSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['suppliers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetSuppliersResponse = v.InferOutput<typeof GetSuppliersResponseSchema>

export const TaxRateSchema = v.partial(
  v.strictObject({
    code: v.pipe(
      v.nullable(v.string()),
      v.description('Tax code assigned to identify this tax rate.'),
      v.metadata({ examples: ['ABN'] }),
    ),
    components: v.nullable(
      v.array(
        v.partial(
          v.object({
            compound: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
            id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['10'] })),
            name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['GST'] })),
            rate: v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
          }),
        ),
      ),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Description of tax rate'),
      v.metadata({ examples: ['Reduced rate GST Purchases'] }),
    ),
    effective_tax_rate: v.pipe(
      v.nullable(v.number()),
      v.description('Effective tax rate'),
      v.metadata({ examples: [10] }),
    ),
    id: v.pipe(
      v.nullable(v.string()),
      v.description('ID assigned to identify this tax rate.'),
      v.metadata({ examples: ['1234'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Name assigned to identify this tax rate.'),
      v.metadata({ examples: ['GST on Purchases'] }),
    ),
    original_tax_rate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    report_tax_type: v.pipe(
      v.nullable(v.string()),
      v.description('Report Tax type to aggregate tax collected or paid for reporting purposes'),
      v.metadata({ examples: ['NONE'] }),
    ),
    row_version: RowVersionSchema,
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'archived'])),
      v.description('Tax rate status'),
      v.metadata({ examples: ['active'] }),
    ),
    tax_payable_account_id: v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier for the account for tax collected.'),
      v.metadata({ examples: ['123456'] }),
    ),
    tax_remitted_account_id: v.pipe(
      v.nullable(v.string()),
      v.description('Unique identifier for the account for tax remitted.'),
      v.metadata({ examples: ['123456'] }),
    ),
    total_tax_rate: v.pipe(
      v.nullable(v.number()),
      v.description('Not compounded sum of the components of a tax rate'),
      v.metadata({ examples: [10] }),
    ),
    type: v.pipe(
      v.nullable(v.string()),
      v.description('Tax type used to indicate the source of tax collected or paid'),
      v.metadata({ examples: ['NONE'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type TaxRate = v.InferOutput<typeof TaxRateSchema>

export const GetTaxRateResponseSchema = v.object({
  data: TaxRateSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['tax-rates'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTaxRateResponse = v.InferOutput<typeof GetTaxRateResponseSchema>

export const GetTaxRatesResponseSchema = v.object({
  data: v.array(TaxRateSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['tax-rates'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTaxRatesResponse = v.InferOutput<typeof GetTaxRatesResponseSchema>

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemAssetAccount = v.InferOutput<typeof InvoiceItemAssetAccountSchema>

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemExpenseAccount = v.InferOutput<typeof InvoiceItemExpenseAccountSchema>

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemIncomeAccount = v.InferOutput<typeof InvoiceItemIncomeAccountSchema>

export const InvoiceItemsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of Invoice Items to search for'),
        v.metadata({ examples: ['Widgets Large'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'Widgets Large' }] }),
)

export type InvoiceItemsFilter = v.InferOutput<typeof InvoiceItemsFilterSchema>

export const InvoicesSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.literal('updated_at'),
        v.description('The field on which to sort the Invoices'),
        v.metadata({ examples: ['updated_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'updated_at', direction: 'desc' }] }),
)

export type InvoicesSort = v.InferOutput<typeof InvoicesSortSchema>

export const LedgerAccountsSchema = v.array(LedgerAccountSchema)

export type LedgerAccounts = v.InferOutput<typeof LedgerAccountsSchema>

export const NotFoundResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unknown Widget'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [404] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['EntityNotFoundError'] }),
    ),
  }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        ),
        v.object({}),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Implemented'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unmapped Attribute'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [501] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['MappingError'] }),
    ),
  }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = v.partial(
  v.looseObject({
    example_downstream_property: v.pipe(
      v.string(),
      v.description(
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
      ),
    ),
  }),
)

export type PassThroughQuery = v.InferOutput<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({ examples: ['You have reached your limit of 2000'] }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Payment Required'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Request Limit Reached'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [402] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestLimitError'] }),
    ),
  }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const ProfitAndLossFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      customer_id: v.pipe(
        v.string(),
        v.description('Filter by customer id'),
        v.metadata({ examples: ['123abc'] }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('Filter by end date. If end date is given, start date is required.'),
        v.metadata({ examples: ['2021-12-31'] }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('Filter by start date. If start date is given, end date is required.'),
        v.metadata({ examples: ['2021-01-01'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [{ customer_id: '123abc', end_date: '2021-12-31', start_date: '2021-01-01' }],
  }),
)

export type ProfitAndLossFilter = v.InferOutput<typeof ProfitAndLossFilterSchema>

export const SuppliersFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      company_name: v.pipe(
        v.string(),
        v.description('Company Name of supplier to search for'),
        v.metadata({ examples: ['SpaceX'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email of supplier to search for'),
        v.metadata({ examples: ['elon@spacex.com'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ company_name: 'SpaceX', email: 'elon@musk.com' }] }),
)

export type SuppliersFilter = v.InferOutput<typeof SuppliersFilterSchema>

export const TaxRatesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      assets: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if tax rate can be used for asset accounts'),
        v.metadata({ examples: [true] }),
      ),
      equity: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if tax rate can be used for equity accounts'),
        v.metadata({ examples: [true] }),
      ),
      expenses: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if tax rate can be used for expense accounts'),
        v.metadata({ examples: [true] }),
      ),
      liabilities: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if tax rate can be used for liability accounts'),
        v.metadata({ examples: [true] }),
      ),
      revenue: v.pipe(
        v.boolean(),
        v.description('Boolean to describe if tax rate can be used for revenue accounts'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({
    examples: [{ assets: true, equity: true, expenses: true, liabilities: true, revenue: true }],
  }),
)

export type TaxRatesFilter = v.InferOutput<typeof TaxRatesFilterSchema>

export const TooManyRequestsResponseSchema = v.partial(
  v.object({
    detail: v.partial(v.object({ context: v.string(), error: v.any() })),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      ),
      v.metadata({ examples: ['Too Many Requests'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Connector Rate Limit Error'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [429] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['ConnectorRateLimitError'] }),
    ),
  }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unauthorized Request'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [401] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['UnauthorizedError'] }),
    ),
  }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestHeadersValidationError'] }),
    ),
  }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unprocessable Entity'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid State'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [422] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['InvalidStateError'] }),
    ),
  }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateBillResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['bills'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateBillResponse = v.InferOutput<typeof UpdateBillResponseSchema>

export const UpdateCreditNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['credit-notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateCreditNoteResponse = v.InferOutput<typeof UpdateCreditNoteResponseSchema>

export const UpdateCustomerResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['customers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateCustomerResponse = v.InferOutput<typeof UpdateCustomerResponseSchema>

export const UpdateInvoiceItemsResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoice-items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateInvoiceItemsResponse = v.InferOutput<typeof UpdateInvoiceItemsResponseSchema>

export const UpdateInvoiceResponseSchema = v.object({
  data: InvoiceResponseSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['invoices'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateInvoiceResponse = v.InferOutput<typeof UpdateInvoiceResponseSchema>

export const UpdateJournalEntryResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['journal-entries'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['quickbooks'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateJournalEntryResponse = v.InferOutput<typeof UpdateJournalEntryResponseSchema>

export const UpdateLedgerAccountResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ledger-accounts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateLedgerAccountResponse = v.InferOutput<typeof UpdateLedgerAccountResponseSchema>

export const UpdatePaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['payments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdatePaymentResponse = v.InferOutput<typeof UpdatePaymentResponseSchema>

export const UpdateSupplierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['suppliers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateSupplierResponse = v.InferOutput<typeof UpdateSupplierResponseSchema>

export const UpdateTaxRateResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['tax-rates'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['xero'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateTaxRateResponse = v.InferOutput<typeof UpdateTaxRateResponseSchema>

export const ApplicationIdParamsSchema = v.string()
export const BalanceSheetFilterParamsSchema = BalanceSheetFilterSchema
export const BillsSortParamsSchema = BillsSortSchema
export const ConsumerIdParamsSchema = v.string()
export const CursorParamsSchema = v.nullable(v.string())
export const CustomersFilterParamsSchema = CustomersFilterSchema
export const FieldsParamsSchema = v.nullable(v.string())
export const IdParamsSchema = v.string()
export const InvoiceItemsFilterParamsSchema = InvoiceItemsFilterSchema
export const InvoicesSortParamsSchema = InvoicesSortSchema
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(200),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const PassThroughParamsSchema = PassThroughQuerySchema
export const ProfitAndLossFilterParamsSchema = ProfitAndLossFilterSchema
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ServiceIdParamsSchema = v.string()
export const SuppliersFilterParamsSchema = SuppliersFilterSchema
export const TaxRatesFilterParamsSchema = TaxRatesFilterSchema

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CompanyInfoResponse = {
  content: { 'application/json': { schema: CompanyInfoSchema } },
  description: 'Company Info',
}
export const CreateBillResponseResponse = {
  content: { 'application/json': { schema: CreateBillResponseSchema } },
  description: 'Bill created',
}
export const CreateCreditNoteResponseResponse = {
  content: { 'application/json': { schema: CreateCreditNoteResponseSchema } },
  description: 'Credit Note created',
}
export const CreateCustomerResponseResponse = {
  content: { 'application/json': { schema: CreateCustomerResponseSchema } },
  description: 'Customers',
}
export const CreateInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: CreateInvoiceItemResponseSchema } },
  description: 'InvoiceItems',
}
export const CreateInvoiceResponseResponse = {
  content: { 'application/json': { schema: CreateInvoiceResponseSchema } },
  description: 'Invoice created',
}
export const CreateJournalEntryResponseResponse = {
  content: { 'application/json': { schema: CreateJournalEntryResponseSchema } },
  description: 'JournalEntries',
}
export const CreateLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: CreateLedgerAccountResponseSchema } },
  description: 'LedgerAccount created',
}
export const CreatePaymentResponseResponse = {
  content: { 'application/json': { schema: CreatePaymentResponseSchema } },
  description: 'Payment created',
}
export const CreateSupplierResponseResponse = {
  content: { 'application/json': { schema: CreateSupplierResponseSchema } },
  description: 'Supplier created',
}
export const CreateTaxRateResponseResponse = {
  content: { 'application/json': { schema: CreateTaxRateResponseSchema } },
  description: 'TaxRate created',
}
export const DeleteBillResponseResponse = {
  content: { 'application/json': { schema: DeleteBillResponseSchema } },
  description: 'Bill deleted',
}
export const DeleteCreditNoteResponseResponse = {
  content: { 'application/json': { schema: DeleteCreditNoteResponseSchema } },
  description: 'Credit Note deleted',
}
export const DeleteCustomerResponseResponse = {
  content: { 'application/json': { schema: DeleteCustomerResponseSchema } },
  description: 'Customers',
}
export const DeleteInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: DeleteTaxRateResponseSchema } },
  description: 'InvoiceItems',
}
export const DeleteInvoiceResponseResponse = {
  content: { 'application/json': { schema: DeleteInvoiceResponseSchema } },
  description: 'Invoice deleted',
}
export const DeleteJournalEntryResponseResponse = {
  content: { 'application/json': { schema: DeleteJournalEntryResponseSchema } },
  description: 'JournalEntries',
}
export const DeleteLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: DeleteLedgerAccountResponseSchema } },
  description: 'LedgerAccount deleted',
}
export const DeletePaymentResponseResponse = {
  content: { 'application/json': { schema: DeletePaymentResponseSchema } },
  description: 'Payment deleted',
}
export const DeleteSupplierResponseResponse = {
  content: { 'application/json': { schema: DeleteSupplierResponseSchema } },
  description: 'Supplier deleted',
}
export const DeleteTaxRateResponseResponse = {
  content: { 'application/json': { schema: DeleteTaxRateResponseSchema } },
  description: 'TaxRates deleted',
}
export const GetBalanceSheetResponseResponse = {
  content: { 'application/json': { schema: GetBalanceSheetResponseSchema } },
  description: 'BalanceSheet',
}
export const GetBillResponseResponse = {
  content: { 'application/json': { schema: GetBillResponseSchema } },
  description: 'Bill',
}
export const GetBillsResponseResponse = {
  content: { 'application/json': { schema: GetBillsResponseSchema } },
  description: 'Bills',
}
export const GetCompanyInfoResponseResponse = {
  content: { 'application/json': { schema: GetCompanyInfoResponseSchema } },
  description: 'CompanyInfo',
}
export const GetCreditNoteResponseResponse = {
  content: { 'application/json': { schema: GetCreditNoteResponseSchema } },
  description: 'Credit Note',
}
export const GetCreditNotesResponseResponse = {
  content: { 'application/json': { schema: GetCreditNotesResponseSchema } },
  description: 'Credit Notes',
}
export const GetCustomerResponseResponse = {
  content: { 'application/json': { schema: GetCustomerResponseSchema } },
  description: 'Customer',
}
export const GetCustomersResponseResponse = {
  content: { 'application/json': { schema: GetCustomersResponseSchema } },
  description: 'Customers',
}
export const GetInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: GetInvoiceItemResponseSchema } },
  description: 'InvoiceItems',
}
export const GetInvoiceItemsResponseResponse = {
  content: { 'application/json': { schema: GetInvoiceItemsResponseSchema } },
  description: 'InvoiceItems',
}
export const GetInvoiceResponseResponse = {
  content: { 'application/json': { schema: GetInvoiceResponseSchema } },
  description: 'Invoice',
}
export const GetInvoicesResponseResponse = {
  content: { 'application/json': { schema: GetInvoicesResponseSchema } },
  description: 'Invoices',
}
export const GetJournalEntriesResponseResponse = {
  content: { 'application/json': { schema: GetJournalEntriesResponseSchema } },
  description: 'JournalEntry',
}
export const GetJournalEntryResponseResponse = {
  content: { 'application/json': { schema: GetJournalEntryResponseSchema } },
  description: 'JournalEntries',
}
export const GetLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: GetLedgerAccountResponseSchema } },
  description: 'LedgerAccount',
}
export const GetLedgerAccountsResponseResponse = {
  content: { 'application/json': { schema: GetLedgerAccountsResponseSchema } },
  description: 'LedgerAccounts',
}
export const GetPaymentResponseResponse = {
  content: { 'application/json': { schema: GetPaymentResponseSchema } },
  description: 'Payment',
}
export const GetPaymentsResponseResponse = {
  content: { 'application/json': { schema: GetPaymentsResponseSchema } },
  description: 'Payments',
}
export const GetProfitAndLossResponseResponse = {
  content: { 'application/json': { schema: GetProfitAndLossResponseSchema } },
  description: 'Profit & Loss Report',
}
export const GetSupplierResponseResponse = {
  content: { 'application/json': { schema: GetSupplierResponseSchema } },
  description: 'Supplier',
}
export const GetSuppliersResponseResponse = {
  content: { 'application/json': { schema: GetSuppliersResponseSchema } },
  description: 'Suppliers',
}
export const GetTaxRateResponseResponse = {
  content: { 'application/json': { schema: GetTaxRateResponseSchema } },
  description: 'TaxRate',
}
export const GetTaxRatesResponseResponse = {
  content: { 'application/json': { schema: GetTaxRatesResponseSchema } },
  description: 'TaxRates',
}
export const JournalEntryResponse = {
  content: { 'application/json': { schema: JournalEntrySchema } },
  description: 'JournalEntries',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: TooManyRequestsResponseSchema } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateBillResponseResponse = {
  content: { 'application/json': { schema: UpdateBillResponseSchema } },
  description: 'Bill Updated',
}
export const UpdateCreditNoteResponseResponse = {
  content: { 'application/json': { schema: UpdateCreditNoteResponseSchema } },
  description: 'Credit Note updated',
}
export const UpdateCustomerResponseResponse = {
  content: { 'application/json': { schema: UpdateCustomerResponseSchema } },
  description: 'Customers',
}
export const UpdateInvoiceItemResponseResponse = {
  content: { 'application/json': { schema: UpdateInvoiceItemsResponseSchema } },
  description: 'InvoiceItems',
}
export const UpdateInvoiceResponseResponse = {
  content: { 'application/json': { schema: UpdateInvoiceResponseSchema } },
  description: 'Invoice updated',
}
export const UpdateJournalEntryResponseResponse = {
  content: { 'application/json': { schema: UpdateJournalEntryResponseSchema } },
  description: 'JournalEntries',
}
export const UpdateLedgerAccountResponseResponse = {
  content: { 'application/json': { schema: UpdateLedgerAccountResponseSchema } },
  description: 'LedgerAccount updated',
}
export const UpdatePaymentResponseResponse = {
  content: { 'application/json': { schema: UpdatePaymentResponseSchema } },
  description: 'Payment Updated',
}
export const UpdateSupplierResponseResponse = {
  content: { 'application/json': { schema: UpdateSupplierResponseSchema } },
  description: 'Supplier updated',
}
export const UpdateTaxRateResponseResponse = {
  content: { 'application/json': { schema: UpdateTaxRateResponseSchema } },
  description: 'TaxRate updated',
}

export const getAccountingBalanceSheetHandler = defineHandler({
  query: v.object({
    pass_through: v.optional(PassThroughQuerySchema),
    filter: v.optional(BalanceSheetFilterSchema),
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetBalanceSheetResponseSchema,
})

export const getAccountingBillsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(BillsSortSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetBillsResponseSchema,
})

export const postAccountingBillsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: BillSchema,
  response: CreateBillResponseSchema,
})

export const getAccountingBillsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetBillResponseSchema,
})

export const deleteAccountingBillsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteBillResponseSchema,
})

export const patchAccountingBillsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: BillSchema,
  response: UpdateBillResponseSchema,
})

export const getAccountingCompanyInfoHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCompanyInfoResponseSchema,
})

export const getAccountingCreditNotesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCreditNotesResponseSchema,
})

export const postAccountingCreditNotesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: CreditNoteSchema,
  response: CreateCreditNoteResponseSchema,
})

export const getAccountingCreditNotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCreditNoteResponseSchema,
})

export const deleteAccountingCreditNotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteCreditNoteResponseSchema,
})

export const patchAccountingCreditNotesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: CreditNoteSchema,
  response: UpdateCreditNoteResponseSchema,
})

export const getAccountingCustomersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    filter: v.optional(CustomersFilterSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCustomersResponseSchema,
})

export const postAccountingCustomersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: AccountingCustomerSchema,
  response: CreateCustomerResponseSchema,
})

export const getAccountingCustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCustomerResponseSchema,
})

export const deleteAccountingCustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteCustomerResponseSchema,
})

export const patchAccountingCustomersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: AccountingCustomerSchema,
  response: UpdateCustomerResponseSchema,
})

export const getAccountingInvoiceItemsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    filter: v.optional(InvoiceItemsFilterSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetInvoiceItemsResponseSchema,
})

export const postAccountingInvoiceItemsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: InvoiceItemSchema,
  response: CreateInvoiceItemResponseSchema,
})

export const getAccountingInvoiceItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetInvoiceItemResponseSchema,
})

export const deleteAccountingInvoiceItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteTaxRateResponseSchema,
})

export const patchAccountingInvoiceItemsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: InvoiceItemSchema,
  response: UpdateInvoiceItemsResponseSchema,
})

export const getAccountingInvoicesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(InvoicesSortSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetInvoicesResponseSchema,
})

export const postAccountingInvoicesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: InvoiceSchema,
  response: CreateInvoiceResponseSchema,
})

export const getAccountingInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetInvoiceResponseSchema,
})

export const deleteAccountingInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteInvoiceResponseSchema,
})

export const patchAccountingInvoicesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: InvoiceSchema,
  response: UpdateInvoiceResponseSchema,
})

export const getAccountingJournalEntriesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetJournalEntriesResponseSchema,
})

export const postAccountingJournalEntriesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: JournalEntrySchema,
  response: CreateJournalEntryResponseSchema,
})

export const getAccountingJournalEntriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetJournalEntryResponseSchema,
})

export const deleteAccountingJournalEntriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteJournalEntryResponseSchema,
})

export const patchAccountingJournalEntriesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: JournalEntrySchema,
  response: UpdateJournalEntryResponseSchema,
})

export const getAccountingLedgerAccountsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetLedgerAccountsResponseSchema,
})

export const postAccountingLedgerAccountsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: LedgerAccountSchema,
  response: CreateLedgerAccountResponseSchema,
})

export const getAccountingLedgerAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetLedgerAccountResponseSchema,
})

export const deleteAccountingLedgerAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteLedgerAccountResponseSchema,
})

export const patchAccountingLedgerAccountsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: LedgerAccountSchema,
  response: UpdateLedgerAccountResponseSchema,
})

export const getAccountingPaymentsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPaymentsResponseSchema,
})

export const postAccountingPaymentsHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: PaymentSchema,
  response: CreatePaymentResponseSchema,
})

export const getAccountingPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPaymentResponseSchema,
})

export const deleteAccountingPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeletePaymentResponseSchema,
})

export const patchAccountingPaymentsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: PaymentSchema,
  response: UpdatePaymentResponseSchema,
})

export const getAccountingProfitAndLossHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(ProfitAndLossFilterSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetProfitAndLossResponseSchema,
})

export const getAccountingSuppliersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    filter: v.optional(SuppliersFilterSchema),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetSuppliersResponseSchema,
})

export const postAccountingSuppliersHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: SupplierSchema,
  response: CreateSupplierResponseSchema,
})

export const getAccountingSuppliersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetSupplierResponseSchema,
})

export const deleteAccountingSuppliersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteSupplierResponseSchema,
})

export const patchAccountingSuppliersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: SupplierSchema,
  response: UpdateSupplierResponseSchema,
})

export const getAccountingTaxRatesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    filter: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            assets: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Boolean to describe if tax rate can be used for asset accounts'),
              v.metadata({ examples: [true] }),
            ),
            equity: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Boolean to describe if tax rate can be used for equity accounts'),
              v.metadata({ examples: [true] }),
            ),
            expenses: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Boolean to describe if tax rate can be used for expense accounts'),
              v.metadata({ examples: [true] }),
            ),
            liabilities: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Boolean to describe if tax rate can be used for liability accounts'),
              v.metadata({ examples: [true] }),
            ),
            revenue: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Boolean to describe if tax rate can be used for revenue accounts'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
          ],
        }),
      ),
    ),
    pass_through: v.optional(PassThroughQuerySchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTaxRatesResponseSchema,
})

export const postAccountingTaxRatesHandler = defineHandler({
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TaxRateSchema,
  response: CreateTaxRateResponseSchema,
})

export const getAccountingTaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetTaxRateResponseSchema,
})

export const deleteAccountingTaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: DeleteTaxRateResponseSchema,
})

export const patchAccountingTaxRatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    raw: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  json: TaxRateSchema,
  response: UpdateTaxRateResponseSchema,
})
