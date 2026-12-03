import { t } from 'elysia'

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

export const LastNameSchema = t.Union([
  t.String({ example: 'Musk', title: 'Last name', description: 'The last name of the person.' }),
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

export const SocialLinkSchema = t.Object(
  {
    id: t.Optional(t.Union([t.String({ example: '12345' }), t.Null()])),
    type: t.Optional(t.Union([t.String({ example: 'twitter' }), t.Null()])),
    url: t.String({ minLength: 1, example: 'https://www.twitter.com/apideck-io' }),
  },
  { additionalProperties: false },
)

export const TagsSchema = t.Array(t.String(), { example: ['New'] })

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

export const CompanyNameSchema = t.Union([
  t.String({ example: 'SpaceX', title: 'Company name', description: 'The name of the company.' }),
  t.Null(),
])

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

export const CreateCustomerSupportCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'kustomer', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CustomerSupportCustomerSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    bank_accounts: t.Optional(BankAccountSchema),
    company_name: t.Optional(CompanyNameSchema),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        title: 'Created at (timestamp)',
        description: 'The date and time when the object was created.',
        readOnly: true,
      }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Created by',
          description: 'The user who created the object.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(CurrencySchema),
    emails: t.Optional(t.Array(EmailSchema)),
    first_name: t.Optional(FirstNameSchema),
    id: t.ReadonlyOptional(
      t.String({
        example: '12345',
        title: 'ID',
        description: 'A unique identifier for an object.',
        readOnly: true,
      }),
    ),
    individual: t.Optional(
      t.Union([t.Boolean({ example: true, title: 'Is individual' }), t.Null()]),
    ),
    last_name: t.Optional(LastNameSchema),
    notes: t.Optional(
      t.Union([t.String({ example: 'Some notes about this customer', title: 'Notes' }), t.Null()]),
    ),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    status: t.Optional(
      t.Union([
        t.UnionEnum(['active', 'archived', 'gdpr-erasure-request', 'unknown'], {
          example: 'active',
          title: 'Status',
          description: 'Customer status',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    tax_number: t.Optional(
      t.Union([t.String({ example: 'US123945459', title: 'Tax number' }), t.Null()]),
    ),
    updated_at: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T07:43:32.000Z',
          title: 'Updated at (timestamp)',
          description: 'The date and time when the object was last updated.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    updated_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          title: 'Updated by',
          description: 'The user who last updated the object.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DeleteCustomerSupportCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'kustomer', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCustomerSupportCustomerResponseSchema = t.Object({
  data: CustomerSupportCustomerSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'kustomer', description: 'Apideck ID of service provider' }),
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

export const GetCustomerSupportCustomersResponseSchema = t.Object({
  data: t.Array(CustomerSupportCustomerSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'kustomer', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LeadSchema = t.Object(
  {
    addresses: t.Optional(t.Array(AddressSchema)),
    company_id: t.Optional(t.Union([t.String({ example: '2' }), t.Null()])),
    company_name: t.Union([t.String({ example: 'Spacex' }), t.Null()]),
    contact_id: t.Optional(t.Union([t.String({ example: '2' }), t.Null()])),
    created_at: t.ReadonlyOptional(
      t.String({ example: '2020-09-30T07:43:32.000Z', readOnly: true }),
    ),
    currency: t.Optional(CurrencySchema),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    description: t.Optional(t.Union([t.String({ example: 'A thinker' }), t.Null()])),
    emails: t.Optional(t.Array(EmailSchema)),
    fax: t.Optional(t.Union([t.String({ example: '+12129876543' }), t.Null()])),
    first_name: t.Optional(t.Union([t.String({ example: 'Elon' }), t.Null()])),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    language: t.Optional(
      t.Union([
        t.String({
          example: 'EN',
          description: 'language code according to ISO 639-1. For the United States - EN',
        }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(t.Union([t.String({ example: 'Musk' }), t.Null()])),
    lead_source: t.Optional(t.Union([t.String({ example: 'Cold Call' }), t.Null()])),
    monetary_amount: t.Optional(t.Union([t.Number({ example: 75000 }), t.Null()])),
    name: t.String({ minLength: 1, example: 'Elon Musk' }),
    owner_id: t.Optional(t.String({ example: '54321' })),
    phone_numbers: t.Optional(t.Array(PhoneNumberSchema)),
    prefix: t.Optional(t.Union([t.String({ example: 'Sir' }), t.Null()])),
    social_links: t.Optional(t.Array(SocialLinkSchema)),
    status: t.Optional(t.Union([t.String({ example: 'New' }), t.Null()])),
    tags: t.Optional(TagsSchema),
    title: t.Optional(t.Union([t.String({ example: 'CEO' }), t.Null()])),
    updated_at: t.ReadonlyOptional(
      t.String({ example: '2020-09-30T07:43:32.000Z', readOnly: true }),
    ),
    websites: t.Optional(t.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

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

export const OpportunitySchema = t.Object(
  {
    close_date: t.Optional(
      t.Union([
        t.Date({
          example: '2020-10-30',
          description:
            'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
        }),
        t.Null(),
      ]),
    ),
    company_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the company associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    company_name: t.Optional(
      t.Union([
        t.String({
          example: 'Copper',
          description: 'The name of the company associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    contact_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the contact associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    contact_ids: t.Optional(
      t.Array(t.String({ example: '12345' }), {
        description:
          'An array of unique identifiers of all contacts associated with the opportunity.',
      }),
    ),
    created_at: t.ReadonlyOptional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        description: 'The date and time when the opportunity was created.',
        readOnly: true,
      }),
    ),
    created_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the user who created the opportunity.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    currency: t.Optional(CurrencySchema),
    custom_fields: t.Optional(t.Array(CustomFieldSchema)),
    date_last_contacted: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T00:00:00.000Z',
          description: 'The date and time when the opportunity was last contacted.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    date_lead_created: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T00:00:00.000Z',
          description:
            'The date and time when the lead associated with the opportunity was created.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    date_stage_changed: t.ReadonlyOptional(
      t.Union([
        t.Date({
          example: '2020-09-30T00:00:00.000Z',
          description: 'The date and time when the stage of the opportunity was last changed.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    deleted: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description: 'Indicates whether the opportunity has been deleted.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
          description: 'A description of the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    expected_revenue: t.ReadonlyOptional(
      t.Union([
        t.Number({
          example: 75000,
          description: 'The expected revenue from the opportunity',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.String({
        example: '12345',
        description: 'A unique identifier for the opportunity.',
        readOnly: true,
      }),
    ),
    interaction_count: t.ReadonlyOptional(
      t.Union([
        t.Number({
          example: 0,
          description: 'The number of interactions with the opportunity.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    last_activity_at: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '2020-09-30T07:43:32.000Z',
          description: 'The date and time of the last activity associated with the opportunity.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lead_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the lead associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    lead_source: t.Optional(
      t.Union([
        t.String({
          example: 'Website',
          description: 'The source of the lead associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    loss_reason: t.Optional(
      t.Union([
        t.String({ example: 'No budget', description: 'The reason why the opportunity was lost.' }),
        t.Null(),
      ]),
    ),
    loss_reason_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the reason why the opportunity was lost.',
        }),
        t.Null(),
      ]),
    ),
    monetary_amount: t.Optional(
      t.Union([
        t.Number({
          example: 75000,
          description: 'The monetary value associated with the opportunity',
        }),
        t.Null(),
      ]),
    ),
    owner_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the user who owns the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    pipeline_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the pipeline associated with the opportunity',
        }),
        t.Null(),
      ]),
    ),
    pipeline_stage_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description:
            'The unique identifier of the stage in the pipeline associated with the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    primary_contact_id: t.Union([
      t.String({
        example: '12345',
        description:
          'The unique identifier of the primary contact associated with the opportunity.',
      }),
      t.Null(),
    ]),
    priority: t.Optional(
      t.Union([
        t.String({ example: 'None', description: 'The priority level of the opportunity.' }),
        t.Null(),
      ]),
    ),
    source_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the source of the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    stage_last_changed_at: t.Optional(
      t.Union([
        t.Date({
          example: '2020-09-30T07:43:32.000Z',
          description: 'The date and time when the stage of the opportunity was last changed.',
        }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Union([
        t.String({ example: 'Open', description: 'The current status of the opportunity.' }),
        t.Null(),
      ]),
    ),
    status_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the current status of the opportunity.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(TagsSchema),
    title: t.String({
      minLength: 1,
      example: 'New Rocket',
      description: 'The title or name of the opportunity.',
    }),
    type: t.Optional(
      t.Union([
        t.String({
          example: 'Existing Customer - Upgrade',
          description: 'The type of the opportunity',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.ReadonlyOptional(
      t.Date({
        example: '2020-09-30T07:43:32.000Z',
        description: 'The date and time when the opportunity was last updated.',
        readOnly: true,
      }),
    ),
    updated_by: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the user who last updated the opportunity.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    win_probability: t.Optional(
      t.Union([
        t.Number({
          example: 40,
          description: 'The probability of winning the opportunity, expressed as a percentage.',
        }),
        t.Null(),
      ]),
    ),
    won_reason: t.Optional(
      t.Union([
        t.String({ example: 'Best pitch', description: 'The reason why the opportunity was won.' }),
        t.Null(),
      ]),
    ),
    won_reason_id: t.Optional(
      t.Union([
        t.String({
          example: '12345',
          description: 'The unique identifier of the reason why the opportunity was won.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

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

export const UpdateCustomerSupportCustomerResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'customers', description: 'Unified API resource name' }),
  service: t.String({ example: 'kustomer', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})
