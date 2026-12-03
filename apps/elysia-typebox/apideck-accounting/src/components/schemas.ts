import { t } from 'elysia'

export const LinkedLedgerAccountSchema = t.Union([
  t.Object({
    code: t.Optional(
      t.Union([
        t.String({
          example: '453',
          title: 'Code',
          description: 'The code assigned to the account.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({
        example: '123456',
        title: 'Account ID',
        description: 'The unique identifier for the account.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: 'Bank account',
          title: 'Account Name',
          description: 'The name of the account.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    nominal_code: t.Optional(
      t.Union([
        t.String({
          example: 'N091',
          title: 'Nominal Code',
          description: 'The nominal code of the account.',
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const RowVersionSchema = t.Union([
  t.String({
    example: '1-12345',
    title: 'Row version',
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  }),
  t.Null(),
])

export const AddressSchema = t.Object(
  {
    city: t.Optional(
      t.Union([t.String({ example: 'San Francisco', description: 'Name of city.' }), t.Null()]),
    ),
    contact_name: t.Optional(t.Union([t.String({ example: 'Elon Musk' }), t.Null()])),
    country: t.Optional(
      t.Union([
        t.String({ example: 'US', description: 'country code according to ISO 3166-1 alpha-2.' }),
        t.Null(),
      ]),
    ),
    county: t.Optional(
      t.Union([
        t.String({
          example: 'Santa Clara',
          description: 'Address field that holds a sublocality, such as a county',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(t.Union([t.String({ example: 'elon@musk.com' }), t.Null()])),
    fax: t.Optional(t.Union([t.String({ example: '122-111-1111' }), t.Null()])),
    id: t.Optional(t.Union([t.String({ example: '123' }), t.Null()])),
    latitude: t.Optional(t.Union([t.String({ example: '40.759211' }), t.Null()])),
    line1: t.Optional(
      t.Union([
        t.String({
          example: 'Main street',
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
        }),
        t.Null(),
      ]),
    ),
    line2: t.Optional(
      t.Union([t.String({ example: 'apt #', description: 'Line 2 of the address' }), t.Null()]),
    ),
    line3: t.Optional(
      t.Union([t.String({ example: 'Suite #', description: 'Line 3 of the address' }), t.Null()]),
    ),
    line4: t.Optional(
      t.Union([
        t.String({ example: 'delivery instructions', description: 'Line 4 of the address' }),
        t.Null(),
      ]),
    ),
    longitude: t.Optional(t.Union([t.String({ example: '-73.984638' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ example: 'HQ US' }), t.Null()])),
    phone_number: t.Optional(t.Union([t.String({ example: '111-111-1111' }), t.Null()])),
    postal_code: t.Optional(
      t.Union([t.String({ example: '94104', description: 'Zip code or equivalent.' }), t.Null()]),
    ),
    row_version: t.Optional(RowVersionSchema),
    salutation: t.Optional(t.Union([t.String({ example: 'Mr' }), t.Null()])),
    state: t.Optional(
      t.Union([t.String({ example: 'CA', description: 'Name of state' }), t.Null()]),
    ),
    street_number: t.Optional(
      t.Union([t.String({ example: '25', description: 'Street number' }), t.Null()]),
    ),
    string: t.Optional(
      t.Union([
        t.String({
          example: '25 Spring Street, Blackburn, VIC 3130',
          title: "The address string. Some APIs don't provide structured address data.",
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    website: t.Optional(t.Union([t.String({ example: 'https://elonmusk.com' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const CurrencySchema = t.Union([
  t.UnionEnum(
    [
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
    ],
    {
      example: 'USD',
      title: 'Currency',
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      default: undefined,
    },
  ),
  t.Null(),
])

export const BankAccountSchema = t.Object(
  {
    account_name: t.Optional(
      t.Union([
        t.String({
          example: 'SPACEX LLC',
          title: 'Bank Account Name',
          description: 'The name which you used in opening your bank account.',
        }),
        t.Null(),
      ]),
    ),
    account_number: t.Optional(
      t.Union([
        t.String({
          example: '123465',
          title: 'Bank Account Number',
          description:
            'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
        }),
        t.Null(),
      ]),
    ),
    account_type: t.Optional(
      t.Union([
        t.UnionEnum(['bank_account', 'credit_card', 'other'], {
          example: 'credit_card',
          title: 'Account Type',
          description: 'The type of bank account.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    bank_code: t.Optional(
      t.Union([
        t.String({
          example: 'BNH',
          title: 'Bank Code',
          description:
            'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
        }),
        t.Null(),
      ]),
    ),
    bic: t.Optional(t.Union([t.String({ example: 'AUDSCHGGXXX' }), t.Null()])),
    branch_identifier: t.Optional(
      t.Union([
        t.String({
          example: '001',
          title: 'Branch Identifier',
          description:
            'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
        }),
        t.Null(),
      ]),
    ),
    bsb_number: t.Optional(
      t.Union([
        t.String({
          example: '062-001',
          title: 'BSB Number',
          description:
            'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(CurrencySchema),
    iban: t.Optional(t.Union([t.String({ example: 'CH2989144532982975332' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const CompanyNameSchema = t.Union([
  t.String({ example: 'SpaceX', title: 'Company name', description: 'The name of the company.' }),
  t.Null(),
])

export const CreatedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Created at (timestamp)',
  description: 'The date and time when the object was created.',
  readOnly: true,
})

export const CreatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Created by',
    description: 'The user who created the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const DownstreamIdSchema = t.Union([
  t.String({
    example: '12345',
    description: 'The third-party API ID of original entity',
    readOnly: true,
  }),
  t.Null(),
])

export const EmailSchema = t.Object(
  {
    email: t.String({ format: 'email', minLength: 1, example: 'elon@musk.com' }),
    id: t.Optional(t.String({ example: '123' })),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false },
)

export const FirstNameSchema = t.Union([
  t.String({ example: 'Elon', title: 'First name', description: 'The first name of the person.' }),
  t.Null(),
])

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const LastNameSchema = t.Union([
  t.String({ example: 'Musk', title: 'Last name', description: 'The last name of the person.' }),
  t.Null(),
])

export const MiddleNameSchema = t.Union([
  t.String({ example: 'D.', title: 'Middle name', description: 'Middle name of the person.' }),
  t.Null(),
])

export const LinkedParentCustomerSchema = t.Union([
  t.Object(
    {
      id: t.String({
        example: '12345',
        title: 'Customer ID',
        description: 'The parent ID of the customer this entity is linked to.',
      }),
      name: t.Optional(
        t.String({
          example: 'Windsurf Shop',
          title: 'Name',
          description: 'The name of the parent customer.',
        }),
      ),
    },
    { title: 'LinkedParentCustomer', description: 'The parent customer this entity is linked to.' },
  ),
  t.Null(),
])

export const PhoneNumberSchema = t.Object(
  {
    area_code: t.Optional(t.Union([t.String({ example: '323', title: 'Area code' }), t.Null()])),
    country_code: t.Optional(
      t.Union([t.String({ example: '1', title: 'Country code' }), t.Null()]),
    ),
    extension: t.Optional(
      t.Union([t.String({ example: '105', title: 'Phone extension' }), t.Null()]),
    ),
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    number: t.String({ minLength: 1, example: '111-111-1111', title: 'Phone number' }),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'primary', default: undefined },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SuffixSchema = t.Union([t.String({ example: 'Jr.', title: 'Suffix' }), t.Null()])

export const TaxNumberSchema = t.Union([
  t.String({ example: 'US123945459', title: 'Tax number' }),
  t.Null(),
])

export const LinkedTaxRateSchema = t.Object({
  code: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'N-T',
        title: 'Tax rate code',
        description: 'Tax rate code',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.Union([
      t.String({
        example: '123456',
        title: 'The ID of the object.',
        description: 'The ID of the object.',
      }),
      t.Null(),
    ]),
  ),
  name: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'GST on Purchases',
        title: 'Name',
        description: 'Name of the tax rate',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  rate: t.ReadonlyOptional(
    t.Union([
      t.Number({ example: 10, title: 'Rate', description: 'Rate of the tax rate', readOnly: true }),
      t.Null(),
    ]),
  ),
})

export const TitleSchema = t.Union([
  t.String({ example: 'CEO', title: 'Job title', description: 'The job title of the person.' }),
  t.Null(),
])

export const UpdatedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Updated at (timestamp)',
    description: 'The date and time when the object was last updated.',
    readOnly: true,
  }),
  t.Null(),
])

export const UpdatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Updated by',
    description: 'The user who last updated the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const WebsiteSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(
      t.UnionEnum(['primary', 'secondary', 'work', 'personal', 'other'], {
        example: 'primary',
        default: undefined,
      }),
    ),
    url: t.String({ minLength: 1, example: 'http://example.com' }),
  },
  { additionalProperties: false },
)

export const AccountingCustomerSchema = t.Object(
  {
    account: t.Optional(LinkedLedgerAccountSchema),
    addresses: t.Optional(t.Array(AddressSchema)),
    bank_accounts: t.Optional(t.Array(BankAccountSchema)),
    company_name: t.Optional(CompanyNameSchema),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    display_id: t.Optional(
      t.Union([
        t.String({ example: 'EMP00101', title: 'Display ID', description: 'Display ID' }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(
      t.Union([
        t.String({ example: 'Windsurf Shop', title: 'Display Name', description: 'Display name' }),
        t.Null(),
      ]),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    emails: t.Optional(t.Array(EmailSchema)),
    first_name: t.Optional(FirstNameSchema),
    id: IdSchema,
    individual: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Is individual',
          description: 'Is this an individual or business customer',
        }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(LastNameSchema),
    middle_name: t.Optional(MiddleNameSchema),
    notes: t.Optional(
      t.Union([
        t.String({
          example: 'Some notes about this customer',
          title: 'Notes',
          description: 'Some notes about this customer',
        }),
        t.Null(),
      ]),
    ),
    parent: t.Optional(LinkedParentCustomerSchema),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    project: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          title: 'Is project',
          description: 'If true, indicates this is a Project.',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'], {
          example: 'active',
          title: 'Status',
          description: 'Customer status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    suffix: t.Optional(SuffixSchema),
    tax_number: t.Optional(TaxNumberSchema),
    tax_rate: t.Optional(LinkedTaxRateSchema),
    title: t.Optional(TitleSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export const AccountingEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const AccountingWebhookEventSchema = t.Intersect([
  t.Object({
    entity_id: t.Optional(
      t.String({
        example: '123456ASDF',
        description: "The service provider's ID of the entity that triggered this event",
      }),
    ),
    entity_type: t.Optional(
      t.String({ example: 'Company', description: 'The type entity that triggered this event' }),
    ),
    entity_url: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/contacts/123456',
        description: 'The url to retrieve entity detail.',
      }),
    ),
    event_id: t.Optional(
      t.String({
        example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
        description: 'Unique reference to this request event',
      }),
    ),
    execution_attempt: t.Optional(
      t.Number({
        example: 2,
        description: 'The current count this request event has been attempted',
      }),
    ),
    occurred_at: t.Optional(
      t.String({
        example: '2021-10-01T03:14:55.419Z',
        description: 'ISO Datetime for when the original event occurred',
      }),
    ),
    service_id: t.Optional(
      t.String({ example: 'close', description: 'Service provider identifier' }),
    ),
  }),
  t.Object({ event_type: t.Optional(AccountingEventTypeSchema) }),
])

export const ActiveSchema = t.Union([t.Boolean({ example: true, title: 'Is active' }), t.Null()])

export const BadRequestResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing property foobar' }),
        t.Object({}, { example: { missing: [{ foobar: 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestvalidationerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestValidationError', description: 'The type of error returned' }),
  ),
})

export const BalanceSheetSchema = t.Object(
  {
    assets: t.Object(
      {
        current_assets: t.Object({
          accounts: t.Array(
            t.Object({
              id: t.Optional(IdSchema),
              name: t.Optional(
                t.String({
                  example: 'Accounts Receivable (A/R)',
                  title: 'Account Name',
                  description: 'The name of the current asset account',
                }),
              ),
              value: t.Optional(
                t.Number({
                  example: 10000,
                  title: 'Value',
                  description: 'The value of the current asset',
                }),
              ),
            }),
          ),
          total: t.Number({
            example: 100000,
            title: 'Total Current Assets',
            description: 'Total current assets',
          }),
        }),
        fixed_assets: t.Object({
          accounts: t.Array(
            t.Object({
              id: t.Optional(IdSchema),
              name: t.Optional(
                t.String({
                  example: 'Accounts Receivable (A/R)',
                  title: 'Account Name',
                  description: 'The name of the fixed asset account',
                }),
              ),
              value: t.Optional(
                t.Number({
                  example: 10000,
                  title: 'Value',
                  description: 'The value of the fixed asset',
                }),
              ),
            }),
          ),
          total: t.Number({
            example: 100000,
            title: 'Total Fixed Assets',
            description: 'Total fixed assets',
          }),
        }),
        total: t.Number({ example: 100000, title: 'Total Assets', description: 'Total assets' }),
      },
      {
        example: {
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
      },
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    end_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2017-01-01',
        title: 'Start Date',
        description: 'The start date of the report',
      }),
    ),
    equity: t.Object(
      {
        items: t.Array(
          t.Object({
            id: t.Optional(IdSchema),
            name: t.Optional(
              t.String({
                example: 'Retained Earnings',
                title: 'Account Name',
                description: 'The type of the equity',
              }),
            ),
            value: t.Optional(
              t.Number({ example: 10000, title: 'Value', description: 'The equity amount' }),
            ),
          }),
        ),
        total: t.Number({ example: 100000, title: 'Total Equity', description: 'Total equity' }),
      },
      { example: { items: [{ id: '1', name: 'Retained Earnings', value: 10000 }], total: 200000 } },
    ),
    id: t.Optional(IdSchema),
    liabilities: t.Object(
      {
        accounts: t.Array(
          t.Object({
            id: t.Optional(IdSchema),
            name: t.Optional(
              t.String({
                example: 'Accounts Payable (A/P)',
                title: 'Account Name',
                description: 'The name of the liability account',
              }),
            ),
            value: t.Optional(
              t.Number({
                example: 10000,
                title: 'Value',
                description: 'The value of the liability',
              }),
            ),
          }),
        ),
        total: t.Number({
          example: 100000,
          title: 'Total Liabilities',
          description: 'Total liabilities',
        }),
      },
      {
        example: {
          accounts: [{ id: '1', name: 'Accounts Payable (A/P)', value: 10000 }],
          total: 200000,
        },
      },
    ),
    report_name: t.String({
      example: 'BalanceSheet',
      title: 'Report Name',
      description: 'The name of the report',
    }),
    start_date: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      example: '2017-01-01',
      title: 'Start Date',
      description: 'The start date of the report',
    }),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const BalanceSheetFilterSchema = t.Object(
  {
    end_date: t.Optional(
      t.String({
        example: '2021-12-31',
        title: 'End date',
        description: 'Filter by end date. If end date is given, start date is required.',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2021-01-01',
        title: 'Start date',
        description: 'Filter by start date. If start date is given, end date is required.',
      }),
    ),
  },
  { additionalProperties: false, example: { end_date: '2021-12-31', start_date: '2021-01-01' } },
)

export const CurrencyRateSchema = t.Union([
  t.Number({
    example: 0.69,
    title: 'Currency Exchange Rate',
    description: 'Currency Exchange Rate at the time entity was recorded/generated.',
  }),
  t.Null(),
])

export const LinkedInvoiceItemSchema = t.Object({
  code: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: '120-C',
        title: 'Item code',
        description: 'User defined item code',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(
    t.Union([
      t.String({
        example: '12344',
        title: 'Item ID',
        description:
          'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
      }),
      t.Null(),
    ]),
  ),
  name: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'Model Y',
        title: 'Item name',
        description: 'User defined item name',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
})

export const QuantitySchema = t.Union([t.Number({ example: 1, title: 'Quantity' }), t.Null()])

export const UnitOfMeasureSchema = t.Union([
  t.String({
    example: 'pc.',
    title: 'Unit of measure',
    description: 'Description of the unit type the item is sold as, ie: kg, hour.',
  }),
  t.Null(),
])

export const UnitPriceSchema = t.Union([
  t.Number({ example: 27500.5, title: 'Unit price' }),
  t.Null(),
])

export const BillLineItemSchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.String({ example: '120-C', title: 'Item code', description: 'User defined item code' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    department_id: t.Optional(
      t.Union([
        t.String({ example: '1234', title: 'Department id', description: 'Department id' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          title: 'Description',
          description: 'User defined description',
        }),
        t.Null(),
      ]),
    ),
    discount_percentage: t.Optional(
      t.Union([
        t.Number({ example: 0.01, title: 'Discount amount', description: 'Discount percentage' }),
        t.Null(),
      ]),
    ),
    id: t.Optional(IdSchema),
    item: t.Optional(LinkedInvoiceItemSchema),
    ledger_account: t.Optional(LinkedLedgerAccountSchema),
    line_number: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Line number',
          description: 'Line number in the invoice',
        }),
        t.Null(),
      ]),
    ),
    location_id: t.Optional(
      t.Union([
        t.String({ example: '1234', title: 'Location id', description: 'Location id' }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(QuantitySchema),
    row_id: t.Optional(t.String({ example: '12345', title: 'Row ID', description: 'Row ID' })),
    row_version: t.Optional(RowVersionSchema),
    tax_amount: t.Optional(
      t.Union([
        t.Number({ example: 27500, title: 'Tax amount', description: 'Tax amount' }),
        t.Null(),
      ]),
    ),
    tax_rate: t.Optional(LinkedTaxRateSchema),
    total_amount: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Total amount',
          description: 'Total amount of the line item',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['expense_item', 'expense_account'], {
          example: 'expense_account',
          title: 'Type',
          description: 'Bill Line Item type',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    unit_of_measure: t.Optional(UnitOfMeasureSchema),
    unit_price: t.Optional(UnitPriceSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const LinkedSupplierSchema = t.Union([
  t.Object(
    {
      address: t.Optional(AddressSchema),
      company_name: t.ReadonlyOptional(
        t.Union([
          t.String({
            example: 'The boring company',
            title: 'Company Name',
            description: 'The company name of the supplier.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      display_name: t.Optional(
        t.Union([
          t.String({
            example: 'Windsurf Shop',
            title: 'Display Name',
            description: 'The display name of the supplier.',
          }),
          t.Null(),
        ]),
      ),
      id: t.String({
        example: '12345',
        title: 'Supplier ID',
        description: 'The ID of the supplier this entity is linked to.',
      }),
    },
    { title: 'LinkedSupplier', description: 'The supplier this entity is linked to.' },
  ),
  t.Null(),
])

export const TaxInclusiveSchema = t.Union([
  t.Boolean({ example: true, title: 'Tax inclusive', description: 'Amounts are including tax' }),
  t.Null(),
])

export const BillSchema = t.Object(
  {
    balance: t.Optional(
      t.Union([
        t.Number({ example: 27500, title: 'Balance', description: 'Balance of bill due.' }),
        t.Null(),
      ]),
    ),
    bill_date: t.Optional(
      t.Date({
        example: '2020-09-30',
        title: 'Bill date',
        description: 'Date bill was issued - YYYY-MM-DD.',
      }),
    ),
    bill_number: t.Optional(
      t.Union([t.String({ example: '10001', title: 'Bill number' }), t.Null()]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    currency_rate: t.Optional(CurrencyRateSchema),
    deposit: t.Optional(
      t.Union([
        t.Number({
          example: 0,
          title: 'Deposit',
          description: 'Amount of deposit made to this bill.',
        }),
        t.Null(),
      ]),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    due_date: t.Optional(
      t.Date({
        example: '2020-10-30',
        title: 'Due date',
        description:
          'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
      }),
    ),
    id: t.Optional(IdSchema),
    ledger_account: t.Optional(LinkedLedgerAccountSchema),
    line_items: t.Optional(t.Array(BillLineItemSchema)),
    notes: t.Optional(
      t.Union([t.String({ example: 'Some notes about this bill.', title: 'Notes' }), t.Null()]),
    ),
    paid_date: t.Optional(
      t.Union([
        t.Date({
          example: '2020-10-30',
          title: 'Paid date',
          description:
            'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    po_number: t.Optional(
      t.Union([
        t.String({
          example: '90000117',
          title: 'Purchase Order number',
          description:
            'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        }),
        t.Null(),
      ]),
    ),
    reference: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Bill reference',
          description: 'Optional bill reference.',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ],
          { example: 'draft', title: 'Status', description: 'Invoice status', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    sub_total: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Sub-total amount',
          description: 'Sub-total amount, normally before tax.',
        }),
        t.Null(),
      ]),
    ),
    supplier: t.Optional(LinkedSupplierSchema),
    tax_code: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          title: 'Tax Code',
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
        }),
        t.Null(),
      ]),
    ),
    tax_inclusive: t.Optional(TaxInclusiveSchema),
    terms: t.Optional(
      t.Union([
        t.String({ example: 'Net 30 days', title: 'Terms', description: 'Terms of payment.' }),
        t.Null(),
      ]),
    ),
    total: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Total amount',
          description: 'Total amount of bill, including tax.',
        }),
        t.Null(),
      ]),
    ),
    total_tax: t.Optional(
      t.Union([
        t.Number({
          example: 2500,
          title: 'Total tax amount',
          description: 'Total tax amount applied to this bill.',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'The direction in which to sort the results',
  default: 'asc',
})

export const BillsSortSchema = t.Object(
  {
    by: t.Optional(
      t.Literal('updated_at', {
        example: 'updated_at',
        description: 'The field on which to sort the Bills',
      }),
    ),
    direction: t.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, example: { by: 'updated_at', direction: 'desc' } },
)

export const CustomFieldSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Employee Level',
        title: 'Description',
        description: 'More information about the custom field',
      }),
    ),
    id: t.String({ example: '2389328923893298', title: 'ID' }),
    name: t.Optional(
      t.String({
        example: 'employee_level',
        title: 'Name',
        description: 'Name of the custom field.',
      }),
    ),
    value: t.Optional(
      t.Union([
        t.Union([t.String({ example: 'Uses Salesforce and Marketo' }), t.Null()]),
        t.Union([t.Number({ example: 10 }), t.Null()]),
        t.Union([t.Boolean({ example: true }), t.Null()]),
        t.Array(t.String()),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SocialLinkSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ example: 'twitter' }), t.Null()])),
    url: t.String({ minLength: 1, example: 'https://www.twitter.com/apideck-io' }),
  },
  { additionalProperties: false },
)

export const TagsSchema = t.Array(t.String(), { example: ['New'] })

export const CompanySchema = t.Object(
  {
    abn_branch: t.Optional(
      t.Union([
        t.String({
          example: '123',
          title: 'ABN Branch',
          description:
            'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
        }),
        t.Null(),
      ]),
    ),
    abn_or_tfn: t.Optional(
      t.Union([
        t.String({
          example: '46 115 614 695',
          title: 'ABN or TFN',
          description:
            'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
        }),
        t.Null(),
      ]),
    ),
    acn: t.Optional(
      t.Union([
        t.String({
          example: 'XXX XXX XXX',
          title: 'ACN',
          description:
            'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
        }),
        t.Null(),
      ]),
    ),
    addresses: t.Optional(t.Array(AddressSchema)),
    annual_revenue: t.Optional(
      t.Union([t.String({ example: '+$35m', description: 'Annual revenue' }), t.Null()]),
    ),
    bank_accounts: t.Optional(t.Array(BankAccountSchema)),
    birthday: t.Optional(
      t.Union([
        t.Date({
          example: '2000-08-12',
          title: 'Birth Date',
          description: 'The date of birth of the person.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.ReadonlyOptional(t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true })),
    created_by: t.ReadonlyOptional(
      t.Union([t.String({ example: '12345', readOnly: true }), t.Null()]),
    ),
    currency: t.Optional(CurrencySchema),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    deleted: t.ReadonlyOptional(t.Boolean({ example: false, readOnly: true })),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
        }),
        t.Null(),
      ]),
    ),
    emails: t.Optional(t.Array(EmailSchema)),
    fax: t.Optional(t.Union([t.String({ example: '+12129876543' }), t.Null()])),
    first_name: t.Optional(FirstNameSchema),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    image: t.Optional(
      t.Union([t.String({ example: 'https://www.spacex.com/static/images/share.jpg' }), t.Null()]),
    ),
    industry: t.Optional(
      t.Union([t.String({ example: 'Apparel', description: 'Industry' }), t.Null()]),
    ),
    interaction_count: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, example: 1, readOnly: true }), t.Null()]),
    ),
    last_activity_at: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true }), t.Null()]),
    ),
    last_name: t.Optional(LastNameSchema),
    name: t.String({ minLength: 1, example: 'SpaceX' }),
    number_of_employees: t.Optional(
      t.Union([t.String({ example: '500-1000', description: 'Number of employees' }), t.Null()]),
    ),
    owner_id: t.Optional(t.String({ example: '12345' })),
    ownership: t.Optional(
      t.Union([t.String({ example: 'Public', description: 'Ownership' }), t.Null()]),
    ),
    parent_id: t.ReadonlyOptional(
      t.String({ example: '22345', description: 'Parent ID', readOnly: true }),
    ),
    payee_number: t.Optional(
      t.Union([t.String({ example: '78932EN', title: 'Payee number' }), t.Null()]),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    read_only: t.Optional(t.Union([t.Boolean({ example: false, title: 'Read-only' }), t.Null()])),
    row_type: t.Optional(
      t.Object(
        {
          id: t.Optional(t.String({ example: '12345' })),
          name: t.Optional(t.String({ example: 'Customer Account' })),
        },
        { title: 'Company Row Type' },
      ),
    ),
    sales_tax_number: t.Optional(
      t.Union([t.String({ example: '12456EN', title: 'Sales tax number' }), t.Null()]),
    ),
    salutation: t.Optional(
      t.Union([
        t.String({
          example: 'Mr',
          description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        }),
        t.Null(),
      ]),
    ),
    social_links: t.Optional(t.Array(SocialLinkSchema)),
    status: t.Optional(t.Union([t.String({ example: 'Open' }), t.Null()])),
    tags: t.Optional(TagsSchema),
    updated_at: t.ReadonlyOptional(t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true })),
    updated_by: t.ReadonlyOptional(
      t.Union([t.String({ example: '12345', readOnly: true }), t.Null()]),
    ),
    vat_number: t.Optional(
      t.Union([t.String({ example: 'BE0689615164', description: 'VAT number' }), t.Null()]),
    ),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export const LanguageSchema = t.Union([
  t.String({
    example: 'EN',
    description: 'language code according to ISO 639-1. For the United States - EN',
  }),
  t.Null(),
])

export const SalesTaxNumberSchema = t.Union([
  t.String({ example: '111.222.333', title: 'Sales Tax Number' }),
  t.Null(),
])

export const CompanyInfoSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    automated_sales_tax: t.Optional(
      t.Boolean({
        title: 'Automated sales tax',
        description: 'Whether sales tax is calculated automatically for the company',
      }),
    ),
    company_name: t.Optional(CompanyNameSchema),
    company_start_date: t.Optional(
      t.Date({
        example: '2015-06-05',
        title: 'Date when company file was created',
        description: 'Date when company file was created',
      }),
    ),
    country: t.Optional(
      t.Union([
        t.String({ example: 'US', description: 'country code according to ISO 3166-1 alpha-2.' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    default_sales_tax: t.Optional(LinkedTaxRateSchema),
    emails: t.Optional(t.Array(EmailSchema)),
    fiscal_year_start_month: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'January',
          title: 'The start month of fiscal year.',
          description: 'The start month of fiscal year.',
          default: undefined,
        },
      ),
    ),
    id: t.Optional(IdSchema),
    language: t.Optional(LanguageSchema),
    legal_name: t.Optional(
      t.String({
        example: 'SpaceX Inc.',
        title: 'Legal name',
        description: 'The legal name of the company',
      }),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    row_version: t.Optional(RowVersionSchema),
    sales_tax_enabled: t.Optional(
      t.Boolean({
        title: 'Sales tax enabled',
        description: 'Whether sales tax is enabled for the company',
      }),
    ),
    sales_tax_number: t.Optional(SalesTaxNumberSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        title: 'Company status',
        description: 'Based on the status some functionality is enabled or disabled.',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const ContactSchema = t.Object(
  {
    active: t.Optional(t.Union([t.Boolean({ example: true }), t.Null()])),
    addresses: t.Optional(t.Array(AddressSchema)),
    birthday: t.Optional(t.Union([t.String({ example: '2000-08-12' }), t.Null()])),
    company_id: t.Optional(t.Union([t.String({ example: '23456' }), t.Null()])),
    company_name: t.Optional(t.Union([t.String({ example: '23456' }), t.Null()])),
    created_at: t.ReadonlyOptional(t.Date({ example: '2017-08-12T20:43:21.291Z', readOnly: true })),
    current_balance: t.Optional(
      t.Union([t.Number({ example: 10.5, title: 'Current Balance' }), t.Null()]),
    ),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    department: t.Optional(t.Union([t.String({ example: 'Engineering' }), t.Null()])),
    description: t.Optional(
      t.Union([t.String({ example: 'Internal champion', title: 'Description' }), t.Null()]),
    ),
    email_domain: t.Optional(t.Union([t.String({ example: 'gmail.com' }), t.Null()])),
    emails: t.Optional(t.Array(EmailSchema)),
    fax: t.Optional(t.Union([t.String({ example: '+12129876543' }), t.Null()])),
    first_call_at: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true }), t.Null()]),
    ),
    first_email_at: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true }), t.Null()]),
    ),
    first_name: t.Optional(t.Union([t.String({ example: 'Elon' }), t.Null()])),
    gender: t.Optional(
      t.Union([
        t.UnionEnum(['male', 'female', 'unisex'], { example: 'female', default: undefined }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    image: t.Optional(
      t.Union([t.String({ example: 'https://unavatar.io/elon-musk', deprecated: true }), t.Null()]),
    ),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'EN',
          description: 'language code according to ISO 639-1. For the United States - EN',
        }),
        t.Null(),
      ]),
    ),
    last_activity_at: t.ReadonlyOptional(
      t.Union([t.Date({ example: '2020-09-30T07:43:32.000Z', readOnly: true }), t.Null()]),
    ),
    last_name: t.Optional(t.Union([t.String({ example: 'Musk' }), t.Null()])),
    lead_id: t.Optional(t.Union([t.String({ example: '34567' }), t.Null()])),
    lead_source: t.Optional(t.Union([t.String({ example: 'Cold Call' }), t.Null()])),
    middle_name: t.Optional(t.Union([t.String({ example: 'D.' }), t.Null()])),
    name: t.String({ minLength: 1, example: 'Elon Musk' }),
    owner_id: t.Optional(t.Union([t.String({ example: '54321' }), t.Null()])),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    photo_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://unavatar.io/elon-musk',
          title: 'Photo URL',
          description: 'The URL of the photo of a person.',
        }),
        t.Null(),
      ]),
    ),
    prefix: t.Optional(t.Union([t.String({ example: 'Mr.' }), t.Null()])),
    social_links: t.Optional(t.Array(SocialLinkSchema)),
    status: t.Optional(t.Union([t.String({ example: 'open' }), t.Null()])),
    suffix: t.Optional(t.Union([t.String({ example: 'PhD' }), t.Null()])),
    tags: t.Optional(TagsSchema),
    title: t.Optional(t.Union([t.String({ example: 'CEO' }), t.Null()])),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['customer', 'supplier', 'employee', 'personal'], {
          example: 'personal',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.ReadonlyOptional(t.Date({ example: '2017-08-12T20:43:21.291Z', readOnly: true })),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export const UnifiedIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        example: '12345',
        title: 'Id',
        description: 'The unique identifier of the resource',
        readOnly: true,
      }),
    ),
  },
  { title: 'UnifiedId' },
)

export const CreateBillResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'bills', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateCreditNoteResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'credit-notes', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateInvoiceItemResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'invoice-items', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const InvoiceResponseSchema = t.Object({
  downstream_id: t.Optional(DownstreamIdSchema),
  id: t.Optional(IdSchema),
})

export const CreateInvoiceResponseSchema = t.Object({
  data: InvoiceResponseSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'invoices', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateJournalEntryResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'journal-entries', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateLedgerAccountResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'ledger-accounts', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreatePaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateSupplierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateTaxRateResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'tax-rates', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinkedCustomerSchema = t.Union([
  t.Object(
    {
      company_name: t.ReadonlyOptional(
        t.Union([
          t.String({
            example: 'The boring company',
            title: 'Company Name',
            description: 'The company name of the customer.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      display_id: t.ReadonlyOptional(
        t.Union([
          t.String({
            example: 'CUST00101',
            title: 'Display ID',
            description: 'The display ID of the customer.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      display_name: t.Optional(
        t.Union([
          t.String({
            example: 'Windsurf Shop',
            title: 'Display Name',
            description: 'The display name of the customer.',
          }),
          t.Null(),
        ]),
      ),
      id: t.String({
        example: '12345',
        title: 'Customer ID',
        description: 'The ID of the customer this entity is linked to.',
      }),
      name: t.Optional(
        t.String({
          example: 'Windsurf Shop',
          title: 'Name',
          description: 'The name of the customer. Deprecated, use display_name instead.',
          deprecated: true,
        }),
      ),
    },
    { title: 'LinkedCustomer', description: 'The customer this entity is linked to.' },
  ),
  t.Null(),
])

export const InvoiceLineItemSchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.String({ example: '120-C', title: 'Item code', description: 'User defined item code' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    department_id: t.Optional(
      t.Union([
        t.String({ example: '1234', title: 'Department id', description: 'Department id' }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          title: 'Description',
          description: 'User defined description',
        }),
        t.Null(),
      ]),
    ),
    discount_amount: t.Optional(
      t.Union([
        t.Number({
          example: 19.99,
          title: 'Discount Amount',
          description: 'Discount amount applied to the line item when supported downstream.',
        }),
        t.Null(),
      ]),
    ),
    discount_percentage: t.Optional(
      t.Union([
        t.Number({
          example: 0.01,
          title: 'Discount Percentage',
          description: 'Discount percentage applied to the line item when supported downstream.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(IdSchema),
    item: t.Optional(LinkedInvoiceItemSchema),
    ledger_account: t.Optional(LinkedLedgerAccountSchema),
    line_number: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          title: 'Line number',
          description: 'Line number in the invoice',
        }),
        t.Null(),
      ]),
    ),
    location_id: t.Optional(
      t.Union([
        t.String({ example: '1234', title: 'Location id', description: 'Location id' }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(QuantitySchema),
    row_id: t.Optional(t.String({ example: '12345', title: 'Row ID', description: 'Row ID' })),
    row_version: t.Optional(RowVersionSchema),
    tax_amount: t.Optional(
      t.Union([
        t.Number({ example: 27500, title: 'Tax amount', description: 'Tax amount' }),
        t.Null(),
      ]),
    ),
    tax_rate: t.Optional(LinkedTaxRateSchema),
    total_amount: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Total amount',
          description: 'Total amount of the line item',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['sales_item', 'discount', 'info', 'sub_total'], {
          example: 'sales_item',
          title: 'Type',
          description: 'Item type',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    unit_of_measure: t.Optional(UnitOfMeasureSchema),
    unit_price: t.Optional(UnitPriceSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const CreditNoteSchema = t.Object(
  {
    account: t.Optional(LinkedLedgerAccountSchema),
    allocations: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Union([
              t.Number({
                example: 49.99,
                title: 'Amount',
                description:
                  'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
              }),
              t.Null(),
            ]),
          ),
          code: t.ReadonlyOptional(t.String({ example: 'N091', readOnly: true })),
          id: t.Optional(
            t.String({
              example: '123456',
              title: 'Linked entity ID',
              description: 'Unique identifier of entity this payment should be attributed to.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(
              ['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'],
              {
                title: 'Allocation type',
                description: 'Type of entity this payment should be attributed to.',
                default: undefined,
              },
            ),
          ),
        }),
      ),
    ),
    balance: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Balance',
          description: 'The balance reflecting any payments made against the transaction.',
        }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    currency_rate: t.Optional(CurrencyRateSchema),
    customer: t.Optional(LinkedCustomerSchema),
    date_issued: t.Optional(
      t.Date({
        example: '2021-05-01T12:00:00.000Z',
        title: 'Datetime',
        description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
      }),
    ),
    date_paid: t.Optional(
      t.Union([
        t.Date({
          example: '2021-05-01T12:00:00.000Z',
          title: 'Datetime',
          description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
        }),
        t.Null(),
      ]),
    ),
    id: t.Readonly(
      t.String({
        example: '123456',
        title: 'Credit Note identifier',
        description: 'Unique identifier representing the entity',
        readOnly: true,
      }),
    ),
    line_items: t.Optional(t.Array(InvoiceLineItemSchema)),
    note: t.Optional(
      t.Union([
        t.String({
          example: 'Some notes about this credit note',
          title: 'Note',
          description: 'Optional note to be associated with the credit note.',
        }),
        t.Null(),
      ]),
    ),
    number: t.Optional(
      t.Union([
        t.String({
          example: 'OIT00546',
          title: 'Credit note number',
          description: 'Credit note number.',
        }),
        t.Null(),
      ]),
    ),
    reference: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Credit Note reference',
          description: 'Optional reference message ie: Debit remittance detail.',
        }),
        t.Null(),
      ]),
    ),
    remaining_credit: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Remaining Credit',
          description:
            'Indicates the total credit amount still available to apply towards the payment.',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.UnionEnum(['draft', 'authorised', 'paid', 'voided', 'deleted'], {
        example: 'authorised',
        title: 'Credit Note status',
        description: 'Status of credit notes',
        default: undefined,
      }),
    ),
    sub_total: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Sub-total amount',
          description: 'Sub-total amount, normally before tax.',
        }),
        t.Null(),
      ]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          title: 'Tax Code',
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
        }),
        t.Null(),
      ]),
    ),
    tax_inclusive: t.Optional(TaxInclusiveSchema),
    terms: t.Optional(
      t.Union([
        t.String({
          example: 'Some terms about this credit note',
          title: 'Terms',
          description: 'Optional terms to be associated with the credit note.',
        }),
        t.Null(),
      ]),
    ),
    total_amount: t.Number({
      example: 49.99,
      title: 'Total amount',
      description: 'Amount of transaction',
    }),
    total_tax: t.Optional(
      t.Union([
        t.Number({
          example: 2500,
          title: 'Total tax amount',
          description: 'Total tax amount applied to this invoice.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['accounts_receivable_credit', 'accounts_payable_credit'], {
        example: 'accounts_receivable_credit',
        title: 'Credit Note Type',
        description: 'Type of payment',
        default: undefined,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const CustomersFilterSchema = t.Object(
  {
    company_name: t.Optional(
      t.String({
        example: 'SpaceX',
        title: 'Company Name',
        description: 'Company Name of customer to search for',
      }),
    ),
    display_name: t.Optional(
      t.String({
        example: 'Techno King',
        title: 'Display Name',
        description: 'Display Name of customer to search for',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'elon@spacex.com',
        title: 'Email',
        description: 'Email of customer to search for',
      }),
    ),
    first_name: t.Optional(
      t.String({
        example: 'Elon',
        title: 'First Name',
        description: 'First name of customer to search for',
      }),
    ),
    last_name: t.Optional(
      t.String({
        example: 'Musk',
        title: 'Last Name',
        description: 'Last name of customer to search for',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      company_name: 'SpaceX',
      display_name: 'Elon Musk',
      email: 'elon@musk.com',
      first_name: 'Elon',
      last_name: 'Musk',
    },
  },
)

export const DeleteBillResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'bills', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteCreditNoteResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'credit-notes', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteTaxRateResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'tax-rates', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export const DeleteInvoiceResponseSchema = t.Object({
  data: InvoiceResponseSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'invoices', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteJournalEntryResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'journal-entries', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteLedgerAccountResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'ledger-accounts', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeletePaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteSupplierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'suppliers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetBalanceSheetResponseSchema = t.Object({
  data: BalanceSheetSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'BalanceSheets', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetBillResponseSchema = t.Object({
  data: BillSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'bills', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinksSchema = t.Object(
  {
    current: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/companies',
        description: 'Link to navigate to the current page through the API',
      }),
    ),
    next: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetBillsResponseSchema = t.Object({
  data: t.Array(BillSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'bills', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCompanyInfoResponseSchema = t.Object({
  data: CompanyInfoSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'company-info', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCreditNoteResponseSchema = t.Object({
  data: CreditNoteSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'credit-notes', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCreditNotesResponseSchema = t.Object({
  data: t.Array(CreditNoteSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'credit-notes', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCustomerResponseSchema = t.Object({
  data: AccountingCustomerSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCustomersResponseSchema = t.Object({
  data: t.Array(AccountingCustomerSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const InvoiceItemSchema = t.Object(
  {
    active: t.Optional(ActiveSchema),
    asset_account: t.Optional(LinkedLedgerAccountSchema),
    code: t.Optional(
      t.Union([
        t.String({ example: '120-C', title: 'Item code', description: 'User defined item code' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          title: 'Description',
          description: 'A short description of the item',
        }),
        t.Null(),
      ]),
    ),
    expense_account: t.Optional(LinkedLedgerAccountSchema),
    id: t.ReadonlyOptional(
      t.String({
        example: '123456',
        title: 'Item ID',
        description: 'The ID of the item.',
        readOnly: true,
      }),
    ),
    income_account: t.Optional(LinkedLedgerAccountSchema),
    inventory_date: t.Optional(
      t.Union([
        t.Date({
          example: '2020-10-30',
          title: 'Inventory date',
          description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Model Y', title: 'Item name', description: 'Item name' }),
        t.Null(),
      ]),
    ),
    purchase_details: t.Optional(
      t.Object({
        tax_inclusive: t.Optional(TaxInclusiveSchema),
        tax_rate: t.Optional(LinkedTaxRateSchema),
        unit_of_measure: t.Optional(UnitOfMeasureSchema),
        unit_price: t.Optional(UnitPriceSchema),
      }),
    ),
    purchased: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Item purchased',
          description: 'Item is available for purchase transactions',
        }),
        t.Null(),
      ]),
    ),
    quantity: t.Optional(QuantitySchema),
    row_version: t.Optional(RowVersionSchema),
    sales_details: t.Optional(
      t.Object({
        tax_inclusive: t.Optional(TaxInclusiveSchema),
        tax_rate: t.Optional(LinkedTaxRateSchema),
        unit_of_measure: t.Optional(UnitOfMeasureSchema),
        unit_price: t.Optional(UnitPriceSchema),
      }),
    ),
    sold: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Item sold',
          description: 'Item will be available on sales transactions',
        }),
        t.Null(),
      ]),
    ),
    taxable: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Item taxable',
          description: 'If true, transactions for this item are taxable',
        }),
        t.Null(),
      ]),
    ),
    tracked: t.Optional(
      t.Union([
        t.Boolean({ example: true, title: 'Item tracked', description: 'Item is inventoried' }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['inventory', 'service', 'other'], {
          example: 'inventory',
          title: 'Type',
          description: 'Item type',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    unit_price: t.Optional(UnitPriceSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetInvoiceItemResponseSchema = t.Object({
  data: InvoiceItemSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'invoice-items', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetInvoiceItemsResponseSchema = t.Object({
  data: t.Array(InvoiceItemSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'invoice-items', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const InvoiceSchema = t.Object(
  {
    balance: t.Optional(
      t.Union([
        t.Number({ example: 27500, title: 'Balance', description: 'Balance of invoice due.' }),
        t.Null(),
      ]),
    ),
    billing_address: t.Optional(AddressSchema),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    currency_rate: t.Optional(CurrencyRateSchema),
    customer: t.Optional(LinkedCustomerSchema),
    customer_memo: t.Optional(
      t.Union([
        t.String({
          example: 'Thank you for your business and have a great day!',
          title: 'Customer memo',
          description: 'Customer memo',
        }),
        t.Null(),
      ]),
    ),
    deposit: t.Optional(
      t.Union([
        t.Number({
          example: 0,
          title: 'Deposit',
          description: 'Amount of deposit made to this invoice.',
        }),
        t.Null(),
      ]),
    ),
    discount_amount: t.Optional(
      t.Union([
        t.Number({
          example: 25,
          title: 'Discount Amount',
          description: 'Discount amount applied to this invoice.',
        }),
        t.Null(),
      ]),
    ),
    discount_percentage: t.Optional(
      t.Union([
        t.Number({
          example: 5.5,
          title: 'Discount Percent',
          description: 'Discount percentage applied to this invoice.',
        }),
        t.Null(),
      ]),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    due_date: t.Optional(
      t.Union([
        t.Date({
          example: '2020-09-30',
          title: 'Due date',
          description:
            'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(IdSchema),
    invoice_date: t.Optional(
      t.Union([
        t.Date({
          example: '2020-09-30',
          title: 'Invoice date',
          description: 'Date invoice was issued - YYYY-MM-DD.',
        }),
        t.Null(),
      ]),
    ),
    invoice_sent: t.Optional(
      t.Boolean({
        example: true,
        title: 'Invoice Sent',
        description: 'Invoice sent to contact/customer.',
      }),
    ),
    line_items: t.Optional(t.Array(InvoiceLineItemSchema)),
    number: t.Optional(
      t.Union([
        t.String({ example: 'OIT00546', title: 'Invoice number', description: 'Invoice number.' }),
        t.Null(),
      ]),
    ),
    po_number: t.Optional(
      t.Union([
        t.String({
          example: '90000117',
          title: 'Purchase Order number',
          description:
            'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
        }),
        t.Null(),
      ]),
    ),
    reference: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Invoice reference',
          description: 'Optional invoice reference.',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    shipping_address: t.Optional(AddressSchema),
    source_document_url: t.Optional(
      t.Union([
        t.String({
          example: 'https://www.invoicesolution.com/invoice/123456',
          title: 'Source document URL',
          description:
            "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'draft',
            'submitted',
            'authorised',
            'partially_paid',
            'paid',
            'void',
            'credit',
            'deleted',
          ],
          { example: 'draft', title: 'Status', description: 'Invoice status', default: undefined },
        ),
        t.Null(),
      ]),
    ),
    sub_total: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Sub-total amount',
          description: 'Sub-total amount, normally before tax.',
        }),
        t.Null(),
      ]),
    ),
    tax_code: t.Optional(
      t.Union([
        t.String({
          example: '1234',
          title: 'Tax Code',
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
        }),
        t.Null(),
      ]),
    ),
    tax_inclusive: t.Optional(TaxInclusiveSchema),
    template_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Template',
          description: 'Optional invoice template',
        }),
        t.Null(),
      ]),
    ),
    terms: t.Optional(
      t.Union([
        t.String({ example: 'Net 30 days', title: 'Terms', description: 'Terms of payment.' }),
        t.Null(),
      ]),
    ),
    total: t.Optional(
      t.Union([
        t.Number({
          example: 27500,
          title: 'Total amount',
          description: 'Total amount of invoice, including tax.',
        }),
        t.Null(),
      ]),
    ),
    total_tax: t.Optional(
      t.Union([
        t.Number({
          example: 2500,
          title: 'Total tax amount',
          description: 'Total tax amount applied to this invoice.',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.UnionEnum(['standard', 'credit', 'service', 'product', 'supplier', 'other'], {
          example: 'service',
          title: 'Invoice type',
          description: 'Invoice type',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetInvoiceResponseSchema = t.Object({
  data: InvoiceSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'invoices', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetInvoicesResponseSchema = t.Object({
  data: t.Array(InvoiceSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'invoices', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinkedTrackingCategorySchema = t.Union([
  t.Object({
    id: t.Optional(
      t.String({
        example: '123456',
        title: 'Tracking Category ID',
        description: 'The unique identifier for the tracking category.',
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'New York',
          title: 'Tracking Category Name',
          description: 'The name of the tracking category.',
        }),
        t.Null(),
      ]),
    ),
  }),
  t.Null(),
])

export const JournalEntryLineItemSchema = t.Object(
  {
    department_id: t.Optional(IdSchema),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          title: 'Description',
          description: 'User defined description',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(IdSchema),
    ledger_account: LinkedLedgerAccountSchema,
    location_id: t.Optional(IdSchema),
    tax_amount: t.Optional(
      t.Union([
        t.Number({ example: 27500, title: 'Tax amount', description: 'Tax amount' }),
        t.Null(),
      ]),
    ),
    tax_rate: t.Optional(LinkedTaxRateSchema),
    total_amount: t.Union([
      t.Number({
        example: 27500,
        title: 'Total amount',
        description:
          'Debit entries are considered positive, and credit entries are considered negative.',
      }),
      t.Null(),
    ]),
    tracking_category: t.Optional(LinkedTrackingCategorySchema),
    type: t.UnionEnum(['debit', 'credit'], {
      example: 'debit',
      title: 'Type',
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const JournalEntrySchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    currency_rate: t.Optional(CurrencyRateSchema),
    id: t.Optional(IdSchema),
    journal_symbol: t.Optional(
      t.Union([
        t.String({
          example: 'IND',
          title: 'Journal symbol',
          description: 'Journal symbol of the entry. For example IND for indirect costs',
        }),
        t.Null(),
      ]),
    ),
    line_items: t.Optional(
      t.Array(JournalEntryLineItemSchema, {
        minItems: 2,
        description: 'Requires a minimum of 2 line items that sum to 0',
      }),
    ),
    memo: t.Optional(
      t.Union([
        t.String({
          example: 'Thank you for your business and have a great day!',
          title: 'Memo',
          description: 'Reference for the journal entry.',
        }),
        t.Null(),
      ]),
    ),
    posted_at: t.Optional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        title: 'Posted at (timestamp)',
        description:
          'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
      }),
    ),
    row_version: t.Optional(RowVersionSchema),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry',
          title: 'Journal entry title',
          description: 'Journal entry title',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetJournalEntriesResponseSchema = t.Object({
  data: t.Array(JournalEntrySchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'journal-entries', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetJournalEntryResponseSchema = t.Object({
  data: JournalEntrySchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'journal-entries', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LedgerAccountSchema = t.Object({
  active: t.Optional(
    t.Union([
      t.Boolean({
        example: true,
        title: 'Is active',
        description: 'Whether the account is active or not.',
      }),
      t.Null(),
    ]),
  ),
  bank_account: t.Optional(BankAccountSchema),
  categories: t.ReadonlyOptional(
    t.Array(
      t.Object({
        id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
        name: t.ReadonlyOptional(
          t.String({
            example: 'Finance Charges Expense',
            title: 'Category name',
            description: 'The name of the category.',
            readOnly: true,
          }),
        ),
      }),
      { title: 'Categories', description: 'The categories of the account.', readOnly: true },
    ),
  ),
  classification: t.Optional(
    t.Union([
      t.UnionEnum(
        [
          'asset',
          'equity',
          'expense',
          'liability',
          'revenue',
          'income',
          'other_income',
          'other_expense',
          'costs_of_sales',
        ],
        {
          example: 'asset',
          title: 'Classification',
          description: 'The classification of account.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  code: t.Optional(
    t.Union([
      t.String({ example: '453', title: 'Code', description: 'The code assigned to the account.' }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(CreatedAtSchema),
  created_by: t.Optional(CreatedBySchema),
  currency: t.Optional(CurrencySchema),
  current_balance: t.Optional(
    t.Union([
      t.Number({
        example: 20000,
        title: 'Current balance',
        description: 'The current balance of the account.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Main checking account',
        title: 'Description',
        description: 'The description of the account.',
      }),
      t.Null(),
    ]),
  ),
  display_id: t.Optional(
    t.String({
      example: '1-12345',
      title: 'Display ID',
      description: 'The human readable display ID used when displaying the account',
    }),
  ),
  fully_qualified_name: t.Optional(
    t.Union([
      t.String({
        example: 'Asset.Bank.Checking_Account',
        title: 'Fully Qualified Name',
        description: 'The fully qualified name of the account.',
      }),
      t.Null(),
    ]),
  ),
  header: t.Optional(
    t.Union([
      t.Boolean({
        example: true,
        title: 'Is header',
        description: 'Whether the account is a header or not.',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(IdSchema),
  last_reconciliation_date: t.Optional(
    t.Union([
      t.Date({
        example: '2020-09-30',
        title: 'Last Reconciliation Date',
        description:
          'Reconciliation Date means the last calendar day of each Reconciliation Period.',
      }),
      t.Null(),
    ]),
  ),
  level: t.Optional(t.Union([t.Number({ example: 1 }), t.Null()])),
  name: t.Optional(
    t.Union([
      t.String({ example: 'Bank account', title: 'Name', description: 'The name of the account.' }),
      t.Null(),
    ]),
  ),
  nominal_code: t.Optional(
    t.Union([
      t.String({
        example: 'N091',
        title: 'Nominal Code',
        description: 'The nominal code of the ledger account.',
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  opening_balance: t.Optional(
    t.Union([
      t.Number({
        example: 75000,
        title: 'Opening balance',
        description: 'The opening balance of the account.',
      }),
      t.Null(),
    ]),
  ),
  parent_account: t.Optional(
    t.Object({
      display_id: t.Optional(
        t.String({
          example: '1-1100',
          title: 'Display ID',
          description: 'The human readable display ID used when displaying the parent account',
        }),
      ),
      id: t.Optional(
        t.String({
          example: '12345',
          title: 'Parent account ID',
          description: 'The ID of the parent account.',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'Bank Accounts',
          title: 'Name',
          description: 'The name of the parent account.',
        }),
      ),
    }),
  ),
  row_version: t.Optional(RowVersionSchema),
  status: t.Optional(
    t.Union([
      t.UnionEnum(['active', 'inactive', 'archived'], {
        example: 'active',
        title: 'Account status',
        description: 'The status of the account.',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  sub_account: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        title: 'Is sub account',
        description: 'Whether the account is a sub account or not.',
      }),
      t.Null(),
    ]),
  ),
  sub_accounts: t.ReadonlyOptional(
    t.Array(
      t.Object({
        account_sub_name: t.ReadonlyOptional(
          t.String({
            example: 'Petty Cash',
            title: 'Sub Account Name',
            description: 'The name of the sub account.',
            readOnly: true,
          }),
        ),
        id: t.ReadonlyOptional(
          t.String({
            example: '12345',
            title: 'Sub account ID',
            description: 'The ID of the sub account.',
            readOnly: true,
          }),
        ),
      }),
      { title: 'Sub accounts', description: 'The sub accounts of the account.', readOnly: true },
    ),
  ),
  sub_type: t.Optional(
    t.Union([
      t.String({
        example: 'CHECKING_ACCOUNT',
        title: 'Sub Type',
        description: 'The sub type of account.',
      }),
      t.Null(),
    ]),
  ),
  tax_rate: t.Optional(LinkedTaxRateSchema),
  tax_type: t.Optional(
    t.Union([
      t.String({ example: 'NONE', title: 'Tax Type', description: 'The tax type of the account.' }),
      t.Null(),
    ]),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'bank', title: 'Type', description: 'The type of account.', default: undefined },
    ),
  ),
  updated_at: t.Optional(UpdatedAtSchema),
  updated_by: t.Optional(UpdatedBySchema),
})

export const GetLedgerAccountResponseSchema = t.Object({
  data: LedgerAccountSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'ledger-accounts', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetLedgerAccountsResponseSchema = t.Object({
  data: t.Array(LedgerAccountSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'ledger-accounts', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const PaymentSchema = t.Object(
  {
    account: t.Optional(LinkedLedgerAccountSchema),
    accounts_receivable_account_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Accounts receivable account id',
          description: 'Unique identifier for the account to allocate payment to.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    accounts_receivable_account_type: t.Optional(
      t.Union([
        t.String({
          example: 'Account',
          title: 'Type of accounts receivable account',
          description: 'Type of accounts receivable account.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    allocations: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(
            t.Union([
              t.Number({
                example: 49.99,
                title: 'Amount',
                description:
                  'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
              }),
              t.Null(),
            ]),
          ),
          code: t.ReadonlyOptional(t.String({ example: 'N091', readOnly: true })),
          id: t.Optional(
            t.String({
              example: '123456',
              title: 'Linked entity ID',
              description: 'Unique identifier of entity this payment should be attributed to.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(
              ['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'],
              {
                title: 'Allocation type',
                description: 'Type of entity this payment should be attributed to.',
                default: undefined,
              },
            ),
          ),
        }),
      ),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    currency_rate: t.Optional(CurrencyRateSchema),
    customer: t.Optional(LinkedCustomerSchema),
    display_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Display id',
          description: 'Payment id to be displayed.',
        }),
        t.Null(),
      ]),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    id: t.Readonly(
      t.String({
        example: '123456',
        title: 'Payment identifier',
        description: 'Unique identifier representing the entity',
        readOnly: true,
      }),
    ),
    note: t.Optional(
      t.Union([
        t.String({
          example: 'Some notes about this payment',
          title: 'Note',
          description: 'Optional note to be associated with the payment.',
        }),
        t.Null(),
      ]),
    ),
    payment_method: t.Optional(
      t.Union([
        t.String({
          example: 'Credit Card',
          title: 'Payment method',
          description: 'Payment method name',
        }),
        t.Null(),
      ]),
    ),
    payment_method_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Payment method id',
          description: 'Unique identifier for the payment method.',
        }),
        t.Null(),
      ]),
    ),
    payment_method_reference: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Payment method reference',
          description: 'Optional reference message returned by payment method on processing',
        }),
        t.Null(),
      ]),
    ),
    reconciled: t.Optional(
      t.Boolean({ example: true, title: 'Reconciled', description: 'Payment has been reconciled' }),
    ),
    reference: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Payment reference',
          description: 'Optional payment reference message ie: Debit remittance detail.',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.UnionEnum(['authorised', 'paid', 'voided', 'deleted'], {
        example: 'authorised',
        title: 'Payment status',
        description: 'Status of payment',
        default: undefined,
      }),
    ),
    supplier: t.Optional(LinkedSupplierSchema),
    total_amount: t.Number({
      example: 49.99,
      title: 'Total amount',
      description: 'Amount of payment',
    }),
    transaction_date: t.Date({
      example: '2021-05-01T12:00:00.000Z',
      title: 'Transaction datetime',
      description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
    }),
    type: t.Optional(
      t.UnionEnum(
        [
          'accounts_receivable',
          'accounts_payable',
          'accounts_receivable_credit',
          'accounts_payable_credit',
          'accounts_receivable_overpayment',
          'accounts_payable_overpayment',
          'accounts_receivable_prepayment',
          'accounts_payable_prepayment',
        ],
        {
          example: 'accounts_receivable',
          title: 'Payment Type',
          description: 'Type of payment',
          default: undefined,
        },
      ),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetPaymentResponseSchema = t.Object({
  data: PaymentSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetPaymentsResponseSchema = t.Object({
  data: t.Array(PaymentSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const ProfitAndLossRecordSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '123abc' }), t.Null()])),
    title: t.Optional(t.Union([t.String({ example: 'Income' }), t.Null()])),
    type: t.String({ example: 'Record' }),
    value: t.Optional(t.Union([t.Number({ example: 23992.34 }), t.Null()])),
  },
  { example: { type: 'Record' } },
)

export const ProfitAndLossRecordsSchema = t.Recursive((Self) =>
  t.Union([
    t.Array(
      t.Union([
        t.Object(
          {
            id: t.Optional(t.Union([t.String({ example: '123abc' }), t.Null()])),
            records: t.Optional(Self),
            title: t.Optional(t.Union([t.String({ example: 'Income' }), t.Null()])),
            total: t.Optional(t.Union([t.Number({ example: 23992.34 }), t.Null()])),
            type: t.String({ example: 'Section' }),
          },
          { example: { total: 200000 } },
        ),
        ProfitAndLossRecordSchema,
      ]),
    ),
    t.Null(),
  ]),
)

export const ProfitAndLossSectionSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '123abc' }), t.Null()])),
    records: t.Optional(ProfitAndLossRecordsSchema),
    title: t.Optional(t.Union([t.String({ example: 'Income' }), t.Null()])),
    total: t.Optional(t.Union([t.Number({ example: 23992.34 }), t.Null()])),
    type: t.String({ example: 'Section' }),
  },
  { example: { total: 200000 } },
)

export const ProfitAndLossSchema = t.Object(
  {
    currency: t.String({ example: 'USD', title: 'Currency' }),
    customer_id: t.Optional(
      t.String({ example: '123', title: 'Customer Id', description: 'Customer id' }),
    ),
    end_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2017-01-01',
        title: 'Start Date',
        description: 'The start date of the report',
      }),
    ),
    expenses: t.Object(
      {
        records: ProfitAndLossRecordsSchema,
        total: t.Union([
          t.Number({ example: 100000, title: 'Total expense', description: 'Total expense' }),
          t.Null(),
        ]),
      },
      {
        example: {
          records: [
            { amount: 10000, id: '123', name: 'Expense 1' },
            { amount: 20000, id: '456', name: 'Expense 2' },
          ],
          total: 200000,
        },
      },
    ),
    gross_profit: t.Optional(
      t.Union([
        t.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: t.Union([
              t.Number({
                example: 100000,
                title: 'Total gross profit',
                description: 'Total gross profit',
              }),
              t.Null(),
            ]),
          },
          { example: { total: 200000 } },
        ),
        t.Null(),
      ]),
    ),
    id: t.Optional(IdSchema),
    income: t.Object(
      {
        records: ProfitAndLossRecordsSchema,
        total: t.Union([
          t.Number({ example: 100000, title: 'Total income', description: 'Total income' }),
          t.Null(),
        ]),
      },
      {
        example: {
          records: [
            { amount: 10000, id: '123', name: 'Income 1' },
            { amount: 20000, id: '456', name: 'Income 2' },
          ],
          total: 200000,
        },
      },
    ),
    net_income: t.Optional(
      t.Union([
        t.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: t.Union([
              t.Number({
                example: 100000,
                title: 'Total net income',
                description: 'Total net income',
              }),
              t.Null(),
            ]),
          },
          { example: { total: 200000 } },
        ),
        t.Null(),
      ]),
    ),
    net_operating_income: t.Optional(
      t.Union([
        t.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: t.Union([
              t.Number({
                example: 100000,
                title: 'Total net operating income',
                description: 'Total net operating income',
              }),
              t.Null(),
            ]),
          },
          { example: { total: 200000 } },
        ),
        t.Null(),
      ]),
    ),
    report_name: t.String({
      example: 'ProfitAndLoss',
      title: 'Report Name',
      description: 'The name of the report',
    }),
    start_date: t.Optional(
      t.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        example: '2017-01-01',
        title: 'Start Date',
        description: 'The start date of the report',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetProfitAndLossResponseSchema = t.Object({
  data: ProfitAndLossSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'ProfitAndLosses', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const SupplierSchema = t.Object(
  {
    account: t.Optional(LinkedLedgerAccountSchema),
    addresses: t.Optional(t.Array(AddressSchema)),
    bank_accounts: t.Optional(t.Array(BankAccountSchema)),
    company_name: t.Optional(CompanyNameSchema),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    currency: t.Optional(CurrencySchema),
    display_id: t.Optional(
      t.Union([
        t.String({ example: 'EMP00101', title: 'Display ID', description: 'Display ID' }),
        t.Null(),
      ]),
    ),
    display_name: t.Optional(
      t.Union([
        t.String({ example: 'Windsurf Shop', title: 'Display Name', description: 'Display name' }),
        t.Null(),
      ]),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    emails: t.Optional(t.Array(EmailSchema)),
    first_name: t.Optional(FirstNameSchema),
    id: IdSchema,
    individual: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          title: 'Is individual',
          description: 'Is this an individual or business supplier',
        }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(LastNameSchema),
    middle_name: t.Optional(MiddleNameSchema),
    notes: t.Optional(
      t.Union([
        t.String({
          example: 'Some notes about this supplier',
          title: 'Notes',
          description: 'Some notes about this supplier',
        }),
        t.Null(),
      ]),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'], {
          example: 'active',
          title: 'Status',
          description: 'Supplier status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    suffix: t.Optional(SuffixSchema),
    tax_number: t.Optional(TaxNumberSchema),
    tax_rate: t.Optional(LinkedTaxRateSchema),
    title: t.Optional(TitleSchema),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export const GetSupplierResponseSchema = t.Object({
  data: SupplierSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'suppliers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetSuppliersResponseSchema = t.Object({
  data: t.Array(SupplierSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'suppliers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const TaxRateSchema = t.Object(
  {
    code: t.Optional(
      t.Union([
        t.String({
          example: 'ABN',
          title: 'Tax code',
          description: 'Tax code assigned to identify this tax rate.',
        }),
        t.Null(),
      ]),
    ),
    components: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            compound: t.Optional(
              t.Union([t.Boolean({ example: true, title: 'Compound' }), t.Null()]),
            ),
            id: t.Optional(t.Union([t.String({ example: '10', title: 'TaxRate Id' }), t.Null()])),
            name: t.Optional(t.String({ minLength: 1, example: 'GST' })),
            rate: t.Optional(t.Union([t.Number({ example: 10, title: 'TaxRate' }), t.Null()])),
          }),
          { title: 'Tax components' },
        ),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Reduced rate GST Purchases',
          title: 'Description',
          description: 'Description of tax rate',
        }),
        t.Null(),
      ]),
    ),
    effective_tax_rate: t.Optional(
      t.Union([
        t.Number({ example: 10, title: 'Effective tax rate', description: 'Effective tax rate' }),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.Union([
        t.String({ example: '1234', description: 'ID assigned to identify this tax rate.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        example: 'GST on Purchases',
        title: 'Name',
        description: 'Name assigned to identify this tax rate.',
      }),
    ),
    original_tax_rate_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Original tax rate ID',
          description:
            'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
        }),
        t.Null(),
      ]),
    ),
    report_tax_type: t.Optional(
      t.Union([
        t.String({
          example: 'NONE',
          title: 'Report Tax Type',
          description: 'Report Tax type to aggregate tax collected or paid for reporting purposes',
        }),
        t.Null(),
      ]),
    ),
    row_version: t.Optional(RowVersionSchema),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'inactive', 'archived'], {
          example: 'active',
          title: 'Tax rate status',
          description: 'Tax rate status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    tax_payable_account_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Tax payable account id',
          description: 'Unique identifier for the account for tax collected.',
        }),
        t.Null(),
      ]),
    ),
    tax_remitted_account_id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          title: 'Tax remitted account id',
          description: 'Unique identifier for the account for tax remitted.',
        }),
        t.Null(),
      ]),
    ),
    total_tax_rate: t.Optional(
      t.Union([
        t.Number({
          example: 10,
          title: 'Total tax rate',
          description: 'Not compounded sum of the components of a tax rate',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([
        t.String({
          example: 'NONE',
          title: 'Tax Type',
          description: 'Tax type used to indicate the source of tax collected or paid',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetTaxRateResponseSchema = t.Object({
  data: TaxRateSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'tax-rates', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetTaxRatesResponseSchema = t.Object({
  data: t.Array(TaxRateSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'tax-rates', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export const InvoiceItemsFilterSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Widgets Large',
        title: 'Name',
        description: 'Name of Invoice Items to search for',
      }),
    ),
  },
  { additionalProperties: false, example: { name: 'Widgets Large' } },
)

export const InvoicesSortSchema = t.Object(
  {
    by: t.Optional(
      t.Literal('updated_at', {
        example: 'updated_at',
        description: 'The field on which to sort the Invoices',
      }),
    ),
    direction: t.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, example: { by: 'updated_at', direction: 'desc' } },
)

export const LedgerAccountsSchema = t.Array(LedgerAccountSchema)

export const NotFoundResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: "Could not find widget with id: '123'" }),
        t.Object({}, { example: { not_found: { entity: 'widget', id: '123' } } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unknown Widget',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#entitynotfounderror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 404, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'EntityNotFoundError', description: 'The type of error returned' }),
  ),
})

export const NotImplementedResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({
          example:
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        }),
        t.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Implemented',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unmapped Attribute',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#mappingerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 501, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'MappingError', description: 'The type of error returned' }),
  ),
})

export const PassThroughQuerySchema = t.Object({
  example_downstream_property: t.Optional(
    t.String({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export const PaymentRequiredResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You have reached your limit of 2000',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Payment Required',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Request Limit Reached',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestlimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 402, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestLimitError', description: 'The type of error returned' }),
  ),
})

export const ProfitAndLossFilterSchema = t.Object(
  {
    customer_id: t.Optional(
      t.String({ example: '123abc', title: 'Customer Id', description: 'Filter by customer id' }),
    ),
    end_date: t.Optional(
      t.String({
        example: '2021-12-31',
        title: 'End date',
        description: 'Filter by end date. If end date is given, start date is required.',
      }),
    ),
    start_date: t.Optional(
      t.String({
        example: '2021-01-01',
        title: 'Start date',
        description: 'Filter by start date. If start date is given, end date is required.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { customer_id: '123abc', end_date: '2021-12-31', start_date: '2021-01-01' },
  },
)

export const SuppliersFilterSchema = t.Object(
  {
    company_name: t.Optional(
      t.String({
        example: 'SpaceX',
        title: 'Company Name',
        description: 'Company Name of supplier to search for',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'elon@spacex.com',
        title: 'Email',
        description: 'Email of supplier to search for',
      }),
    ),
  },
  { additionalProperties: false, example: { company_name: 'SpaceX', email: 'elon@musk.com' } },
)

export const TaxRatesFilterSchema = t.Object(
  {
    assets: t.Optional(
      t.Boolean({
        example: true,
        title: 'Assets',
        description: 'Boolean to describe if tax rate can be used for asset accounts',
      }),
    ),
    equity: t.Optional(
      t.Boolean({
        example: true,
        title: 'Equity',
        description: 'Boolean to describe if tax rate can be used for equity accounts',
      }),
    ),
    expenses: t.Optional(
      t.Boolean({
        example: true,
        title: 'Expenses',
        description: 'Boolean to describe if tax rate can be used for expense accounts',
      }),
    ),
    liabilities: t.Optional(
      t.Boolean({
        example: true,
        title: 'Liabilities',
        description: 'Boolean to describe if tax rate can be used for liability accounts',
      }),
    ),
    revenue: t.Optional(
      t.Boolean({
        example: true,
        title: 'Revenue',
        description: 'Boolean to describe if tax rate can be used for revenue accounts',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
  },
)

export const TooManyRequestsResponseSchema = t.Object({
  detail: t.Optional(
    t.Object({ context: t.Optional(t.String()), error: t.Optional(t.Object({})) }),
  ),
  error: t.Optional(
    t.String({
      example: 'Too Many Requests',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Connector Rate Limit Error',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#connectorratelimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 429, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'ConnectorRateLimitError', description: 'The type of error returned' }),
  ),
})

export const UnauthorizedResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unauthorized',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unauthorized Request',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
  ),
})

export const UnexpectedErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing Header: x-apideck-consumer-id' }),
        t.Object({}, { example: { missing: [{ 'x-apideck-consumer-id': 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({
      example: 'RequestHeadersValidationError',
      description: 'The type of error returned',
    }),
  ),
})

export const UnprocessableResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Unprocessable request, please verify your request headers and body.',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unprocessable Entity',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid State',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#invalidstateerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 422, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'InvalidStateError', description: 'The type of error returned' }),
  ),
})

export const UpdateBillResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'bills', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateCreditNoteResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'credit-notes', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateInvoiceItemsResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'invoice-items', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateInvoiceResponseSchema = t.Object({
  data: InvoiceResponseSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'invoices', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateJournalEntryResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'journal-entries', description: 'Unified API resource name' }),
  service: t.String({ example: 'quickbooks', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateLedgerAccountResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'ledger-accounts', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdatePaymentResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'payments', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateSupplierResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'suppliers', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateTaxRateResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'tax-rates', description: 'Unified API resource name' }),
  service: t.String({ example: 'xero', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})
