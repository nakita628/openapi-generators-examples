import { Type, Codec, type Static } from 'typebox'

export const LinkedLedgerAccountSchema = Type.Union([
  Type.Object({
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'The code assigned to the account.', examples: ['453'] }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({ description: 'The unique identifier for the account.', examples: ['123456'] }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the account.',
          examples: ['Bank account'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    nominal_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'The nominal code of the account.', examples: ['N091'] }),
        Type.Null(),
      ]),
    ),
  }),
  Type.Null(),
])

export type LinkedLedgerAccount = Static<typeof LinkedLedgerAccountSchema>

export const RowVersionSchema = Type.Union([
  Type.String({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  }),
  Type.Null(),
])

export type RowVersion = Static<typeof RowVersionSchema>

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of city.', examples: ['San Francisco'] }),
        Type.Null(),
      ]),
    ),
    contact_name: Type.Optional(
      Type.Union([Type.String({ examples: ['Elon Musk'] }), Type.Null()]),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    county: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Address field that holds a sublocality, such as a county',
          examples: ['Santa Clara'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(Type.Union([Type.String({ examples: ['elon@musk.com'] }), Type.Null()])),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['122-111-1111'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['123'] }), Type.Null()])),
    latitude: Type.Optional(Type.Union([Type.String({ examples: ['40.759211'] }), Type.Null()])),
    line1: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
          examples: ['Main street'],
        }),
        Type.Null(),
      ]),
    ),
    line2: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 2 of the address', examples: ['apt #'] }),
        Type.Null(),
      ]),
    ),
    line3: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 3 of the address', examples: ['Suite #'] }),
        Type.Null(),
      ]),
    ),
    line4: Type.Optional(
      Type.Union([
        Type.String({ description: 'Line 4 of the address', examples: ['delivery instructions'] }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(Type.Union([Type.String({ examples: ['-73.984638'] }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ examples: ['HQ US'] }), Type.Null()])),
    phone_number: Type.Optional(
      Type.Union([Type.String({ examples: ['111-111-1111'] }), Type.Null()]),
    ),
    postal_code: Type.Optional(
      Type.Union([
        Type.String({ description: 'Zip code or equivalent.', examples: ['94104'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    salutation: Type.Optional(Type.Union([Type.String({ examples: ['Mr'] }), Type.Null()])),
    state: Type.Optional(
      Type.Union([Type.String({ description: 'Name of state', examples: ['CA'] }), Type.Null()]),
    ),
    street_number: Type.Optional(
      Type.Union([Type.String({ description: 'Street number', examples: ['25'] }), Type.Null()]),
    ),
    string: Type.Optional(
      Type.Union([
        Type.String({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('office'),
          Type.Literal('shipping'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    website: Type.Optional(
      Type.Union([Type.String({ examples: ['https://elonmusk.com'] }), Type.Null()]),
    ),
  },
  { additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const CurrencySchema = Type.Union([
  Type.Union(
    [
      Type.Literal('UNKNOWN_CURRENCY'),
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
      Type.Literal('BOV'),
      Type.Literal('BRL'),
      Type.Literal('BSD'),
      Type.Literal('BTN'),
      Type.Literal('BWP'),
      Type.Literal('BYR'),
      Type.Literal('BZD'),
      Type.Literal('CAD'),
      Type.Literal('CDF'),
      Type.Literal('CHE'),
      Type.Literal('CHF'),
      Type.Literal('CHW'),
      Type.Literal('CLF'),
      Type.Literal('CLP'),
      Type.Literal('CNY'),
      Type.Literal('COP'),
      Type.Literal('COU'),
      Type.Literal('CRC'),
      Type.Literal('CUC'),
      Type.Literal('CUP'),
      Type.Literal('CVE'),
      Type.Literal('CZK'),
      Type.Literal('DJF'),
      Type.Literal('DKK'),
      Type.Literal('DOP'),
      Type.Literal('DZD'),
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
      Type.Literal('SLL'),
      Type.Literal('SOS'),
      Type.Literal('SRD'),
      Type.Literal('SSP'),
      Type.Literal('STD'),
      Type.Literal('SVC'),
      Type.Literal('SYP'),
      Type.Literal('SZL'),
      Type.Literal('THB'),
      Type.Literal('TJS'),
      Type.Literal('TMT'),
      Type.Literal('TND'),
      Type.Literal('TOP'),
      Type.Literal('TRC'),
      Type.Literal('TRY'),
      Type.Literal('TTD'),
      Type.Literal('TWD'),
      Type.Literal('TZS'),
      Type.Literal('UAH'),
      Type.Literal('UGX'),
      Type.Literal('USD'),
      Type.Literal('USN'),
      Type.Literal('USS'),
      Type.Literal('UYI'),
      Type.Literal('UYU'),
      Type.Literal('UZS'),
      Type.Literal('VEF'),
      Type.Literal('VND'),
      Type.Literal('VUV'),
      Type.Literal('WST'),
      Type.Literal('XAF'),
      Type.Literal('XAG'),
      Type.Literal('XAU'),
      Type.Literal('XBA'),
      Type.Literal('XBB'),
      Type.Literal('XBC'),
      Type.Literal('XBD'),
      Type.Literal('XCD'),
      Type.Literal('XDR'),
      Type.Literal('XOF'),
      Type.Literal('XPD'),
      Type.Literal('XPF'),
      Type.Literal('XPT'),
      Type.Literal('XTS'),
      Type.Literal('XXX'),
      Type.Literal('YER'),
      Type.Literal('ZAR'),
      Type.Literal('ZMK'),
      Type.Literal('ZMW'),
      Type.Literal('BTC'),
      Type.Literal('ETH'),
    ],
    {
      description:
        'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
      examples: ['USD'],
    },
  ),
  Type.Null(),
])

export type Currency = Static<typeof CurrencySchema>

export const BankAccountSchema = Type.Object(
  {
    account_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name which you used in opening your bank account.',
          examples: ['SPACEX LLC'],
        }),
        Type.Null(),
      ]),
    ),
    account_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
          examples: ['123465'],
        }),
        Type.Null(),
      ]),
    ),
    account_type: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('bank_account'), Type.Literal('credit_card'), Type.Literal('other')],
          { description: 'The type of bank account.', examples: ['credit_card'] },
        ),
        Type.Null(),
      ]),
    ),
    bank_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
          examples: ['BNH'],
        }),
        Type.Null(),
      ]),
    ),
    bic: Type.Optional(Type.Union([Type.String({ examples: ['AUDSCHGGXXX'] }), Type.Null()])),
    branch_identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
          examples: ['001'],
        }),
        Type.Null(),
      ]),
    ),
    bsb_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
          examples: ['062-001'],
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    iban: Type.Optional(
      Type.Union([Type.String({ examples: ['CH2989144532982975332'] }), Type.Null()]),
    ),
  },
  { additionalProperties: false },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const CompanyNameSchema = Type.Union([
  Type.String({ description: 'The name of the company.', examples: ['SpaceX'] }),
  Type.Null(),
])

export type CompanyName = Static<typeof CompanyNameSchema>

export const CreatedAtSchema = Type.String({
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CreatedBySchema = Type.Union([
  Type.String({
    description: 'The user who created the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type CreatedBy = Static<typeof CreatedBySchema>

export const DownstreamIdSchema = Type.Union([
  Type.String({
    description: 'The third-party API ID of original entity',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type DownstreamId = Static<typeof DownstreamIdSchema>

export const EmailSchema = Type.Object(
  {
    email: Type.String({ format: 'email', minLength: 1, examples: ['elon@musk.com'] }),
    id: Type.Optional(Type.String({ examples: ['123'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('billing'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { additionalProperties: false },
)

export type Email = Static<typeof EmailSchema>

export const FirstNameSchema = Type.Union([
  Type.String({ description: 'The first name of the person.', examples: ['Elon'] }),
  Type.Null(),
])

export type FirstName = Static<typeof FirstNameSchema>

export const IdSchema = Type.String({
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const LastNameSchema = Type.Union([
  Type.String({ description: 'The last name of the person.', examples: ['Musk'] }),
  Type.Null(),
])

export type LastName = Static<typeof LastNameSchema>

export const MiddleNameSchema = Type.Union([
  Type.String({ description: 'Middle name of the person.', examples: ['D.'] }),
  Type.Null(),
])

export type MiddleName = Static<typeof MiddleNameSchema>

export const LinkedParentCustomerSchema = Type.Union([
  Type.Object(
    {
      id: Type.String({
        description: 'The parent ID of the customer this entity is linked to.',
        examples: ['12345'],
      }),
      name: Type.Optional(
        Type.String({
          description: 'The name of the parent customer.',
          examples: ['Windsurf Shop'],
        }),
      ),
    },
    { description: 'The parent customer this entity is linked to.' },
  ),
  Type.Null(),
])

export type LinkedParentCustomer = Static<typeof LinkedParentCustomerSchema>

export const PhoneNumberSchema = Type.Object(
  {
    area_code: Type.Optional(Type.Union([Type.String({ examples: ['323'] }), Type.Null()])),
    country_code: Type.Optional(Type.Union([Type.String({ examples: ['1'] }), Type.Null()])),
    extension: Type.Optional(Type.Union([Type.String({ examples: ['105'] }), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    number: Type.String({ minLength: 1, examples: ['111-111-1111'] }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('home'),
          Type.Literal('work'),
          Type.Literal('office'),
          Type.Literal('mobile'),
          Type.Literal('assistant'),
          Type.Literal('fax'),
          Type.Literal('direct-dial-in'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
  },
  { additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const SuffixSchema = Type.Union([Type.String({ examples: ['Jr.'] }), Type.Null()])

export type Suffix = Static<typeof SuffixSchema>

export const TaxNumberSchema = Type.Union([Type.String({ examples: ['US123945459'] }), Type.Null()])

export type TaxNumber = Static<typeof TaxNumberSchema>

export const LinkedTaxRateSchema = Type.Object({
  code: Type.Optional(
    Type.Union([
      Type.String({ description: 'Tax rate code', examples: ['N-T'], readOnly: true }),
      Type.Null(),
    ]),
  ),
  id: Type.Optional(
    Type.Union([
      Type.String({ description: 'The ID of the object.', examples: ['123456'] }),
      Type.Null(),
    ]),
  ),
  name: Type.Optional(
    Type.Union([
      Type.String({
        description: 'Name of the tax rate',
        examples: ['GST on Purchases'],
        readOnly: true,
      }),
      Type.Null(),
    ]),
  ),
  rate: Type.Optional(
    Type.Union([
      Type.Number({ description: 'Rate of the tax rate', examples: [10], readOnly: true }),
      Type.Null(),
    ]),
  ),
})

export type LinkedTaxRate = Static<typeof LinkedTaxRateSchema>

export const TitleSchema = Type.Union([
  Type.String({ description: 'The job title of the person.', examples: ['CEO'] }),
  Type.Null(),
])

export type Title = Static<typeof TitleSchema>

export const UpdatedAtSchema = Type.Union([
  Type.String({
    format: 'date-time',
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const UpdatedBySchema = Type.Union([
  Type.String({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedBy = Static<typeof UpdatedBySchema>

export const WebsiteSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('primary'),
          Type.Literal('secondary'),
          Type.Literal('work'),
          Type.Literal('personal'),
          Type.Literal('other'),
        ],
        { examples: ['primary'] },
      ),
    ),
    url: Type.String({ minLength: 1, examples: ['http://example.com'] }),
  },
  { additionalProperties: false },
)

export type Website = Static<typeof WebsiteSchema>

export const AccountingCustomerSchema = Type.Object(
  {
    account: Type.Optional(LinkedLedgerAccountSchema),
    addresses: Type.Optional(Type.Array(AddressSchema)),
    bank_accounts: Type.Optional(Type.Array(BankAccountSchema)),
    company_name: Type.Optional(CompanyNameSchema),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    display_id: Type.Optional(
      Type.Union([Type.String({ description: 'Display ID', examples: ['EMP00101'] }), Type.Null()]),
    ),
    display_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Display name', examples: ['Windsurf Shop'] }),
        Type.Null(),
      ]),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    emails: Type.Optional(Type.Array(EmailSchema)),
    first_name: Type.Optional(FirstNameSchema),
    id: IdSchema,
    individual: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Is this an individual or business customer',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(LastNameSchema),
    middle_name: Type.Optional(MiddleNameSchema),
    notes: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Some notes about this customer',
          examples: ['Some notes about this customer'],
        }),
        Type.Null(),
      ]),
    ),
    parent: Type.Optional(LinkedParentCustomerSchema),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    project: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'If true, indicates this is a Project.', examples: [false] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('inactive'),
            Type.Literal('archived'),
            Type.Literal('gdpr-erasure-request'),
            Type.Literal('unknown'),
          ],
          { description: 'Customer status', examples: ['active'] },
        ),
        Type.Null(),
      ]),
    ),
    suffix: Type.Optional(SuffixSchema),
    tax_number: Type.Optional(TaxNumberSchema),
    tax_rate: Type.Optional(LinkedTaxRateSchema),
    title: Type.Optional(TitleSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export type AccountingCustomer = Static<typeof AccountingCustomerSchema>

export const AccountingEventTypeSchema = Type.Union([
  Type.Literal('*'),
  Type.Literal('accounting.customer.created'),
  Type.Literal('accounting.customer.updated'),
  Type.Literal('accounting.customer.deleted'),
  Type.Literal('accounting.invoice.created'),
  Type.Literal('accounting.invoice.updated'),
  Type.Literal('accounting.invoice.deleted'),
  Type.Literal('accounting.invoice_item.created'),
  Type.Literal('accounting.invoice_item.updated'),
  Type.Literal('accounting.invoice_item.deleted'),
  Type.Literal('accounting.ledger_account.created'),
  Type.Literal('accounting.ledger_account.updated'),
  Type.Literal('accounting.ledger_account.deleted'),
  Type.Literal('accounting.tax_rate.created'),
  Type.Literal('accounting.tax_rate.updated'),
  Type.Literal('accounting.tax_rate.deleted'),
  Type.Literal('accounting.bill.created'),
  Type.Literal('accounting.bill.updated'),
  Type.Literal('accounting.bill.deleted'),
  Type.Literal('accounting.payment.created'),
  Type.Literal('accounting.payment.updated'),
  Type.Literal('accounting.payment.deleted'),
  Type.Literal('accounting.supplier.created'),
  Type.Literal('accounting.supplier.updated'),
  Type.Literal('accounting.supplier.deleted'),
])

export type AccountingEventType = Static<typeof AccountingEventTypeSchema>

export const AccountingWebhookEventSchema = Type.Intersect([
  Type.Object({
    entity_id: Type.Optional(
      Type.String({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'The type entity that triggered this event',
        examples: ['Company'],
      }),
    ),
    entity_url: Type.Optional(
      Type.String({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    execution_attempt: Type.Optional(
      Type.Number({
        description: 'The current count this request event has been attempted',
        examples: [2],
      }),
    ),
    occurred_at: Type.Optional(
      Type.String({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Type.Optional(
      Type.String({ description: 'Service provider identifier', examples: ['close'] }),
    ),
  }),
  Type.Object({ event_type: Type.Optional(AccountingEventTypeSchema) }),
])

export type AccountingWebhookEvent = Static<typeof AccountingWebhookEventSchema>

export const ActiveSchema = Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])

export type Active = Static<typeof ActiveSchema>

export const BadRequestResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.Union(
      [
        Type.String({ examples: ['Missing property foobar'] }),
        Type.Object({}, { examples: [{ missing: [{ foobar: 'required' }] }] }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
  type_name: Type.Optional(
    Type.String({
      description: 'The type of error returned',
      examples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const BalanceSheetSchema = Type.Object(
  {
    assets: Type.Object(
      {
        current_assets: Type.Object({
          accounts: Type.Array(
            Type.Object({
              id: Type.Optional(IdSchema),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the current asset account',
                  examples: ['Accounts Receivable (A/R)'],
                }),
              ),
              value: Type.Optional(
                Type.Number({ description: 'The value of the current asset', examples: [10000] }),
              ),
            }),
          ),
          total: Type.Number({ description: 'Total current assets', examples: [100000] }),
        }),
        fixed_assets: Type.Object({
          accounts: Type.Array(
            Type.Object({
              id: Type.Optional(IdSchema),
              name: Type.Optional(
                Type.String({
                  description: 'The name of the fixed asset account',
                  examples: ['Accounts Receivable (A/R)'],
                }),
              ),
              value: Type.Optional(
                Type.Number({ description: 'The value of the fixed asset', examples: [10000] }),
              ),
            }),
          ),
          total: Type.Number({ description: 'Total fixed assets', examples: [100000] }),
        }),
        total: Type.Number({ description: 'Total assets', examples: [100000] }),
      },
      {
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
      },
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    end_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The start date of the report',
        examples: ['2017-01-01'],
      }),
    ),
    equity: Type.Object(
      {
        items: Type.Array(
          Type.Object({
            id: Type.Optional(IdSchema),
            name: Type.Optional(
              Type.String({
                description: 'The type of the equity',
                examples: ['Retained Earnings'],
              }),
            ),
            value: Type.Optional(
              Type.Number({ description: 'The equity amount', examples: [10000] }),
            ),
          }),
        ),
        total: Type.Number({ description: 'Total equity', examples: [100000] }),
      },
      {
        examples: [
          { items: [{ id: '1', name: 'Retained Earnings', value: 10000 }], total: 200000 },
        ],
      },
    ),
    id: Type.Optional(IdSchema),
    liabilities: Type.Object(
      {
        accounts: Type.Array(
          Type.Object({
            id: Type.Optional(IdSchema),
            name: Type.Optional(
              Type.String({
                description: 'The name of the liability account',
                examples: ['Accounts Payable (A/P)'],
              }),
            ),
            value: Type.Optional(
              Type.Number({ description: 'The value of the liability', examples: [10000] }),
            ),
          }),
        ),
        total: Type.Number({ description: 'Total liabilities', examples: [100000] }),
      },
      {
        examples: [
          { accounts: [{ id: '1', name: 'Accounts Payable (A/P)', value: 10000 }], total: 200000 },
        ],
      },
    ),
    report_name: Type.String({ description: 'The name of the report', examples: ['BalanceSheet'] }),
    start_date: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}$',
      description: 'The start date of the report',
      examples: ['2017-01-01'],
    }),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type BalanceSheet = Static<typeof BalanceSheetSchema>

export const BalanceSheetFilterSchema = Type.Object(
  {
    end_date: Type.Optional(
      Type.String({
        description: 'Filter by end date. If end date is given, start date is required.',
        examples: ['2021-12-31'],
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'Filter by start date. If start date is given, end date is required.',
        examples: ['2021-01-01'],
      }),
    ),
  },
  { additionalProperties: false, examples: [{ end_date: '2021-12-31', start_date: '2021-01-01' }] },
)

export type BalanceSheetFilter = Static<typeof BalanceSheetFilterSchema>

export const CurrencyRateSchema = Type.Union([
  Type.Number({
    description: 'Currency Exchange Rate at the time entity was recorded/generated.',
    examples: [0.69],
  }),
  Type.Null(),
])

export type CurrencyRate = Static<typeof CurrencyRateSchema>

export const LinkedInvoiceItemSchema = Type.Object({
  code: Type.Optional(
    Type.Union([
      Type.String({ description: 'User defined item code', examples: ['120-C'], readOnly: true }),
      Type.Null(),
    ]),
  ),
  id: Type.Optional(
    Type.Union([
      Type.String({
        description:
          'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
        examples: ['12344'],
      }),
      Type.Null(),
    ]),
  ),
  name: Type.Optional(
    Type.Union([
      Type.String({ description: 'User defined item name', examples: ['Model Y'], readOnly: true }),
      Type.Null(),
    ]),
  ),
})

export type LinkedInvoiceItem = Static<typeof LinkedInvoiceItemSchema>

export const QuantitySchema = Type.Union([Type.Number({ examples: [1] }), Type.Null()])

export type Quantity = Static<typeof QuantitySchema>

export const UnitOfMeasureSchema = Type.Union([
  Type.String({
    description: 'Description of the unit type the item is sold as, ie: kg, hour.',
    examples: ['pc.'],
  }),
  Type.Null(),
])

export type UnitOfMeasure = Static<typeof UnitOfMeasureSchema>

export const UnitPriceSchema = Type.Union([Type.Number({ examples: [27500.5] }), Type.Null()])

export type UnitPrice = Static<typeof UnitPriceSchema>

export const BillLineItemSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'User defined item code', examples: ['120-C'] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    department_id: Type.Optional(
      Type.Union([Type.String({ description: 'Department id', examples: ['1234'] }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'User defined description',
          examples: [
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    discount_percentage: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Discount percentage', examples: [0.01] }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(IdSchema),
    item: Type.Optional(LinkedInvoiceItemSchema),
    ledger_account: Type.Optional(LinkedLedgerAccountSchema),
    line_number: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Line number in the invoice', examples: [1] }),
        Type.Null(),
      ]),
    ),
    location_id: Type.Optional(
      Type.Union([Type.String({ description: 'Location id', examples: ['1234'] }), Type.Null()]),
    ),
    quantity: Type.Optional(QuantitySchema),
    row_id: Type.Optional(Type.String({ description: 'Row ID', examples: ['12345'] })),
    row_version: Type.Optional(RowVersionSchema),
    tax_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Tax amount', examples: [27500] }), Type.Null()]),
    ),
    tax_rate: Type.Optional(LinkedTaxRateSchema),
    total_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total amount of the line item', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('expense_item'), Type.Literal('expense_account')], {
          description: 'Bill Line Item type',
          examples: ['expense_account'],
        }),
        Type.Null(),
      ]),
    ),
    unit_of_measure: Type.Optional(UnitOfMeasureSchema),
    unit_price: Type.Optional(UnitPriceSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type BillLineItem = Static<typeof BillLineItemSchema>

export const LinkedSupplierSchema = Type.Union([
  Type.Object(
    {
      address: Type.Optional(AddressSchema),
      company_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The company name of the supplier.',
            examples: ['The boring company'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      display_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The display name of the supplier.',
            examples: ['Windsurf Shop'],
          }),
          Type.Null(),
        ]),
      ),
      id: Type.String({
        description: 'The ID of the supplier this entity is linked to.',
        examples: ['12345'],
      }),
    },
    { description: 'The supplier this entity is linked to.' },
  ),
  Type.Null(),
])

export type LinkedSupplier = Static<typeof LinkedSupplierSchema>

export const TaxInclusiveSchema = Type.Union([
  Type.Boolean({ description: 'Amounts are including tax', examples: [true] }),
  Type.Null(),
])

export type TaxInclusive = Static<typeof TaxInclusiveSchema>

export const BillSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Balance of bill due.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    bill_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date bill was issued - YYYY-MM-DD.',
        examples: ['2020-09-30'],
      }),
    ),
    bill_number: Type.Optional(Type.Union([Type.String({ examples: ['10001'] }), Type.Null()])),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    currency_rate: Type.Optional(CurrencyRateSchema),
    deposit: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of deposit made to this bill.', examples: [0] }),
        Type.Null(),
      ]),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    due_date: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
        examples: ['2020-10-30'],
      }),
    ),
    id: Type.Optional(IdSchema),
    ledger_account: Type.Optional(LinkedLedgerAccountSchema),
    line_items: Type.Optional(Type.Array(BillLineItemSchema)),
    notes: Type.Optional(
      Type.Union([Type.String({ examples: ['Some notes about this bill.'] }), Type.Null()]),
    ),
    paid_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
          examples: ['2020-10-30'],
        }),
        Type.Null(),
      ]),
    ),
    po_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
          examples: ['90000117'],
        }),
        Type.Null(),
      ]),
    ),
    reference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional bill reference.', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('submitted'),
            Type.Literal('authorised'),
            Type.Literal('partially_paid'),
            Type.Literal('paid'),
            Type.Literal('void'),
            Type.Literal('credit'),
            Type.Literal('deleted'),
          ],
          { description: 'Invoice status', examples: ['draft'] },
        ),
        Type.Null(),
      ]),
    ),
    sub_total: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Sub-total amount, normally before tax.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    supplier: Type.Optional(LinkedSupplierSchema),
    tax_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    tax_inclusive: Type.Optional(TaxInclusiveSchema),
    terms: Type.Optional(
      Type.Union([
        Type.String({ description: 'Terms of payment.', examples: ['Net 30 days'] }),
        Type.Null(),
      ]),
    ),
    total: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total amount of bill, including tax.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    total_tax: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total tax amount applied to this bill.', examples: [2500] }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type Bill = Static<typeof BillSchema>

export const SortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    description: 'The direction in which to sort the results',
    default: 'asc',
  }),
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const BillsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Literal('updated_at', {
        description: 'The field on which to sort the Bills',
        examples: ['updated_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, examples: [{ by: 'updated_at', direction: 'desc' }] },
)

export type BillsSort = Static<typeof BillsSortSchema>

export const CustomFieldSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'More information about the custom field',
        examples: ['Employee Level'],
      }),
    ),
    id: Type.String({ examples: ['2389328923893298'] }),
    name: Type.Optional(
      Type.String({ description: 'Name of the custom field.', examples: ['employee_level'] }),
    ),
    value: Type.Optional(
      Type.Union([
        Type.Union([Type.String({ examples: ['Uses Salesforce and Marketo'] }), Type.Null()]),
        Type.Union([Type.Number({ examples: [10] }), Type.Null()]),
        Type.Union([Type.Boolean({ examples: [true] }), Type.Null()]),
        Type.Array(Type.String()),
      ]),
    ),
  },
  { additionalProperties: false },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const SocialLinkSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String({ examples: ['twitter'] }), Type.Null()])),
    url: Type.String({ minLength: 1, examples: ['https://www.twitter.com/apideck-io'] }),
  },
  { additionalProperties: false },
)

export type SocialLink = Static<typeof SocialLinkSchema>

export const TagsSchema = Type.Array(Type.String(), { examples: [['New']] })

export type Tags = Static<typeof TagsSchema>

export const CompanySchema = Type.Object(
  {
    abn_branch: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
          examples: ['123'],
        }),
        Type.Null(),
      ]),
    ),
    abn_or_tfn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
          examples: ['46 115 614 695'],
        }),
        Type.Null(),
      ]),
    ),
    acn: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
          examples: ['XXX XXX XXX'],
        }),
        Type.Null(),
      ]),
    ),
    addresses: Type.Optional(Type.Array(AddressSchema)),
    annual_revenue: Type.Optional(
      Type.Union([
        Type.String({ description: 'Annual revenue', examples: ['+$35m'] }),
        Type.Null(),
      ]),
    ),
    bank_accounts: Type.Optional(Type.Array(BankAccountSchema)),
    birthday: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date of birth of the person.',
          examples: ['2000-08-12'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    deleted: Type.Optional(Type.Boolean({ examples: [false], readOnly: true })),
    description: Type.Optional(
      Type.Union([
        Type.String({
          examples: [
            'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    emails: Type.Optional(Type.Array(EmailSchema)),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['+12129876543'] }), Type.Null()])),
    first_name: Type.Optional(FirstNameSchema),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    image: Type.Optional(
      Type.Union([
        Type.String({ examples: ['https://www.spacex.com/static/images/share.jpg'] }),
        Type.Null(),
      ]),
    ),
    industry: Type.Optional(
      Type.Union([Type.String({ description: 'Industry', examples: ['Apparel'] }), Type.Null()]),
    ),
    interaction_count: Type.Optional(
      Type.Union([Type.Integer({ examples: [1], readOnly: true }), Type.Null()]),
    ),
    last_activity_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(LastNameSchema),
    name: Type.String({ minLength: 1, examples: ['SpaceX'] }),
    number_of_employees: Type.Optional(
      Type.Union([
        Type.String({ description: 'Number of employees', examples: ['500-1000'] }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(Type.String({ examples: ['12345'] })),
    ownership: Type.Optional(
      Type.Union([Type.String({ description: 'Ownership', examples: ['Public'] }), Type.Null()]),
    ),
    parent_id: Type.Optional(
      Type.String({ description: 'Parent ID', examples: ['22345'], readOnly: true }),
    ),
    payee_number: Type.Optional(Type.Union([Type.String({ examples: ['78932EN'] }), Type.Null()])),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    read_only: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    row_type: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['12345'] })),
        name: Type.Optional(Type.String({ examples: ['Customer Account'] })),
      }),
    ),
    sales_tax_number: Type.Optional(
      Type.Union([Type.String({ examples: ['12456EN'] }), Type.Null()]),
    ),
    salutation: Type.Optional(
      Type.Union([
        Type.String({
          description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
          examples: ['Mr'],
        }),
        Type.Null(),
      ]),
    ),
    social_links: Type.Optional(Type.Array(SocialLinkSchema)),
    status: Type.Optional(Type.Union([Type.String({ examples: ['Open'] }), Type.Null()])),
    tags: Type.Optional(TagsSchema),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    vat_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'VAT number', examples: ['BE0689615164'] }),
        Type.Null(),
      ]),
    ),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export type Company = Static<typeof CompanySchema>

export const LanguageSchema = Type.Union([
  Type.String({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  }),
  Type.Null(),
])

export type Language = Static<typeof LanguageSchema>

export const SalesTaxNumberSchema = Type.Union([
  Type.String({ examples: ['111.222.333'] }),
  Type.Null(),
])

export type SalesTaxNumber = Static<typeof SalesTaxNumberSchema>

export const CompanyInfoSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    automated_sales_tax: Type.Optional(
      Type.Boolean({
        description: 'Whether sales tax is calculated automatically for the company',
      }),
    ),
    company_name: Type.Optional(CompanyNameSchema),
    company_start_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date when company file was created',
        examples: ['2015-06-05'],
      }),
    ),
    country: Type.Optional(
      Type.Union([
        Type.String({
          description: 'country code according to ISO 3166-1 alpha-2.',
          examples: ['US'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    default_sales_tax: Type.Optional(LinkedTaxRateSchema),
    emails: Type.Optional(Type.Array(EmailSchema)),
    fiscal_year_start_month: Type.Optional(
      Type.Union(
        [
          Type.Literal('January'),
          Type.Literal('February'),
          Type.Literal('March'),
          Type.Literal('April'),
          Type.Literal('May'),
          Type.Literal('June'),
          Type.Literal('July'),
          Type.Literal('August'),
          Type.Literal('September'),
          Type.Literal('October'),
          Type.Literal('November'),
          Type.Literal('December'),
        ],
        { description: 'The start month of fiscal year.', examples: ['January'] },
      ),
    ),
    id: Type.Optional(IdSchema),
    language: Type.Optional(LanguageSchema),
    legal_name: Type.Optional(
      Type.String({ description: 'The legal name of the company', examples: ['SpaceX Inc.'] }),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    row_version: Type.Optional(RowVersionSchema),
    sales_tax_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether sales tax is enabled for the company' }),
    ),
    sales_tax_number: Type.Optional(SalesTaxNumberSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'Based on the status some functionality is enabled or disabled.',
        examples: ['active'],
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type CompanyInfo = Static<typeof CompanyInfoSchema>

export const ContactSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    addresses: Type.Optional(Type.Array(AddressSchema)),
    birthday: Type.Optional(Type.Union([Type.String({ examples: ['2000-08-12'] }), Type.Null()])),
    company_id: Type.Optional(Type.Union([Type.String({ examples: ['23456'] }), Type.Null()])),
    company_name: Type.Optional(Type.Union([Type.String({ examples: ['23456'] }), Type.Null()])),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    current_balance: Type.Optional(Type.Union([Type.Number({ examples: [10.5] }), Type.Null()])),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    department: Type.Optional(
      Type.Union([Type.String({ examples: ['Engineering'] }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ examples: ['Internal champion'] }), Type.Null()]),
    ),
    email_domain: Type.Optional(
      Type.Union([Type.String({ examples: ['gmail.com'] }), Type.Null()]),
    ),
    emails: Type.Optional(Type.Array(EmailSchema)),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['+12129876543'] }), Type.Null()])),
    first_call_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    first_email_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(Type.Union([Type.String({ examples: ['Elon'] }), Type.Null()])),
    gender: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('unisex')], {
          examples: ['female'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    image: Type.Optional(
      Type.Union([
        Type.String({ examples: ['https://unavatar.io/elon-musk'], deprecated: true }),
        Type.Null(),
      ]),
    ),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description: 'language code according to ISO 639-1. For the United States - EN',
          examples: ['EN'],
        }),
        Type.Null(),
      ]),
    ),
    last_activity_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(Type.Union([Type.String({ examples: ['Musk'] }), Type.Null()])),
    lead_id: Type.Optional(Type.Union([Type.String({ examples: ['34567'] }), Type.Null()])),
    lead_source: Type.Optional(Type.Union([Type.String({ examples: ['Cold Call'] }), Type.Null()])),
    middle_name: Type.Optional(Type.Union([Type.String({ examples: ['D.'] }), Type.Null()])),
    name: Type.String({ minLength: 1, examples: ['Elon Musk'] }),
    owner_id: Type.Optional(Type.Union([Type.String({ examples: ['54321'] }), Type.Null()])),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    photo_url: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL of the photo of a person.',
          examples: ['https://unavatar.io/elon-musk'],
        }),
        Type.Null(),
      ]),
    ),
    prefix: Type.Optional(Type.Union([Type.String({ examples: ['Mr.'] }), Type.Null()])),
    social_links: Type.Optional(Type.Array(SocialLinkSchema)),
    status: Type.Optional(Type.Union([Type.String({ examples: ['open'] }), Type.Null()])),
    suffix: Type.Optional(Type.Union([Type.String({ examples: ['PhD'] }), Type.Null()])),
    tags: Type.Optional(TagsSchema),
    title: Type.Optional(Type.Union([Type.String({ examples: ['CEO'] }), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('customer'),
            Type.Literal('supplier'),
            Type.Literal('employee'),
            Type.Literal('personal'),
          ],
          { examples: ['personal'] },
        ),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export type Contact = Static<typeof ContactSchema>

export const UnifiedIdSchema = Type.Object({
  id: Type.String({
    description: 'The unique identifier of the resource',
    examples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Static<typeof UnifiedIdSchema>

export const CreateBillResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['bills'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateBillResponse = Static<typeof CreateBillResponseSchema>

export const CreateCreditNoteResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCreditNoteResponse = Static<typeof CreateCreditNoteResponseSchema>

export const CreateCustomerResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCustomerResponse = Static<typeof CreateCustomerResponseSchema>

export const CreateInvoiceItemResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateInvoiceItemResponse = Static<typeof CreateInvoiceItemResponseSchema>

export const InvoiceResponseSchema = Type.Object({
  downstream_id: Type.Optional(DownstreamIdSchema),
  id: Type.Optional(IdSchema),
})

export type InvoiceResponse = Static<typeof InvoiceResponseSchema>

export const CreateInvoiceResponseSchema = Type.Object({
  data: InvoiceResponseSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateInvoiceResponse = Static<typeof CreateInvoiceResponseSchema>

export const CreateJournalEntryResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['journal-entries'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateJournalEntryResponse = Static<typeof CreateJournalEntryResponseSchema>

export const CreateLedgerAccountResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ledger-accounts'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateLedgerAccountResponse = Static<typeof CreateLedgerAccountResponseSchema>

export const CreatePaymentResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreatePaymentResponse = Static<typeof CreatePaymentResponseSchema>

export const CreateSupplierResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateSupplierResponse = Static<typeof CreateSupplierResponseSchema>

export const CreateTaxRateResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateTaxRateResponse = Static<typeof CreateTaxRateResponseSchema>

export const LinkedCustomerSchema = Type.Union([
  Type.Object(
    {
      company_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The company name of the customer.',
            examples: ['The boring company'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      display_id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The display ID of the customer.',
            examples: ['CUST00101'],
            readOnly: true,
          }),
          Type.Null(),
        ]),
      ),
      display_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The display name of the customer.',
            examples: ['Windsurf Shop'],
          }),
          Type.Null(),
        ]),
      ),
      id: Type.String({
        description: 'The ID of the customer this entity is linked to.',
        examples: ['12345'],
      }),
      name: Type.Optional(
        Type.String({
          description: 'The name of the customer. Deprecated, use display_name instead.',
          examples: ['Windsurf Shop'],
          deprecated: true,
        }),
      ),
    },
    { description: 'The customer this entity is linked to.' },
  ),
  Type.Null(),
])

export type LinkedCustomer = Static<typeof LinkedCustomerSchema>

export const InvoiceLineItemSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'User defined item code', examples: ['120-C'] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    department_id: Type.Optional(
      Type.Union([Type.String({ description: 'Department id', examples: ['1234'] }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'User defined description',
          examples: [
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    discount_amount: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Discount amount applied to the line item when supported downstream.',
          examples: [19.99],
        }),
        Type.Null(),
      ]),
    ),
    discount_percentage: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Discount percentage applied to the line item when supported downstream.',
          examples: [0.01],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(IdSchema),
    item: Type.Optional(LinkedInvoiceItemSchema),
    ledger_account: Type.Optional(LinkedLedgerAccountSchema),
    line_number: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Line number in the invoice', examples: [1] }),
        Type.Null(),
      ]),
    ),
    location_id: Type.Optional(
      Type.Union([Type.String({ description: 'Location id', examples: ['1234'] }), Type.Null()]),
    ),
    quantity: Type.Optional(QuantitySchema),
    row_id: Type.Optional(Type.String({ description: 'Row ID', examples: ['12345'] })),
    row_version: Type.Optional(RowVersionSchema),
    tax_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Tax amount', examples: [27500] }), Type.Null()]),
    ),
    tax_rate: Type.Optional(LinkedTaxRateSchema),
    total_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total amount of the line item', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('sales_item'),
            Type.Literal('discount'),
            Type.Literal('info'),
            Type.Literal('sub_total'),
          ],
          { description: 'Item type', examples: ['sales_item'] },
        ),
        Type.Null(),
      ]),
    ),
    unit_of_measure: Type.Optional(UnitOfMeasureSchema),
    unit_price: Type.Optional(UnitPriceSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type InvoiceLineItem = Static<typeof InvoiceLineItemSchema>

export const CreditNoteSchema = Type.Object(
  {
    account: Type.Optional(LinkedLedgerAccountSchema),
    allocations: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                examples: [49.99],
              }),
              Type.Null(),
            ]),
          ),
          code: Type.Optional(Type.String({ examples: ['N091'], readOnly: true })),
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier of entity this payment should be attributed to.',
              examples: ['123456'],
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('invoice'),
                Type.Literal('order'),
                Type.Literal('expense'),
                Type.Literal('credit_memo'),
                Type.Literal('over_payment'),
                Type.Literal('pre_payment'),
              ],
              { description: 'Type of entity this payment should be attributed to.' },
            ),
          ),
        }),
      ),
    ),
    balance: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The balance reflecting any payments made against the transaction.',
          examples: [27500],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    currency_rate: Type.Optional(CurrencyRateSchema),
    customer: Type.Optional(LinkedCustomerSchema),
    date_issued: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
        examples: ['2021-05-01T12:00:00.000Z'],
      }),
    ),
    date_paid: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
          examples: ['2021-05-01T12:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description: 'Unique identifier representing the entity',
      examples: ['123456'],
      readOnly: true,
    }),
    line_items: Type.Optional(Type.Array(InvoiceLineItemSchema)),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional note to be associated with the credit note.',
          examples: ['Some notes about this credit note'],
        }),
        Type.Null(),
      ]),
    ),
    number: Type.Optional(
      Type.Union([
        Type.String({ description: 'Credit note number.', examples: ['OIT00546'] }),
        Type.Null(),
      ]),
    ),
    reference: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional reference message ie: Debit remittance detail.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    remaining_credit: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Indicates the total credit amount still available to apply towards the payment.',
          examples: [27500],
        }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('draft'),
          Type.Literal('authorised'),
          Type.Literal('paid'),
          Type.Literal('voided'),
          Type.Literal('deleted'),
        ],
        { description: 'Status of credit notes', examples: ['authorised'] },
      ),
    ),
    sub_total: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Sub-total amount, normally before tax.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    tax_inclusive: Type.Optional(TaxInclusiveSchema),
    terms: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional terms to be associated with the credit note.',
          examples: ['Some terms about this credit note'],
        }),
        Type.Null(),
      ]),
    ),
    total_amount: Type.Number({ description: 'Amount of transaction', examples: [49.99] }),
    total_tax: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total tax amount applied to this invoice.', examples: [2500] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('accounts_receivable_credit'), Type.Literal('accounts_payable_credit')],
        { description: 'Type of payment', examples: ['accounts_receivable_credit'] },
      ),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type CreditNote = Static<typeof CreditNoteSchema>

export const CustomersFilterSchema = Type.Object(
  {
    company_name: Type.Optional(
      Type.String({ description: 'Company Name of customer to search for', examples: ['SpaceX'] }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'Display Name of customer to search for',
        examples: ['Techno King'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email of customer to search for',
        examples: ['elon@spacex.com'],
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name of customer to search for', examples: ['Elon'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of customer to search for', examples: ['Musk'] }),
    ),
  },
  {
    additionalProperties: false,
    examples: [
      {
        company_name: 'SpaceX',
        display_name: 'Elon Musk',
        email: 'elon@musk.com',
        first_name: 'Elon',
        last_name: 'Musk',
      },
    ],
  },
)

export type CustomersFilter = Static<typeof CustomersFilterSchema>

export const DeleteBillResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['bills'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteBillResponse = Static<typeof DeleteBillResponseSchema>

export const DeleteCreditNoteResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCreditNoteResponse = Static<typeof DeleteCreditNoteResponseSchema>

export const DeleteCustomerResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCustomerResponse = Static<typeof DeleteCustomerResponseSchema>

export const DeleteTaxRateResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteTaxRateResponse = Static<typeof DeleteTaxRateResponseSchema>

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export type DeleteInvoiceItemResponse = Static<typeof DeleteInvoiceItemResponseSchema>

export const DeleteInvoiceResponseSchema = Type.Object({
  data: InvoiceResponseSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteInvoiceResponse = Static<typeof DeleteInvoiceResponseSchema>

export const DeleteJournalEntryResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['journal-entries'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteJournalEntryResponse = Static<typeof DeleteJournalEntryResponseSchema>

export const DeleteLedgerAccountResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ledger-accounts'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteLedgerAccountResponse = Static<typeof DeleteLedgerAccountResponseSchema>

export const DeletePaymentResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeletePaymentResponse = Static<typeof DeletePaymentResponseSchema>

export const DeleteSupplierResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteSupplierResponse = Static<typeof DeleteSupplierResponseSchema>

export const GetBalanceSheetResponseSchema = Type.Object({
  data: BalanceSheetSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['BalanceSheets'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBalanceSheetResponse = Static<typeof GetBalanceSheetResponseSchema>

export const GetBillResponseSchema = Type.Object({
  data: BillSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['bills'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBillResponse = Static<typeof GetBillResponseSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.Optional(
      Type.String({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetBillsResponseSchema = Type.Object({
  data: Type.Array(BillSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['bills'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBillsResponse = Static<typeof GetBillsResponseSchema>

export const GetCompanyInfoResponseSchema = Type.Object({
  data: CompanyInfoSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['company-info'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCompanyInfoResponse = Static<typeof GetCompanyInfoResponseSchema>

export const GetCreditNoteResponseSchema = Type.Object({
  data: CreditNoteSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCreditNoteResponse = Static<typeof GetCreditNoteResponseSchema>

export const GetCreditNotesResponseSchema = Type.Object({
  data: Type.Array(CreditNoteSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCreditNotesResponse = Static<typeof GetCreditNotesResponseSchema>

export const GetCustomerResponseSchema = Type.Object({
  data: AccountingCustomerSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCustomerResponse = Static<typeof GetCustomerResponseSchema>

export const GetCustomersResponseSchema = Type.Object({
  data: Type.Array(AccountingCustomerSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCustomersResponse = Static<typeof GetCustomersResponseSchema>

export const InvoiceItemSchema = Type.Object(
  {
    active: Type.Optional(ActiveSchema),
    asset_account: Type.Optional(LinkedLedgerAccountSchema),
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'User defined item code', examples: ['120-C'] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A short description of the item',
          examples: [
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    expense_account: Type.Optional(LinkedLedgerAccountSchema),
    id: Type.Optional(
      Type.String({ description: 'The ID of the item.', examples: ['123456'], readOnly: true }),
    ),
    income_account: Type.Optional(LinkedLedgerAccountSchema),
    inventory_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
          examples: ['2020-10-30'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Item name', examples: ['Model Y'] }), Type.Null()]),
    ),
    purchase_details: Type.Optional(
      Type.Object({
        tax_inclusive: Type.Optional(TaxInclusiveSchema),
        tax_rate: Type.Optional(LinkedTaxRateSchema),
        unit_of_measure: Type.Optional(UnitOfMeasureSchema),
        unit_price: Type.Optional(UnitPriceSchema),
      }),
    ),
    purchased: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Item is available for purchase transactions',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    quantity: Type.Optional(QuantitySchema),
    row_version: Type.Optional(RowVersionSchema),
    sales_details: Type.Optional(
      Type.Object({
        tax_inclusive: Type.Optional(TaxInclusiveSchema),
        tax_rate: Type.Optional(LinkedTaxRateSchema),
        unit_of_measure: Type.Optional(UnitOfMeasureSchema),
        unit_price: Type.Optional(UnitPriceSchema),
      }),
    ),
    sold: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Item will be available on sales transactions',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    taxable: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'If true, transactions for this item are taxable',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    tracked: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Item is inventoried', examples: [true] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('inventory'), Type.Literal('service'), Type.Literal('other')], {
          description: 'Item type',
          examples: ['inventory'],
        }),
        Type.Null(),
      ]),
    ),
    unit_price: Type.Optional(UnitPriceSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const GetInvoiceItemResponseSchema = Type.Object({
  data: InvoiceItemSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceItemResponse = Static<typeof GetInvoiceItemResponseSchema>

export const GetInvoiceItemsResponseSchema = Type.Object({
  data: Type.Array(InvoiceItemSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceItemsResponse = Static<typeof GetInvoiceItemsResponseSchema>

export const InvoiceSchema = Type.Object(
  {
    balance: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Balance of invoice due.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    billing_address: Type.Optional(AddressSchema),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    currency_rate: Type.Optional(CurrencyRateSchema),
    customer: Type.Optional(LinkedCustomerSchema),
    customer_memo: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Customer memo',
          examples: ['Thank you for your business and have a great day!'],
        }),
        Type.Null(),
      ]),
    ),
    deposit: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Amount of deposit made to this invoice.', examples: [0] }),
        Type.Null(),
      ]),
    ),
    discount_amount: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Discount amount applied to this invoice.', examples: [25] }),
        Type.Null(),
      ]),
    ),
    discount_percentage: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Discount percentage applied to this invoice.',
          examples: [5.5],
        }),
        Type.Null(),
      ]),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    due_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
          examples: ['2020-09-30'],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(IdSchema),
    invoice_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description: 'Date invoice was issued - YYYY-MM-DD.',
          examples: ['2020-09-30'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_sent: Type.Optional(
      Type.Boolean({ description: 'Invoice sent to contact/customer.', examples: [true] }),
    ),
    line_items: Type.Optional(Type.Array(InvoiceLineItemSchema)),
    number: Type.Optional(
      Type.Union([
        Type.String({ description: 'Invoice number.', examples: ['OIT00546'] }),
        Type.Null(),
      ]),
    ),
    po_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
          examples: ['90000117'],
        }),
        Type.Null(),
      ]),
    ),
    reference: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional invoice reference.', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    shipping_address: Type.Optional(AddressSchema),
    source_document_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
          examples: ['https://www.invoicesolution.com/invoice/123456'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('draft'),
            Type.Literal('submitted'),
            Type.Literal('authorised'),
            Type.Literal('partially_paid'),
            Type.Literal('paid'),
            Type.Literal('void'),
            Type.Literal('credit'),
            Type.Literal('deleted'),
          ],
          { description: 'Invoice status', examples: ['draft'] },
        ),
        Type.Null(),
      ]),
    ),
    sub_total: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Sub-total amount, normally before tax.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    tax_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Applicable tax id/code override if tax is not supplied on a line item basis.',
          examples: ['1234'],
        }),
        Type.Null(),
      ]),
    ),
    tax_inclusive: Type.Optional(TaxInclusiveSchema),
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional invoice template', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    terms: Type.Optional(
      Type.Union([
        Type.String({ description: 'Terms of payment.', examples: ['Net 30 days'] }),
        Type.Null(),
      ]),
    ),
    total: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total amount of invoice, including tax.', examples: [27500] }),
        Type.Null(),
      ]),
    ),
    total_tax: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Total tax amount applied to this invoice.', examples: [2500] }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('standard'),
            Type.Literal('credit'),
            Type.Literal('service'),
            Type.Literal('product'),
            Type.Literal('supplier'),
            Type.Literal('other'),
          ],
          { description: 'Invoice type', examples: ['service'] },
        ),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type Invoice = Static<typeof InvoiceSchema>

export const GetInvoiceResponseSchema = Type.Object({
  data: InvoiceSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceResponse = Static<typeof GetInvoiceResponseSchema>

export const GetInvoicesResponseSchema = Type.Object({
  data: Type.Array(InvoiceSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoicesResponse = Static<typeof GetInvoicesResponseSchema>

export const LinkedTrackingCategorySchema = Type.Union([
  Type.Object({
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the tracking category.',
        examples: ['123456'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the tracking category.', examples: ['New York'] }),
        Type.Null(),
      ]),
    ),
  }),
  Type.Null(),
])

export type LinkedTrackingCategory = Static<typeof LinkedTrackingCategorySchema>

export const JournalEntryLineItemSchema = Type.Object(
  {
    department_id: Type.Optional(IdSchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'User defined description',
          examples: [
            'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(IdSchema),
    ledger_account: LinkedLedgerAccountSchema,
    location_id: Type.Optional(IdSchema),
    tax_amount: Type.Optional(
      Type.Union([Type.Number({ description: 'Tax amount', examples: [27500] }), Type.Null()]),
    ),
    tax_rate: Type.Optional(LinkedTaxRateSchema),
    total_amount: Type.Union([
      Type.Number({
        description:
          'Debit entries are considered positive, and credit entries are considered negative.',
        examples: [27500],
      }),
      Type.Null(),
    ]),
    tracking_category: Type.Optional(LinkedTrackingCategorySchema),
    type: Type.Union([Type.Literal('debit'), Type.Literal('credit')], {
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      examples: ['debit'],
    }),
  },
  { additionalProperties: false },
)

export type JournalEntryLineItem = Static<typeof JournalEntryLineItemSchema>

export const JournalEntrySchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    currency_rate: Type.Optional(CurrencyRateSchema),
    id: Type.Optional(IdSchema),
    journal_symbol: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Journal symbol of the entry. For example IND for indirect costs',
          examples: ['IND'],
        }),
        Type.Null(),
      ]),
    ),
    line_items: Type.Optional(
      Type.Array(JournalEntryLineItemSchema, {
        minItems: 2,
        description: 'Requires a minimum of 2 line items that sum to 0',
      }),
    ),
    memo: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Reference for the journal entry.',
          examples: ['Thank you for your business and have a great day!'],
        }),
        Type.Null(),
      ]),
    ),
    posted_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
        examples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    row_version: Type.Optional(RowVersionSchema),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Journal entry title',
          examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type JournalEntry = Static<typeof JournalEntrySchema>

export const GetJournalEntriesResponseSchema = Type.Object({
  data: Type.Array(JournalEntrySchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['journal-entries'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetJournalEntriesResponse = Static<typeof GetJournalEntriesResponseSchema>

export const GetJournalEntryResponseSchema = Type.Object({
  data: JournalEntrySchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['journal-entries'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetJournalEntryResponse = Static<typeof GetJournalEntryResponseSchema>

export const LedgerAccountSchema = Type.Object({
  active: Type.Optional(
    Type.Union([
      Type.Boolean({ description: 'Whether the account is active or not.', examples: [true] }),
      Type.Null(),
    ]),
  ),
  bank_account: Type.Optional(BankAccountSchema),
  categories: Type.Optional(
    Type.Array(
      Type.Object({
        id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
        name: Type.Optional(
          Type.String({
            description: 'The name of the category.',
            examples: ['Finance Charges Expense'],
            readOnly: true,
          }),
        ),
      }),
      { description: 'The categories of the account.', readOnly: true },
    ),
  ),
  classification: Type.Optional(
    Type.Union([
      Type.Union(
        [
          Type.Literal('asset'),
          Type.Literal('equity'),
          Type.Literal('expense'),
          Type.Literal('liability'),
          Type.Literal('revenue'),
          Type.Literal('income'),
          Type.Literal('other_income'),
          Type.Literal('other_expense'),
          Type.Literal('costs_of_sales'),
        ],
        { description: 'The classification of account.', examples: ['asset'] },
      ),
      Type.Null(),
    ]),
  ),
  code: Type.Optional(
    Type.Union([
      Type.String({ description: 'The code assigned to the account.', examples: ['453'] }),
      Type.Null(),
    ]),
  ),
  created_at: Type.Optional(CreatedAtSchema),
  created_by: Type.Optional(CreatedBySchema),
  currency: Type.Optional(CurrencySchema),
  current_balance: Type.Optional(
    Type.Union([
      Type.Number({ description: 'The current balance of the account.', examples: [20000] }),
      Type.Null(),
    ]),
  ),
  description: Type.Optional(
    Type.Union([
      Type.String({
        description: 'The description of the account.',
        examples: ['Main checking account'],
      }),
      Type.Null(),
    ]),
  ),
  display_id: Type.Optional(
    Type.String({
      description: 'The human readable display ID used when displaying the account',
      examples: ['1-12345'],
    }),
  ),
  fully_qualified_name: Type.Optional(
    Type.Union([
      Type.String({
        description: 'The fully qualified name of the account.',
        examples: ['Asset.Bank.Checking_Account'],
      }),
      Type.Null(),
    ]),
  ),
  header: Type.Optional(
    Type.Union([
      Type.Boolean({ description: 'Whether the account is a header or not.', examples: [true] }),
      Type.Null(),
    ]),
  ),
  id: Type.Optional(IdSchema),
  last_reconciliation_date: Type.Optional(
    Type.Union([
      Type.String({
        format: 'date',
        description:
          'Reconciliation Date means the last calendar day of each Reconciliation Period.',
        examples: ['2020-09-30'],
      }),
      Type.Null(),
    ]),
  ),
  level: Type.Optional(Type.Union([Type.Number({ examples: [1] }), Type.Null()])),
  name: Type.Optional(
    Type.Union([
      Type.String({ description: 'The name of the account.', examples: ['Bank account'] }),
      Type.Null(),
    ]),
  ),
  nominal_code: Type.Optional(
    Type.Union([
      Type.String({
        description: 'The nominal code of the ledger account.',
        examples: ['N091'],
        deprecated: true,
      }),
      Type.Null(),
    ]),
  ),
  opening_balance: Type.Optional(
    Type.Union([
      Type.Number({ description: 'The opening balance of the account.', examples: [75000] }),
      Type.Null(),
    ]),
  ),
  parent_account: Type.Optional(
    Type.Object({
      display_id: Type.Optional(
        Type.String({
          description: 'The human readable display ID used when displaying the parent account',
          examples: ['1-1100'],
        }),
      ),
      id: Type.Optional(
        Type.String({ description: 'The ID of the parent account.', examples: ['12345'] }),
      ),
      name: Type.Optional(
        Type.String({
          description: 'The name of the parent account.',
          examples: ['Bank Accounts'],
        }),
      ),
    }),
  ),
  row_version: Type.Optional(RowVersionSchema),
  status: Type.Optional(
    Type.Union([
      Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('archived')], {
        description: 'The status of the account.',
        examples: ['active'],
      }),
      Type.Null(),
    ]),
  ),
  sub_account: Type.Optional(
    Type.Union([
      Type.Boolean({
        description: 'Whether the account is a sub account or not.',
        examples: [false],
      }),
      Type.Null(),
    ]),
  ),
  sub_accounts: Type.Optional(
    Type.Array(
      Type.Object({
        account_sub_name: Type.Optional(
          Type.String({
            description: 'The name of the sub account.',
            examples: ['Petty Cash'],
            readOnly: true,
          }),
        ),
        id: Type.Optional(
          Type.String({
            description: 'The ID of the sub account.',
            examples: ['12345'],
            readOnly: true,
          }),
        ),
      }),
      { description: 'The sub accounts of the account.', readOnly: true },
    ),
  ),
  sub_type: Type.Optional(
    Type.Union([
      Type.String({ description: 'The sub type of account.', examples: ['CHECKING_ACCOUNT'] }),
      Type.Null(),
    ]),
  ),
  tax_rate: Type.Optional(LinkedTaxRateSchema),
  tax_type: Type.Optional(
    Type.Union([
      Type.String({ description: 'The tax type of the account.', examples: ['NONE'] }),
      Type.Null(),
    ]),
  ),
  type: Type.Optional(
    Type.Union(
      [
        Type.Literal('accounts_receivable'),
        Type.Literal('revenue'),
        Type.Literal('sales'),
        Type.Literal('other_income'),
        Type.Literal('bank'),
        Type.Literal('current_asset'),
        Type.Literal('fixed_asset'),
        Type.Literal('non_current_asset'),
        Type.Literal('other_asset'),
        Type.Literal('balancesheet'),
        Type.Literal('equity'),
        Type.Literal('expense'),
        Type.Literal('other_expense'),
        Type.Literal('costs_of_sales'),
        Type.Literal('accounts_payable'),
        Type.Literal('credit_card'),
        Type.Literal('current_liability'),
        Type.Literal('non_current_liability'),
        Type.Literal('other_liability'),
      ],
      { description: 'The type of account.', examples: ['bank'] },
    ),
  ),
  updated_at: Type.Optional(UpdatedAtSchema),
  updated_by: Type.Optional(UpdatedBySchema),
})

export type LedgerAccount = Static<typeof LedgerAccountSchema>

export const GetLedgerAccountResponseSchema = Type.Object({
  data: LedgerAccountSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ledger-accounts'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLedgerAccountResponse = Static<typeof GetLedgerAccountResponseSchema>

export const GetLedgerAccountsResponseSchema = Type.Object({
  data: Type.Array(LedgerAccountSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ledger-accounts'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLedgerAccountsResponse = Static<typeof GetLedgerAccountsResponseSchema>

export const PaymentSchema = Type.Object(
  {
    account: Type.Optional(LinkedLedgerAccountSchema),
    accounts_receivable_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier for the account to allocate payment to.',
          examples: ['123456'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    accounts_receivable_account_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Type of accounts receivable account.',
          examples: ['Account'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    allocations: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(
            Type.Union([
              Type.Number({
                description:
                  'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
                examples: [49.99],
              }),
              Type.Null(),
            ]),
          ),
          code: Type.Optional(Type.String({ examples: ['N091'], readOnly: true })),
          id: Type.Optional(
            Type.String({
              description: 'Unique identifier of entity this payment should be attributed to.',
              examples: ['123456'],
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('invoice'),
                Type.Literal('order'),
                Type.Literal('expense'),
                Type.Literal('credit_memo'),
                Type.Literal('over_payment'),
                Type.Literal('pre_payment'),
              ],
              { description: 'Type of entity this payment should be attributed to.' },
            ),
          ),
        }),
      ),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    currency_rate: Type.Optional(CurrencyRateSchema),
    customer: Type.Optional(LinkedCustomerSchema),
    display_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Payment id to be displayed.', examples: ['123456'] }),
        Type.Null(),
      ]),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    id: Type.String({
      description: 'Unique identifier representing the entity',
      examples: ['123456'],
      readOnly: true,
    }),
    note: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional note to be associated with the payment.',
          examples: ['Some notes about this payment'],
        }),
        Type.Null(),
      ]),
    ),
    payment_method: Type.Optional(
      Type.Union([
        Type.String({ description: 'Payment method name', examples: ['Credit Card'] }),
        Type.Null(),
      ]),
    ),
    payment_method_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier for the payment method.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    payment_method_reference: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional reference message returned by payment method on processing',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    reconciled: Type.Optional(
      Type.Boolean({ description: 'Payment has been reconciled', examples: [true] }),
    ),
    reference: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional payment reference message ie: Debit remittance detail.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('authorised'),
          Type.Literal('paid'),
          Type.Literal('voided'),
          Type.Literal('deleted'),
        ],
        { description: 'Status of payment', examples: ['authorised'] },
      ),
    ),
    supplier: Type.Optional(LinkedSupplierSchema),
    total_amount: Type.Number({ description: 'Amount of payment', examples: [49.99] }),
    transaction_date: Type.String({
      format: 'date-time',
      description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
      examples: ['2021-05-01T12:00:00.000Z'],
    }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('accounts_receivable'),
          Type.Literal('accounts_payable'),
          Type.Literal('accounts_receivable_credit'),
          Type.Literal('accounts_payable_credit'),
          Type.Literal('accounts_receivable_overpayment'),
          Type.Literal('accounts_payable_overpayment'),
          Type.Literal('accounts_receivable_prepayment'),
          Type.Literal('accounts_payable_prepayment'),
        ],
        { description: 'Type of payment', examples: ['accounts_receivable'] },
      ),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type Payment = Static<typeof PaymentSchema>

export const GetPaymentResponseSchema = Type.Object({
  data: PaymentSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPaymentResponse = Static<typeof GetPaymentResponseSchema>

export const GetPaymentsResponseSchema = Type.Object({
  data: Type.Array(PaymentSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPaymentsResponse = Static<typeof GetPaymentsResponseSchema>

export const ProfitAndLossRecordSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['123abc'] }), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String({ examples: ['Income'] }), Type.Null()])),
    type: Type.String({ examples: ['Record'] }),
    value: Type.Optional(Type.Union([Type.Number({ examples: [23992.34] }), Type.Null()])),
  },
  { examples: [{ type: 'Record' }] },
)

export type ProfitAndLossRecord = Static<typeof ProfitAndLossRecordSchema>

export const ProfitAndLossRecordsSchema = Type.Cyclic(
  {
    ProfitAndLossSectionSchema: Type.Object(
      {
        id: Type.Optional(Type.Union([Type.String({ examples: ['123abc'] }), Type.Null()])),
        records: Type.Optional(Type.Ref('ProfitAndLossRecordsSchema')),
        title: Type.Optional(Type.Union([Type.String({ examples: ['Income'] }), Type.Null()])),
        total: Type.Optional(Type.Union([Type.Number({ examples: [23992.34] }), Type.Null()])),
        type: Type.String({ examples: ['Section'] }),
      },
      { examples: [{ total: 200000 }] },
    ),
    ProfitAndLossRecordsSchema: Type.Union([
      Type.Array(Type.Union([Type.Ref('ProfitAndLossSectionSchema'), ProfitAndLossRecordSchema])),
      Type.Null(),
    ]),
  },
  'ProfitAndLossRecordsSchema',
)

export type ProfitAndLossRecords = Static<typeof ProfitAndLossRecordsSchema>

export const ProfitAndLossSectionSchema = Type.Cyclic(
  {
    ProfitAndLossRecordsSchema: Type.Union([
      Type.Array(Type.Union([Type.Ref('ProfitAndLossSectionSchema'), ProfitAndLossRecordSchema])),
      Type.Null(),
    ]),
    ProfitAndLossSectionSchema: Type.Object(
      {
        id: Type.Optional(Type.Union([Type.String({ examples: ['123abc'] }), Type.Null()])),
        records: Type.Optional(Type.Ref('ProfitAndLossRecordsSchema')),
        title: Type.Optional(Type.Union([Type.String({ examples: ['Income'] }), Type.Null()])),
        total: Type.Optional(Type.Union([Type.Number({ examples: [23992.34] }), Type.Null()])),
        type: Type.String({ examples: ['Section'] }),
      },
      { examples: [{ total: 200000 }] },
    ),
  },
  'ProfitAndLossSectionSchema',
)

export type ProfitAndLossSection = Static<typeof ProfitAndLossSectionSchema>

export const ProfitAndLossSchema = Type.Object(
  {
    currency: Type.String({ examples: ['USD'] }),
    customer_id: Type.Optional(Type.String({ description: 'Customer id', examples: ['123'] })),
    end_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The start date of the report',
        examples: ['2017-01-01'],
      }),
    ),
    expenses: Type.Object(
      {
        records: ProfitAndLossRecordsSchema,
        total: Type.Union([
          Type.Number({ description: 'Total expense', examples: [100000] }),
          Type.Null(),
        ]),
      },
      {
        examples: [
          {
            records: [
              { amount: 10000, id: '123', name: 'Expense 1' },
              { amount: 20000, id: '456', name: 'Expense 2' },
            ],
            total: 200000,
          },
        ],
      },
    ),
    gross_profit: Type.Optional(
      Type.Union([
        Type.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: Type.Union([
              Type.Number({ description: 'Total gross profit', examples: [100000] }),
              Type.Null(),
            ]),
          },
          { examples: [{ total: 200000 }] },
        ),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(IdSchema),
    income: Type.Object(
      {
        records: ProfitAndLossRecordsSchema,
        total: Type.Union([
          Type.Number({ description: 'Total income', examples: [100000] }),
          Type.Null(),
        ]),
      },
      {
        examples: [
          {
            records: [
              { amount: 10000, id: '123', name: 'Income 1' },
              { amount: 20000, id: '456', name: 'Income 2' },
            ],
            total: 200000,
          },
        ],
      },
    ),
    net_income: Type.Optional(
      Type.Union([
        Type.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: Type.Union([
              Type.Number({ description: 'Total net income', examples: [100000] }),
              Type.Null(),
            ]),
          },
          { examples: [{ total: 200000 }] },
        ),
        Type.Null(),
      ]),
    ),
    net_operating_income: Type.Optional(
      Type.Union([
        Type.Object(
          {
            records: ProfitAndLossRecordsSchema,
            total: Type.Union([
              Type.Number({ description: 'Total net operating income', examples: [100000] }),
              Type.Null(),
            ]),
          },
          { examples: [{ total: 200000 }] },
        ),
        Type.Null(),
      ]),
    ),
    report_name: Type.String({
      description: 'The name of the report',
      examples: ['ProfitAndLoss'],
    }),
    start_date: Type.Optional(
      Type.String({
        pattern: '^\\d{4}-\\d{2}-\\d{2}$',
        description: 'The start date of the report',
        examples: ['2017-01-01'],
      }),
    ),
  },
  { additionalProperties: false },
)

export type ProfitAndLoss = Static<typeof ProfitAndLossSchema>

export const GetProfitAndLossResponseSchema = Type.Object({
  data: ProfitAndLossSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ProfitAndLosses'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetProfitAndLossResponse = Static<typeof GetProfitAndLossResponseSchema>

export const SupplierSchema = Type.Object(
  {
    account: Type.Optional(LinkedLedgerAccountSchema),
    addresses: Type.Optional(Type.Array(AddressSchema)),
    bank_accounts: Type.Optional(Type.Array(BankAccountSchema)),
    company_name: Type.Optional(CompanyNameSchema),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    currency: Type.Optional(CurrencySchema),
    display_id: Type.Optional(
      Type.Union([Type.String({ description: 'Display ID', examples: ['EMP00101'] }), Type.Null()]),
    ),
    display_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Display name', examples: ['Windsurf Shop'] }),
        Type.Null(),
      ]),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    emails: Type.Optional(Type.Array(EmailSchema)),
    first_name: Type.Optional(FirstNameSchema),
    id: IdSchema,
    individual: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Is this an individual or business supplier',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(LastNameSchema),
    middle_name: Type.Optional(MiddleNameSchema),
    notes: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Some notes about this supplier',
          examples: ['Some notes about this supplier'],
        }),
        Type.Null(),
      ]),
    ),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('active'),
            Type.Literal('inactive'),
            Type.Literal('archived'),
            Type.Literal('gdpr-erasure-request'),
            Type.Literal('unknown'),
          ],
          { description: 'Supplier status', examples: ['active'] },
        ),
        Type.Null(),
      ]),
    ),
    suffix: Type.Optional(SuffixSchema),
    tax_number: Type.Optional(TaxNumberSchema),
    tax_rate: Type.Optional(LinkedTaxRateSchema),
    title: Type.Optional(TitleSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { additionalProperties: false },
)

export type Supplier = Static<typeof SupplierSchema>

export const GetSupplierResponseSchema = Type.Object({
  data: SupplierSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSupplierResponse = Static<typeof GetSupplierResponseSchema>

export const GetSuppliersResponseSchema = Type.Object({
  data: Type.Array(SupplierSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSuppliersResponse = Static<typeof GetSuppliersResponseSchema>

export const TaxRateSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Tax code assigned to identify this tax rate.',
          examples: ['ABN'],
        }),
        Type.Null(),
      ]),
    ),
    components: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            compound: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
            id: Type.Optional(Type.Union([Type.String({ examples: ['10'] }), Type.Null()])),
            name: Type.Optional(Type.String({ minLength: 1, examples: ['GST'] })),
            rate: Type.Optional(Type.Union([Type.Number({ examples: [10] }), Type.Null()])),
          }),
        ),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of tax rate',
          examples: ['Reduced rate GST Purchases'],
        }),
        Type.Null(),
      ]),
    ),
    effective_tax_rate: Type.Optional(
      Type.Union([Type.Number({ description: 'Effective tax rate', examples: [10] }), Type.Null()]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'ID assigned to identify this tax rate.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Name assigned to identify this tax rate.',
        examples: ['GST on Purchases'],
      }),
    ),
    original_tax_rate_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    report_tax_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Report Tax type to aggregate tax collected or paid for reporting purposes',
          examples: ['NONE'],
        }),
        Type.Null(),
      ]),
    ),
    row_version: Type.Optional(RowVersionSchema),
    status: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('archived')], {
          description: 'Tax rate status',
          examples: ['active'],
        }),
        Type.Null(),
      ]),
    ),
    tax_payable_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier for the account for tax collected.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    tax_remitted_account_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique identifier for the account for tax remitted.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    total_tax_rate: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Not compounded sum of the components of a tax rate',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Tax type used to indicate the source of tax collected or paid',
          examples: ['NONE'],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export type TaxRate = Static<typeof TaxRateSchema>

export const GetTaxRateResponseSchema = Type.Object({
  data: TaxRateSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTaxRateResponse = Static<typeof GetTaxRateResponseSchema>

export const GetTaxRatesResponseSchema = Type.Object({
  data: Type.Array(TaxRateSchema),
  links: Type.Optional(LinksSchema),
  meta: Type.Optional(MetaSchema),
  operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTaxRatesResponse = Static<typeof GetTaxRatesResponseSchema>

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemAssetAccount = Static<typeof InvoiceItemAssetAccountSchema>

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemExpenseAccount = Static<typeof InvoiceItemExpenseAccountSchema>

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemIncomeAccount = Static<typeof InvoiceItemIncomeAccountSchema>

export const InvoiceItemsFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Name of Invoice Items to search for',
        examples: ['Widgets Large'],
      }),
    ),
  },
  { additionalProperties: false, examples: [{ name: 'Widgets Large' }] },
)

export type InvoiceItemsFilter = Static<typeof InvoiceItemsFilterSchema>

export const InvoicesSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Literal('updated_at', {
        description: 'The field on which to sort the Invoices',
        examples: ['updated_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, examples: [{ by: 'updated_at', direction: 'desc' }] },
)

export type InvoicesSort = Static<typeof InvoicesSortSchema>

export const LedgerAccountsSchema = Type.Array(LedgerAccountSchema)

export type LedgerAccounts = Static<typeof LedgerAccountsSchema>

export const NotFoundResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.Union(
      [
        Type.String({ examples: ["Could not find widget with id: '123'"] }),
        Type.Object({}, { examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [404] })),
  type_name: Type.Optional(
    Type.String({ description: 'The type of error returned', examples: ['EntityNotFoundError'] }),
  ),
})

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.Union(
      [
        Type.String({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
        Type.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [501] })),
  type_name: Type.Optional(
    Type.String({ description: 'The type of error returned', examples: ['MappingError'] }),
  ),
})

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = Type.Object({
  example_downstream_property: Type.Optional(
    Type.String({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export type PassThroughQuery = Static<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.String({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [402] })),
  type_name: Type.Optional(
    Type.String({ description: 'The type of error returned', examples: ['RequestLimitError'] }),
  ),
})

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const ProfitAndLossFilterSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.String({ description: 'Filter by customer id', examples: ['123abc'] }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'Filter by end date. If end date is given, start date is required.',
        examples: ['2021-12-31'],
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'Filter by start date. If start date is given, end date is required.',
        examples: ['2021-01-01'],
      }),
    ),
  },
  {
    additionalProperties: false,
    examples: [{ customer_id: '123abc', end_date: '2021-12-31', start_date: '2021-01-01' }],
  },
)

export type ProfitAndLossFilter = Static<typeof ProfitAndLossFilterSchema>

export const SuppliersFilterSchema = Type.Object(
  {
    company_name: Type.Optional(
      Type.String({ description: 'Company Name of supplier to search for', examples: ['SpaceX'] }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email of supplier to search for',
        examples: ['elon@spacex.com'],
      }),
    ),
  },
  { additionalProperties: false, examples: [{ company_name: 'SpaceX', email: 'elon@musk.com' }] },
)

export type SuppliersFilter = Static<typeof SuppliersFilterSchema>

export const TaxRatesFilterSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Boolean({
        description: 'Boolean to describe if tax rate can be used for asset accounts',
        examples: [true],
      }),
    ),
    equity: Type.Optional(
      Type.Boolean({
        description: 'Boolean to describe if tax rate can be used for equity accounts',
        examples: [true],
      }),
    ),
    expenses: Type.Optional(
      Type.Boolean({
        description: 'Boolean to describe if tax rate can be used for expense accounts',
        examples: [true],
      }),
    ),
    liabilities: Type.Optional(
      Type.Boolean({
        description: 'Boolean to describe if tax rate can be used for liability accounts',
        examples: [true],
      }),
    ),
    revenue: Type.Optional(
      Type.Boolean({
        description: 'Boolean to describe if tax rate can be used for revenue accounts',
        examples: [true],
      }),
    ),
  },
  {
    additionalProperties: false,
    examples: [{ assets: true, equity: true, expenses: true, liabilities: true, revenue: true }],
  },
)

export type TaxRatesFilter = Static<typeof TaxRatesFilterSchema>

export const TooManyRequestsResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.Object({ context: Type.Optional(Type.String()), error: Type.Optional(Type.Any()) }),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [429] })),
  type_name: Type.Optional(
    Type.String({
      description: 'The type of error returned',
      examples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.String({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [401] })),
  type_name: Type.Optional(
    Type.String({ description: 'The type of error returned', examples: ['UnauthorizedError'] }),
  ),
})

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.Union(
      [
        Type.String({ examples: ['Missing Header: x-apideck-consumer-id'] }),
        Type.Object({}, { examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
  type_name: Type.Optional(
    Type.String({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object({
  detail: Type.Optional(
    Type.String({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Type.Optional(
    Type.String({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    }),
  ),
  message: Type.Optional(
    Type.String({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    }),
  ),
  ref: Type.Optional(
    Type.String({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [422] })),
  type_name: Type.Optional(
    Type.String({ description: 'The type of error returned', examples: ['InvalidStateError'] }),
  ),
})

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateBillResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['bills'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateBillResponse = Static<typeof UpdateBillResponseSchema>

export const UpdateCreditNoteResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCreditNoteResponse = Static<typeof UpdateCreditNoteResponseSchema>

export const UpdateCustomerResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['customers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCustomerResponse = Static<typeof UpdateCustomerResponseSchema>

export const UpdateInvoiceItemsResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateInvoiceItemsResponse = Static<typeof UpdateInvoiceItemsResponseSchema>

export const UpdateInvoiceResponseSchema = Type.Object({
  data: InvoiceResponseSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateInvoiceResponse = Static<typeof UpdateInvoiceResponseSchema>

export const UpdateJournalEntryResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['journal-entries'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateJournalEntryResponse = Static<typeof UpdateJournalEntryResponseSchema>

export const UpdateLedgerAccountResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({
    description: 'Unified API resource name',
    examples: ['ledger-accounts'],
  }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateLedgerAccountResponse = Static<typeof UpdateLedgerAccountResponseSchema>

export const UpdatePaymentResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['payments'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdatePaymentResponse = Static<typeof UpdatePaymentResponseSchema>

export const UpdateSupplierResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateSupplierResponse = Static<typeof UpdateSupplierResponseSchema>

export const UpdateTaxRateResponseSchema = Type.Object({
  data: UnifiedIdSchema,
  operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
  resource: Type.String({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: Type.String({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateTaxRateResponse = Static<typeof UpdateTaxRateResponseSchema>

export const ApplicationIdParamsSchema = Type.String()
export const BalanceSheetFilterParamsSchema = BalanceSheetFilterSchema
export const BillsSortParamsSchema = BillsSortSchema
export const ConsumerIdParamsSchema = Type.String()
export const CursorParamsSchema = Type.Union([Type.String(), Type.Null()])
export const CustomersFilterParamsSchema = CustomersFilterSchema
export const FieldsParamsSchema = Type.Union([Type.String(), Type.Null()])
export const IdParamsSchema = Type.String()
export const InvoiceItemsFilterParamsSchema = InvoiceItemsFilterSchema
export const InvoicesSortParamsSchema = InvoicesSortSchema
export const LimitParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 200,
      () => 'must be <= 200',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const PassThroughParamsSchema = PassThroughQuerySchema
export const ProfitAndLossFilterParamsSchema = ProfitAndLossFilterSchema
export const RawParamsSchema = Type.Optional(
  Codec(
    Type.String({
      pattern:
        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      default: 'false',
    }),
  )
    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
    .Encode((value) => (value ? 'true' : 'false')),
)
export const ServiceIdParamsSchema = Type.String()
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
