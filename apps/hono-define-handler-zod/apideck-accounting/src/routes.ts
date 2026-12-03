import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LinkedLedgerAccountSchema = z
  .object({
    code: z
      .string()
      .nullable()
      .meta({ description: 'The code assigned to the account.', examples: ['453'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the account.', examples: ['123456'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the account.', examples: ['Bank account'], readOnly: true })
      .exactOptional(),
    nominal_code: z
      .string()
      .nullable()
      .meta({ description: 'The nominal code of the account.', examples: ['N091'] })
      .exactOptional(),
  })
  .nullable()

export type LinkedLedgerAccount = z.infer<typeof LinkedLedgerAccountSchema>

export const RowVersionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  })

export type RowVersion = z.infer<typeof RowVersionSchema>

export const AddressSchema = z.strictObject({
  city: z
    .string()
    .nullable()
    .meta({ description: 'Name of city.', examples: ['San Francisco'] })
    .exactOptional(),
  contact_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon Musk'] })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
    .exactOptional(),
  county: z
    .string()
    .nullable()
    .meta({
      description: 'Address field that holds a sublocality, such as a county',
      examples: ['Santa Clara'],
    })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ examples: ['elon@musk.com'] })
    .exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['122-111-1111'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['123'] })
    .exactOptional(),
  latitude: z
    .string()
    .nullable()
    .meta({ examples: ['40.759211'] })
    .exactOptional(),
  line1: z
    .string()
    .nullable()
    .meta({
      description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
      examples: ['Main street'],
    })
    .exactOptional(),
  line2: z
    .string()
    .nullable()
    .meta({ description: 'Line 2 of the address', examples: ['apt #'] })
    .exactOptional(),
  line3: z
    .string()
    .nullable()
    .meta({ description: 'Line 3 of the address', examples: ['Suite #'] })
    .exactOptional(),
  line4: z
    .string()
    .nullable()
    .meta({ description: 'Line 4 of the address', examples: ['delivery instructions'] })
    .exactOptional(),
  longitude: z
    .string()
    .nullable()
    .meta({ examples: ['-73.984638'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['HQ US'] })
    .exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ examples: ['111-111-1111'] })
    .exactOptional(),
  postal_code: z
    .string()
    .nullable()
    .meta({ description: 'Zip code or equivalent.', examples: ['94104'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  salutation: z
    .string()
    .nullable()
    .meta({ examples: ['Mr'] })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Name of state', examples: ['CA'] })
    .exactOptional(),
  street_number: z
    .string()
    .nullable()
    .meta({ description: 'Street number', examples: ['25'] })
    .exactOptional(),
  string: z
    .string()
    .nullable()
    .meta({ examples: ['25 Spring Street, Blackburn, VIC 3130'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ examples: ['https://elonmusk.com'] })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })

export type Currency = z.infer<typeof CurrencySchema>

export const BankAccountSchema = z.strictObject({
  account_name: z
    .string()
    .nullable()
    .meta({
      description: 'The name which you used in opening your bank account.',
      examples: ['SPACEX LLC'],
    })
    .exactOptional(),
  account_number: z
    .string()
    .nullable()
    .meta({
      description:
        'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
      examples: ['123465'],
    })
    .exactOptional(),
  account_type: z
    .enum(['bank_account', 'credit_card', 'other'])
    .nullable()
    .meta({ description: 'The type of bank account.', examples: ['credit_card'] })
    .exactOptional(),
  bank_code: z
    .string()
    .nullable()
    .meta({
      description:
        'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
      examples: ['BNH'],
    })
    .exactOptional(),
  bic: z
    .string()
    .nullable()
    .meta({ examples: ['AUDSCHGGXXX'] })
    .exactOptional(),
  branch_identifier: z
    .string()
    .nullable()
    .meta({
      description:
        'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
      examples: ['001'],
    })
    .exactOptional(),
  bsb_number: z
    .string()
    .nullable()
    .meta({
      description:
        'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
      examples: ['062-001'],
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  iban: z
    .string()
    .nullable()
    .meta({ examples: ['CH2989144532982975332'] })
    .exactOptional(),
})

export type BankAccount = z.infer<typeof BankAccountSchema>

export const CompanyNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The name of the company.', examples: ['SpaceX'] })

export type CompanyName = z.infer<typeof CompanyNameSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DownstreamIdSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The third-party API ID of original entity',
    examples: ['12345'],
    readOnly: true,
  })

export type DownstreamId = z.infer<typeof DownstreamIdSchema>

export const EmailSchema = z.strictObject({
  email: z
    .email()
    .min(1)
    .meta({ examples: ['elon@musk.com'] }),
  id: z
    .string()
    .meta({ examples: ['123'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type Email = z.infer<typeof EmailSchema>

export const FirstNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The first name of the person.', examples: ['Elon'] })

export type FirstName = z.infer<typeof FirstNameSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })

export type LastName = z.infer<typeof LastNameSchema>

export const MiddleNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'Middle name of the person.', examples: ['D.'] })

export type MiddleName = z.infer<typeof MiddleNameSchema>

export const LinkedParentCustomerSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The parent ID of the customer this entity is linked to.',
        examples: ['12345'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the parent customer.', examples: ['Windsurf Shop'] })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The parent customer this entity is linked to.' })

export type LinkedParentCustomer = z.infer<typeof LinkedParentCustomerSchema>

export const PhoneNumberSchema = z.strictObject({
  area_code: z
    .string()
    .nullable()
    .meta({ examples: ['323'] })
    .exactOptional(),
  country_code: z
    .string()
    .nullable()
    .meta({ examples: ['1'] })
    .exactOptional(),
  extension: z
    .string()
    .nullable()
    .meta({ examples: ['105'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  number: z
    .string()
    .min(1)
    .meta({ examples: ['111-111-1111'] }),
  type: z
    .enum([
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
    ])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const SuffixSchema = z
  .string()
  .nullable()
  .meta({ examples: ['Jr.'] })

export type Suffix = z.infer<typeof SuffixSchema>

export const TaxNumberSchema = z
  .string()
  .nullable()
  .meta({ examples: ['US123945459'] })

export type TaxNumber = z.infer<typeof TaxNumberSchema>

export const LinkedTaxRateSchema = z.object({
  code: z
    .string()
    .nullable()
    .meta({ description: 'Tax rate code', examples: ['N-T'], readOnly: true })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ description: 'The ID of the object.', examples: ['123456'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the tax rate', examples: ['GST on Purchases'], readOnly: true })
    .exactOptional(),
  rate: z
    .number()
    .nullable()
    .meta({ description: 'Rate of the tax rate', examples: [10], readOnly: true })
    .exactOptional(),
})

export type LinkedTaxRate = z.infer<typeof LinkedTaxRateSchema>

export const TitleSchema = z
  .string()
  .nullable()
  .meta({ description: 'The job title of the person.', examples: ['CEO'] })

export type Title = z.infer<typeof TitleSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const WebsiteSchema = z.strictObject({
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  url: z
    .string()
    .min(1)
    .meta({ examples: ['http://example.com'] }),
})

export type Website = z.infer<typeof WebsiteSchema>

export const AccountingCustomerSchema = z.strictObject({
  account: LinkedLedgerAccountSchema.exactOptional(),
  addresses: z.array(AddressSchema).exactOptional(),
  bank_accounts: z.array(BankAccountSchema).exactOptional(),
  company_name: CompanyNameSchema.exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  display_id: z
    .string()
    .nullable()
    .meta({ description: 'Display ID', examples: ['EMP00101'] })
    .exactOptional(),
  display_name: z
    .string()
    .nullable()
    .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  first_name: FirstNameSchema.exactOptional(),
  id: IdSchema,
  individual: z
    .boolean()
    .nullable()
    .meta({ description: 'Is this an individual or business customer', examples: [true] })
    .exactOptional(),
  last_name: LastNameSchema.exactOptional(),
  middle_name: MiddleNameSchema.exactOptional(),
  notes: z
    .string()
    .nullable()
    .meta({
      description: 'Some notes about this customer',
      examples: ['Some notes about this customer'],
    })
    .exactOptional(),
  parent: LinkedParentCustomerSchema.exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  project: z
    .boolean()
    .nullable()
    .meta({ description: 'If true, indicates this is a Project.', examples: [false] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
    .nullable()
    .meta({ description: 'Customer status', examples: ['active'] })
    .exactOptional(),
  suffix: SuffixSchema.exactOptional(),
  tax_number: TaxNumberSchema.exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type AccountingCustomer = z.infer<typeof AccountingCustomerSchema>

export const AccountingEventTypeSchema = z.enum([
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

export type AccountingEventType = z.infer<typeof AccountingEventTypeSchema>

export const AccountingWebhookEventSchema = z.intersection(
  z.object({
    entity_id: z
      .string()
      .meta({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
      .exactOptional(),
    entity_url: z
      .string()
      .meta({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      })
      .exactOptional(),
    execution_attempt: z
      .number()
      .meta({
        description: 'The current count this request event has been attempted',
        examples: [2],
      })
      .exactOptional(),
    occurred_at: z
      .string()
      .meta({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
  }),
  z.object({ event_type: AccountingEventTypeSchema.exactOptional() }),
)

export type AccountingWebhookEvent = z.infer<typeof AccountingWebhookEventSchema>

export const ActiveSchema = z
  .boolean()
  .nullable()
  .meta({ examples: [true] })

export type Active = z.infer<typeof ActiveSchema>

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const BalanceSheetSchema = z.strictObject({
  assets: z
    .object({
      current_assets: z.object({
        accounts: z.array(
          z.object({
            id: IdSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description: 'The name of the current asset account',
                examples: ['Accounts Receivable (A/R)'],
              })
              .exactOptional(),
            value: z
              .number()
              .meta({ description: 'The value of the current asset', examples: [10000] })
              .exactOptional(),
          }),
        ),
        total: z.number().meta({ description: 'Total current assets', examples: [100000] }),
      }),
      fixed_assets: z.object({
        accounts: z.array(
          z.object({
            id: IdSchema.exactOptional(),
            name: z
              .string()
              .meta({
                description: 'The name of the fixed asset account',
                examples: ['Accounts Receivable (A/R)'],
              })
              .exactOptional(),
            value: z
              .number()
              .meta({ description: 'The value of the fixed asset', examples: [10000] })
              .exactOptional(),
          }),
        ),
        total: z.number().meta({ description: 'Total fixed assets', examples: [100000] }),
      }),
      total: z.number().meta({ description: 'Total assets', examples: [100000] }),
    })
    .meta({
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
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The start date of the report', examples: ['2017-01-01'] })
    .exactOptional(),
  equity: z
    .object({
      items: z.array(
        z.object({
          id: IdSchema.exactOptional(),
          name: z
            .string()
            .meta({ description: 'The type of the equity', examples: ['Retained Earnings'] })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: 'The equity amount', examples: [10000] })
            .exactOptional(),
        }),
      ),
      total: z.number().meta({ description: 'Total equity', examples: [100000] }),
    })
    .meta({
      examples: [{ items: [{ id: '1', name: 'Retained Earnings', value: 10000 }], total: 200000 }],
    }),
  id: IdSchema.exactOptional(),
  liabilities: z
    .object({
      accounts: z.array(
        z.object({
          id: IdSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description: 'The name of the liability account',
              examples: ['Accounts Payable (A/P)'],
            })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: 'The value of the liability', examples: [10000] })
            .exactOptional(),
        }),
      ),
      total: z.number().meta({ description: 'Total liabilities', examples: [100000] }),
    })
    .meta({
      examples: [
        { accounts: [{ id: '1', name: 'Accounts Payable (A/P)', value: 10000 }], total: 200000 },
      ],
    }),
  report_name: z
    .string()
    .meta({ description: 'The name of the report', examples: ['BalanceSheet'] }),
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The start date of the report', examples: ['2017-01-01'] }),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type BalanceSheet = z.infer<typeof BalanceSheetSchema>

export const BalanceSheetFilterSchema = z
  .strictObject({
    end_date: z
      .string()
      .meta({
        description: 'Filter by end date. If end date is given, start date is required.',
        examples: ['2021-12-31'],
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({
        description: 'Filter by start date. If start date is given, end date is required.',
        examples: ['2021-01-01'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ end_date: '2021-12-31', start_date: '2021-01-01' }] })

export type BalanceSheetFilter = z.infer<typeof BalanceSheetFilterSchema>

export const CurrencyRateSchema = z
  .number()
  .nullable()
  .meta({
    description: 'Currency Exchange Rate at the time entity was recorded/generated.',
    examples: [0.69],
  })

export type CurrencyRate = z.infer<typeof CurrencyRateSchema>

export const LinkedInvoiceItemSchema = z.object({
  code: z
    .string()
    .nullable()
    .meta({ description: 'User defined item code', examples: ['120-C'], readOnly: true })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({
      description:
        'ID of the linked item. A reference to the [invoice item](https://developers.apideck.com/apis/accounting/reference#tag/Invoice-Items) that was used to create this line item',
      examples: ['12344'],
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'User defined item name', examples: ['Model Y'], readOnly: true })
    .exactOptional(),
})

export type LinkedInvoiceItem = z.infer<typeof LinkedInvoiceItemSchema>

export const QuantitySchema = z
  .number()
  .nullable()
  .meta({ examples: [1] })

export type Quantity = z.infer<typeof QuantitySchema>

export const UnitOfMeasureSchema = z
  .string()
  .nullable()
  .meta({
    description: 'Description of the unit type the item is sold as, ie: kg, hour.',
    examples: ['pc.'],
  })

export type UnitOfMeasure = z.infer<typeof UnitOfMeasureSchema>

export const UnitPriceSchema = z
  .number()
  .nullable()
  .meta({ examples: [27500.5] })

export type UnitPrice = z.infer<typeof UnitPriceSchema>

export const BillLineItemSchema = z.strictObject({
  code: z
    .string()
    .nullable()
    .meta({ description: 'User defined item code', examples: ['120-C'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  department_id: z
    .string()
    .nullable()
    .meta({ description: 'Department id', examples: ['1234'] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'User defined description',
      examples: [
        'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
      ],
    })
    .exactOptional(),
  discount_percentage: z
    .number()
    .nullable()
    .meta({ description: 'Discount percentage', examples: [0.01] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  item: LinkedInvoiceItemSchema.exactOptional(),
  ledger_account: LinkedLedgerAccountSchema.exactOptional(),
  line_number: z
    .int()
    .nullable()
    .meta({ description: 'Line number in the invoice', examples: [1] })
    .exactOptional(),
  location_id: z
    .string()
    .nullable()
    .meta({ description: 'Location id', examples: ['1234'] })
    .exactOptional(),
  quantity: QuantitySchema.exactOptional(),
  row_id: z
    .string()
    .meta({ description: 'Row ID', examples: ['12345'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  tax_amount: z
    .number()
    .nullable()
    .meta({ description: 'Tax amount', examples: [27500] })
    .exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  total_amount: z
    .number()
    .nullable()
    .meta({ description: 'Total amount of the line item', examples: [27500] })
    .exactOptional(),
  type: z
    .enum(['expense_item', 'expense_account'])
    .nullable()
    .meta({ description: 'Bill Line Item type', examples: ['expense_account'] })
    .exactOptional(),
  unit_of_measure: UnitOfMeasureSchema.exactOptional(),
  unit_price: UnitPriceSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type BillLineItem = z.infer<typeof BillLineItemSchema>

export const LinkedSupplierSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    company_name: z
      .string()
      .nullable()
      .meta({
        description: 'The company name of the supplier.',
        examples: ['The boring company'],
        readOnly: true,
      })
      .exactOptional(),
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'The display name of the supplier.', examples: ['Windsurf Shop'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the supplier this entity is linked to.',
        examples: ['12345'],
      }),
  })
  .nullable()
  .meta({ description: 'The supplier this entity is linked to.' })

export type LinkedSupplier = z.infer<typeof LinkedSupplierSchema>

export const TaxInclusiveSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Amounts are including tax', examples: [true] })

export type TaxInclusive = z.infer<typeof TaxInclusiveSchema>

export const BillSchema = z.strictObject({
  balance: z
    .number()
    .nullable()
    .meta({ description: 'Balance of bill due.', examples: [27500] })
    .exactOptional(),
  bill_date: z.iso
    .date()
    .meta({ description: 'Date bill was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
    .exactOptional(),
  bill_number: z
    .string()
    .nullable()
    .meta({ examples: ['10001'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  currency_rate: CurrencyRateSchema.exactOptional(),
  deposit: z
    .number()
    .nullable()
    .meta({ description: 'Amount of deposit made to this bill.', examples: [0] })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  due_date: z.iso
    .date()
    .meta({
      description:
        'The due date is the date on which a payment is scheduled to be received by the supplier - YYYY-MM-DD.',
      examples: ['2020-10-30'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  ledger_account: LinkedLedgerAccountSchema.exactOptional(),
  line_items: z.array(BillLineItemSchema).exactOptional(),
  notes: z
    .string()
    .nullable()
    .meta({ examples: ['Some notes about this bill.'] })
    .exactOptional(),
  paid_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The paid date is the date on which a payment was sent to the supplier - YYYY-MM-DD.',
      examples: ['2020-10-30'],
    })
    .exactOptional(),
  po_number: z
    .string()
    .nullable()
    .meta({
      description:
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      examples: ['90000117'],
    })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({ description: 'Optional bill reference.', examples: ['123456'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum([
      'draft',
      'submitted',
      'authorised',
      'partially_paid',
      'paid',
      'void',
      'credit',
      'deleted',
    ])
    .nullable()
    .meta({ description: 'Invoice status', examples: ['draft'] })
    .exactOptional(),
  sub_total: z
    .number()
    .nullable()
    .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
    .exactOptional(),
  supplier: LinkedSupplierSchema.exactOptional(),
  tax_code: z
    .string()
    .nullable()
    .meta({
      description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
      examples: ['1234'],
    })
    .exactOptional(),
  tax_inclusive: TaxInclusiveSchema.exactOptional(),
  terms: z
    .string()
    .nullable()
    .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
    .exactOptional(),
  total: z
    .number()
    .nullable()
    .meta({ description: 'Total amount of bill, including tax.', examples: [27500] })
    .exactOptional(),
  total_tax: z
    .number()
    .nullable()
    .meta({ description: 'Total tax amount applied to this bill.', examples: [2500] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Bill = z.infer<typeof BillSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const BillsSortSchema = z
  .strictObject({
    by: z
      .literal('updated_at')
      .meta({ description: 'The field on which to sort the Bills', examples: ['updated_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'updated_at', direction: 'desc' }] })

export type BillsSort = z.infer<typeof BillsSortSchema>

export const CustomFieldSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'More information about the custom field', examples: ['Employee Level'] })
    .exactOptional(),
  id: z.string().meta({ examples: ['2389328923893298'] }),
  name: z
    .string()
    .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
    .exactOptional(),
  value: z
    .union([
      z
        .string()
        .nullable()
        .meta({ examples: ['Uses Salesforce and Marketo'] }),
      z
        .number()
        .nullable()
        .meta({ examples: [10] }),
      z
        .boolean()
        .nullable()
        .meta({ examples: [true] }),
      z.array(z.string()),
    ])
    .exactOptional(),
})

export type CustomField = z.infer<typeof CustomFieldSchema>

export const SocialLinkSchema = z.strictObject({
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  type: z
    .string()
    .nullable()
    .meta({ examples: ['twitter'] })
    .exactOptional(),
  url: z
    .string()
    .min(1)
    .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
})

export type SocialLink = z.infer<typeof SocialLinkSchema>

export const TagsSchema = z.array(z.string()).meta({ examples: [['New']] })

export type Tags = z.infer<typeof TagsSchema>

export const CompanySchema = z.strictObject({
  abn_branch: z
    .string()
    .nullable()
    .meta({
      description:
        'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
      examples: ['123'],
    })
    .exactOptional(),
  abn_or_tfn: z
    .string()
    .nullable()
    .meta({
      description:
        'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
      examples: ['46 115 614 695'],
    })
    .exactOptional(),
  acn: z
    .string()
    .nullable()
    .meta({
      description:
        'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
      examples: ['XXX XXX XXX'],
    })
    .exactOptional(),
  addresses: z.array(AddressSchema).exactOptional(),
  annual_revenue: z
    .string()
    .nullable()
    .meta({ description: 'Annual revenue', examples: ['+$35m'] })
    .exactOptional(),
  bank_accounts: z.array(BankAccountSchema).exactOptional(),
  birthday: z.iso
    .date()
    .nullable()
    .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  created_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  deleted: z
    .boolean()
    .meta({ examples: [false], readOnly: true })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      examples: [
        'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
      ],
    })
    .exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['+12129876543'] })
    .exactOptional(),
  first_name: FirstNameSchema.exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  image: z
    .string()
    .nullable()
    .meta({ examples: ['https://www.spacex.com/static/images/share.jpg'] })
    .exactOptional(),
  industry: z
    .string()
    .nullable()
    .meta({ description: 'Industry', examples: ['Apparel'] })
    .exactOptional(),
  interaction_count: z
    .int()
    .nullable()
    .meta({ examples: [1], readOnly: true })
    .exactOptional(),
  last_activity_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  last_name: LastNameSchema.exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['SpaceX'] }),
  number_of_employees: z
    .string()
    .nullable()
    .meta({ description: 'Number of employees', examples: ['500-1000'] })
    .exactOptional(),
  owner_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  ownership: z
    .string()
    .nullable()
    .meta({ description: 'Ownership', examples: ['Public'] })
    .exactOptional(),
  parent_id: z
    .string()
    .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
    .exactOptional(),
  payee_number: z
    .string()
    .nullable()
    .meta({ examples: ['78932EN'] })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  read_only: z
    .boolean()
    .nullable()
    .meta({ examples: [false] })
    .exactOptional(),
  row_type: z
    .object({
      id: z
        .string()
        .meta({ examples: ['12345'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Customer Account'] })
        .exactOptional(),
    })
    .exactOptional(),
  sales_tax_number: z
    .string()
    .nullable()
    .meta({ examples: ['12456EN'] })
    .exactOptional(),
  salutation: z
    .string()
    .nullable()
    .meta({
      description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
      examples: ['Mr'],
    })
    .exactOptional(),
  social_links: z.array(SocialLinkSchema).exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({ examples: ['Open'] })
    .exactOptional(),
  tags: TagsSchema.exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  updated_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  vat_number: z
    .string()
    .nullable()
    .meta({ description: 'VAT number', examples: ['BE0689615164'] })
    .exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type Company = z.infer<typeof CompanySchema>

export const LanguageSchema = z
  .string()
  .nullable()
  .meta({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  })

export type Language = z.infer<typeof LanguageSchema>

export const SalesTaxNumberSchema = z
  .string()
  .nullable()
  .meta({ examples: ['111.222.333'] })

export type SalesTaxNumber = z.infer<typeof SalesTaxNumberSchema>

export const CompanyInfoSchema = z.strictObject({
  addresses: z.array(AddressSchema).exactOptional(),
  automated_sales_tax: z
    .boolean()
    .meta({ description: 'Whether sales tax is calculated automatically for the company' })
    .exactOptional(),
  company_name: CompanyNameSchema.exactOptional(),
  company_start_date: z.iso
    .date()
    .meta({ description: 'Date when company file was created', examples: ['2015-06-05'] })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  default_sales_tax: LinkedTaxRateSchema.exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  fiscal_year_start_month: z
    .enum([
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
    ])
    .meta({ description: 'The start month of fiscal year.', examples: ['January'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  language: LanguageSchema.exactOptional(),
  legal_name: z
    .string()
    .meta({ description: 'The legal name of the company', examples: ['SpaceX Inc.'] })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  sales_tax_enabled: z
    .boolean()
    .meta({ description: 'Whether sales tax is enabled for the company' })
    .exactOptional(),
  sales_tax_number: SalesTaxNumberSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive'])
    .meta({
      description: 'Based on the status some functionality is enabled or disabled.',
      examples: ['active'],
    })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type CompanyInfo = z.infer<typeof CompanyInfoSchema>

export const ContactSchema = z.strictObject({
  active: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  addresses: z.array(AddressSchema).exactOptional(),
  birthday: z
    .string()
    .nullable()
    .meta({ examples: ['2000-08-12'] })
    .exactOptional(),
  company_id: z
    .string()
    .nullable()
    .meta({ examples: ['23456'] })
    .exactOptional(),
  company_name: z
    .string()
    .nullable()
    .meta({ examples: ['23456'] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  current_balance: z
    .number()
    .nullable()
    .meta({ examples: [10.5] })
    .exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  department: z
    .string()
    .nullable()
    .meta({ examples: ['Engineering'] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ examples: ['Internal champion'] })
    .exactOptional(),
  email_domain: z
    .string()
    .nullable()
    .meta({ examples: ['gmail.com'] })
    .exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['+12129876543'] })
    .exactOptional(),
  first_call_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  first_email_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon'] })
    .exactOptional(),
  gender: z
    .enum(['male', 'female', 'unisex'])
    .nullable()
    .meta({ examples: ['female'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  image: z
    .string()
    .nullable()
    .meta({ examples: ['https://unavatar.io/elon-musk'], deprecated: true })
    .exactOptional(),
  language: z
    .string()
    .nullable()
    .meta({
      description: 'language code according to ISO 639-1. For the United States - EN',
      examples: ['EN'],
    })
    .exactOptional(),
  last_activity_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ examples: ['Musk'] })
    .exactOptional(),
  lead_id: z
    .string()
    .nullable()
    .meta({ examples: ['34567'] })
    .exactOptional(),
  lead_source: z
    .string()
    .nullable()
    .meta({ examples: ['Cold Call'] })
    .exactOptional(),
  middle_name: z
    .string()
    .nullable()
    .meta({ examples: ['D.'] })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Elon Musk'] }),
  owner_id: z
    .string()
    .nullable()
    .meta({ examples: ['54321'] })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  photo_url: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the photo of a person.',
      examples: ['https://unavatar.io/elon-musk'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .nullable()
    .meta({ examples: ['Mr.'] })
    .exactOptional(),
  social_links: z.array(SocialLinkSchema).exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({ examples: ['open'] })
    .exactOptional(),
  suffix: z
    .string()
    .nullable()
    .meta({ examples: ['PhD'] })
    .exactOptional(),
  tags: TagsSchema.exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({ examples: ['CEO'] })
    .exactOptional(),
  type: z
    .enum(['customer', 'supplier', 'employee', 'personal'])
    .nullable()
    .meta({ examples: ['personal'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type Contact = z.infer<typeof ContactSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedId = z.infer<typeof UnifiedIdSchema>

export const CreateBillResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['bills'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateBillResponse = z.infer<typeof CreateBillResponseSchema>

export const CreateCreditNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCreditNoteResponse = z.infer<typeof CreateCreditNoteResponseSchema>

export const CreateCustomerResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['customers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCustomerResponse = z.infer<typeof CreateCustomerResponseSchema>

export const CreateInvoiceItemResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateInvoiceItemResponse = z.infer<typeof CreateInvoiceItemResponseSchema>

export const InvoiceResponseSchema = z.object({
  downstream_id: DownstreamIdSchema.exactOptional(),
  id: IdSchema.exactOptional(),
})

export type InvoiceResponse = z.infer<typeof InvoiceResponseSchema>

export const CreateInvoiceResponseSchema = z.object({
  data: InvoiceResponseSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateInvoiceResponse = z.infer<typeof CreateInvoiceResponseSchema>

export const CreateJournalEntryResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['journal-entries'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateJournalEntryResponse = z.infer<typeof CreateJournalEntryResponseSchema>

export const CreateLedgerAccountResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ledger-accounts'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateLedgerAccountResponse = z.infer<typeof CreateLedgerAccountResponseSchema>

export const CreatePaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreatePaymentResponse = z.infer<typeof CreatePaymentResponseSchema>

export const CreateSupplierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateSupplierResponse = z.infer<typeof CreateSupplierResponseSchema>

export const CreateTaxRateResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateTaxRateResponse = z.infer<typeof CreateTaxRateResponseSchema>

export const LinkedCustomerSchema = z
  .object({
    company_name: z
      .string()
      .nullable()
      .meta({
        description: 'The company name of the customer.',
        examples: ['The boring company'],
        readOnly: true,
      })
      .exactOptional(),
    display_id: z
      .string()
      .nullable()
      .meta({
        description: 'The display ID of the customer.',
        examples: ['CUST00101'],
        readOnly: true,
      })
      .exactOptional(),
    display_name: z
      .string()
      .nullable()
      .meta({ description: 'The display name of the customer.', examples: ['Windsurf Shop'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the customer this entity is linked to.',
        examples: ['12345'],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the customer. Deprecated, use display_name instead.',
        examples: ['Windsurf Shop'],
        deprecated: true,
      })
      .exactOptional(),
  })
  .nullable()
  .meta({ description: 'The customer this entity is linked to.' })

export type LinkedCustomer = z.infer<typeof LinkedCustomerSchema>

export const InvoiceLineItemSchema = z.strictObject({
  code: z
    .string()
    .nullable()
    .meta({ description: 'User defined item code', examples: ['120-C'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  department_id: z
    .string()
    .nullable()
    .meta({ description: 'Department id', examples: ['1234'] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'User defined description',
      examples: [
        'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
      ],
    })
    .exactOptional(),
  discount_amount: z
    .number()
    .nullable()
    .meta({
      description: 'Discount amount applied to the line item when supported downstream.',
      examples: [19.99],
    })
    .exactOptional(),
  discount_percentage: z
    .number()
    .nullable()
    .meta({
      description: 'Discount percentage applied to the line item when supported downstream.',
      examples: [0.01],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  item: LinkedInvoiceItemSchema.exactOptional(),
  ledger_account: LinkedLedgerAccountSchema.exactOptional(),
  line_number: z
    .int()
    .nullable()
    .meta({ description: 'Line number in the invoice', examples: [1] })
    .exactOptional(),
  location_id: z
    .string()
    .nullable()
    .meta({ description: 'Location id', examples: ['1234'] })
    .exactOptional(),
  quantity: QuantitySchema.exactOptional(),
  row_id: z
    .string()
    .meta({ description: 'Row ID', examples: ['12345'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  tax_amount: z
    .number()
    .nullable()
    .meta({ description: 'Tax amount', examples: [27500] })
    .exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  total_amount: z
    .number()
    .nullable()
    .meta({ description: 'Total amount of the line item', examples: [27500] })
    .exactOptional(),
  type: z
    .enum(['sales_item', 'discount', 'info', 'sub_total'])
    .nullable()
    .meta({ description: 'Item type', examples: ['sales_item'] })
    .exactOptional(),
  unit_of_measure: UnitOfMeasureSchema.exactOptional(),
  unit_price: UnitPriceSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type InvoiceLineItem = z.infer<typeof InvoiceLineItemSchema>

export const CreditNoteSchema = z.strictObject({
  account: LinkedLedgerAccountSchema.exactOptional(),
  allocations: z
    .array(
      z.object({
        amount: z
          .number()
          .nullable()
          .meta({
            description:
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            examples: [49.99],
          })
          .exactOptional(),
        code: z
          .string()
          .meta({ examples: ['N091'], readOnly: true })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier of entity this payment should be attributed to.',
            examples: ['123456'],
          })
          .exactOptional(),
        type: z
          .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
          .meta({ description: 'Type of entity this payment should be attributed to.' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  balance: z
    .number()
    .nullable()
    .meta({
      description: 'The balance reflecting any payments made against the transaction.',
      examples: [27500],
    })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  currency_rate: CurrencyRateSchema.exactOptional(),
  customer: LinkedCustomerSchema.exactOptional(),
  date_issued: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date credit note issued - YYYY:MM::DDThh:mm:ss.sTZD',
      examples: ['2021-05-01T12:00:00.000Z'],
    })
    .exactOptional(),
  date_paid: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'Date credit note paid - YYYY:MM::DDThh:mm:ss.sTZD',
      examples: ['2021-05-01T12:00:00.000Z'],
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier representing the entity',
      examples: ['123456'],
      readOnly: true,
    }),
  line_items: z.array(InvoiceLineItemSchema).exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Optional note to be associated with the credit note.',
      examples: ['Some notes about this credit note'],
    })
    .exactOptional(),
  number: z
    .string()
    .nullable()
    .meta({ description: 'Credit note number.', examples: ['OIT00546'] })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({
      description: 'Optional reference message ie: Debit remittance detail.',
      examples: ['123456'],
    })
    .exactOptional(),
  remaining_credit: z
    .number()
    .nullable()
    .meta({
      description:
        'Indicates the total credit amount still available to apply towards the payment.',
      examples: [27500],
    })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['draft', 'authorised', 'paid', 'voided', 'deleted'])
    .meta({ description: 'Status of credit notes', examples: ['authorised'] })
    .exactOptional(),
  sub_total: z
    .number()
    .nullable()
    .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
    .exactOptional(),
  tax_code: z
    .string()
    .nullable()
    .meta({
      description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
      examples: ['1234'],
    })
    .exactOptional(),
  tax_inclusive: TaxInclusiveSchema.exactOptional(),
  terms: z
    .string()
    .nullable()
    .meta({
      description: 'Optional terms to be associated with the credit note.',
      examples: ['Some terms about this credit note'],
    })
    .exactOptional(),
  total_amount: z.number().meta({ description: 'Amount of transaction', examples: [49.99] }),
  total_tax: z
    .number()
    .nullable()
    .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
    .exactOptional(),
  type: z
    .enum(['accounts_receivable_credit', 'accounts_payable_credit'])
    .meta({ description: 'Type of payment', examples: ['accounts_receivable_credit'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type CreditNote = z.infer<typeof CreditNoteSchema>

export const CustomersFilterSchema = z
  .strictObject({
    company_name: z
      .string()
      .meta({ description: 'Company Name of customer to search for', examples: ['SpaceX'] })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'Display Name of customer to search for', examples: ['Techno King'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of customer to search for', examples: ['elon@spacex.com'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of customer to search for', examples: ['Elon'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name of customer to search for', examples: ['Musk'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        company_name: 'SpaceX',
        display_name: 'Elon Musk',
        email: 'elon@musk.com',
        first_name: 'Elon',
        last_name: 'Musk',
      },
    ],
  })

export type CustomersFilter = z.infer<typeof CustomersFilterSchema>

export const DeleteBillResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['bills'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteBillResponse = z.infer<typeof DeleteBillResponseSchema>

export const DeleteCreditNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCreditNoteResponse = z.infer<typeof DeleteCreditNoteResponseSchema>

export const DeleteCustomerResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['customers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCustomerResponse = z.infer<typeof DeleteCustomerResponseSchema>

export const DeleteTaxRateResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteTaxRateResponse = z.infer<typeof DeleteTaxRateResponseSchema>

export const DeleteInvoiceItemResponseSchema = DeleteTaxRateResponseSchema

export type DeleteInvoiceItemResponse = z.infer<typeof DeleteInvoiceItemResponseSchema>

export const DeleteInvoiceResponseSchema = z.object({
  data: InvoiceResponseSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteInvoiceResponse = z.infer<typeof DeleteInvoiceResponseSchema>

export const DeleteJournalEntryResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['journal-entries'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteJournalEntryResponse = z.infer<typeof DeleteJournalEntryResponseSchema>

export const DeleteLedgerAccountResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ledger-accounts'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteLedgerAccountResponse = z.infer<typeof DeleteLedgerAccountResponseSchema>

export const DeletePaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeletePaymentResponse = z.infer<typeof DeletePaymentResponseSchema>

export const DeleteSupplierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteSupplierResponse = z.infer<typeof DeleteSupplierResponseSchema>

export const GetBalanceSheetResponseSchema = z.object({
  data: BalanceSheetSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['BalanceSheets'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBalanceSheetResponse = z.infer<typeof GetBalanceSheetResponseSchema>

export const GetBillResponseSchema = z.object({
  data: BillSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['bills'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBillResponse = z.infer<typeof GetBillResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type Meta = z.infer<typeof MetaSchema>

export const GetBillsResponseSchema = z.object({
  data: z.array(BillSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['bills'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetBillsResponse = z.infer<typeof GetBillsResponseSchema>

export const GetCompanyInfoResponseSchema = z.object({
  data: CompanyInfoSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['company-info'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCompanyInfoResponse = z.infer<typeof GetCompanyInfoResponseSchema>

export const GetCreditNoteResponseSchema = z.object({
  data: CreditNoteSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCreditNoteResponse = z.infer<typeof GetCreditNoteResponseSchema>

export const GetCreditNotesResponseSchema = z.object({
  data: z.array(CreditNoteSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCreditNotesResponse = z.infer<typeof GetCreditNotesResponseSchema>

export const GetCustomerResponseSchema = z.object({
  data: AccountingCustomerSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['customers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCustomerResponse = z.infer<typeof GetCustomerResponseSchema>

export const GetCustomersResponseSchema = z.object({
  data: z.array(AccountingCustomerSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['customers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCustomersResponse = z.infer<typeof GetCustomersResponseSchema>

export const InvoiceItemSchema = z.strictObject({
  active: ActiveSchema.exactOptional(),
  asset_account: LinkedLedgerAccountSchema.exactOptional(),
  code: z
    .string()
    .nullable()
    .meta({ description: 'User defined item code', examples: ['120-C'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'A short description of the item',
      examples: [
        'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
      ],
    })
    .exactOptional(),
  expense_account: LinkedLedgerAccountSchema.exactOptional(),
  id: z
    .string()
    .meta({ description: 'The ID of the item.', examples: ['123456'], readOnly: true })
    .exactOptional(),
  income_account: LinkedLedgerAccountSchema.exactOptional(),
  inventory_date: z.iso
    .date()
    .nullable()
    .meta({
      description: 'The date of opening balance if inventory item is tracked - YYYY-MM-DD.',
      examples: ['2020-10-30'],
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Item name', examples: ['Model Y'] })
    .exactOptional(),
  purchase_details: z
    .object({
      tax_inclusive: TaxInclusiveSchema.exactOptional(),
      tax_rate: LinkedTaxRateSchema.exactOptional(),
      unit_of_measure: UnitOfMeasureSchema.exactOptional(),
      unit_price: UnitPriceSchema.exactOptional(),
    })
    .exactOptional(),
  purchased: z
    .boolean()
    .nullable()
    .meta({ description: 'Item is available for purchase transactions', examples: [true] })
    .exactOptional(),
  quantity: QuantitySchema.exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  sales_details: z
    .object({
      tax_inclusive: TaxInclusiveSchema.exactOptional(),
      tax_rate: LinkedTaxRateSchema.exactOptional(),
      unit_of_measure: UnitOfMeasureSchema.exactOptional(),
      unit_price: UnitPriceSchema.exactOptional(),
    })
    .exactOptional(),
  sold: z
    .boolean()
    .nullable()
    .meta({ description: 'Item will be available on sales transactions', examples: [true] })
    .exactOptional(),
  taxable: z
    .boolean()
    .nullable()
    .meta({ description: 'If true, transactions for this item are taxable', examples: [true] })
    .exactOptional(),
  tracked: z
    .boolean()
    .nullable()
    .meta({ description: 'Item is inventoried', examples: [true] })
    .exactOptional(),
  type: z
    .enum(['inventory', 'service', 'other'])
    .nullable()
    .meta({ description: 'Item type', examples: ['inventory'] })
    .exactOptional(),
  unit_price: UnitPriceSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const GetInvoiceItemResponseSchema = z.object({
  data: InvoiceItemSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceItemResponse = z.infer<typeof GetInvoiceItemResponseSchema>

export const GetInvoiceItemsResponseSchema = z.object({
  data: z.array(InvoiceItemSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceItemsResponse = z.infer<typeof GetInvoiceItemsResponseSchema>

export const InvoiceSchema = z.strictObject({
  balance: z
    .number()
    .nullable()
    .meta({ description: 'Balance of invoice due.', examples: [27500] })
    .exactOptional(),
  billing_address: AddressSchema.exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  currency_rate: CurrencyRateSchema.exactOptional(),
  customer: LinkedCustomerSchema.exactOptional(),
  customer_memo: z
    .string()
    .nullable()
    .meta({
      description: 'Customer memo',
      examples: ['Thank you for your business and have a great day!'],
    })
    .exactOptional(),
  deposit: z
    .number()
    .nullable()
    .meta({ description: 'Amount of deposit made to this invoice.', examples: [0] })
    .exactOptional(),
  discount_amount: z
    .number()
    .nullable()
    .meta({ description: 'Discount amount applied to this invoice.', examples: [25] })
    .exactOptional(),
  discount_percentage: z
    .number()
    .nullable()
    .meta({ description: 'Discount percentage applied to this invoice.', examples: [5.5] })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  due_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.',
      examples: ['2020-09-30'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  invoice_date: z.iso
    .date()
    .nullable()
    .meta({ description: 'Date invoice was issued - YYYY-MM-DD.', examples: ['2020-09-30'] })
    .exactOptional(),
  invoice_sent: z
    .boolean()
    .meta({ description: 'Invoice sent to contact/customer.', examples: [true] })
    .exactOptional(),
  line_items: z.array(InvoiceLineItemSchema).exactOptional(),
  number: z
    .string()
    .nullable()
    .meta({ description: 'Invoice number.', examples: ['OIT00546'] })
    .exactOptional(),
  po_number: z
    .string()
    .nullable()
    .meta({
      description:
        'A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.',
      examples: ['90000117'],
    })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({ description: 'Optional invoice reference.', examples: ['123456'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  shipping_address: AddressSchema.exactOptional(),
  source_document_url: z
    .string()
    .nullable()
    .meta({
      description:
        "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
      examples: ['https://www.invoicesolution.com/invoice/123456'],
    })
    .exactOptional(),
  status: z
    .enum([
      'draft',
      'submitted',
      'authorised',
      'partially_paid',
      'paid',
      'void',
      'credit',
      'deleted',
    ])
    .nullable()
    .meta({ description: 'Invoice status', examples: ['draft'] })
    .exactOptional(),
  sub_total: z
    .number()
    .nullable()
    .meta({ description: 'Sub-total amount, normally before tax.', examples: [27500] })
    .exactOptional(),
  tax_code: z
    .string()
    .nullable()
    .meta({
      description: 'Applicable tax id/code override if tax is not supplied on a line item basis.',
      examples: ['1234'],
    })
    .exactOptional(),
  tax_inclusive: TaxInclusiveSchema.exactOptional(),
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'Optional invoice template', examples: ['123456'] })
    .exactOptional(),
  terms: z
    .string()
    .nullable()
    .meta({ description: 'Terms of payment.', examples: ['Net 30 days'] })
    .exactOptional(),
  total: z
    .number()
    .nullable()
    .meta({ description: 'Total amount of invoice, including tax.', examples: [27500] })
    .exactOptional(),
  total_tax: z
    .number()
    .nullable()
    .meta({ description: 'Total tax amount applied to this invoice.', examples: [2500] })
    .exactOptional(),
  type: z
    .enum(['standard', 'credit', 'service', 'product', 'supplier', 'other'])
    .nullable()
    .meta({ description: 'Invoice type', examples: ['service'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Invoice = z.infer<typeof InvoiceSchema>

export const GetInvoiceResponseSchema = z.object({
  data: InvoiceSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoiceResponse = z.infer<typeof GetInvoiceResponseSchema>

export const GetInvoicesResponseSchema = z.object({
  data: z.array(InvoiceSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetInvoicesResponse = z.infer<typeof GetInvoicesResponseSchema>

export const LinkedTrackingCategorySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the tracking category.',
        examples: ['123456'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the tracking category.', examples: ['New York'] })
      .exactOptional(),
  })
  .nullable()

export type LinkedTrackingCategory = z.infer<typeof LinkedTrackingCategorySchema>

export const JournalEntryLineItemSchema = z.strictObject({
  department_id: IdSchema.exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'User defined description',
      examples: [
        'Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.',
      ],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  ledger_account: LinkedLedgerAccountSchema,
  location_id: IdSchema.exactOptional(),
  tax_amount: z
    .number()
    .nullable()
    .meta({ description: 'Tax amount', examples: [27500] })
    .exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  total_amount: z
    .number()
    .nullable()
    .meta({
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      examples: [27500],
    }),
  tracking_category: LinkedTrackingCategorySchema.exactOptional(),
  type: z
    .enum(['debit', 'credit'])
    .meta({
      description:
        'Debit entries are considered positive, and credit entries are considered negative.',
      examples: ['debit'],
    }),
})

export type JournalEntryLineItem = z.infer<typeof JournalEntryLineItemSchema>

export const JournalEntrySchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  currency_rate: CurrencyRateSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  journal_symbol: z
    .string()
    .nullable()
    .meta({
      description: 'Journal symbol of the entry. For example IND for indirect costs',
      examples: ['IND'],
    })
    .exactOptional(),
  line_items: z
    .array(JournalEntryLineItemSchema)
    .min(2)
    .meta({ description: 'Requires a minimum of 2 line items that sum to 0' })
    .exactOptional(),
  memo: z
    .string()
    .nullable()
    .meta({
      description: 'Reference for the journal entry.',
      examples: ['Thank you for your business and have a great day!'],
    })
    .exactOptional(),
  posted_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'This is the date on which the journal entry was added. This can be different from the creation date and can also be backdated.',
      examples: ['2020-09-30T07:43:32.000Z'],
    })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({
      description: 'Journal entry title',
      examples: ['Purchase Invoice-Inventory (USD): 2019/02/01 Batch Summary Entry'],
    })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type JournalEntry = z.infer<typeof JournalEntrySchema>

export const GetJournalEntriesResponseSchema = z.object({
  data: z.array(JournalEntrySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['journal-entries'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetJournalEntriesResponse = z.infer<typeof GetJournalEntriesResponseSchema>

export const GetJournalEntryResponseSchema = z.object({
  data: JournalEntrySchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['journal-entries'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetJournalEntryResponse = z.infer<typeof GetJournalEntryResponseSchema>

export const LedgerAccountSchema = z.looseObject({
  active: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the account is active or not.', examples: [true] })
    .exactOptional(),
  bank_account: BankAccountSchema.exactOptional(),
  categories: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the category.',
            examples: ['Finance Charges Expense'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The categories of the account.', readOnly: true })
    .exactOptional(),
  classification: z
    .enum([
      'asset',
      'equity',
      'expense',
      'liability',
      'revenue',
      'income',
      'other_income',
      'other_expense',
      'costs_of_sales',
    ])
    .nullable()
    .meta({ description: 'The classification of account.', examples: ['asset'] })
    .exactOptional(),
  code: z
    .string()
    .nullable()
    .meta({ description: 'The code assigned to the account.', examples: ['453'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  current_balance: z
    .number()
    .nullable()
    .meta({ description: 'The current balance of the account.', examples: [20000] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the account.', examples: ['Main checking account'] })
    .exactOptional(),
  display_id: z
    .string()
    .meta({
      description: 'The human readable display ID used when displaying the account',
      examples: ['1-12345'],
    })
    .exactOptional(),
  fully_qualified_name: z
    .string()
    .nullable()
    .meta({
      description: 'The fully qualified name of the account.',
      examples: ['Asset.Bank.Checking_Account'],
    })
    .exactOptional(),
  header: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the account is a header or not.', examples: [true] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  last_reconciliation_date: z.iso
    .date()
    .nullable()
    .meta({
      description: 'Reconciliation Date means the last calendar day of each Reconciliation Period.',
      examples: ['2020-09-30'],
    })
    .exactOptional(),
  level: z
    .number()
    .nullable()
    .meta({ examples: [1] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the account.', examples: ['Bank account'] })
    .exactOptional(),
  nominal_code: z
    .string()
    .nullable()
    .meta({
      description: 'The nominal code of the ledger account.',
      examples: ['N091'],
      deprecated: true,
    })
    .exactOptional(),
  opening_balance: z
    .number()
    .nullable()
    .meta({ description: 'The opening balance of the account.', examples: [75000] })
    .exactOptional(),
  parent_account: z
    .object({
      display_id: z
        .string()
        .meta({
          description: 'The human readable display ID used when displaying the parent account',
          examples: ['1-1100'],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'The ID of the parent account.', examples: ['12345'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the parent account.', examples: ['Bank Accounts'] })
        .exactOptional(),
    })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive', 'archived'])
    .nullable()
    .meta({ description: 'The status of the account.', examples: ['active'] })
    .exactOptional(),
  sub_account: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether the account is a sub account or not.', examples: [false] })
    .exactOptional(),
  sub_accounts: z
    .array(
      z.object({
        account_sub_name: z
          .string()
          .meta({
            description: 'The name of the sub account.',
            examples: ['Petty Cash'],
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'The ID of the sub account.', examples: ['12345'], readOnly: true })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The sub accounts of the account.', readOnly: true })
    .exactOptional(),
  sub_type: z
    .string()
    .nullable()
    .meta({ description: 'The sub type of account.', examples: ['CHECKING_ACCOUNT'] })
    .exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  tax_type: z
    .string()
    .nullable()
    .meta({ description: 'The tax type of the account.', examples: ['NONE'] })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'The type of account.', examples: ['bank'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type LedgerAccount = z.infer<typeof LedgerAccountSchema>

export const GetLedgerAccountResponseSchema = z.object({
  data: LedgerAccountSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ledger-accounts'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLedgerAccountResponse = z.infer<typeof GetLedgerAccountResponseSchema>

export const GetLedgerAccountsResponseSchema = z.object({
  data: z.array(LedgerAccountSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ledger-accounts'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLedgerAccountsResponse = z.infer<typeof GetLedgerAccountsResponseSchema>

export const PaymentSchema = z.strictObject({
  account: LinkedLedgerAccountSchema.exactOptional(),
  accounts_receivable_account_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier for the account to allocate payment to.',
      examples: ['123456'],
      deprecated: true,
    })
    .exactOptional(),
  accounts_receivable_account_type: z
    .string()
    .nullable()
    .meta({
      description: 'Type of accounts receivable account.',
      examples: ['Account'],
      deprecated: true,
    })
    .exactOptional(),
  allocations: z
    .array(
      z.object({
        amount: z
          .number()
          .nullable()
          .meta({
            description:
              'Amount of payment that should be attributed to this allocation. If null, the total_amount will be used.',
            examples: [49.99],
          })
          .exactOptional(),
        code: z
          .string()
          .meta({ examples: ['N091'], readOnly: true })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Unique identifier of entity this payment should be attributed to.',
            examples: ['123456'],
          })
          .exactOptional(),
        type: z
          .enum(['invoice', 'order', 'expense', 'credit_memo', 'over_payment', 'pre_payment'])
          .meta({ description: 'Type of entity this payment should be attributed to.' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  currency_rate: CurrencyRateSchema.exactOptional(),
  customer: LinkedCustomerSchema.exactOptional(),
  display_id: z
    .string()
    .nullable()
    .meta({ description: 'Payment id to be displayed.', examples: ['123456'] })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  id: z
    .string()
    .meta({
      description: 'Unique identifier representing the entity',
      examples: ['123456'],
      readOnly: true,
    }),
  note: z
    .string()
    .nullable()
    .meta({
      description: 'Optional note to be associated with the payment.',
      examples: ['Some notes about this payment'],
    })
    .exactOptional(),
  payment_method: z
    .string()
    .nullable()
    .meta({ description: 'Payment method name', examples: ['Credit Card'] })
    .exactOptional(),
  payment_method_id: z
    .string()
    .nullable()
    .meta({ description: 'Unique identifier for the payment method.', examples: ['123456'] })
    .exactOptional(),
  payment_method_reference: z
    .string()
    .nullable()
    .meta({
      description: 'Optional reference message returned by payment method on processing',
      examples: ['123456'],
    })
    .exactOptional(),
  reconciled: z
    .boolean()
    .meta({ description: 'Payment has been reconciled', examples: [true] })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({
      description: 'Optional payment reference message ie: Debit remittance detail.',
      examples: ['123456'],
    })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['authorised', 'paid', 'voided', 'deleted'])
    .meta({ description: 'Status of payment', examples: ['authorised'] })
    .exactOptional(),
  supplier: LinkedSupplierSchema.exactOptional(),
  total_amount: z.number().meta({ description: 'Amount of payment', examples: [49.99] }),
  transaction_date: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date transaction was entered - YYYY:MM::DDThh:mm:ss.sTZD',
      examples: ['2021-05-01T12:00:00.000Z'],
    }),
  type: z
    .enum([
      'accounts_receivable',
      'accounts_payable',
      'accounts_receivable_credit',
      'accounts_payable_credit',
      'accounts_receivable_overpayment',
      'accounts_payable_overpayment',
      'accounts_receivable_prepayment',
      'accounts_payable_prepayment',
    ])
    .meta({ description: 'Type of payment', examples: ['accounts_receivable'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Payment = z.infer<typeof PaymentSchema>

export const GetPaymentResponseSchema = z.object({
  data: PaymentSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPaymentResponse = z.infer<typeof GetPaymentResponseSchema>

export const GetPaymentsResponseSchema = z.object({
  data: z.array(PaymentSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPaymentsResponse = z.infer<typeof GetPaymentsResponseSchema>

export const ProfitAndLossRecordSchema = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({ examples: ['123abc'] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ examples: ['Income'] })
      .exactOptional(),
    type: z.string().meta({ examples: ['Record'] }),
    value: z
      .number()
      .nullable()
      .meta({ examples: [23992.34] })
      .exactOptional(),
  })
  .meta({ examples: [{ type: 'Record' }] })

export type ProfitAndLossRecord = z.infer<typeof ProfitAndLossRecordSchema>

type ProfitAndLossRecordsType =
  | (z.infer<typeof ProfitAndLossSectionSchema> | z.infer<typeof ProfitAndLossRecordSchema>)[]
  | null

export const ProfitAndLossRecordsSchema: z.ZodType<ProfitAndLossRecordsType> = z
  .array(z.union([z.lazy(() => ProfitAndLossSectionSchema), ProfitAndLossRecordSchema]))
  .nullable()

export type ProfitAndLossRecords = z.infer<typeof ProfitAndLossRecordsSchema>

type ProfitAndLossSectionType = {
  id?: string | null
  records?: z.infer<typeof ProfitAndLossRecordsSchema>
  title?: string | null
  total?: number | null
  type: string
}

export const ProfitAndLossSectionSchema: z.ZodType<ProfitAndLossSectionType> = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({ examples: ['123abc'] })
      .exactOptional(),
    records: z.lazy(() => ProfitAndLossRecordsSchema).exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ examples: ['Income'] })
      .exactOptional(),
    total: z
      .number()
      .nullable()
      .meta({ examples: [23992.34] })
      .exactOptional(),
    type: z.string().meta({ examples: ['Section'] }),
  })
  .meta({ examples: [{ total: 200000 }] })

export type ProfitAndLossSection = z.infer<typeof ProfitAndLossSectionSchema>

export const ProfitAndLossSchema = z.strictObject({
  currency: z.string().meta({ examples: ['USD'] }),
  customer_id: z
    .string()
    .meta({ description: 'Customer id', examples: ['123'] })
    .exactOptional(),
  end_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The start date of the report', examples: ['2017-01-01'] })
    .exactOptional(),
  expenses: z
    .object({
      records: ProfitAndLossRecordsSchema,
      total: z
        .number()
        .nullable()
        .meta({ description: 'Total expense', examples: [100000] }),
    })
    .meta({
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
  gross_profit: z
    .object({
      records: ProfitAndLossRecordsSchema,
      total: z
        .number()
        .nullable()
        .meta({ description: 'Total gross profit', examples: [100000] }),
    })
    .nullable()
    .meta({ examples: [{ total: 200000 }] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  income: z
    .object({
      records: ProfitAndLossRecordsSchema,
      total: z
        .number()
        .nullable()
        .meta({ description: 'Total income', examples: [100000] }),
    })
    .meta({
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
  net_income: z
    .object({
      records: ProfitAndLossRecordsSchema,
      total: z
        .number()
        .nullable()
        .meta({ description: 'Total net income', examples: [100000] }),
    })
    .nullable()
    .meta({ examples: [{ total: 200000 }] })
    .exactOptional(),
  net_operating_income: z
    .object({
      records: ProfitAndLossRecordsSchema,
      total: z
        .number()
        .nullable()
        .meta({ description: 'Total net operating income', examples: [100000] }),
    })
    .nullable()
    .meta({ examples: [{ total: 200000 }] })
    .exactOptional(),
  report_name: z
    .string()
    .meta({ description: 'The name of the report', examples: ['ProfitAndLoss'] }),
  start_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .meta({ description: 'The start date of the report', examples: ['2017-01-01'] })
    .exactOptional(),
})

export type ProfitAndLoss = z.infer<typeof ProfitAndLossSchema>

export const GetProfitAndLossResponseSchema = z.object({
  data: ProfitAndLossSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ProfitAndLosses'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetProfitAndLossResponse = z.infer<typeof GetProfitAndLossResponseSchema>

export const SupplierSchema = z.strictObject({
  account: LinkedLedgerAccountSchema.exactOptional(),
  addresses: z.array(AddressSchema).exactOptional(),
  bank_accounts: z.array(BankAccountSchema).exactOptional(),
  company_name: CompanyNameSchema.exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  display_id: z
    .string()
    .nullable()
    .meta({ description: 'Display ID', examples: ['EMP00101'] })
    .exactOptional(),
  display_name: z
    .string()
    .nullable()
    .meta({ description: 'Display name', examples: ['Windsurf Shop'] })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  first_name: FirstNameSchema.exactOptional(),
  id: IdSchema,
  individual: z
    .boolean()
    .nullable()
    .meta({ description: 'Is this an individual or business supplier', examples: [true] })
    .exactOptional(),
  last_name: LastNameSchema.exactOptional(),
  middle_name: MiddleNameSchema.exactOptional(),
  notes: z
    .string()
    .nullable()
    .meta({
      description: 'Some notes about this supplier',
      examples: ['Some notes about this supplier'],
    })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive', 'archived', 'gdpr-erasure-request', 'unknown'])
    .nullable()
    .meta({ description: 'Supplier status', examples: ['active'] })
    .exactOptional(),
  suffix: SuffixSchema.exactOptional(),
  tax_number: TaxNumberSchema.exactOptional(),
  tax_rate: LinkedTaxRateSchema.exactOptional(),
  title: TitleSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type Supplier = z.infer<typeof SupplierSchema>

export const GetSupplierResponseSchema = z.object({
  data: SupplierSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSupplierResponse = z.infer<typeof GetSupplierResponseSchema>

export const GetSuppliersResponseSchema = z.object({
  data: z.array(SupplierSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSuppliersResponse = z.infer<typeof GetSuppliersResponseSchema>

export const TaxRateSchema = z.strictObject({
  code: z
    .string()
    .nullable()
    .meta({ description: 'Tax code assigned to identify this tax rate.', examples: ['ABN'] })
    .exactOptional(),
  components: z
    .array(
      z.object({
        compound: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        id: z
          .string()
          .nullable()
          .meta({ examples: ['10'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['GST'] })
          .exactOptional(),
        rate: z
          .number()
          .nullable()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .nullable()
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Description of tax rate', examples: ['Reduced rate GST Purchases'] })
    .exactOptional(),
  effective_tax_rate: z
    .number()
    .nullable()
    .meta({ description: 'Effective tax rate', examples: [10] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ description: 'ID assigned to identify this tax rate.', examples: ['1234'] })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({
      description: 'Name assigned to identify this tax rate.',
      examples: ['GST on Purchases'],
    })
    .exactOptional(),
  original_tax_rate_id: z
    .string()
    .nullable()
    .meta({
      description:
        'ID of the original tax rate from which the new tax rate is derived. Helps to understand the relationship between corresponding tax rate entities.',
      examples: ['12345'],
    })
    .exactOptional(),
  report_tax_type: z
    .string()
    .nullable()
    .meta({
      description: 'Report Tax type to aggregate tax collected or paid for reporting purposes',
      examples: ['NONE'],
    })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  status: z
    .enum(['active', 'inactive', 'archived'])
    .nullable()
    .meta({ description: 'Tax rate status', examples: ['active'] })
    .exactOptional(),
  tax_payable_account_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier for the account for tax collected.',
      examples: ['123456'],
    })
    .exactOptional(),
  tax_remitted_account_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier for the account for tax remitted.',
      examples: ['123456'],
    })
    .exactOptional(),
  total_tax_rate: z
    .number()
    .nullable()
    .meta({ description: 'Not compounded sum of the components of a tax rate', examples: [10] })
    .exactOptional(),
  type: z
    .string()
    .nullable()
    .meta({
      description: 'Tax type used to indicate the source of tax collected or paid',
      examples: ['NONE'],
    })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type TaxRate = z.infer<typeof TaxRateSchema>

export const GetTaxRateResponseSchema = z.object({
  data: TaxRateSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTaxRateResponse = z.infer<typeof GetTaxRateResponseSchema>

export const GetTaxRatesResponseSchema = z.object({
  data: z.array(TaxRateSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTaxRatesResponse = z.infer<typeof GetTaxRatesResponseSchema>

export const InvoiceItemAssetAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemAssetAccount = z.infer<typeof InvoiceItemAssetAccountSchema>

export const InvoiceItemExpenseAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemExpenseAccount = z.infer<typeof InvoiceItemExpenseAccountSchema>

export const InvoiceItemIncomeAccountSchema = LinkedLedgerAccountSchema

export type InvoiceItemIncomeAccount = z.infer<typeof InvoiceItemIncomeAccountSchema>

export const InvoiceItemsFilterSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of Invoice Items to search for', examples: ['Widgets Large'] })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'Widgets Large' }] })

export type InvoiceItemsFilter = z.infer<typeof InvoiceItemsFilterSchema>

export const InvoicesSortSchema = z
  .strictObject({
    by: z
      .literal('updated_at')
      .meta({ description: 'The field on which to sort the Invoices', examples: ['updated_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'updated_at', direction: 'desc' }] })

export type InvoicesSort = z.infer<typeof InvoicesSortSchema>

export const LedgerAccountsSchema = z.array(LedgerAccountSchema)

export type LedgerAccounts = z.infer<typeof LedgerAccountsSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = z.looseObject({
  example_downstream_property: z
    .string()
    .meta({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    })
    .exactOptional(),
})

export type PassThroughQuery = z.infer<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const ProfitAndLossFilterSchema = z
  .strictObject({
    customer_id: z
      .string()
      .meta({ description: 'Filter by customer id', examples: ['123abc'] })
      .exactOptional(),
    end_date: z
      .string()
      .meta({
        description: 'Filter by end date. If end date is given, start date is required.',
        examples: ['2021-12-31'],
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({
        description: 'Filter by start date. If start date is given, end date is required.',
        examples: ['2021-01-01'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ customer_id: '123abc', end_date: '2021-12-31', start_date: '2021-01-01' }] })

export type ProfitAndLossFilter = z.infer<typeof ProfitAndLossFilterSchema>

export const SuppliersFilterSchema = z
  .strictObject({
    company_name: z
      .string()
      .meta({ description: 'Company Name of supplier to search for', examples: ['SpaceX'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of supplier to search for', examples: ['elon@spacex.com'] })
      .exactOptional(),
  })
  .meta({ examples: [{ company_name: 'SpaceX', email: 'elon@musk.com' }] })

export type SuppliersFilter = z.infer<typeof SuppliersFilterSchema>

export const TaxRatesFilterSchema = z
  .strictObject({
    assets: z
      .boolean()
      .meta({
        description: 'Boolean to describe if tax rate can be used for asset accounts',
        examples: [true],
      })
      .exactOptional(),
    equity: z
      .boolean()
      .meta({
        description: 'Boolean to describe if tax rate can be used for equity accounts',
        examples: [true],
      })
      .exactOptional(),
    expenses: z
      .boolean()
      .meta({
        description: 'Boolean to describe if tax rate can be used for expense accounts',
        examples: [true],
      })
      .exactOptional(),
    liabilities: z
      .boolean()
      .meta({
        description: 'Boolean to describe if tax rate can be used for liability accounts',
        examples: [true],
      })
      .exactOptional(),
    revenue: z
      .boolean()
      .meta({
        description: 'Boolean to describe if tax rate can be used for revenue accounts',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    examples: [{ assets: true, equity: true, expenses: true, liabilities: true, revenue: true }],
  })

export type TaxRatesFilter = z.infer<typeof TaxRatesFilterSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateBillResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['bills'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateBillResponse = z.infer<typeof UpdateBillResponseSchema>

export const UpdateCreditNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['credit-notes'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCreditNoteResponse = z.infer<typeof UpdateCreditNoteResponseSchema>

export const UpdateCustomerResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['customers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCustomerResponse = z.infer<typeof UpdateCustomerResponseSchema>

export const UpdateInvoiceItemsResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['invoice-items'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateInvoiceItemsResponse = z.infer<typeof UpdateInvoiceItemsResponseSchema>

export const UpdateInvoiceResponseSchema = z.object({
  data: InvoiceResponseSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['invoices'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateInvoiceResponse = z.infer<typeof UpdateInvoiceResponseSchema>

export const UpdateJournalEntryResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['journal-entries'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['quickbooks'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateJournalEntryResponse = z.infer<typeof UpdateJournalEntryResponseSchema>

export const UpdateLedgerAccountResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['ledger-accounts'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateLedgerAccountResponse = z.infer<typeof UpdateLedgerAccountResponseSchema>

export const UpdatePaymentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['payments'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdatePaymentResponse = z.infer<typeof UpdatePaymentResponseSchema>

export const UpdateSupplierResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['suppliers'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateSupplierResponse = z.infer<typeof UpdateSupplierResponseSchema>

export const UpdateTaxRateResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['tax-rates'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['xero'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateTaxRateResponse = z.infer<typeof UpdateTaxRateResponseSchema>

export const ApplicationIdParamsSchema = z.string()
export const BalanceSheetFilterParamsSchema = BalanceSheetFilterSchema
export const BillsSortParamsSchema = BillsSortSchema
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const CustomersFilterParamsSchema = CustomersFilterSchema
export const FieldsParamsSchema = z.string().nullable()
export const IdParamsSchema = z.string()
export const InvoiceItemsFilterParamsSchema = InvoiceItemsFilterSchema
export const InvoicesSortParamsSchema = InvoicesSortSchema
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const PassThroughParamsSchema = PassThroughQuerySchema
export const ProfitAndLossFilterParamsSchema = ProfitAndLossFilterSchema
export const RawParamsSchema = z.stringbool().default(false)
export const ServiceIdParamsSchema = z.string()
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
  query: z.object({
    pass_through: PassThroughQuerySchema.exactOptional(),
    filter: BalanceSheetFilterSchema.exactOptional(),
    raw: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetBalanceSheetResponseSchema,
})

export const getAccountingBillsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: BillsSortSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetBillsResponseSchema,
})

export const postAccountingBillsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: BillSchema,
  response: CreateBillResponseSchema,
})

export const getAccountingBillsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetBillResponseSchema,
})

export const deleteAccountingBillsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteBillResponseSchema,
})

export const patchAccountingBillsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: BillSchema,
  response: UpdateBillResponseSchema,
})

export const getAccountingCompanyInfoHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCompanyInfoResponseSchema,
})

export const getAccountingCreditNotesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCreditNotesResponseSchema,
})

export const postAccountingCreditNotesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CreditNoteSchema,
  response: CreateCreditNoteResponseSchema,
})

export const getAccountingCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCreditNoteResponseSchema,
})

export const deleteAccountingCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteCreditNoteResponseSchema,
})

export const patchAccountingCreditNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CreditNoteSchema,
  response: UpdateCreditNoteResponseSchema,
})

export const getAccountingCustomersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: CustomersFilterSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCustomersResponseSchema,
})

export const postAccountingCustomersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: AccountingCustomerSchema,
  response: CreateCustomerResponseSchema,
})

export const getAccountingCustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCustomerResponseSchema,
})

export const deleteAccountingCustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteCustomerResponseSchema,
})

export const patchAccountingCustomersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: AccountingCustomerSchema,
  response: UpdateCustomerResponseSchema,
})

export const getAccountingInvoiceItemsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: InvoiceItemsFilterSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetInvoiceItemsResponseSchema,
})

export const postAccountingInvoiceItemsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: InvoiceItemSchema,
  response: CreateInvoiceItemResponseSchema,
})

export const getAccountingInvoiceItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetInvoiceItemResponseSchema,
})

export const deleteAccountingInvoiceItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteTaxRateResponseSchema,
})

export const patchAccountingInvoiceItemsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: InvoiceItemSchema,
  response: UpdateInvoiceItemsResponseSchema,
})

export const getAccountingInvoicesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: InvoicesSortSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetInvoicesResponseSchema,
})

export const postAccountingInvoicesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: InvoiceSchema,
  response: CreateInvoiceResponseSchema,
})

export const getAccountingInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetInvoiceResponseSchema,
})

export const deleteAccountingInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteInvoiceResponseSchema,
})

export const patchAccountingInvoicesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: InvoiceSchema,
  response: UpdateInvoiceResponseSchema,
})

export const getAccountingJournalEntriesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetJournalEntriesResponseSchema,
})

export const postAccountingJournalEntriesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: JournalEntrySchema,
  response: CreateJournalEntryResponseSchema,
})

export const getAccountingJournalEntriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetJournalEntryResponseSchema,
})

export const deleteAccountingJournalEntriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteJournalEntryResponseSchema,
})

export const patchAccountingJournalEntriesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: JournalEntrySchema,
  response: UpdateJournalEntryResponseSchema,
})

export const getAccountingLedgerAccountsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetLedgerAccountsResponseSchema,
})

export const postAccountingLedgerAccountsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LedgerAccountSchema,
  response: CreateLedgerAccountResponseSchema,
})

export const getAccountingLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetLedgerAccountResponseSchema,
})

export const deleteAccountingLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteLedgerAccountResponseSchema,
})

export const patchAccountingLedgerAccountsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LedgerAccountSchema,
  response: UpdateLedgerAccountResponseSchema,
})

export const getAccountingPaymentsHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPaymentsResponseSchema,
})

export const postAccountingPaymentsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PaymentSchema,
  response: CreatePaymentResponseSchema,
})

export const getAccountingPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPaymentResponseSchema,
})

export const deleteAccountingPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeletePaymentResponseSchema,
})

export const patchAccountingPaymentsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PaymentSchema,
  response: UpdatePaymentResponseSchema,
})

export const getAccountingProfitAndLossHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    filter: ProfitAndLossFilterSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetProfitAndLossResponseSchema,
})

export const getAccountingSuppliersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: SuppliersFilterSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetSuppliersResponseSchema,
})

export const postAccountingSuppliersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: SupplierSchema,
  response: CreateSupplierResponseSchema,
})

export const getAccountingSuppliersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetSupplierResponseSchema,
})

export const deleteAccountingSuppliersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteSupplierResponseSchema,
})

export const patchAccountingSuppliersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: SupplierSchema,
  response: UpdateSupplierResponseSchema,
})

export const getAccountingTaxRatesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: z
      .strictObject({
        assets: z
          .stringbool()
          .meta({
            description: 'Boolean to describe if tax rate can be used for asset accounts',
            examples: [true],
          })
          .exactOptional(),
        equity: z
          .stringbool()
          .meta({
            description: 'Boolean to describe if tax rate can be used for equity accounts',
            examples: [true],
          })
          .exactOptional(),
        expenses: z
          .stringbool()
          .meta({
            description: 'Boolean to describe if tax rate can be used for expense accounts',
            examples: [true],
          })
          .exactOptional(),
        liabilities: z
          .stringbool()
          .meta({
            description: 'Boolean to describe if tax rate can be used for liability accounts',
            examples: [true],
          })
          .exactOptional(),
        revenue: z
          .stringbool()
          .meta({
            description: 'Boolean to describe if tax rate can be used for revenue accounts',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        examples: [
          { assets: true, equity: true, expenses: true, liabilities: true, revenue: true },
        ],
      })
      .exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetTaxRatesResponseSchema,
})

export const postAccountingTaxRatesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TaxRateSchema,
  response: CreateTaxRateResponseSchema,
})

export const getAccountingTaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetTaxRateResponseSchema,
})

export const deleteAccountingTaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteTaxRateResponseSchema,
})

export const patchAccountingTaxRatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: TaxRateSchema,
  response: UpdateTaxRateResponseSchema,
})
