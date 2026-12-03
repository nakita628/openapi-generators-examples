import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivitiesFilterSchema = z
  .strictObject({
    updated_since: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-09-30T07:43:32.000Z'] })
      .exactOptional(),
  })
  .meta({ examples: [{ updated_since: '2020-09-30T07:43:32.000Z' }] })

export type ActivitiesFilter = z.infer<typeof ActivitiesFilterSchema>

export const ActivityAttendeeSchema = z.strictObject({
  contact_id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  email_address: z
    .string()
    .nullable()
    .meta({ examples: ['elon@musk.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  is_organizer: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ examples: ['Musk'] })
    .exactOptional(),
  middle_name: z
    .string()
    .nullable()
    .meta({ examples: ['D.'] })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Elon Musk'] })
    .exactOptional(),
  prefix: z
    .string()
    .nullable()
    .meta({ examples: ['Mr.'] })
    .exactOptional(),
  status: z
    .enum(['accepted', 'tentative', 'declined'])
    .nullable()
    .meta({ examples: ['accepted'] })
    .exactOptional(),
  suffix: z
    .string()
    .nullable()
    .meta({ examples: ['PhD'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
})

export type ActivityAttendee = z.infer<typeof ActivityAttendeeSchema>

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

export const ActivitySchema = z.strictObject({
  account_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  activity_date: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01'] })
    .exactOptional(),
  activity_datetime: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
    .exactOptional(),
  all_day_event: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  asset_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  attendees: z.array(ActivityAttendeeSchema).exactOptional(),
  campaign_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  case_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  child: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  company_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  contact_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  contract_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  created_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  custom_object_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ examples: ['More info about the meeting'] })
    .exactOptional(),
  done: z
    .boolean()
    .meta({ description: 'Whether the Activity is done or not', examples: [false] })
    .exactOptional(),
  downstream_id: z
    .string()
    .nullable()
    .meta({
      description: 'The third-party API ID of original entity',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  duration_minutes: z
    .int()
    .nullable()
    .meta({ examples: [30], readOnly: true })
    .exactOptional(),
  duration_seconds: z
    .int()
    .min(0)
    .nullable()
    .meta({ examples: [1800] })
    .exactOptional(),
  end_date: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01'] })
    .exactOptional(),
  end_datetime: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01T12:30:00.000Z'] })
    .exactOptional(),
  event_sub_type: z
    .string()
    .nullable()
    .meta({ examples: ['debrief'] })
    .exactOptional(),
  group_event: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  group_event_type: z
    .string()
    .nullable()
    .meta({ examples: ['Proposed'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  lead_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  location: z
    .string()
    .nullable()
    .meta({ examples: ['Space'] })
    .exactOptional(),
  location_address: AddressSchema.exactOptional(),
  note: z
    .string()
    .nullable()
    .meta({ examples: ['An internal note about the meeting'] })
    .exactOptional(),
  opportunity_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  owner_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  private: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  product_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  recurrent: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  reminder_datetime: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01T17:00:00.000Z'] })
    .exactOptional(),
  reminder_set: z
    .boolean()
    .nullable()
    .meta({ examples: [false] })
    .exactOptional(),
  show_as: z
    .enum(['free', 'busy'])
    .meta({ examples: ['busy'] })
    .exactOptional(),
  solution_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  start_datetime: z
    .string()
    .nullable()
    .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
    .exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({ examples: ['Meeting'] })
    .exactOptional(),
  type: z
    .enum([
      'call',
      'meeting',
      'email',
      'note',
      'task',
      'deadline',
      'send-letter',
      'send-quote',
      'other',
    ])
    .meta({ examples: ['meeting'] }),
  updated_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  updated_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  user_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  video_conference_id: z
    .string()
    .meta({ examples: ['zoom:88120759396'] })
    .exactOptional(),
  video_conference_url: z
    .string()
    .meta({ examples: ['https://us02web.zoom.us/j/88120759396'] })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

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

export const CompaniesFilterSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of the company to filter on', examples: ['SpaceX'] })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'SpaceX' }] })

export type CompaniesFilter = z.infer<typeof CompaniesFilterSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const CompaniesSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at', 'name'])
      .meta({ description: 'The field on which to sort the Companies', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type CompaniesSort = z.infer<typeof CompaniesSortSchema>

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

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })

export type LastName = z.infer<typeof LastNameSchema>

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

export const ContactsFilterSchema = z
  .strictObject({
    company_id: z
      .string()
      .meta({
        description: 'Unique identifier for the associated company of the contact to filter on',
        examples: ['12345'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of the contact to filter on', examples: ['elon@tesla.com'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the contact to filter on', examples: ['Elon'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name of the contact to filter on', examples: ['Musk'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the contact to filter on', examples: ['Elon Musk'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      { company_id: '12345', email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' },
    ],
  })

export type ContactsFilter = z.infer<typeof ContactsFilterSchema>

export const ContactsSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email'])
      .meta({ description: 'The field on which to sort the Contacts', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type ContactsSort = z.infer<typeof ContactsSortSchema>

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

export const CreateActivityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['activities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateActivityResponse = z.infer<typeof CreateActivityResponseSchema>

export const CreateCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCompanyResponse = z.infer<typeof CreateCompanyResponseSchema>

export const CreateContactResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['contacts'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateContactResponse = z.infer<typeof CreateContactResponseSchema>

export const CreateLeadResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateLeadResponse = z.infer<typeof CreateLeadResponseSchema>

export const CreateNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['notes'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateNoteResponse = z.infer<typeof CreateNoteResponseSchema>

export const CreateOpportunityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['opportunities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateOpportunityResponse = z.infer<typeof CreateOpportunityResponseSchema>

export const CreatePipelineResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['pipelines'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreatePipelineResponse = z.infer<typeof CreatePipelineResponseSchema>

export const CreateUserResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['users'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const CrmEventTypeSchema = z
  .enum([
    '*',
    'crm.activity.created',
    'crm.activity.updated',
    'crm.activity.deleted',
    'crm.company.created',
    'crm.company.updated',
    'crm.company.deleted',
    'crm.contact.created',
    'crm.contact.updated',
    'crm.contact.deleted',
    'crm.lead.created',
    'crm.lead.updated',
    'crm.lead.deleted',
    'crm.note.created',
    'crm.note.updated',
    'crm.note.deleted',
    'crm.opportunity.created',
    'crm.opportunity.updated',
    'crm.opportunity.deleted',
  ])
  .meta({ examples: ['crm.company.created'] })

export type CrmEventType = z.infer<typeof CrmEventTypeSchema>

export const CrmWebhookEventSchema = z.intersection(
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
  z.object({ event_type: CrmEventTypeSchema.exactOptional() }),
)

export type CrmWebhookEvent = z.infer<typeof CrmWebhookEventSchema>

export const DeleteActivityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['activities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteActivityResponse = z.infer<typeof DeleteActivityResponseSchema>

export const DeleteCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCompanyResponse = z.infer<typeof DeleteCompanyResponseSchema>

export const DeleteContactResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['contacts'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteContactResponse = z.infer<typeof DeleteContactResponseSchema>

export const DeleteLeadResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteLeadResponse = z.infer<typeof DeleteLeadResponseSchema>

export const DeleteNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['notes'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteNoteResponse = z.infer<typeof DeleteNoteResponseSchema>

export const DeleteOpportunityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteOpportunityResponse = z.infer<typeof DeleteOpportunityResponseSchema>

export const DeletePipelineResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeletePipelineResponse = z.infer<typeof DeletePipelineResponseSchema>

export const DeleteUserResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['users'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteUserResponse = z.infer<typeof DeleteUserResponseSchema>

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

export const GetActivitiesResponseSchema = z.object({
  data: z.array(ActivitySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['activities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetActivitiesResponse = z.infer<typeof GetActivitiesResponseSchema>

export const GetActivityResponseSchema = z.object({
  data: ActivitySchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['activities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetActivityResponse = z.infer<typeof GetActivityResponseSchema>

export const GetCompaniesResponseSchema = z.object({
  data: z.array(CompanySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCompaniesResponse = z.infer<typeof GetCompaniesResponseSchema>

export const GetCompanyResponseSchema = z.object({
  data: CompanySchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCompanyResponse = z.infer<typeof GetCompanyResponseSchema>

export const GetContactResponseSchema = z.object({
  data: ContactSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetContactResponse = z.infer<typeof GetContactResponseSchema>

export const GetContactsResponseSchema = z.object({
  data: z.array(ContactSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['contacts'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetContactsResponse = z.infer<typeof GetContactsResponseSchema>

export const LeadSchema = z.strictObject({
  addresses: z.array(AddressSchema).exactOptional(),
  company_id: z
    .string()
    .nullable()
    .meta({ examples: ['2'] })
    .exactOptional(),
  company_name: z
    .string()
    .nullable()
    .meta({ examples: ['Spacex'] }),
  contact_id: z
    .string()
    .nullable()
    .meta({ examples: ['2'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ examples: ['A thinker'] })
    .exactOptional(),
  emails: z.array(EmailSchema).exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['+12129876543'] })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  language: z
    .string()
    .nullable()
    .meta({
      description: 'language code according to ISO 639-1. For the United States - EN',
      examples: ['EN'],
    })
    .exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ examples: ['Musk'] })
    .exactOptional(),
  lead_source: z
    .string()
    .nullable()
    .meta({ examples: ['Cold Call'] })
    .exactOptional(),
  monetary_amount: z
    .number()
    .nullable()
    .meta({ examples: [75000] })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Elon Musk'] }),
  owner_id: z
    .string()
    .meta({ examples: ['54321'] })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  prefix: z
    .string()
    .nullable()
    .meta({ examples: ['Sir'] })
    .exactOptional(),
  social_links: z.array(SocialLinkSchema).exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({ examples: ['New'] })
    .exactOptional(),
  tags: TagsSchema.exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({ examples: ['CEO'] })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  websites: z.array(WebsiteSchema).exactOptional(),
})

export type Lead = z.infer<typeof LeadSchema>

export const GetLeadResponseSchema = z.object({
  data: LeadSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLeadResponse = z.infer<typeof GetLeadResponseSchema>

export const GetLeadsResponseSchema = z.object({
  data: z.array(LeadSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetLeadsResponse = z.infer<typeof GetLeadsResponseSchema>

export const NoteSchema = z.strictObject({
  active: z
    .boolean()
    .nullable()
    .meta({ examples: [true] })
    .exactOptional(),
  company_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  contact_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  content: z
    .string()
    .meta({ examples: ['Office hours are 9AM-6PM'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  created_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  lead_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  opportunity_id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  owner_id: z
    .string()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ examples: ['Meeting Notes'] })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
    .exactOptional(),
  updated_by: z
    .string()
    .nullable()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
})

export type Note = z.infer<typeof NoteSchema>

export const GetNoteResponseSchema = z.object({
  data: NoteSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['notes'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetNoteResponse = z.infer<typeof GetNoteResponseSchema>

export const GetNotesResponseSchema = z.object({
  data: z.array(NoteSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['notes'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetNotesResponse = z.infer<typeof GetNotesResponseSchema>

export const OpportunitySchema = z.strictObject({
  close_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
      examples: ['2020-10-30'],
    })
    .exactOptional(),
  company_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the company associated with the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  company_name: z
    .string()
    .nullable()
    .meta({
      description: 'The name of the company associated with the opportunity.',
      examples: ['Copper'],
    })
    .exactOptional(),
  contact_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the contact associated with the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  contact_ids: z
    .array(z.string().meta({ examples: ['12345'] }))
    .meta({
      description:
        'An array of unique identifiers of all contacts associated with the opportunity.',
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time when the opportunity was created.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  created_by: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the user who created the opportunity.',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.array(CustomFieldSchema).exactOptional(),
  date_last_contacted: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the opportunity was last contacted.',
      examples: ['2020-09-30T00:00:00.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  date_lead_created: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the lead associated with the opportunity was created.',
      examples: ['2020-09-30T00:00:00.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  date_stage_changed: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the stage of the opportunity was last changed.',
      examples: ['2020-09-30T00:00:00.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  deleted: z
    .boolean()
    .meta({
      description: 'Indicates whether the opportunity has been deleted.',
      examples: [false],
      readOnly: true,
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'A description of the opportunity.',
      examples: [
        'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
      ],
    })
    .exactOptional(),
  expected_revenue: z
    .number()
    .nullable()
    .meta({
      description: 'The expected revenue from the opportunity',
      examples: [75000],
      readOnly: true,
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description: 'A unique identifier for the opportunity.',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  interaction_count: z
    .number()
    .nullable()
    .meta({
      description: 'The number of interactions with the opportunity.',
      examples: [0],
      readOnly: true,
    })
    .exactOptional(),
  last_activity_at: z
    .string()
    .nullable()
    .meta({
      description: 'The date and time of the last activity associated with the opportunity.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  lead_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the lead associated with the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  lead_source: z
    .string()
    .nullable()
    .meta({
      description: 'The source of the lead associated with the opportunity.',
      examples: ['Website'],
    })
    .exactOptional(),
  loss_reason: z
    .string()
    .nullable()
    .meta({ description: 'The reason why the opportunity was lost.', examples: ['No budget'] })
    .exactOptional(),
  loss_reason_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the reason why the opportunity was lost.',
      examples: ['12345'],
    })
    .exactOptional(),
  monetary_amount: z
    .number()
    .nullable()
    .meta({ description: 'The monetary value associated with the opportunity', examples: [75000] })
    .exactOptional(),
  owner_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the user who owns the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  pipeline_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the pipeline associated with the opportunity',
      examples: ['12345'],
    })
    .exactOptional(),
  pipeline_stage_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The unique identifier of the stage in the pipeline associated with the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  primary_contact_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the primary contact associated with the opportunity.',
      examples: ['12345'],
    }),
  priority: z
    .string()
    .nullable()
    .meta({ description: 'The priority level of the opportunity.', examples: ['None'] })
    .exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the source of the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  stage_last_changed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the stage of the opportunity was last changed.',
      examples: ['2020-09-30T07:43:32.000Z'],
    })
    .exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({ description: 'The current status of the opportunity.', examples: ['Open'] })
    .exactOptional(),
  status_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the current status of the opportunity.',
      examples: ['12345'],
    })
    .exactOptional(),
  tags: TagsSchema.exactOptional(),
  title: z
    .string()
    .min(1)
    .meta({ description: 'The title or name of the opportunity.', examples: ['New Rocket'] }),
  type: z
    .string()
    .nullable()
    .meta({ description: 'The type of the opportunity', examples: ['Existing Customer - Upgrade'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time when the opportunity was last updated.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  updated_by: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the user who last updated the opportunity.',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  win_probability: z
    .number()
    .nullable()
    .meta({
      description: 'The probability of winning the opportunity, expressed as a percentage.',
      examples: [40],
    })
    .exactOptional(),
  won_reason: z
    .string()
    .nullable()
    .meta({ description: 'The reason why the opportunity was won.', examples: ['Best pitch'] })
    .exactOptional(),
  won_reason_id: z
    .string()
    .nullable()
    .meta({
      description: 'The unique identifier of the reason why the opportunity was won.',
      examples: ['12345'],
    })
    .exactOptional(),
})

export type Opportunity = z.infer<typeof OpportunitySchema>

export const GetOpportunitiesResponseSchema = z.object({
  data: z.array(OpportunitySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['opportunities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOpportunitiesResponse = z.infer<typeof GetOpportunitiesResponseSchema>

export const GetOpportunityResponseSchema = z.object({
  data: OpportunitySchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['opportunities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetOpportunityResponse = z.infer<typeof GetOpportunityResponseSchema>

export const PipelineSchema = z.strictObject({
  active: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ examples: [false] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time when the object was created.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  currency: CurrencySchema.exactOptional(),
  display_order: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['default'] })
    .exactOptional(),
  name: z
    .string()
    .min(1)
    .meta({ examples: ['Sales Pipeline'] }),
  stages: z
    .array(
      z.strictObject({
        display_order: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['contractsent'], readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Contract Sent'] })
          .exactOptional(),
        value: z
          .string()
          .meta({ examples: ['CONTRACT_SENT'] })
          .exactOptional(),
        win_probability: z
          .int()
          .meta({
            description:
              'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
            examples: [50],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the object was last updated.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  win_probability_enabled: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type Pipeline = z.infer<typeof PipelineSchema>

export const GetPipelineResponseSchema = z.object({
  data: PipelineSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['pipelines'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPipelineResponse = z.infer<typeof GetPipelineResponseSchema>

export const GetPipelinesResponseSchema = z.object({
  data: z.array(PipelineSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['pipelines'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetPipelinesResponse = z.infer<typeof GetPipelinesResponseSchema>

export const UserSchema = z.object({
  addresses: z.array(AddressSchema).exactOptional(),
  company_name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the company.', examples: ['SpaceX'] })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  department: z
    .string()
    .nullable()
    .meta({
      description:
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      examples: ['R&D'],
      deprecated: true,
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'A description of the object.', examples: ['A description'] })
    .exactOptional(),
  division: z
    .string()
    .nullable()
    .meta({
      description:
        'The division the person is currently in. Usually a collection of departments or teams or regions.',
      examples: ['Europe'],
    })
    .exactOptional(),
  emails: z.array(EmailSchema),
  employee_number: z
    .string()
    .nullable()
    .meta({
      description:
        'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
      examples: ['123456-AB'],
    })
    .exactOptional(),
  first_name: FirstNameSchema.exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  image: z
    .string()
    .nullable()
    .meta({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] })
    .exactOptional(),
  language: z
    .string()
    .nullable()
    .meta({
      description: 'language code according to ISO 639-1. For the United States - EN',
      examples: ['EN'],
    })
    .exactOptional(),
  last_name: LastNameSchema.exactOptional(),
  parent_id: z
    .string()
    .nullable()
    .meta({ examples: ['54321'] })
    .exactOptional(),
  password: z
    .string()
    .meta({ examples: ['supersecretpassword'], writeOnly: true })
    .exactOptional(),
  phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({ examples: ['active'] })
    .exactOptional(),
  title: z
    .string()
    .nullable()
    .meta({ description: 'The job title of the person.', examples: ['CEO'] })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
    .exactOptional(),
  username: z
    .string()
    .nullable()
    .meta({ examples: ['masterofcoin'] })
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const GetUserResponseSchema = z.object({
  data: UserSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetUserResponse = z.infer<typeof GetUserResponseSchema>

export const GetUsersResponseSchema = z.object({
  data: z.array(UserSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['users'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetUsersResponse = z.infer<typeof GetUsersResponseSchema>

export const LeadsFilterSchema = z
  .strictObject({
    email: z
      .string()
      .meta({ description: 'E-mail of the lead to filter on', examples: ['elon@tesla.com'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: 'First name of the lead to filter on', examples: ['Elon'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: 'Last name of the lead to filter on', examples: ['Musk'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the lead to filter on', examples: ['Elon Musk'] })
      .exactOptional(),
  })
  .meta({ examples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }] })

export type LeadsFilter = z.infer<typeof LeadsFilterSchema>

export const LeadsSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email'])
      .meta({ description: 'The field on which to sort the Leads', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type LeadsSort = z.infer<typeof LeadsSortSchema>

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

export const OpportunitiesFilterSchema = z
  .strictObject({
    company_id: z
      .string()
      .meta({ description: 'Company ID to filter on', examples: ['1234'] })
      .exactOptional(),
    monetary_amount: z
      .number()
      .meta({ description: 'Monetary amount to filter on', examples: [75000] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status to filter on', examples: ['Completed'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title of the opportunity to filter on', examples: ['Tesla deal'] })
      .exactOptional(),
    win_probability: z
      .number()
      .meta({ description: 'Win probability to filter on', examples: [50] })
      .exactOptional(),
  })
  .meta({ examples: [{ monetary_amount: 75000, status: 'Completed' }] })

export type OpportunitiesFilter = z.infer<typeof OpportunitiesFilterSchema>

export const OpportunitiesSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at', 'title', 'win_probability', 'monetary_amount', 'status'])
      .meta({
        description: 'The field on which to sort the Opportunities',
        examples: ['created_at'],
      })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type OpportunitiesSort = z.infer<typeof OpportunitiesSortSchema>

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

export const UpdateActivityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['activities'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateActivityResponse = z.infer<typeof UpdateActivityResponseSchema>

export const UpdateCompanyResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCompanyResponse = z.infer<typeof UpdateCompanyResponseSchema>

export const UpdateContactResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['contacts'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateContactResponse = z.infer<typeof UpdateContactResponseSchema>

export const UpdateLeadResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateLeadResponse = z.infer<typeof UpdateLeadResponseSchema>

export const UpdateNoteResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['notes'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateNoteResponse = z.infer<typeof UpdateNoteResponseSchema>

export const UpdateOpportunityResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateOpportunityResponse = z.infer<typeof UpdateOpportunityResponseSchema>

export const UpdatePipelineResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['pipelines'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdatePipelineResponse = z.infer<typeof UpdatePipelineResponseSchema>

export const UpdateUserResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['companies'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const ActivitiesFilterParamsSchema = ActivitiesFilterSchema
export const ApplicationIdParamsSchema = z.string()
export const CompaniesFilterParamsSchema = CompaniesFilterSchema
export const CompaniesSortParamsSchema = CompaniesSortSchema
export const ConsumerIdParamsSchema = z.string()
export const ContactsFilterParamsSchema = ContactsFilterSchema
export const ContactsSortParamsSchema = ContactsSortSchema
export const CursorParamsSchema = z.string().nullable()
export const FieldsParamsSchema = z.string().nullable()
export const IdParamsSchema = z.string()
export const LeadsFilterParamsSchema = LeadsFilterSchema
export const LeadsSortParamsSchema = LeadsSortSchema
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const OpportunitiesFilterParamsSchema = OpportunitiesFilterSchema
export const OpportunitiesSortParamsSchema = OpportunitiesSortSchema
export const RawParamsSchema = z.stringbool().default(false)
export const ServiceIdParamsSchema = z.string()

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ApplicationIdSecurityScheme = {
  description: 'The ID of your Unify application',
  in: 'header',
  name: 'x-apideck-app-id',
  type: 'apiKey',
}
export const ConsumerIdSecurityScheme = {
  description: 'The ID of the consumer which you want to get or push data from',
  in: 'header',
  name: 'x-apideck-consumer-id',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateActivityResponseResponse = {
  content: { 'application/json': { schema: CreateActivityResponseSchema } },
  description: 'Activity created',
}
export const CreateCompanyResponseResponse = {
  content: { 'application/json': { schema: CreateCompanyResponseSchema } },
  description: 'Company created',
}
export const CreateContactResponseResponse = {
  content: { 'application/json': { schema: CreateContactResponseSchema } },
  description: 'Contact created',
}
export const CreateLeadResponseResponse = {
  content: { 'application/json': { schema: CreateLeadResponseSchema } },
  description: 'Lead created',
}
export const CreateNoteResponseResponse = {
  content: { 'application/json': { schema: CreateNoteResponseSchema } },
  description: 'Note created',
}
export const CreateOpportunityResponseResponse = {
  content: { 'application/json': { schema: CreateOpportunityResponseSchema } },
  description: 'Opportunity created',
}
export const CreatePipelineResponseResponse = {
  content: { 'application/json': { schema: CreatePipelineResponseSchema } },
  description: 'Pipeline created',
}
export const CreateUserResponseResponse = {
  content: { 'application/json': { schema: CreateUserResponseSchema } },
  description: 'User created',
}
export const DeleteActivityResponseResponse = {
  content: { 'application/json': { schema: DeleteActivityResponseSchema } },
  description: 'Activity deleted',
}
export const DeleteCompanyResponseResponse = {
  content: { 'application/json': { schema: DeleteCompanyResponseSchema } },
  description: 'Company deleted',
}
export const DeleteContactResponseResponse = {
  content: { 'application/json': { schema: DeleteContactResponseSchema } },
  description: 'Contact deleted',
}
export const DeleteLeadResponseResponse = {
  content: { 'application/json': { schema: DeleteLeadResponseSchema } },
  description: 'Lead deleted',
}
export const DeleteNoteResponseResponse = {
  content: { 'application/json': { schema: DeleteNoteResponseSchema } },
  description: 'Note deleted',
}
export const DeleteOpportunityResponseResponse = {
  content: { 'application/json': { schema: DeleteOpportunityResponseSchema } },
  description: 'Opportunity deleted',
}
export const DeletePipelineResponseResponse = {
  content: { 'application/json': { schema: DeletePipelineResponseSchema } },
  description: 'Pipeline deleted',
}
export const DeleteUserResponseResponse = {
  content: { 'application/json': { schema: DeleteUserResponseSchema } },
  description: 'User deleted',
}
export const GetActivitiesResponseResponse = {
  content: { 'application/json': { schema: GetActivitiesResponseSchema } },
  description: 'Activities',
}
export const GetActivityResponseResponse = {
  content: { 'application/json': { schema: GetActivityResponseSchema } },
  description: 'Activity',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    contact: { operationId: 'contactsOne', parameters: { id: '$response.body#/data/contact_id' } },
    lead: { operationId: 'leadsOne', parameters: { id: '$response.body#/data/lead_id' } },
    opportunity: {
      operationId: 'opportunitiesOne',
      parameters: { id: '$response.body#/data/opportunity_id' },
    },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetCompaniesResponseResponse = {
  content: { 'application/json': { schema: GetCompaniesResponseSchema } },
  description: 'Companies',
}
export const GetCompanyResponseResponse = {
  content: { 'application/json': { schema: GetCompanyResponseSchema } },
  description: 'Company',
  links: {
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
    parentById: {
      operationId: 'companiesOne',
      parameters: { id: '$response.body#/data/parent_id' },
    },
  },
}
export const GetContactResponseResponse = {
  content: { 'application/json': { schema: GetContactResponseSchema } },
  description: 'Contact',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    lead: { operationId: 'leadsOne', parameters: { id: '$response.body#/data/lead_id' } },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetContactsResponseResponse = {
  content: { 'application/json': { schema: GetContactsResponseSchema } },
  description: 'Contacts',
}
export const GetCrmLeadResponseResponse = {
  content: { 'application/json': { schema: GetLeadResponseSchema } },
  description: 'Lead',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    contact: { operationId: 'contactsOne', parameters: { id: '$response.body#/data/contact_id' } },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetLeadsResponseResponse = {
  content: { 'application/json': { schema: GetLeadsResponseSchema } },
  description: 'Leads',
}
export const GetNoteResponseResponse = {
  content: { 'application/json': { schema: GetNoteResponseSchema } },
  description: 'Note',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    contact: { operationId: 'contactsOne', parameters: { id: '$response.body#/data/contact_id' } },
    lead: { operationId: 'leadsOne', parameters: { id: '$response.body#/data/lead_id' } },
    opportunity: {
      operationId: 'opportunitiesOne',
      parameters: { id: '$response.body#/data/opportunity_id' },
    },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetNotesResponseResponse = {
  content: { 'application/json': { schema: GetNotesResponseSchema } },
  description: 'Notes',
}
export const GetOpportunitiesResponseResponse = {
  content: { 'application/json': { schema: GetOpportunitiesResponseSchema } },
  description: 'Opportunities',
}
export const GetOpportunityResponseResponse = {
  content: { 'application/json': { schema: GetOpportunityResponseSchema } },
  description: 'Opportunity',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    contact: { operationId: 'contactsOne', parameters: { id: '$response.body#/data/contact_id' } },
    lead: { operationId: 'leadsOne', parameters: { id: '$response.body#/data/lead_id' } },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
    pipelineById: {
      operationId: 'pipelinesOne',
      parameters: { id: '$response.body#/data/pipeline_id' },
    },
    primarycontact: {
      operationId: 'contactsOne',
      parameters: { id: '$response.body#/data/primary_contact_id' },
    },
  },
}
export const GetPipelineResponseResponse = {
  content: { 'application/json': { schema: GetPipelineResponseSchema } },
  description: 'Pipeline',
}
export const GetPipelinesResponseResponse = {
  content: { 'application/json': { schema: GetPipelinesResponseSchema } },
  description: 'Pipelines',
}
export const GetUserResponseResponse = {
  content: { 'application/json': { schema: GetUserResponseSchema } },
  description: 'User',
}
export const GetUsersResponseResponse = {
  content: { 'application/json': { schema: GetUsersResponseSchema } },
  description: 'Users',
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
export const UpdateActivityResponseResponse = {
  content: { 'application/json': { schema: UpdateActivityResponseSchema } },
  description: 'Activity updated',
}
export const UpdateCompanyResponseResponse = {
  content: { 'application/json': { schema: UpdateCompanyResponseSchema } },
  description: 'Company updated',
}
export const UpdateContactResponseResponse = {
  content: { 'application/json': { schema: UpdateContactResponseSchema } },
  description: 'Contact updated',
}
export const UpdateLeadResponseResponse = {
  content: { 'application/json': { schema: UpdateLeadResponseSchema } },
  description: 'Lead updated',
}
export const UpdateNoteResponseResponse = {
  content: { 'application/json': { schema: UpdateNoteResponseSchema } },
  description: 'Note updated',
}
export const UpdateOpportunityResponseResponse = {
  content: { 'application/json': { schema: UpdateOpportunityResponseSchema } },
  description: 'Opportunity updated',
}
export const UpdatePipelineResponseResponse = {
  content: { 'application/json': { schema: UpdatePipelineResponseSchema } },
  description: 'Pipeline updated',
}
export const UpdateUserResponseResponse = {
  content: { 'application/json': { schema: UpdateUserResponseSchema } },
  description: 'User updated',
}

export const getCrmActivitiesHandler = defineHandler({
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
    filter: ActivitiesFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetActivitiesResponseSchema,
})

export const postCrmActivitiesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ActivitySchema,
  response: CreateActivityResponseSchema,
})

export const getCrmActivitiesIdHandler = defineHandler({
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
  response: GetActivityResponseSchema,
})

export const deleteCrmActivitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteActivityResponseSchema,
})

export const patchCrmActivitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ActivitySchema,
  response: UpdateActivityResponseSchema,
})

export const getCrmCompaniesHandler = defineHandler({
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
    filter: CompaniesFilterSchema.exactOptional(),
    sort: CompaniesSortSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetCompaniesResponseSchema,
})

export const postCrmCompaniesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CompanySchema,
  response: CreateCompanyResponseSchema,
})

export const getCrmCompaniesIdHandler = defineHandler({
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
  response: GetCompanyResponseSchema,
})

export const deleteCrmCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteCompanyResponseSchema,
})

export const patchCrmCompaniesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CompanySchema,
  response: UpdateCompanyResponseSchema,
})

export const getCrmContactsHandler = defineHandler({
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
    filter: ContactsFilterSchema.exactOptional(),
    sort: ContactsSortSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetContactsResponseSchema,
})

export const postCrmContactsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ContactSchema,
  response: CreateContactResponseSchema,
})

export const getCrmContactsIdHandler = defineHandler({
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
  response: GetContactResponseSchema,
})

export const deleteCrmContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteContactResponseSchema,
})

export const patchCrmContactsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: ContactSchema,
  response: UpdateContactResponseSchema,
})

export const getCrmLeadsHandler = defineHandler({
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
    filter: LeadsFilterSchema.exactOptional(),
    sort: LeadsSortSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetLeadsResponseSchema,
})

export const postCrmLeadsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LeadSchema,
  response: CreateLeadResponseSchema,
})

export const getCrmLeadsIdHandler = defineHandler({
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
  response: GetLeadResponseSchema,
})

export const deleteCrmLeadsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteLeadResponseSchema,
})

export const patchCrmLeadsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: LeadSchema,
  response: UpdateLeadResponseSchema,
})

export const getCrmNotesHandler = defineHandler({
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
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetNotesResponseSchema,
})

export const postCrmNotesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: NoteSchema,
  response: CreateNoteResponseSchema,
})

export const getCrmNotesIdHandler = defineHandler({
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
  response: GetNoteResponseSchema,
})

export const deleteCrmNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteNoteResponseSchema,
})

export const patchCrmNotesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: NoteSchema,
  response: UpdateNoteResponseSchema,
})

export const getCrmOpportunitiesHandler = defineHandler({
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
        company_id: z
          .string()
          .meta({ description: 'Company ID to filter on', examples: ['1234'] })
          .exactOptional(),
        monetary_amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Monetary amount to filter on', examples: [75000] })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Status to filter on', examples: ['Completed'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'Title of the opportunity to filter on', examples: ['Tesla deal'] })
          .exactOptional(),
        win_probability: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Win probability to filter on', examples: [50] })
          .exactOptional(),
      })
      .meta({ examples: [{ monetary_amount: 75000, status: 'Completed' }] })
      .exactOptional(),
    sort: OpportunitiesSortSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetOpportunitiesResponseSchema,
})

export const postCrmOpportunitiesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OpportunitySchema,
  response: CreateOpportunityResponseSchema,
})

export const getCrmOpportunitiesIdHandler = defineHandler({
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
  response: GetOpportunityResponseSchema,
})

export const deleteCrmOpportunitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteOpportunityResponseSchema,
})

export const patchCrmOpportunitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: OpportunitySchema,
  response: UpdateOpportunityResponseSchema,
})

export const getCrmPipelinesHandler = defineHandler({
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
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetPipelinesResponseSchema,
})

export const postCrmPipelinesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PipelineSchema,
  response: CreatePipelineResponseSchema,
})

export const getCrmPipelinesIdHandler = defineHandler({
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
  response: GetPipelineResponseSchema,
})

export const deleteCrmPipelinesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeletePipelineResponseSchema,
})

export const patchCrmPipelinesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: PipelineSchema,
  response: UpdatePipelineResponseSchema,
})

export const getCrmUsersHandler = defineHandler({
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
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetUsersResponseSchema,
})

export const postCrmUsersHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: UserSchema,
  response: CreateUserResponseSchema,
})

export const getCrmUsersIdHandler = defineHandler({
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
  response: GetUserResponseSchema,
})

export const deleteCrmUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteUserResponseSchema,
})

export const patchCrmUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: UserSchema,
  response: UpdateUserResponseSchema,
})
