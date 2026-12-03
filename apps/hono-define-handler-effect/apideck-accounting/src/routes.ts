import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LinkedLedgerAccountSchema = Schema.NullOr(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The code assigned to the account.',
        jsonSchemaExamples: ['453'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the account.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the account.',
        jsonSchemaExamples: ['Bank account'],
        readOnly: true,
      }),
    ),
    nominal_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The nominal code of the account.',
        jsonSchemaExamples: ['N091'],
      }),
    ),
  }),
)

export type LinkedLedgerAccount = Schema.Schema.Type<typeof LinkedLedgerAccountSchema>

export const RowVersionSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  jsonSchemaExamples: ['1-12345'],
})

export type RowVersion = Schema.Schema.Type<typeof RowVersionSchema>

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of city.',
        jsonSchemaExamples: ['San Francisco'],
      }),
    ),
    contact_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    ),
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'country code according to ISO 3166-1 alpha-2.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    county: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Address field that holds a sublocality, such as a county',
        jsonSchemaExamples: ['Santa Clara'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    ),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['122-111-1111'] }),
    ),
    id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['123'] })),
    latitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['40.759211'] }),
    ),
    line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        jsonSchemaExamples: ['Main street'],
      }),
    ),
    line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 2 of the address',
        jsonSchemaExamples: ['apt #'],
      }),
    ),
    line3: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 3 of the address',
        jsonSchemaExamples: ['Suite #'],
      }),
    ),
    line4: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Line 4 of the address',
        jsonSchemaExamples: ['delivery instructions'],
      }),
    ),
    longitude: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['-73.984638'] }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['HQ US'] }),
    ),
    phone_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    ),
    postal_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Zip code or equivalent.',
        jsonSchemaExamples: ['94104'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    salutation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr'] }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of state',
        jsonSchemaExamples: ['CA'],
      }),
    ),
    street_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Street number',
        jsonSchemaExamples: ['25'],
      }),
    ),
    string: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['25 Spring Street, Blackburn, VIC 3130'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals([
        'primary',
        'secondary',
        'home',
        'office',
        'shipping',
        'billing',
        'other',
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
    website: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['https://elonmusk.com'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'contact_name',
        'country',
        'county',
        'email',
        'fax',
        'id',
        'latitude',
        'line1',
        'line2',
        'line3',
        'line4',
        'longitude',
        'name',
        'phone_number',
        'postal_code',
        'row_version',
        'salutation',
        'state',
        'street_number',
        'string',
        'type',
        'website',
      ].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CurrencySchema = Schema.NullOr(
  Schema.Literals([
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
).annotate({
  description:
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  jsonSchemaExamples: ['USD'],
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const BankAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    account_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name which you used in opening your bank account.',
        jsonSchemaExamples: ['SPACEX LLC'],
      }),
    ),
    account_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
        jsonSchemaExamples: ['123465'],
      }),
    ),
    account_type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['bank_account', 'credit_card', 'other'])).annotate({
        description: 'The type of bank account.',
        jsonSchemaExamples: ['credit_card'],
      }),
    ),
    bank_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
        jsonSchemaExamples: ['BNH'],
      }),
    ),
    bic: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['AUDSCHGGXXX'] }),
    ),
    branch_identifier: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
        jsonSchemaExamples: ['001'],
      }),
    ),
    bsb_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
        jsonSchemaExamples: ['062-001'],
      }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    iban: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CH2989144532982975332'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_name',
        'account_number',
        'account_type',
        'bank_code',
        'bic',
        'branch_identifier',
        'bsb_number',
        'currency',
        'iban',
      ].includes(key),
    ),
  ),
)

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const CompanyNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The name of the company.',
  jsonSchemaExamples: ['SpaceX'],
})

export type CompanyName = Schema.Schema.Type<typeof CompanyNameSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The date and time when the object was created.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const CreatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who created the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type CreatedBy = Schema.Schema.Type<typeof CreatedBySchema>

export const DownstreamIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The third-party API ID of original entity',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type DownstreamId = Schema.Schema.Type<typeof DownstreamIdSchema>

export const EmailSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123'] })),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'billing', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['email', 'id', 'type'].includes(key)),
  ),
)

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const FirstNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The first name of the person.',
  jsonSchemaExamples: ['Elon'],
})

export type FirstName = Schema.Schema.Type<typeof FirstNameSchema>

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type Id = Schema.Schema.Type<typeof IdSchema>

export const LastNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The last name of the person.',
  jsonSchemaExamples: ['Musk'],
})

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

export const MiddleNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Middle name of the person.',
  jsonSchemaExamples: ['D.'],
})

export type MiddleName = Schema.Schema.Type<typeof MiddleNameSchema>

export const LinkedParentCustomerSchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The parent ID of the customer this entity is linked to.',
      jsonSchemaExamples: ['12345'],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the parent customer.',
        jsonSchemaExamples: ['Windsurf Shop'],
      }),
    ),
  }),
).annotate({ description: 'The parent customer this entity is linked to.' })

export type LinkedParentCustomer = Schema.Schema.Type<typeof LinkedParentCustomerSchema>

export const PhoneNumberSchema = Schema.StructWithRest(
  Schema.Struct({
    area_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['323'] }),
    ),
    country_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
    ),
    extension: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['105'] }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['111-111-1111'] }),
    type: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['primary'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['area_code', 'country_code', 'extension', 'id', 'number', 'type'].includes(key),
    ),
  ),
)

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const SuffixSchema = Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Jr.'] })

export type Suffix = Schema.Schema.Type<typeof SuffixSchema>

export const TaxNumberSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: ['US123945459'],
})

export type TaxNumber = Schema.Schema.Type<typeof TaxNumberSchema>

export const LinkedTaxRateSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Tax rate code',
      jsonSchemaExamples: ['N-T'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the object.',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Name of the tax rate',
      jsonSchemaExamples: ['GST on Purchases'],
      readOnly: true,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Rate of the tax rate',
      jsonSchemaExamples: [10],
      readOnly: true,
    }),
  ),
})

export type LinkedTaxRate = Schema.Schema.Type<typeof LinkedTaxRateSchema>

export const TitleSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The job title of the person.',
  jsonSchemaExamples: ['CEO'],
})

export type Title = Schema.Schema.Type<typeof TitleSchema>

export const UpdatedAtSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description: 'The date and time when the object was last updated.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const UpdatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who last updated the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type UpdatedBy = Schema.Schema.Type<typeof UpdatedBySchema>

export const WebsiteSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['primary', 'secondary', 'work', 'personal', 'other']).annotate({
        jsonSchemaExamples: ['primary'],
      }),
    ),
    url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['http://example.com'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
  ),
)

export type Website = Schema.Schema.Type<typeof WebsiteSchema>

export const AccountingCustomerSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(LinkedLedgerAccountSchema),
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
    company_name: Schema.optionalKey(CompanyNameSchema),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    display_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Display ID',
        jsonSchemaExamples: ['EMP00101'],
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Display name',
        jsonSchemaExamples: ['Windsurf Shop'],
      }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    first_name: Schema.optionalKey(FirstNameSchema),
    id: IdSchema,
    individual: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Is this an individual or business customer',
        jsonSchemaExamples: [true],
      }),
    ),
    last_name: Schema.optionalKey(LastNameSchema),
    middle_name: Schema.optionalKey(MiddleNameSchema),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Some notes about this customer',
        jsonSchemaExamples: ['Some notes about this customer'],
      }),
    ),
    parent: Schema.optionalKey(LinkedParentCustomerSchema),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'If true, indicates this is a Project.',
        jsonSchemaExamples: [false],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
      ).annotate({ description: 'Customer status', jsonSchemaExamples: ['active'] }),
    ),
    suffix: Schema.optionalKey(SuffixSchema),
    tax_number: Schema.optionalKey(TaxNumberSchema),
    tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account',
        'addresses',
        'bank_accounts',
        'company_name',
        'created_at',
        'created_by',
        'currency',
        'display_id',
        'display_name',
        'downstream_id',
        'emails',
        'first_name',
        'id',
        'individual',
        'last_name',
        'middle_name',
        'notes',
        'parent',
        'phone_numbers',
        'project',
        'row_version',
        'status',
        'suffix',
        'tax_number',
        'tax_rate',
        'title',
        'updated_at',
        'updated_by',
        'websites',
      ].includes(key),
    ),
  ),
)

export type AccountingCustomer = Schema.Schema.Type<typeof AccountingCustomerSchema>

export const AccountingEventTypeSchema = Schema.Literals([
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

export type AccountingEventType = Schema.Schema.Type<typeof AccountingEventTypeSchema>

export const AccountingWebhookEventSchema = Schema.Struct({
  ...Schema.Struct({
    entity_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The service provider's ID of the entity that triggered this event",
        jsonSchemaExamples: ['123456ASDF'],
      }),
    ),
    entity_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type entity that triggered this event',
        jsonSchemaExamples: ['Company'],
      }),
    ),
    entity_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The url to retrieve entity detail.',
        jsonSchemaExamples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique reference to this request event',
        jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    execution_attempt: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The current count this request event has been attempted',
        jsonSchemaExamples: [2],
      }),
    ),
    occurred_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime for when the original event occurred',
        jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Service provider identifier',
        jsonSchemaExamples: ['close'],
      }),
    ),
  }).fields,
  ...Schema.Struct({ event_type: Schema.optionalKey(AccountingEventTypeSchema) }).fields,
})

export type AccountingWebhookEvent = Schema.Schema.Type<typeof AccountingWebhookEventSchema>

export const ActiveSchema = Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] })

export type Active = Schema.Schema.Type<typeof ActiveSchema>

export const BadRequestResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing property foobar'] }),
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ missing: [{ foobar: 'required' }] }] }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponse = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const BalanceSheetSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.Struct({
      current_assets: Schema.Struct({
        accounts: Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(IdSchema),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the current asset account',
                jsonSchemaExamples: ['Accounts Receivable (A/R)'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The value of the current asset',
                jsonSchemaExamples: [10000],
              }),
            ),
          }),
        ),
        total: Schema.Number.annotate({
          description: 'Total current assets',
          jsonSchemaExamples: [100000],
        }),
      }),
      fixed_assets: Schema.Struct({
        accounts: Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(IdSchema),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the fixed asset account',
                jsonSchemaExamples: ['Accounts Receivable (A/R)'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The value of the fixed asset',
                jsonSchemaExamples: [10000],
              }),
            ),
          }),
        ),
        total: Schema.Number.annotate({
          description: 'Total fixed assets',
          jsonSchemaExamples: [100000],
        }),
      }),
      total: Schema.Number.annotate({ description: 'Total assets', jsonSchemaExamples: [100000] }),
    }).annotate({
      jsonSchemaExamples: [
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
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    end_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The start date of the report',
        jsonSchemaExamples: ['2017-01-01'],
      }),
    ),
    equity: Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of the equity',
              jsonSchemaExamples: ['Retained Earnings'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The equity amount',
              jsonSchemaExamples: [10000],
            }),
          ),
        }),
      ),
      total: Schema.Number.annotate({ description: 'Total equity', jsonSchemaExamples: [100000] }),
    }).annotate({
      jsonSchemaExamples: [
        { items: [{ id: '1', name: 'Retained Earnings', value: 10000 }], total: 200000 },
      ],
    }),
    id: Schema.optionalKey(IdSchema),
    liabilities: Schema.Struct({
      accounts: Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(IdSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the liability account',
              jsonSchemaExamples: ['Accounts Payable (A/P)'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The value of the liability',
              jsonSchemaExamples: [10000],
            }),
          ),
        }),
      ),
      total: Schema.Number.annotate({
        description: 'Total liabilities',
        jsonSchemaExamples: [100000],
      }),
    }).annotate({
      jsonSchemaExamples: [
        { accounts: [{ id: '1', name: 'Accounts Payable (A/P)', value: 10000 }], total: 200000 },
      ],
    }),
    report_name: Schema.String.annotate({
      description: 'The name of the report',
      jsonSchemaExamples: ['BalanceSheet'],
    }),
    start_date: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
      description: 'The start date of the report',
      jsonSchemaExamples: ['2017-01-01'],
    }),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'assets',
        'created_at',
        'created_by',
        'end_date',
        'equity',
        'id',
        'liabilities',
        'report_name',
        'start_date',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type BalanceSheet = Schema.Schema.Type<typeof BalanceSheetSchema>

export const BalanceSheetFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    end_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filter by end date. If end date is given, start date is required.',
        jsonSchemaExamples: ['2021-12-31'],
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filter by start date. If start date is given, end date is required.',
        jsonSchemaExamples: ['2021-01-01'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['end_date', 'start_date'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ end_date: '2021-12-31', start_date: '2021-01-01' }] })

export type BalanceSheetFilter = Schema.Schema.Type<typeof BalanceSheetFilterSchema>

export const CurrencyRateSchema = Schema.NullOr(Schema.Number).annotate({
  description: 'Currency Exchange Rate at the time entity was recorded/generated.',
  jsonSchemaExamples: [0.69],
})

export type CurrencyRate = Schema.Schema.Type<typeof CurrencyRateSchema>

export const LinkedInvoiceItemSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'User defined item code',
      jsonSchemaExamples: ['120-C'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
      jsonSchemaExamples: ['12344'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'User defined item name',
      jsonSchemaExamples: ['Model Y'],
      readOnly: true,
    }),
  ),
})

export type LinkedInvoiceItem = Schema.Schema.Type<typeof LinkedInvoiceItemSchema>

export const QuantitySchema = Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] })

export type Quantity = Schema.Schema.Type<typeof QuantitySchema>

export const UnitOfMeasureSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Description of the unit type the item is sold as, ie: kg, hour.',
  jsonSchemaExamples: ['pc.'],
})

export type UnitOfMeasure = Schema.Schema.Type<typeof UnitOfMeasureSchema>

export const UnitPriceSchema = Schema.NullOr(Schema.Number).annotate({
  jsonSchemaExamples: [27500.5],
})

export type UnitPrice = Schema.Schema.Type<typeof UnitPriceSchema>

export const BillLineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined item code',
        jsonSchemaExamples: ['120-C'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    department_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Department id',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined description',
        jsonSchemaExamples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    discount_percentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Discount percentage',
        jsonSchemaExamples: [0.01],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    item: Schema.optionalKey(LinkedInvoiceItemSchema),
    ledger_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    line_number: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Line number in the invoice',
        jsonSchemaExamples: [1],
      }),
    ),
    location_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Location id',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    quantity: Schema.optionalKey(QuantitySchema),
    row_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Row ID', jsonSchemaExamples: ['12345'] }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    tax_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Tax amount',
        jsonSchemaExamples: [27500],
      }),
    ),
    tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
    total_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total amount of the line item',
        jsonSchemaExamples: [27500],
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['expense_item', 'expense_account'])).annotate({
        description: 'Bill Line Item type',
        jsonSchemaExamples: ['expense_account'],
      }),
    ),
    unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
    unit_price: Schema.optionalKey(UnitPriceSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'created_at',
        'created_by',
        'department_id',
        'description',
        'discount_percentage',
        'id',
        'item',
        'ledger_account',
        'line_number',
        'location_id',
        'quantity',
        'row_id',
        'row_version',
        'tax_amount',
        'tax_rate',
        'total_amount',
        'type',
        'unit_of_measure',
        'unit_price',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type BillLineItem = Schema.Schema.Type<typeof BillLineItemSchema>

export const LinkedSupplierSchema = Schema.NullOr(
  Schema.Struct({
    address: Schema.optionalKey(AddressSchema),
    company_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The company name of the supplier.',
        jsonSchemaExamples: ['The boring company'],
        readOnly: true,
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The display name of the supplier.',
        jsonSchemaExamples: ['Windsurf Shop'],
      }),
    ),
    id: Schema.String.annotate({
      description: 'The ID of the supplier this entity is linked to.',
      jsonSchemaExamples: ['12345'],
    }),
  }),
).annotate({ description: 'The supplier this entity is linked to.' })

export type LinkedSupplier = Schema.Schema.Type<typeof LinkedSupplierSchema>

export const TaxInclusiveSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Amounts are including tax',
  jsonSchemaExamples: [true],
})

export type TaxInclusive = Schema.Schema.Type<typeof TaxInclusiveSchema>

export const BillSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Balance of bill due.',
        jsonSchemaExamples: [27500],
      }),
    ),
    bill_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'Date bill was issued - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-09-30'],
      }),
    ),
    bill_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10001'] }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    currency_rate: Schema.optionalKey(CurrencyRateSchema),
    deposit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Amount of deposit made to this bill.',
        jsonSchemaExamples: [0],
      }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    due_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-10-30'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    ledger_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    line_items: Schema.optionalKey(Schema.Array(BillLineItemSchema)),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['Some notes about this bill.'],
      }),
    ),
    paid_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-10-30'],
      }),
    ),
    po_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        jsonSchemaExamples: ['90000117'],
      }),
    ),
    reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional bill reference.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'draft',
          'submitted',
          'authorised',
          'partially_paid',
          'paid',
          'void',
          'credit',
          'deleted',
        ]),
      ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
    ),
    sub_total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Sub-total amount, normally before tax.',
        jsonSchemaExamples: [27500],
      }),
    ),
    supplier: Schema.optionalKey(LinkedSupplierSchema),
    tax_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
    terms: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Terms of payment.',
        jsonSchemaExamples: ['Net 30 days'],
      }),
    ),
    total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total amount of bill, including tax.',
        jsonSchemaExamples: [27500],
      }),
    ),
    total_tax: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total tax amount applied to this bill.',
        jsonSchemaExamples: [2500],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balance',
        'bill_date',
        'bill_number',
        'created_at',
        'created_by',
        'currency',
        'currency_rate',
        'deposit',
        'downstream_id',
        'due_date',
        'id',
        'ledger_account',
        'line_items',
        'notes',
        'paid_date',
        'po_number',
        'reference',
        'row_version',
        'status',
        'sub_total',
        'supplier',
        'tax_code',
        'tax_inclusive',
        'terms',
        'total',
        'total_tax',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Bill = Schema.Schema.Type<typeof BillSchema>

export const SortDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'The direction in which to sort the results' })

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const BillsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literal('updated_at').annotate({
        description: 'The field on which to sort the Bills',
        jsonSchemaExamples: ['updated_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'updated_at', direction: 'desc' }] })

export type BillsSort = Schema.Schema.Type<typeof BillsSortSchema>

export const CustomFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'More information about the custom field',
        jsonSchemaExamples: ['Employee Level'],
      }),
    ),
    id: Schema.String.annotate({ jsonSchemaExamples: ['2389328923893298'] }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the custom field.',
        jsonSchemaExamples: ['employee_level'],
      }),
    ),
    value: Schema.optionalKey(
      Schema.Union([
        Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Uses Salesforce and Marketo'],
        }),
        Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
        Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
        Schema.Array(Schema.String),
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'id', 'name', 'value'].includes(key)),
  ),
)

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const SocialLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['twitter'] }),
    ),
    url: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['https://www.twitter.com/apideck-io'] }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'url'].includes(key)),
  ),
)

export type SocialLink = Schema.Schema.Type<typeof SocialLinkSchema>

export const TagsSchema = Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['New']] })

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const CompanySchema = Schema.StructWithRest(
  Schema.Struct({
    abn_branch: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
        jsonSchemaExamples: ['123'],
      }),
    ),
    abn_or_tfn: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
        jsonSchemaExamples: ['46 115 614 695'],
      }),
    ),
    acn: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
        jsonSchemaExamples: ['XXX XXX XXX'],
      }),
    ),
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    annual_revenue: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Annual revenue',
        jsonSchemaExamples: ['+$35m'],
      }),
    ),
    bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
    birthday: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The date of birth of the person.',
        jsonSchemaExamples: ['2000-08-12'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [false], readOnly: true }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: [
          'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
        ],
      }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
    ),
    first_name: Schema.optionalKey(FirstNameSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    image: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['https://www.spacex.com/static/images/share.jpg'],
      }),
    ),
    industry: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Industry',
        jsonSchemaExamples: ['Apparel'],
      }),
    ),
    interaction_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        jsonSchemaExamples: [1],
        readOnly: true,
      }),
    ),
    last_activity_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    last_name: Schema.optionalKey(LastNameSchema),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['SpaceX'] }),
    number_of_employees: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Number of employees',
        jsonSchemaExamples: ['500-1000'],
      }),
    ),
    owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
    ownership: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Ownership',
        jsonSchemaExamples: ['Public'],
      }),
    ),
    parent_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Parent ID',
        jsonSchemaExamples: ['22345'],
        readOnly: true,
      }),
    ),
    payee_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['78932EN'] }),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    read_only: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    row_type: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Customer Account'] }),
        ),
      }),
    ),
    sales_tax_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12456EN'] }),
    ),
    salutation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        jsonSchemaExamples: ['Mr'],
      }),
    ),
    social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Open'] }),
    ),
    tags: Schema.optionalKey(TagsSchema),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    vat_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'VAT number',
        jsonSchemaExamples: ['BE0689615164'],
      }),
    ),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'abn_branch',
        'abn_or_tfn',
        'acn',
        'addresses',
        'annual_revenue',
        'bank_accounts',
        'birthday',
        'created_at',
        'created_by',
        'currency',
        'custom_fields',
        'deleted',
        'description',
        'emails',
        'fax',
        'first_name',
        'id',
        'image',
        'industry',
        'interaction_count',
        'last_activity_at',
        'last_name',
        'name',
        'number_of_employees',
        'owner_id',
        'ownership',
        'parent_id',
        'payee_number',
        'phone_numbers',
        'read_only',
        'row_type',
        'sales_tax_number',
        'salutation',
        'social_links',
        'status',
        'tags',
        'updated_at',
        'updated_by',
        'vat_number',
        'websites',
      ].includes(key),
    ),
  ),
)

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const LanguageSchema = Schema.NullOr(Schema.String).annotate({
  description: 'language code according to ISO 639-1. For the United States - EN',
  jsonSchemaExamples: ['EN'],
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const SalesTaxNumberSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: ['111.222.333'],
})

export type SalesTaxNumber = Schema.Schema.Type<typeof SalesTaxNumberSchema>

export const CompanyInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    automated_sales_tax: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether sales tax is calculated automatically for the company',
      }),
    ),
    company_name: Schema.optionalKey(CompanyNameSchema),
    company_start_date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'Date when company file was created',
        jsonSchemaExamples: ['2015-06-05'],
      }),
    ),
    country: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'country code according to ISO 3166-1 alpha-2.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    default_sales_tax: Schema.optionalKey(LinkedTaxRateSchema),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    fiscal_year_start_month: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({
        description: 'The start month of fiscal year.',
        jsonSchemaExamples: ['January'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    language: Schema.optionalKey(LanguageSchema),
    legal_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The legal name of the company',
        jsonSchemaExamples: ['SpaceX Inc.'],
      }),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    row_version: Schema.optionalKey(RowVersionSchema),
    sales_tax_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether sales tax is enabled for the company' }),
    ),
    sales_tax_number: Schema.optionalKey(SalesTaxNumberSchema),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'inactive']).annotate({
        description: 'Based on the status some functionality is enabled or disabled.',
        jsonSchemaExamples: ['active'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'automated_sales_tax',
        'company_name',
        'company_start_date',
        'country',
        'created_at',
        'created_by',
        'currency',
        'default_sales_tax',
        'emails',
        'fiscal_year_start_month',
        'id',
        'language',
        'legal_name',
        'phone_numbers',
        'row_version',
        'sales_tax_enabled',
        'sales_tax_number',
        'status',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type CompanyInfo = Schema.Schema.Type<typeof CompanyInfoSchema>

export const ContactSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    birthday: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2000-08-12'] }),
    ),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
    ),
    company_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['23456'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    current_balance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10.5] }),
    ),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    department: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Engineering'] }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Internal champion'] }),
    ),
    email_domain: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['gmail.com'] }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
    ),
    first_call_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    first_email_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    first_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
    ),
    gender: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['male', 'female', 'unisex'])).annotate({
        jsonSchemaExamples: ['female'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    image: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
        jsonSchemaDeprecated: true,
      }),
    ),
    language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'language code according to ISO 639-1. For the United States - EN',
        jsonSchemaExamples: ['EN'],
      }),
    ),
    last_activity_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    last_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
    ),
    lead_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['34567'] }),
    ),
    lead_source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
    ),
    middle_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    owner_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    photo_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The URL of the photo of a person.',
        jsonSchemaExamples: ['https://unavatar.io/elon-musk'],
      }),
    ),
    prefix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr.'] }),
    ),
    social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['open'] }),
    ),
    suffix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['PhD'] }),
    ),
    tags: Schema.optionalKey(TagsSchema),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['customer', 'supplier', 'employee', 'personal'])).annotate({
        jsonSchemaExamples: ['personal'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'addresses',
        'birthday',
        'company_id',
        'company_name',
        'created_at',
        'current_balance',
        'custom_fields',
        'department',
        'description',
        'email_domain',
        'emails',
        'fax',
        'first_call_at',
        'first_email_at',
        'first_name',
        'gender',
        'id',
        'image',
        'language',
        'last_activity_at',
        'last_name',
        'lead_id',
        'lead_source',
        'middle_name',
        'name',
        'owner_id',
        'phone_numbers',
        'photo_url',
        'prefix',
        'social_links',
        'status',
        'suffix',
        'tags',
        'title',
        'type',
        'updated_at',
        'websites',
      ].includes(key),
    ),
  ),
)

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateBillResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['bills'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateBillResponse = Schema.Schema.Type<typeof CreateBillResponseSchema>

export const CreateCreditNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['credit-notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateCreditNoteResponse = Schema.Schema.Type<typeof CreateCreditNoteResponseSchema>

export const CreateCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateCustomerResponse = Schema.Schema.Type<typeof CreateCustomerResponseSchema>

export const CreateInvoiceItemResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoice-items'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateInvoiceItemResponse = Schema.Schema.Type<typeof CreateInvoiceItemResponseSchema>

export const InvoiceResponseSchema = Schema.Struct({
  downstream_id: Schema.optionalKey(DownstreamIdSchema),
  id: Schema.optionalKey(IdSchema),
})

export type InvoiceResponse = Schema.Schema.Type<typeof InvoiceResponseSchema>

export const CreateInvoiceResponseSchema = Schema.Struct({
  data: InvoiceResponseSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoices'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateInvoiceResponse = Schema.Schema.Type<typeof CreateInvoiceResponseSchema>

export const CreateJournalEntryResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['journal-entries'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateJournalEntryResponse = Schema.Schema.Type<typeof CreateJournalEntryResponseSchema>

export const CreateLedgerAccountResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ledger-accounts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateLedgerAccountResponse = Schema.Schema.Type<
  typeof CreateLedgerAccountResponseSchema
>

export const CreatePaymentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreatePaymentResponse = Schema.Schema.Type<typeof CreatePaymentResponseSchema>

export const CreateSupplierResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateSupplierResponse = Schema.Schema.Type<typeof CreateSupplierResponseSchema>

export const CreateTaxRateResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['tax-rates'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateTaxRateResponse = Schema.Schema.Type<typeof CreateTaxRateResponseSchema>

export const LinkedCustomerSchema = Schema.NullOr(
  Schema.Struct({
    company_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The company name of the customer.',
        jsonSchemaExamples: ['The boring company'],
        readOnly: true,
      }),
    ),
    display_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The display ID of the customer.',
        jsonSchemaExamples: ['CUST00101'],
        readOnly: true,
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The display name of the customer.',
        jsonSchemaExamples: ['Windsurf Shop'],
      }),
    ),
    id: Schema.String.annotate({
      description: 'The ID of the customer this entity is linked to.',
      jsonSchemaExamples: ['12345'],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the customer. Deprecated, use display_name instead.',
        jsonSchemaExamples: ['Windsurf Shop'],
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
).annotate({ description: 'The customer this entity is linked to.' })

export type LinkedCustomer = Schema.Schema.Type<typeof LinkedCustomerSchema>

export const InvoiceLineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined item code',
        jsonSchemaExamples: ['120-C'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    department_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Department id',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined description',
        jsonSchemaExamples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    discount_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Discount amount applied to the line item when supported downstream.',
        jsonSchemaExamples: [19.99],
      }),
    ),
    discount_percentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Discount percentage applied to the line item when supported downstream.',
        jsonSchemaExamples: [0.01],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    item: Schema.optionalKey(LinkedInvoiceItemSchema),
    ledger_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    line_number: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Line number in the invoice',
        jsonSchemaExamples: [1],
      }),
    ),
    location_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Location id',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    quantity: Schema.optionalKey(QuantitySchema),
    row_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Row ID', jsonSchemaExamples: ['12345'] }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    tax_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Tax amount',
        jsonSchemaExamples: [27500],
      }),
    ),
    tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
    total_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total amount of the line item',
        jsonSchemaExamples: [27500],
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['sales_item', 'discount', 'info', 'sub_total'])).annotate({
        description: 'Item type',
        jsonSchemaExamples: ['sales_item'],
      }),
    ),
    unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
    unit_price: Schema.optionalKey(UnitPriceSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'created_at',
        'created_by',
        'department_id',
        'description',
        'discount_amount',
        'discount_percentage',
        'id',
        'item',
        'ledger_account',
        'line_number',
        'location_id',
        'quantity',
        'row_id',
        'row_version',
        'tax_amount',
        'tax_rate',
        'total_amount',
        'type',
        'unit_of_measure',
        'unit_price',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type InvoiceLineItem = Schema.Schema.Type<typeof InvoiceLineItemSchema>

export const CreditNoteSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(LinkedLedgerAccountSchema),
    allocations: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
              jsonSchemaExamples: [49.99],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of entity this payment should be attributed to.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'invoice',
              'order',
              'expense',
              'credit_memo',
              'over_payment',
              'pre_payment',
            ]).annotate({ description: 'Type of entity this payment should be attributed to.' }),
          ),
        }),
      ),
    ),
    balance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The balance reflecting any payments made against the transaction.',
        jsonSchemaExamples: [27500],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    currency_rate: Schema.optionalKey(CurrencyRateSchema),
    customer: Schema.optionalKey(LinkedCustomerSchema),
    date_issued: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
        jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
      }),
    ),
    date_paid: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
        jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
      }),
    ),
    id: Schema.String.annotate({
      description: 'Unique identifier representing the entity',
      jsonSchemaExamples: ['123456'],
      readOnly: true,
    }),
    line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
    note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional note to be associated with the credit note.',
        jsonSchemaExamples: ['Some notes about this credit note'],
      }),
    ),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Credit note number.',
        jsonSchemaExamples: ['OIT00546'],
      }),
    ),
    reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional reference message ie: Debit remittance detail.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    remaining_credit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Indicates the total credit amount still available to apply towards the payment.',
        jsonSchemaExamples: [27500],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.Literals(['draft', 'authorised', 'paid', 'voided', 'deleted']).annotate({
        description: 'Status of credit notes',
        jsonSchemaExamples: ['authorised'],
      }),
    ),
    sub_total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Sub-total amount, normally before tax.',
        jsonSchemaExamples: [27500],
      }),
    ),
    tax_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
    terms: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional terms to be associated with the credit note.',
        jsonSchemaExamples: ['Some terms about this credit note'],
      }),
    ),
    total_amount: Schema.Number.annotate({
      description: 'Amount of transaction',
      jsonSchemaExamples: [49.99],
    }),
    total_tax: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total tax amount applied to this invoice.',
        jsonSchemaExamples: [2500],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['accounts_receivable_credit', 'accounts_payable_credit']).annotate({
        description: 'Type of payment',
        jsonSchemaExamples: ['accounts_receivable_credit'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account',
        'allocations',
        'balance',
        'created_at',
        'created_by',
        'currency',
        'currency_rate',
        'customer',
        'date_issued',
        'date_paid',
        'id',
        'line_items',
        'note',
        'number',
        'reference',
        'remaining_credit',
        'row_version',
        'status',
        'sub_total',
        'tax_code',
        'tax_inclusive',
        'terms',
        'total_amount',
        'total_tax',
        'type',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type CreditNote = Schema.Schema.Type<typeof CreditNoteSchema>

export const CustomersFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company Name of customer to search for',
        jsonSchemaExamples: ['SpaceX'],
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Display Name of customer to search for',
        jsonSchemaExamples: ['Techno King'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of customer to search for',
        jsonSchemaExamples: ['elon@spacex.com'],
      }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First name of customer to search for',
        jsonSchemaExamples: ['Elon'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last name of customer to search for',
        jsonSchemaExamples: ['Musk'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['company_name', 'display_name', 'email', 'first_name', 'last_name'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        company_name: 'SpaceX',
        display_name: 'Elon Musk',
        email: 'elon@musk.com',
        first_name: 'Elon',
        last_name: 'Musk',
      },
    ],
  })

export type CustomersFilter = Schema.Schema.Type<typeof CustomersFilterSchema>

export const DeleteBillResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['bills'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteBillResponse = Schema.Schema.Type<typeof DeleteBillResponseSchema>

export const DeleteCreditNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['credit-notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteCreditNoteResponse = Schema.Schema.Type<typeof DeleteCreditNoteResponseSchema>

export const DeleteCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteCustomerResponse = Schema.Schema.Type<typeof DeleteCustomerResponseSchema>

export const DeleteTaxRateResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['tax-rates'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteTaxRateResponse = Schema.Schema.Type<typeof DeleteTaxRateResponseSchema>

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export type DeleteInvoiceItemResponse = Schema.Schema.Type<typeof DeleteInvoiceItemResponseSchema>

export const DeleteInvoiceResponseSchema = Schema.Struct({
  data: InvoiceResponseSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoices'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteInvoiceResponse = Schema.Schema.Type<typeof DeleteInvoiceResponseSchema>

export const DeleteJournalEntryResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['journal-entries'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteJournalEntryResponse = Schema.Schema.Type<typeof DeleteJournalEntryResponseSchema>

export const DeleteLedgerAccountResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ledger-accounts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteLedgerAccountResponse = Schema.Schema.Type<
  typeof DeleteLedgerAccountResponseSchema
>

export const DeletePaymentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeletePaymentResponse = Schema.Schema.Type<typeof DeletePaymentResponseSchema>

export const DeleteSupplierResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['suppliers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteSupplierResponse = Schema.Schema.Type<typeof DeleteSupplierResponseSchema>

export const GetBalanceSheetResponseSchema = Schema.Struct({
  data: BalanceSheetSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['BalanceSheets'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetBalanceSheetResponse = Schema.Schema.Type<typeof GetBalanceSheetResponseSchema>

export const GetBillResponseSchema = Schema.Struct({
  data: BillSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['bills'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetBillResponse = Schema.Schema.Type<typeof GetBillResponseSchema>

export const LinksSchema = Schema.Struct({
  current: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the current page through the API',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/companies'],
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const GetBillsResponseSchema = Schema.Struct({
  data: Schema.Array(BillSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['bills'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetBillsResponse = Schema.Schema.Type<typeof GetBillsResponseSchema>

export const GetCompanyInfoResponseSchema = Schema.Struct({
  data: CompanyInfoSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['company-info'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCompanyInfoResponse = Schema.Schema.Type<typeof GetCompanyInfoResponseSchema>

export const GetCreditNoteResponseSchema = Schema.Struct({
  data: CreditNoteSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['credit-notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCreditNoteResponse = Schema.Schema.Type<typeof GetCreditNoteResponseSchema>

export const GetCreditNotesResponseSchema = Schema.Struct({
  data: Schema.Array(CreditNoteSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['credit-notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCreditNotesResponse = Schema.Schema.Type<typeof GetCreditNotesResponseSchema>

export const GetCustomerResponseSchema = Schema.Struct({
  data: AccountingCustomerSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCustomerResponse = Schema.Schema.Type<typeof GetCustomerResponseSchema>

export const GetCustomersResponseSchema = Schema.Struct({
  data: Schema.Array(AccountingCustomerSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCustomersResponse = Schema.Schema.Type<typeof GetCustomersResponseSchema>

export const InvoiceItemSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(ActiveSchema),
    asset_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined item code',
        jsonSchemaExamples: ['120-C'],
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A short description of the item',
        jsonSchemaExamples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    expense_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the item.',
        jsonSchemaExamples: ['123456'],
        readOnly: true,
      }),
    ),
    income_account: Schema.optionalKey(LinkedLedgerAccountSchema),
    inventory_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-10-30'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Item name',
        jsonSchemaExamples: ['Model Y'],
      }),
    ),
    purchase_details: Schema.optionalKey(
      Schema.Struct({
        tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
        tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
        unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
        unit_price: Schema.optionalKey(UnitPriceSchema),
      }),
    ),
    purchased: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Item is available for purchase transactions',
        jsonSchemaExamples: [true],
      }),
    ),
    quantity: Schema.optionalKey(QuantitySchema),
    row_version: Schema.optionalKey(RowVersionSchema),
    sales_details: Schema.optionalKey(
      Schema.Struct({
        tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
        tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
        unit_of_measure: Schema.optionalKey(UnitOfMeasureSchema),
        unit_price: Schema.optionalKey(UnitPriceSchema),
      }),
    ),
    sold: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Item will be available on sales transactions',
        jsonSchemaExamples: [true],
      }),
    ),
    taxable: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'If true, transactions for this item are taxable',
        jsonSchemaExamples: [true],
      }),
    ),
    tracked: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Item is inventoried',
        jsonSchemaExamples: [true],
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['inventory', 'service', 'other'])).annotate({
        description: 'Item type',
        jsonSchemaExamples: ['inventory'],
      }),
    ),
    unit_price: Schema.optionalKey(UnitPriceSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'asset_account',
        'code',
        'created_at',
        'created_by',
        'description',
        'expense_account',
        'id',
        'income_account',
        'inventory_date',
        'name',
        'purchase_details',
        'purchased',
        'quantity',
        'row_version',
        'sales_details',
        'sold',
        'taxable',
        'tracked',
        'type',
        'unit_price',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const GetInvoiceItemResponseSchema = Schema.Struct({
  data: InvoiceItemSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoice-items'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetInvoiceItemResponse = Schema.Schema.Type<typeof GetInvoiceItemResponseSchema>

export const GetInvoiceItemsResponseSchema = Schema.Struct({
  data: Schema.Array(InvoiceItemSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoice-items'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetInvoiceItemsResponse = Schema.Schema.Type<typeof GetInvoiceItemsResponseSchema>

export const InvoiceSchema = Schema.StructWithRest(
  Schema.Struct({
    balance: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Balance of invoice due.',
        jsonSchemaExamples: [27500],
      }),
    ),
    billing_address: Schema.optionalKey(AddressSchema),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    currency_rate: Schema.optionalKey(CurrencyRateSchema),
    customer: Schema.optionalKey(LinkedCustomerSchema),
    customer_memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Customer memo',
        jsonSchemaExamples: ['Thank you for your business and have a great day!'],
      }),
    ),
    deposit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Amount of deposit made to this invoice.',
        jsonSchemaExamples: [0],
      }),
    ),
    discount_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Discount amount applied to this invoice.',
        jsonSchemaExamples: [25],
      }),
    ),
    discount_percentage: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Discount percentage applied to this invoice.',
        jsonSchemaExamples: [5.5],
      }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    due_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-09-30'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    invoice_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description: 'Date invoice was issued - YYYY-MM-DD.',
        jsonSchemaExamples: ['2020-09-30'],
      }),
    ),
    invoice_sent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Invoice sent to contact/customer.',
        jsonSchemaExamples: [true],
      }),
    ),
    line_items: Schema.optionalKey(Schema.Array(InvoiceLineItemSchema)),
    number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Invoice number.',
        jsonSchemaExamples: ['OIT00546'],
      }),
    ),
    po_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        jsonSchemaExamples: ['90000117'],
      }),
    ),
    reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional invoice reference.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    shipping_address: Schema.optionalKey(AddressSchema),
    source_document_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
        jsonSchemaExamples: ['https://www.invoicesolution.com/invoice/123456'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'draft',
          'submitted',
          'authorised',
          'partially_paid',
          'paid',
          'void',
          'credit',
          'deleted',
        ]),
      ).annotate({ description: 'Invoice status', jsonSchemaExamples: ['draft'] }),
    ),
    sub_total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Sub-total amount, normally before tax.',
        jsonSchemaExamples: [27500],
      }),
    ),
    tax_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    tax_inclusive: Schema.optionalKey(TaxInclusiveSchema),
    template_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional invoice template',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    terms: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Terms of payment.',
        jsonSchemaExamples: ['Net 30 days'],
      }),
    ),
    total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total amount of invoice, including tax.',
        jsonSchemaExamples: [27500],
      }),
    ),
    total_tax: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Total tax amount applied to this invoice.',
        jsonSchemaExamples: [2500],
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['standard', 'credit', 'service', 'product', 'supplier', 'other']),
      ).annotate({ description: 'Invoice type', jsonSchemaExamples: ['service'] }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'balance',
        'billing_address',
        'created_at',
        'created_by',
        'currency',
        'currency_rate',
        'customer',
        'customer_memo',
        'deposit',
        'discount_amount',
        'discount_percentage',
        'downstream_id',
        'due_date',
        'id',
        'invoice_date',
        'invoice_sent',
        'line_items',
        'number',
        'po_number',
        'reference',
        'row_version',
        'shipping_address',
        'source_document_url',
        'status',
        'sub_total',
        'tax_code',
        'tax_inclusive',
        'template_id',
        'terms',
        'total',
        'total_tax',
        'type',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const GetInvoiceResponseSchema = Schema.Struct({
  data: InvoiceSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoices'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetInvoiceResponse = Schema.Schema.Type<typeof GetInvoiceResponseSchema>

export const GetInvoicesResponseSchema = Schema.Struct({
  data: Schema.Array(InvoiceSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoices'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetInvoicesResponse = Schema.Schema.Type<typeof GetInvoicesResponseSchema>

export const LinkedTrackingCategorySchema = Schema.NullOr(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique identifier for the tracking category.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the tracking category.',
        jsonSchemaExamples: ['New York'],
      }),
    ),
  }),
)

export type LinkedTrackingCategory = Schema.Schema.Type<typeof LinkedTrackingCategorySchema>

export const JournalEntryLineItemSchema = Schema.StructWithRest(
  Schema.Struct({
    department_id: Schema.optionalKey(IdSchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'User defined description',
        jsonSchemaExamples: [
          'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
        ],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    ledger_account: LinkedLedgerAccountSchema,
    location_id: Schema.optionalKey(IdSchema),
    tax_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Tax amount',
        jsonSchemaExamples: [27500],
      }),
    ),
    tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
    total_amount: Schema.NullOr(Schema.Number).annotate({
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      jsonSchemaExamples: [27500],
    }),
    tracking_category: Schema.optionalKey(LinkedTrackingCategorySchema),
    type: Schema.Literals(['debit', 'credit']).annotate({
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      jsonSchemaExamples: ['debit'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'department_id',
        'description',
        'id',
        'ledger_account',
        'location_id',
        'tax_amount',
        'tax_rate',
        'total_amount',
        'tracking_category',
        'type',
      ].includes(key),
    ),
  ),
)

export type JournalEntryLineItem = Schema.Schema.Type<typeof JournalEntryLineItemSchema>

export const JournalEntrySchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    currency_rate: Schema.optionalKey(CurrencyRateSchema),
    id: Schema.optionalKey(IdSchema),
    journal_symbol: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Journal symbol of the entry. For example IND for indirect costs',
        jsonSchemaExamples: ['IND'],
      }),
    ),
    line_items: Schema.optionalKey(
      Schema.Array(JournalEntryLineItemSchema)
        .check(Schema.isMinLength(2))
        .annotate({ description: 'Requires a minimum of 2 line items that sum to 0' }),
    ),
    memo: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Reference for the journal entry.',
        jsonSchemaExamples: ['Thank you for your business and have a great day!'],
      }),
    ),
    posted_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Journal entry title',
        jsonSchemaExamples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'created_by',
        'currency',
        'currency_rate',
        'id',
        'journal_symbol',
        'line_items',
        'memo',
        'posted_at',
        'row_version',
        'title',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type JournalEntry = Schema.Schema.Type<typeof JournalEntrySchema>

export const GetJournalEntriesResponseSchema = Schema.Struct({
  data: Schema.Array(JournalEntrySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['journal-entries'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetJournalEntriesResponse = Schema.Schema.Type<typeof GetJournalEntriesResponseSchema>

export const GetJournalEntryResponseSchema = Schema.Struct({
  data: JournalEntrySchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['journal-entries'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetJournalEntryResponse = Schema.Schema.Type<typeof GetJournalEntryResponseSchema>

export const LedgerAccountSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the account is active or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  bank_account: Schema.optionalKey(BankAccountSchema),
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the category.',
            jsonSchemaExamples: ['Finance Charges Expense'],
            readOnly: true,
          }),
        ),
      }),
    ).annotate({ description: 'The categories of the account.', readOnly: true }),
  ),
  classification: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
    ).annotate({ description: 'The classification of account.', jsonSchemaExamples: ['asset'] }),
  ),
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The code assigned to the account.',
      jsonSchemaExamples: ['453'],
    }),
  ),
  created_at: Schema.optionalKey(CreatedAtSchema),
  created_by: Schema.optionalKey(CreatedBySchema),
  currency: Schema.optionalKey(CurrencySchema),
  current_balance: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The current balance of the account.',
      jsonSchemaExamples: [20000],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the account.',
      jsonSchemaExamples: ['Main checking account'],
    }),
  ),
  display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human readable display ID used when displaying the account',
      jsonSchemaExamples: ['1-12345'],
    }),
  ),
  fully_qualified_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The fully qualified name of the account.',
      jsonSchemaExamples: ['Asset.Bank.Checking_Account'],
    }),
  ),
  header: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the account is a header or not.',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(IdSchema),
  last_reconciliation_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({
      description: 'Reconciliation Date means the last calendar day of each Reconciliation Period.',
      jsonSchemaExamples: ['2020-09-30'],
    }),
  ),
  level: Schema.optionalKey(Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [1] })),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the account.',
      jsonSchemaExamples: ['Bank account'],
    }),
  ),
  nominal_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The nominal code of the ledger account.',
      jsonSchemaExamples: ['N091'],
      jsonSchemaDeprecated: true,
    }),
  ),
  opening_balance: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The opening balance of the account.',
      jsonSchemaExamples: [75000],
    }),
  ),
  parent_account: Schema.optionalKey(
    Schema.Struct({
      display_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The human readable display ID used when displaying the parent account',
          jsonSchemaExamples: ['1-1100'],
        }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The ID of the parent account.',
          jsonSchemaExamples: ['12345'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the parent account.',
          jsonSchemaExamples: ['Bank Accounts'],
        }),
      ),
    }),
  ),
  row_version: Schema.optionalKey(RowVersionSchema),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
      description: 'The status of the account.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  sub_account: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether the account is a sub account or not.',
      jsonSchemaExamples: [false],
    }),
  ),
  sub_accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_sub_name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the sub account.',
            jsonSchemaExamples: ['Petty Cash'],
            readOnly: true,
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the sub account.',
            jsonSchemaExamples: ['12345'],
            readOnly: true,
          }),
        ),
      }),
    ).annotate({ description: 'The sub accounts of the account.', readOnly: true }),
  ),
  sub_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The sub type of account.',
      jsonSchemaExamples: ['CHECKING_ACCOUNT'],
    }),
  ),
  tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
  tax_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tax type of the account.',
      jsonSchemaExamples: ['NONE'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of account.', jsonSchemaExamples: ['bank'] }),
  ),
  updated_at: Schema.optionalKey(UpdatedAtSchema),
  updated_by: Schema.optionalKey(UpdatedBySchema),
})

export type LedgerAccount = Schema.Schema.Type<typeof LedgerAccountSchema>

export const GetLedgerAccountResponseSchema = Schema.Struct({
  data: LedgerAccountSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ledger-accounts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetLedgerAccountResponse = Schema.Schema.Type<typeof GetLedgerAccountResponseSchema>

export const GetLedgerAccountsResponseSchema = Schema.Struct({
  data: Schema.Array(LedgerAccountSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ledger-accounts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetLedgerAccountsResponse = Schema.Schema.Type<typeof GetLedgerAccountsResponseSchema>

export const PaymentSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(LinkedLedgerAccountSchema),
    accounts_receivable_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier for the account to allocate payment to.',
        jsonSchemaExamples: ['123456'],
        jsonSchemaDeprecated: true,
      }),
    ),
    accounts_receivable_account_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Type of accounts receivable account.',
        jsonSchemaExamples: ['Account'],
        jsonSchemaDeprecated: true,
      }),
    ),
    allocations: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
              jsonSchemaExamples: [49.99],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['N091'], readOnly: true }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of entity this payment should be attributed to.',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'invoice',
              'order',
              'expense',
              'credit_memo',
              'over_payment',
              'pre_payment',
            ]).annotate({ description: 'Type of entity this payment should be attributed to.' }),
          ),
        }),
      ),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    currency_rate: Schema.optionalKey(CurrencyRateSchema),
    customer: Schema.optionalKey(LinkedCustomerSchema),
    display_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Payment id to be displayed.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    id: Schema.String.annotate({
      description: 'Unique identifier representing the entity',
      jsonSchemaExamples: ['123456'],
      readOnly: true,
    }),
    note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional note to be associated with the payment.',
        jsonSchemaExamples: ['Some notes about this payment'],
      }),
    ),
    payment_method: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Payment method name',
        jsonSchemaExamples: ['Credit Card'],
      }),
    ),
    payment_method_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier for the payment method.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    payment_method_reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional reference message returned by payment method on processing',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    reconciled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Payment has been reconciled',
        jsonSchemaExamples: [true],
      }),
    ),
    reference: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional payment reference message ie: Debit remittance detail.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.Literals(['authorised', 'paid', 'voided', 'deleted']).annotate({
        description: 'Status of payment',
        jsonSchemaExamples: ['authorised'],
      }),
    ),
    supplier: Schema.optionalKey(LinkedSupplierSchema),
    total_amount: Schema.Number.annotate({
      description: 'Amount of payment',
      jsonSchemaExamples: [49.99],
    }),
    transaction_date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
      jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'],
    }),
    type: Schema.optionalKey(
      Schema.Literals([
        'accounts_receivable',
        'accounts_payable',
        'accounts_receivable_credit',
        'accounts_payable_credit',
        'accounts_receivable_overpayment',
        'accounts_payable_overpayment',
        'accounts_receivable_prepayment',
        'accounts_payable_prepayment',
      ]).annotate({ description: 'Type of payment', jsonSchemaExamples: ['accounts_receivable'] }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account',
        'accounts_receivable_account_id',
        'accounts_receivable_account_type',
        'allocations',
        'created_at',
        'created_by',
        'currency',
        'currency_rate',
        'customer',
        'display_id',
        'downstream_id',
        'id',
        'note',
        'payment_method',
        'payment_method_id',
        'payment_method_reference',
        'reconciled',
        'reference',
        'row_version',
        'status',
        'supplier',
        'total_amount',
        'transaction_date',
        'type',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const GetPaymentResponseSchema = Schema.Struct({
  data: PaymentSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetPaymentResponse = Schema.Schema.Type<typeof GetPaymentResponseSchema>

export const GetPaymentsResponseSchema = Schema.Struct({
  data: Schema.Array(PaymentSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetPaymentsResponse = Schema.Schema.Type<typeof GetPaymentsResponseSchema>

export const ProfitAndLossRecordSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['123abc'] })),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Income'] }),
  ),
  type: Schema.String.annotate({ jsonSchemaExamples: ['Record'] }),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [23992.34] }),
  ),
}).annotate({ jsonSchemaExamples: [{ type: 'Record' }] })

export type ProfitAndLossRecord = Schema.Schema.Type<typeof ProfitAndLossRecordSchema>

type ProfitAndLossRecordsType =
  | readonly (
      | Schema.Schema.Type<typeof ProfitAndLossSectionSchema>
      | Schema.Schema.Type<typeof ProfitAndLossRecordSchema>
    )[]
  | null

export const ProfitAndLossRecordsSchema: Schema.Codec<ProfitAndLossRecordsType, unknown> =
  Schema.NullOr(
    Schema.Array(
      Schema.Union([Schema.suspend(() => ProfitAndLossSectionSchema), ProfitAndLossRecordSchema]),
    ),
  )

export type ProfitAndLossRecords = Schema.Schema.Type<typeof ProfitAndLossRecordsSchema>

type ProfitAndLossSectionType = {
  id?: string | null
  records?: Schema.Schema.Type<typeof ProfitAndLossRecordsSchema>
  title?: string | null
  total?: number | null
  type: string
}

export const ProfitAndLossSectionSchema: Schema.Codec<ProfitAndLossSectionType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['123abc'] }),
    ),
    records: Schema.optionalKey(Schema.suspend(() => ProfitAndLossRecordsSchema)),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Income'] }),
    ),
    total: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [23992.34] }),
    ),
    type: Schema.String.annotate({ jsonSchemaExamples: ['Section'] }),
  }).annotate({ jsonSchemaExamples: [{ total: 200000 }] })

export type ProfitAndLossSection = Schema.Schema.Type<typeof ProfitAndLossSectionSchema>

export const ProfitAndLossSchema = Schema.StructWithRest(
  Schema.Struct({
    currency: Schema.String.annotate({ jsonSchemaExamples: ['USD'] }),
    customer_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Customer id', jsonSchemaExamples: ['123'] }),
    ),
    end_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The start date of the report',
        jsonSchemaExamples: ['2017-01-01'],
      }),
    ),
    expenses: Schema.Struct({
      records: ProfitAndLossRecordsSchema,
      total: Schema.NullOr(Schema.Number).annotate({
        description: 'Total expense',
        jsonSchemaExamples: [100000],
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          records: [
            { amount: 10000, id: '123', name: 'Expense 1' },
            { amount: 20000, id: '456', name: 'Expense 2' },
          ],
          total: 200000,
        },
      ],
    }),
    gross_profit: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          records: ProfitAndLossRecordsSchema,
          total: Schema.NullOr(Schema.Number).annotate({
            description: 'Total gross profit',
            jsonSchemaExamples: [100000],
          }),
        }),
      ).annotate({ jsonSchemaExamples: [{ total: 200000 }] }),
    ),
    id: Schema.optionalKey(IdSchema),
    income: Schema.Struct({
      records: ProfitAndLossRecordsSchema,
      total: Schema.NullOr(Schema.Number).annotate({
        description: 'Total income',
        jsonSchemaExamples: [100000],
      }),
    }).annotate({
      jsonSchemaExamples: [
        {
          records: [
            { amount: 10000, id: '123', name: 'Income 1' },
            { amount: 20000, id: '456', name: 'Income 2' },
          ],
          total: 200000,
        },
      ],
    }),
    net_income: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          records: ProfitAndLossRecordsSchema,
          total: Schema.NullOr(Schema.Number).annotate({
            description: 'Total net income',
            jsonSchemaExamples: [100000],
          }),
        }),
      ).annotate({ jsonSchemaExamples: [{ total: 200000 }] }),
    ),
    net_operating_income: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          records: ProfitAndLossRecordsSchema,
          total: Schema.NullOr(Schema.Number).annotate({
            description: 'Total net operating income',
            jsonSchemaExamples: [100000],
          }),
        }),
      ).annotate({ jsonSchemaExamples: [{ total: 200000 }] }),
    ),
    report_name: Schema.String.annotate({
      description: 'The name of the report',
      jsonSchemaExamples: ['ProfitAndLoss'],
    }),
    start_date: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}$/)).annotate({
        description: 'The start date of the report',
        jsonSchemaExamples: ['2017-01-01'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'currency',
        'customer_id',
        'end_date',
        'expenses',
        'gross_profit',
        'id',
        'income',
        'net_income',
        'net_operating_income',
        'report_name',
        'start_date',
      ].includes(key),
    ),
  ),
)

export type ProfitAndLoss = Schema.Schema.Type<typeof ProfitAndLossSchema>

export const GetProfitAndLossResponseSchema = Schema.Struct({
  data: ProfitAndLossSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ProfitAndLosses'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetProfitAndLossResponse = Schema.Schema.Type<typeof GetProfitAndLossResponseSchema>

export const SupplierSchema = Schema.StructWithRest(
  Schema.Struct({
    account: Schema.optionalKey(LinkedLedgerAccountSchema),
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    bank_accounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
    company_name: Schema.optionalKey(CompanyNameSchema),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    currency: Schema.optionalKey(CurrencySchema),
    display_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Display ID',
        jsonSchemaExamples: ['EMP00101'],
      }),
    ),
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Display name',
        jsonSchemaExamples: ['Windsurf Shop'],
      }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    first_name: Schema.optionalKey(FirstNameSchema),
    id: IdSchema,
    individual: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Is this an individual or business supplier',
        jsonSchemaExamples: [true],
      }),
    ),
    last_name: Schema.optionalKey(LastNameSchema),
    middle_name: Schema.optionalKey(MiddleNameSchema),
    notes: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Some notes about this supplier',
        jsonSchemaExamples: ['Some notes about this supplier'],
      }),
    ),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown']),
      ).annotate({ description: 'Supplier status', jsonSchemaExamples: ['active'] }),
    ),
    suffix: Schema.optionalKey(SuffixSchema),
    tax_number: Schema.optionalKey(TaxNumberSchema),
    tax_rate: Schema.optionalKey(LinkedTaxRateSchema),
    title: Schema.optionalKey(TitleSchema),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account',
        'addresses',
        'bank_accounts',
        'company_name',
        'created_at',
        'created_by',
        'currency',
        'display_id',
        'display_name',
        'downstream_id',
        'emails',
        'first_name',
        'id',
        'individual',
        'last_name',
        'middle_name',
        'notes',
        'phone_numbers',
        'row_version',
        'status',
        'suffix',
        'tax_number',
        'tax_rate',
        'title',
        'updated_at',
        'updated_by',
        'websites',
      ].includes(key),
    ),
  ),
)

export type Supplier = Schema.Schema.Type<typeof SupplierSchema>

export const GetSupplierResponseSchema = Schema.Struct({
  data: SupplierSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['suppliers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetSupplierResponse = Schema.Schema.Type<typeof GetSupplierResponseSchema>

export const GetSuppliersResponseSchema = Schema.Struct({
  data: Schema.Array(SupplierSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['suppliers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetSuppliersResponse = Schema.Schema.Type<typeof GetSuppliersResponseSchema>

export const TaxRateSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Tax code assigned to identify this tax rate.',
        jsonSchemaExamples: ['ABN'],
      }),
    ),
    components: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            compound: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
            ),
            id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['10'] }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ jsonSchemaExamples: ['GST'] }),
            ),
            rate: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [10] }),
            ),
          }),
        ),
      ),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Description of tax rate',
        jsonSchemaExamples: ['Reduced rate GST Purchases'],
      }),
    ),
    effective_tax_rate: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Effective tax rate',
        jsonSchemaExamples: [10],
      }),
    ),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'ID assigned to identify this tax rate.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Name assigned to identify this tax rate.',
        jsonSchemaExamples: ['GST on Purchases'],
      }),
    ),
    original_tax_rate_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    report_tax_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Report Tax type to aggregate tax collected or paid for reporting purposes',
        jsonSchemaExamples: ['NONE'],
      }),
    ),
    row_version: Schema.optionalKey(RowVersionSchema),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['active', 'inactive', 'archived'])).annotate({
        description: 'Tax rate status',
        jsonSchemaExamples: ['active'],
      }),
    ),
    tax_payable_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier for the account for tax collected.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    tax_remitted_account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Unique identifier for the account for tax remitted.',
        jsonSchemaExamples: ['123456'],
      }),
    ),
    total_tax_rate: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Not compounded sum of the components of a tax rate',
        jsonSchemaExamples: [10],
      }),
    ),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Tax type used to indicate the source of tax collected or paid',
        jsonSchemaExamples: ['NONE'],
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'code',
        'components',
        'created_at',
        'created_by',
        'description',
        'effective_tax_rate',
        'id',
        'name',
        'original_tax_rate_id',
        'report_tax_type',
        'row_version',
        'status',
        'tax_payable_account_id',
        'tax_remitted_account_id',
        'total_tax_rate',
        'type',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type TaxRate = Schema.Schema.Type<typeof TaxRateSchema>

export const GetTaxRateResponseSchema = Schema.Struct({
  data: TaxRateSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['tax-rates'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetTaxRateResponse = Schema.Schema.Type<typeof GetTaxRateResponseSchema>

export const GetTaxRatesResponseSchema = Schema.Struct({
  data: Schema.Array(TaxRateSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['tax-rates'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetTaxRatesResponse = Schema.Schema.Type<typeof GetTaxRatesResponseSchema>

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemAssetAccount = Schema.Schema.Type<typeof InvoiceItemAssetAccountSchema>

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemExpenseAccount = Schema.Schema.Type<typeof InvoiceItemExpenseAccountSchema>

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemIncomeAccount = Schema.Schema.Type<typeof InvoiceItemIncomeAccountSchema>

export const InvoiceItemsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of Invoice Items to search for',
        jsonSchemaExamples: ['Widgets Large'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ name: 'Widgets Large' }] })

export type InvoiceItemsFilter = Schema.Schema.Type<typeof InvoiceItemsFilterSchema>

export const InvoicesSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literal('updated_at').annotate({
        description: 'The field on which to sort the Invoices',
        jsonSchemaExamples: ['updated_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'updated_at', direction: 'desc' }] })

export type InvoicesSort = Schema.Schema.Type<typeof InvoicesSortSchema>

export const LedgerAccountsSchema = Schema.Array(LedgerAccountSchema)

export type LedgerAccounts = Schema.Schema.Type<typeof LedgerAccountsSchema>

export const NotFoundResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ["Could not find widget with id: '123'"] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ not_found: { entity: 'widget', id: '123' } }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unknown Widget'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [404] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['EntityNotFoundError'],
    }),
  ),
})

export type NotFoundResponse = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        jsonSchemaExamples: [
          "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        ],
      }),
      Schema.Struct({}),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Implemented'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unmapped Attribute'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [501] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['MappingError'],
    }),
  ),
})

export type NotImplementedResponse = Schema.Schema.Type<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = Schema.Struct({
  example_downstream_property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export type PassThroughQuery = Schema.Schema.Type<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Payment Required'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Request Limit Reached'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [402] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestLimitError'],
    }),
  ),
})

export type PaymentRequiredResponse = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const ProfitAndLossFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    customer_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filter by customer id',
        jsonSchemaExamples: ['123abc'],
      }),
    ),
    end_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filter by end date. If end date is given, start date is required.',
        jsonSchemaExamples: ['2021-12-31'],
      }),
    ),
    start_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Filter by start date. If start date is given, end date is required.',
        jsonSchemaExamples: ['2021-01-01'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['customer_id', 'end_date', 'start_date'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { customer_id: '123abc', end_date: '2021-12-31', start_date: '2021-01-01' },
    ],
  })

export type ProfitAndLossFilter = Schema.Schema.Type<typeof ProfitAndLossFilterSchema>

export const SuppliersFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    company_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company Name of supplier to search for',
        jsonSchemaExamples: ['SpaceX'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of supplier to search for',
        jsonSchemaExamples: ['elon@spacex.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['company_name', 'email'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ company_name: 'SpaceX', email: 'elon@musk.com' }] })

export type SuppliersFilter = Schema.Schema.Type<typeof SuppliersFilterSchema>

export const TaxRatesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    assets: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean to describe if tax rate can be used for asset accounts',
        jsonSchemaExamples: [true],
      }),
    ),
    equity: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean to describe if tax rate can be used for equity accounts',
        jsonSchemaExamples: [true],
      }),
    ),
    expenses: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean to describe if tax rate can be used for expense accounts',
        jsonSchemaExamples: [true],
      }),
    ),
    liabilities: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean to describe if tax rate can be used for liability accounts',
        jsonSchemaExamples: [true],
      }),
    ),
    revenue: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean to describe if tax rate can be used for revenue accounts',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['assets', 'equity', 'expenses', 'liabilities', 'revenue'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
    ],
  })

export type TaxRatesFilter = Schema.Schema.Type<typeof TaxRatesFilterSchema>

export const TooManyRequestsResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      jsonSchemaExamples: ['Too Many Requests'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [429] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponse = Schema.Schema.Type<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['UnauthorizedError'],
    }),
  ),
})

export type UnauthorizedResponse = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing Header: x-apideck-consumer-id'] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponse = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unprocessable Entity'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid State'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [422] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['InvalidStateError'],
    }),
  ),
})

export type UnprocessableResponse = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateBillResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['bills'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateBillResponse = Schema.Schema.Type<typeof UpdateBillResponseSchema>

export const UpdateCreditNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['credit-notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateCreditNoteResponse = Schema.Schema.Type<typeof UpdateCreditNoteResponseSchema>

export const UpdateCustomerResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['customers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateCustomerResponse = Schema.Schema.Type<typeof UpdateCustomerResponseSchema>

export const UpdateInvoiceItemsResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoice-items'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateInvoiceItemsResponse = Schema.Schema.Type<typeof UpdateInvoiceItemsResponseSchema>

export const UpdateInvoiceResponseSchema = Schema.Struct({
  data: InvoiceResponseSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['invoices'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateInvoiceResponse = Schema.Schema.Type<typeof UpdateInvoiceResponseSchema>

export const UpdateJournalEntryResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['journal-entries'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['quickbooks'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateJournalEntryResponse = Schema.Schema.Type<typeof UpdateJournalEntryResponseSchema>

export const UpdateLedgerAccountResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['ledger-accounts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateLedgerAccountResponse = Schema.Schema.Type<
  typeof UpdateLedgerAccountResponseSchema
>

export const UpdatePaymentResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['payments'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdatePaymentResponse = Schema.Schema.Type<typeof UpdatePaymentResponseSchema>

export const UpdateSupplierResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['suppliers'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateSupplierResponse = Schema.Schema.Type<typeof UpdateSupplierResponseSchema>

export const UpdateTaxRateResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['tax-rates'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['xero'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateTaxRateResponse = Schema.Schema.Type<typeof UpdateTaxRateResponseSchema>

export const ApplicationIdParamsSchema = Schema.String
export const BalanceSheetFilterParamsSchema = BalanceSheetFilterSchema
export const BillsSortParamsSchema = BillsSortSchema
export const ConsumerIdParamsSchema = Schema.String
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const CustomersFilterParamsSchema = CustomersFilterSchema
export const FieldsParamsSchema = Schema.NullOr(Schema.String)
export const IdParamsSchema = Schema.String
export const InvoiceItemsFilterParamsSchema = InvoiceItemsFilterSchema
export const InvoicesSortParamsSchema = InvoicesSortSchema
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const PassThroughParamsSchema = PassThroughQuerySchema
export const ProfitAndLossFilterParamsSchema = ProfitAndLossFilterSchema
export const RawParamsSchema = Schema.String.check(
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
export const ServiceIdParamsSchema = Schema.String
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      filter: Schema.optionalKey(BalanceSheetFilterSchema),
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBalanceSheetResponseSchema),
})

export const getAccountingBillsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literal('updated_at').annotate({
              description: 'The field on which to sort the Bills',
              jsonSchemaExamples: ['updated_at'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'updated_at', direction: 'desc' }] }),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBillsResponseSchema),
})

export const postAccountingBillsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BillSchema),
  response: Schema.toStandardSchemaV1(CreateBillResponseSchema),
})

export const getAccountingBillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetBillResponseSchema),
})

export const deleteAccountingBillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteBillResponseSchema),
})

export const patchAccountingBillsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BillSchema),
  response: Schema.toStandardSchemaV1(UpdateBillResponseSchema),
})

export const getAccountingCompanyInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCompanyInfoResponseSchema),
})

export const getAccountingCreditNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCreditNotesResponseSchema),
})

export const postAccountingCreditNotesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditNoteSchema),
  response: Schema.toStandardSchemaV1(CreateCreditNoteResponseSchema),
})

export const getAccountingCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCreditNoteResponseSchema),
})

export const deleteAccountingCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteCreditNoteResponseSchema),
})

export const patchAccountingCreditNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreditNoteSchema),
  response: Schema.toStandardSchemaV1(UpdateCreditNoteResponseSchema),
})

export const getAccountingCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(CustomersFilterSchema),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomersResponseSchema),
})

export const postAccountingCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountingCustomerSchema),
  response: Schema.toStandardSchemaV1(CreateCustomerResponseSchema),
})

export const getAccountingCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCustomerResponseSchema),
})

export const deleteAccountingCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteCustomerResponseSchema),
})

export const patchAccountingCustomersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountingCustomerSchema),
  response: Schema.toStandardSchemaV1(UpdateCustomerResponseSchema),
})

export const getAccountingInvoiceItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(InvoiceItemsFilterSchema),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInvoiceItemsResponseSchema),
})

export const postAccountingInvoiceItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceItemSchema),
  response: Schema.toStandardSchemaV1(CreateInvoiceItemResponseSchema),
})

export const getAccountingInvoiceItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInvoiceItemResponseSchema),
})

export const deleteAccountingInvoiceItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteTaxRateResponseSchema),
})

export const patchAccountingInvoiceItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceItemSchema),
  response: Schema.toStandardSchemaV1(UpdateInvoiceItemsResponseSchema),
})

export const getAccountingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literal('updated_at').annotate({
              description: 'The field on which to sort the Invoices',
              jsonSchemaExamples: ['updated_at'],
            }),
          ),
          direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('asc')))
            .annotate({ description: 'The direction in which to sort the results' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ by: 'updated_at', direction: 'desc' }] }),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInvoicesResponseSchema),
})

export const postAccountingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(CreateInvoiceResponseSchema),
})

export const getAccountingInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInvoiceResponseSchema),
})

export const deleteAccountingInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteInvoiceResponseSchema),
})

export const patchAccountingInvoicesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(UpdateInvoiceResponseSchema),
})

export const getAccountingJournalEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetJournalEntriesResponseSchema),
})

export const postAccountingJournalEntriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JournalEntrySchema),
  response: Schema.toStandardSchemaV1(CreateJournalEntryResponseSchema),
})

export const getAccountingJournalEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetJournalEntryResponseSchema),
})

export const deleteAccountingJournalEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteJournalEntryResponseSchema),
})

export const patchAccountingJournalEntriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(JournalEntrySchema),
  response: Schema.toStandardSchemaV1(UpdateJournalEntryResponseSchema),
})

export const getAccountingLedgerAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLedgerAccountsResponseSchema),
})

export const postAccountingLedgerAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountSchema),
  response: Schema.toStandardSchemaV1(CreateLedgerAccountResponseSchema),
})

export const getAccountingLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLedgerAccountResponseSchema),
})

export const deleteAccountingLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteLedgerAccountResponseSchema),
})

export const patchAccountingLedgerAccountsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LedgerAccountSchema),
  response: Schema.toStandardSchemaV1(UpdateLedgerAccountResponseSchema),
})

export const getAccountingPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPaymentsResponseSchema),
})

export const postAccountingPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentSchema),
  response: Schema.toStandardSchemaV1(CreatePaymentResponseSchema),
})

export const getAccountingPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPaymentResponseSchema),
})

export const deleteAccountingPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletePaymentResponseSchema),
})

export const patchAccountingPaymentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentSchema),
  response: Schema.toStandardSchemaV1(UpdatePaymentResponseSchema),
})

export const getAccountingProfitAndLossHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      filter: Schema.optionalKey(ProfitAndLossFilterSchema),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetProfitAndLossResponseSchema),
})

export const getAccountingSuppliersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(SuppliersFilterSchema),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSuppliersResponseSchema),
})

export const postAccountingSuppliersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SupplierSchema),
  response: Schema.toStandardSchemaV1(CreateSupplierResponseSchema),
})

export const getAccountingSuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetSupplierResponseSchema),
})

export const deleteAccountingSuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteSupplierResponseSchema),
})

export const patchAccountingSuppliersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SupplierSchema),
  response: Schema.toStandardSchemaV1(UpdateSupplierResponseSchema),
})

export const getAccountingTaxRatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      filter: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            assets: Schema.optionalKey(
              Schema.String.check(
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
                .annotate({
                  description: 'Boolean to describe if tax rate can be used for asset accounts',
                  jsonSchemaExamples: [true],
                }),
            ),
            equity: Schema.optionalKey(
              Schema.String.check(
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
                .annotate({
                  description: 'Boolean to describe if tax rate can be used for equity accounts',
                  jsonSchemaExamples: [true],
                }),
            ),
            expenses: Schema.optionalKey(
              Schema.String.check(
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
                .annotate({
                  description: 'Boolean to describe if tax rate can be used for expense accounts',
                  jsonSchemaExamples: [true],
                }),
            ),
            liabilities: Schema.optionalKey(
              Schema.String.check(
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
                .annotate({
                  description: 'Boolean to describe if tax rate can be used for liability accounts',
                  jsonSchemaExamples: [true],
                }),
            ),
            revenue: Schema.optionalKey(
              Schema.String.check(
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
                .annotate({
                  description: 'Boolean to describe if tax rate can be used for revenue accounts',
                  jsonSchemaExamples: [true],
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['assets', 'equity', 'expenses', 'liabilities', 'revenue'].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
              { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
            ],
          }),
      ),
      pass_through: Schema.optionalKey(PassThroughQuerySchema),
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaxRatesResponseSchema),
})

export const postAccountingTaxRatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRateSchema),
  response: Schema.toStandardSchemaV1(CreateTaxRateResponseSchema),
})

export const getAccountingTaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      fields: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetTaxRateResponseSchema),
})

export const deleteAccountingTaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteTaxRateResponseSchema),
})

export const patchAccountingTaxRatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      raw: Schema.String.check(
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
      'x-apideck-consumer-id': Schema.String,
      'x-apideck-app-id': Schema.String,
      'x-apideck-service-id': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TaxRateSchema),
  response: Schema.toStandardSchemaV1(UpdateTaxRateResponseSchema),
})
