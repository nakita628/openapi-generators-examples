import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivitiesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      updated_since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ updated_since: '2020-09-30T07:43:32.000Z' }] }),
)

export type ActivitiesFilter = v.InferOutput<typeof ActivitiesFilterSchema>

export const ActivityAttendeeSchema = v.partial(
  v.strictObject({
    contact_id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    email_address: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
    id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
    is_organizer: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
    last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
    middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
    name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['Elon Musk'] })),
    prefix: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr.'] })),
    status: v.pipe(
      v.nullable(v.picklist(['accepted', 'tentative', 'declined'])),
      v.metadata({ examples: ['accepted'] }),
    ),
    suffix: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['PhD'] })),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    user_id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
  }),
)

export type ActivityAttendee = v.InferOutput<typeof ActivityAttendeeSchema>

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

export const ActivitySchema = v.strictObject({
  account_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  activity_date: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] })),
  ),
  activity_datetime: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
  ),
  all_day_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  asset_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  attendees: v.optional(v.array(ActivityAttendeeSchema)),
  campaign_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  case_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  child: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  contract_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  created_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
  ),
  created_by: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
  ),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  custom_object_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['More info about the meeting'] })),
  ),
  done: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the Activity is done or not'),
      v.metadata({ examples: [false] }),
    ),
  ),
  downstream_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The third-party API ID of original entity'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  ),
  duration_minutes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.metadata({ examples: [30], readOnly: true }),
    ),
  ),
  duration_seconds: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [1800] }),
    ),
  ),
  end_date: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] }))),
  end_datetime: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:30:00.000Z'] })),
  ),
  event_sub_type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['debrief'] }))),
  group_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  group_event_type: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Proposed'] })),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Space'] }))),
  location_address: v.optional(AddressSchema),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['An internal note about the meeting'] }),
    ),
  ),
  opportunity_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  private: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  product_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  recurrent: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  reminder_datetime: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T17:00:00.000Z'] })),
  ),
  reminder_set: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
  show_as: v.optional(v.pipe(v.picklist(['free', 'busy']), v.metadata({ examples: ['busy'] }))),
  solution_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  start_datetime: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
  ),
  title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Meeting'] }))),
  type: v.pipe(
    v.picklist([
      'call',
      'meeting',
      'email',
      'note',
      'task',
      'deadline',
      'send-letter',
      'send-quote',
      'other',
    ]),
    v.metadata({ examples: ['meeting'] }),
  ),
  updated_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
  ),
  updated_by: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
  ),
  user_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  video_conference_id: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['zoom:88120759396'] })),
  ),
  video_conference_url: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['https://us02web.zoom.us/j/88120759396'] })),
  ),
})

export type Activity = v.InferOutput<typeof ActivitySchema>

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

export const CompaniesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the company to filter on'),
        v.metadata({ examples: ['SpaceX'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'SpaceX' }] }),
)

export type CompaniesFilter = v.InferOutput<typeof CompaniesFilterSchema>

export const SortDirectionSchema = v.pipe(
  v.optional(v.picklist(['asc', 'desc']), 'asc'),
  v.description('The direction in which to sort the results'),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const CompaniesSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['created_at', 'updated_at', 'name']),
        v.description('The field on which to sort the Companies'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type CompaniesSort = v.InferOutput<typeof CompaniesSortSchema>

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

export const LastNameSchema = v.pipe(
  v.nullable(v.string()),
  v.description('The last name of the person.'),
  v.metadata({ examples: ['Musk'] }),
)

export type LastName = v.InferOutput<typeof LastNameSchema>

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

export const ContactsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      company_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the associated company of the contact to filter on'),
        v.metadata({ examples: ['12345'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email of the contact to filter on'),
        v.metadata({ examples: ['elon@tesla.com'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name of the contact to filter on'),
        v.metadata({ examples: ['Elon'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name of the contact to filter on'),
        v.metadata({ examples: ['Musk'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the contact to filter on'),
        v.metadata({ examples: ['Elon Musk'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      { company_id: '12345', email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' },
    ],
  }),
)

export type ContactsFilter = v.InferOutput<typeof ContactsFilterSchema>

export const ContactsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email']),
        v.description('The field on which to sort the Contacts'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type ContactsSort = v.InferOutput<typeof ContactsSortSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateActivityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['activities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateActivityResponse = v.InferOutput<typeof CreateActivityResponseSchema>

export const CreateCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateCompanyResponse = v.InferOutput<typeof CreateCompanyResponseSchema>

export const CreateContactResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['contacts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateContactResponse = v.InferOutput<typeof CreateContactResponseSchema>

export const CreateLeadResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateLeadResponse = v.InferOutput<typeof CreateLeadResponseSchema>

export const CreateNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateNoteResponse = v.InferOutput<typeof CreateNoteResponseSchema>

export const CreateOpportunityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['opportunities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateOpportunityResponse = v.InferOutput<typeof CreateOpportunityResponseSchema>

export const CreatePipelineResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['pipelines'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreatePipelineResponse = v.InferOutput<typeof CreatePipelineResponseSchema>

export const CreateUserResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['users'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const CrmEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['crm.company.created'] }),
)

export type CrmEventType = v.InferOutput<typeof CrmEventTypeSchema>

export const CrmWebhookEventSchema = v.intersect([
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
  v.partial(v.object({ event_type: CrmEventTypeSchema })),
])

export type CrmWebhookEvent = v.InferOutput<typeof CrmWebhookEventSchema>

export const DeleteActivityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['activities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteActivityResponse = v.InferOutput<typeof DeleteActivityResponseSchema>

export const DeleteCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteCompanyResponse = v.InferOutput<typeof DeleteCompanyResponseSchema>

export const DeleteContactResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['contacts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteContactResponse = v.InferOutput<typeof DeleteContactResponseSchema>

export const DeleteLeadResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteLeadResponse = v.InferOutput<typeof DeleteLeadResponseSchema>

export const DeleteNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteNoteResponse = v.InferOutput<typeof DeleteNoteResponseSchema>

export const DeleteOpportunityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteOpportunityResponse = v.InferOutput<typeof DeleteOpportunityResponseSchema>

export const DeletePipelineResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeletePipelineResponse = v.InferOutput<typeof DeletePipelineResponseSchema>

export const DeleteUserResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['users'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type DeleteUserResponse = v.InferOutput<typeof DeleteUserResponseSchema>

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

export const GetActivitiesResponseSchema = v.object({
  data: v.array(ActivitySchema),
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
    v.metadata({ examples: ['activities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetActivitiesResponse = v.InferOutput<typeof GetActivitiesResponseSchema>

export const GetActivityResponseSchema = v.object({
  data: ActivitySchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['activities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetActivityResponse = v.InferOutput<typeof GetActivityResponseSchema>

export const GetCompaniesResponseSchema = v.object({
  data: v.array(CompanySchema),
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
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetCompaniesResponse = v.InferOutput<typeof GetCompaniesResponseSchema>

export const GetCompanyResponseSchema = v.object({
  data: CompanySchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetCompanyResponse = v.InferOutput<typeof GetCompanyResponseSchema>

export const GetContactResponseSchema = v.object({
  data: ContactSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetContactResponse = v.InferOutput<typeof GetContactResponseSchema>

export const GetContactsResponseSchema = v.object({
  data: v.array(ContactSchema),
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
    v.metadata({ examples: ['contacts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetContactsResponse = v.InferOutput<typeof GetContactsResponseSchema>

export const LeadSchema = v.strictObject({
  addresses: v.optional(v.array(AddressSchema)),
  company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
  company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
  contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
  created_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
  ),
  currency: v.optional(CurrencySchema),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  description: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] }))),
  emails: v.optional(v.array(EmailSchema)),
  fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
  first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  language: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('language code according to ISO 639-1. For the United States - EN'),
      v.metadata({ examples: ['EN'] }),
    ),
  ),
  last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
  lead_source: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] }))),
  monetary_amount: v.optional(v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] }))),
  name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['Elon Musk'] })),
  owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
  social_links: v.optional(v.array(SocialLinkSchema)),
  status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
  tags: v.optional(TagsSchema),
  title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
  updated_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })),
  ),
  websites: v.optional(v.array(WebsiteSchema)),
})

export type Lead = v.InferOutput<typeof LeadSchema>

export const GetLeadResponseSchema = v.object({
  data: LeadSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetLeadResponse = v.InferOutput<typeof GetLeadResponseSchema>

export const GetLeadsResponseSchema = v.object({
  data: v.array(LeadSchema),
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
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetLeadsResponse = v.InferOutput<typeof GetLeadsResponseSchema>

export const NoteSchema = v.partial(
  v.strictObject({
    active: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
    company_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
    contact_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
    content: v.pipe(v.string(), v.metadata({ examples: ['Office hours are 9AM-6PM'] })),
    created_at: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
    id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
    lead_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
    opportunity_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
    owner_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    title: v.pipe(v.string(), v.metadata({ examples: ['Meeting Notes'] })),
    updated_at: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
  }),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const GetNoteResponseSchema = v.object({
  data: NoteSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetNoteResponse = v.InferOutput<typeof GetNoteResponseSchema>

export const GetNotesResponseSchema = v.object({
  data: v.array(NoteSchema),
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
    v.metadata({ examples: ['notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetNotesResponse = v.InferOutput<typeof GetNotesResponseSchema>

export const OpportunitySchema = v.strictObject({
  close_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
      ),
      v.metadata({ examples: ['2020-10-30'] }),
    ),
  ),
  company_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the company associated with the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  company_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The name of the company associated with the opportunity.'),
      v.metadata({ examples: ['Copper'] }),
    ),
  ),
  contact_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the contact associated with the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  contact_ids: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
      v.description(
        'An array of unique identifiers of all contacts associated with the opportunity.',
      ),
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
      v.description('The date and time when the opportunity was created.'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  created_by: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the user who created the opportunity.'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  ),
  currency: v.optional(CurrencySchema),
  custom_fields: v.optional(v.array(CustomFieldSchema)),
  date_last_contacted: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time when the opportunity was last contacted.'),
      v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
    ),
  ),
  date_lead_created: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time when the lead associated with the opportunity was created.'),
      v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
    ),
  ),
  date_stage_changed: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time when the stage of the opportunity was last changed.'),
      v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
    ),
  ),
  deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether the opportunity has been deleted.'),
      v.metadata({ examples: [false], readOnly: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description of the opportunity.'),
      v.metadata({
        examples: [
          'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
        ],
      }),
    ),
  ),
  expected_revenue: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('The expected revenue from the opportunity'),
      v.metadata({ examples: [75000], readOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique identifier for the opportunity.'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  ),
  interaction_count: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('The number of interactions with the opportunity.'),
      v.metadata({ examples: [0], readOnly: true }),
    ),
  ),
  last_activity_at: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The date and time of the last activity associated with the opportunity.'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  lead_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the lead associated with the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  lead_source: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The source of the lead associated with the opportunity.'),
      v.metadata({ examples: ['Website'] }),
    ),
  ),
  loss_reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The reason why the opportunity was lost.'),
      v.metadata({ examples: ['No budget'] }),
    ),
  ),
  loss_reason_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the reason why the opportunity was lost.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  monetary_amount: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('The monetary value associated with the opportunity'),
      v.metadata({ examples: [75000] }),
    ),
  ),
  owner_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the user who owns the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  pipeline_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the pipeline associated with the opportunity'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  pipeline_stage_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The unique identifier of the stage in the pipeline associated with the opportunity.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  primary_contact_id: v.pipe(
    v.nullable(v.string()),
    v.description('The unique identifier of the primary contact associated with the opportunity.'),
    v.metadata({ examples: ['12345'] }),
  ),
  priority: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The priority level of the opportunity.'),
      v.metadata({ examples: ['None'] }),
    ),
  ),
  source_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the source of the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  stage_last_changed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time when the stage of the opportunity was last changed.'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The current status of the opportunity.'),
      v.metadata({ examples: ['Open'] }),
    ),
  ),
  status_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the current status of the opportunity.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
  tags: v.optional(TagsSchema),
  title: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The title or name of the opportunity.'),
    v.metadata({ examples: ['New Rocket'] }),
  ),
  type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The type of the opportunity'),
      v.metadata({ examples: ['Existing Customer - Upgrade'] }),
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
      v.description('The date and time when the opportunity was last updated.'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  updated_by: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the user who last updated the opportunity.'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  ),
  win_probability: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('The probability of winning the opportunity, expressed as a percentage.'),
      v.metadata({ examples: [40] }),
    ),
  ),
  won_reason: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The reason why the opportunity was won.'),
      v.metadata({ examples: ['Best pitch'] }),
    ),
  ),
  won_reason_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the reason why the opportunity was won.'),
      v.metadata({ examples: ['12345'] }),
    ),
  ),
})

export type Opportunity = v.InferOutput<typeof OpportunitySchema>

export const GetOpportunitiesResponseSchema = v.object({
  data: v.array(OpportunitySchema),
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
    v.metadata({ examples: ['opportunities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetOpportunitiesResponse = v.InferOutput<typeof GetOpportunitiesResponseSchema>

export const GetOpportunityResponseSchema = v.object({
  data: OpportunitySchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['opportunities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetOpportunityResponse = v.InferOutput<typeof GetOpportunityResponseSchema>

export const PipelineSchema = v.strictObject({
  active: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the object was created.'),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
  currency: v.optional(CurrencySchema),
  display_order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['Sales Pipeline'] }),
  ),
  stages: v.optional(
    v.array(
      v.partial(
        v.strictObject({
          display_order: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['contractsent'], readOnly: true })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Contract Sent'] })),
          value: v.pipe(v.string(), v.metadata({ examples: ['CONTRACT_SENT'] })),
          win_probability: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
            ),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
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
    ),
  ),
  win_probability_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
})

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const GetPipelineResponseSchema = v.object({
  data: PipelineSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['pipelines'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetPipelineResponse = v.InferOutput<typeof GetPipelineResponseSchema>

export const GetPipelinesResponseSchema = v.object({
  data: v.array(PipelineSchema),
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
    v.metadata({ examples: ['pipelines'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetPipelinesResponse = v.InferOutput<typeof GetPipelinesResponseSchema>

export const UserSchema = v.object({
  addresses: v.optional(v.array(AddressSchema)),
  company_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The name of the company.'),
      v.metadata({ examples: ['SpaceX'] }),
    ),
  ),
  created_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })),
  ),
  department: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      ),
      v.metadata({ examples: ['R&D'], deprecated: true }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description of the object.'),
      v.metadata({ examples: ['A description'] }),
    ),
  ),
  division: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The division the person is currently in. Usually a collection of departments or teams or regions.',
      ),
      v.metadata({ examples: ['Europe'] }),
    ),
  ),
  emails: v.array(EmailSchema),
  employee_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
      ),
      v.metadata({ examples: ['123456-AB'] }),
    ),
  ),
  first_name: v.optional(FirstNameSchema),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  image: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] }),
    ),
  ),
  language: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('language code according to ISO 639-1. For the United States - EN'),
      v.metadata({ examples: ['EN'] }),
    ),
  ),
  last_name: v.optional(LastNameSchema),
  parent_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
  password: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'], writeOnly: true })),
  ),
  phone_numbers: v.optional(v.array(PhoneNumberSchema)),
  status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['active'] }))),
  title: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The job title of the person.'),
      v.metadata({ examples: ['CEO'] }),
    ),
  ),
  updated_at: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })),
  ),
  username: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['masterofcoin'] }))),
})

export type User = v.InferOutput<typeof UserSchema>

export const GetUserResponseSchema = v.object({
  data: UserSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetUserResponse = v.InferOutput<typeof GetUserResponseSchema>

export const GetUsersResponseSchema = v.object({
  data: v.array(UserSchema),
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
    v.metadata({ examples: ['users'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type GetUsersResponse = v.InferOutput<typeof GetUsersResponseSchema>

export const LeadsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      email: v.pipe(
        v.string(),
        v.description('E-mail of the lead to filter on'),
        v.metadata({ examples: ['elon@tesla.com'] }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description('First name of the lead to filter on'),
        v.metadata({ examples: ['Elon'] }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description('Last name of the lead to filter on'),
        v.metadata({ examples: ['Musk'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the lead to filter on'),
        v.metadata({ examples: ['Elon Musk'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }] }),
)

export type LeadsFilter = v.InferOutput<typeof LeadsFilterSchema>

export const LeadsSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist(['created_at', 'updated_at', 'name', 'first_name', 'last_name', 'email']),
        v.description('The field on which to sort the Leads'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type LeadsSort = v.InferOutput<typeof LeadsSortSchema>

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

export const OpportunitiesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      company_id: v.pipe(
        v.string(),
        v.description('Company ID to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
      monetary_amount: v.pipe(
        v.number(),
        v.description('Monetary amount to filter on'),
        v.metadata({ examples: [75000] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status to filter on'),
        v.metadata({ examples: ['Completed'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Title of the opportunity to filter on'),
        v.metadata({ examples: ['Tesla deal'] }),
      ),
      win_probability: v.pipe(
        v.number(),
        v.description('Win probability to filter on'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ monetary_amount: 75000, status: 'Completed' }] }),
)

export type OpportunitiesFilter = v.InferOutput<typeof OpportunitiesFilterSchema>

export const OpportunitiesSortSchema = v.pipe(
  v.partial(
    v.strictObject({
      by: v.pipe(
        v.picklist([
          'created_at',
          'updated_at',
          'title',
          'win_probability',
          'monetary_amount',
          'status',
        ]),
        v.description('The field on which to sort the Opportunities'),
        v.metadata({ examples: ['created_at'] }),
      ),
      direction: SortDirectionSchema,
    }),
  ),
  v.metadata({ examples: [{ by: 'created_at', direction: 'desc' }] }),
)

export type OpportunitiesSort = v.InferOutput<typeof OpportunitiesSortSchema>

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

export const UpdateActivityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['activities'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateActivityResponse = v.InferOutput<typeof UpdateActivityResponseSchema>

export const UpdateCompanyResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateCompanyResponse = v.InferOutput<typeof UpdateCompanyResponseSchema>

export const UpdateContactResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['contacts'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateContactResponse = v.InferOutput<typeof UpdateContactResponseSchema>

export const UpdateLeadResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateLeadResponse = v.InferOutput<typeof UpdateLeadResponseSchema>

export const UpdateNoteResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['notes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateNoteResponse = v.InferOutput<typeof UpdateNoteResponseSchema>

export const UpdateOpportunityResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateOpportunityResponse = v.InferOutput<typeof UpdateOpportunityResponseSchema>

export const UpdatePipelineResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['pipelines'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdatePipelineResponse = v.InferOutput<typeof UpdatePipelineResponseSchema>

export const UpdateUserResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['companies'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['zoho-crm'] }),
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

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const ActivitiesFilterParamsSchema = ActivitiesFilterSchema
export const ApplicationIdParamsSchema = v.string()
export const CompaniesFilterParamsSchema = CompaniesFilterSchema
export const CompaniesSortParamsSchema = CompaniesSortSchema
export const ConsumerIdParamsSchema = v.string()
export const ContactsFilterParamsSchema = ContactsFilterSchema
export const ContactsSortParamsSchema = ContactsSortSchema
export const CursorParamsSchema = v.nullable(v.string())
export const FieldsParamsSchema = v.nullable(v.string())
export const IdParamsSchema = v.string()
export const LeadsFilterParamsSchema = LeadsFilterSchema
export const LeadsSortParamsSchema = LeadsSortSchema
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
export const OpportunitiesFilterParamsSchema = OpportunitiesFilterSchema
export const OpportunitiesSortParamsSchema = OpportunitiesSortSchema
export const RawParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const ServiceIdParamsSchema = v.string()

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
    filter: v.optional(ActivitiesFilterSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetActivitiesResponseSchema,
})

export const postCrmActivitiesHandler = defineHandler({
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
  json: ActivitySchema,
  response: CreateActivityResponseSchema,
})

export const getCrmActivitiesIdHandler = defineHandler({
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
  response: GetActivityResponseSchema,
})

export const deleteCrmActivitiesIdHandler = defineHandler({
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
  response: DeleteActivityResponseSchema,
})

export const patchCrmActivitiesIdHandler = defineHandler({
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
  json: ActivitySchema,
  response: UpdateActivityResponseSchema,
})

export const getCrmCompaniesHandler = defineHandler({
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
    filter: v.optional(CompaniesFilterSchema),
    sort: v.optional(CompaniesSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetCompaniesResponseSchema,
})

export const postCrmCompaniesHandler = defineHandler({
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
  json: CompanySchema,
  response: CreateCompanyResponseSchema,
})

export const getCrmCompaniesIdHandler = defineHandler({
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
  response: GetCompanyResponseSchema,
})

export const deleteCrmCompaniesIdHandler = defineHandler({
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
  response: DeleteCompanyResponseSchema,
})

export const patchCrmCompaniesIdHandler = defineHandler({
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
  json: CompanySchema,
  response: UpdateCompanyResponseSchema,
})

export const getCrmContactsHandler = defineHandler({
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
    filter: v.optional(ContactsFilterSchema),
    sort: v.optional(ContactsSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetContactsResponseSchema,
})

export const postCrmContactsHandler = defineHandler({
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
  json: ContactSchema,
  response: CreateContactResponseSchema,
})

export const getCrmContactsIdHandler = defineHandler({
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
  response: GetContactResponseSchema,
})

export const deleteCrmContactsIdHandler = defineHandler({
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
  response: DeleteContactResponseSchema,
})

export const patchCrmContactsIdHandler = defineHandler({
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
  json: ContactSchema,
  response: UpdateContactResponseSchema,
})

export const getCrmLeadsHandler = defineHandler({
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
    filter: v.optional(LeadsFilterSchema),
    sort: v.optional(LeadsSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetLeadsResponseSchema,
})

export const postCrmLeadsHandler = defineHandler({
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
  json: LeadSchema,
  response: CreateLeadResponseSchema,
})

export const getCrmLeadsIdHandler = defineHandler({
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
  response: GetLeadResponseSchema,
})

export const deleteCrmLeadsIdHandler = defineHandler({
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
  response: DeleteLeadResponseSchema,
})

export const patchCrmLeadsIdHandler = defineHandler({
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
  json: LeadSchema,
  response: UpdateLeadResponseSchema,
})

export const getCrmNotesHandler = defineHandler({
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
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetNotesResponseSchema,
})

export const postCrmNotesHandler = defineHandler({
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
  json: NoteSchema,
  response: CreateNoteResponseSchema,
})

export const getCrmNotesIdHandler = defineHandler({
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
  response: GetNoteResponseSchema,
})

export const deleteCrmNotesIdHandler = defineHandler({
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
  response: DeleteNoteResponseSchema,
})

export const patchCrmNotesIdHandler = defineHandler({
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
  json: NoteSchema,
  response: UpdateNoteResponseSchema,
})

export const getCrmOpportunitiesHandler = defineHandler({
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
            company_id: v.pipe(
              v.string(),
              v.description('Company ID to filter on'),
              v.metadata({ examples: ['1234'] }),
            ),
            monetary_amount: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Monetary amount to filter on'),
              v.metadata({ examples: [75000] }),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status to filter on'),
              v.metadata({ examples: ['Completed'] }),
            ),
            title: v.pipe(
              v.string(),
              v.description('Title of the opportunity to filter on'),
              v.metadata({ examples: ['Tesla deal'] }),
            ),
            win_probability: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Win probability to filter on'),
              v.metadata({ examples: [50] }),
            ),
          }),
        ),
        v.metadata({ examples: [{ monetary_amount: 75000, status: 'Completed' }] }),
      ),
    ),
    sort: v.optional(OpportunitiesSortSchema),
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetOpportunitiesResponseSchema,
})

export const postCrmOpportunitiesHandler = defineHandler({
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
  json: OpportunitySchema,
  response: CreateOpportunityResponseSchema,
})

export const getCrmOpportunitiesIdHandler = defineHandler({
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
  response: GetOpportunityResponseSchema,
})

export const deleteCrmOpportunitiesIdHandler = defineHandler({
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
  response: DeleteOpportunityResponseSchema,
})

export const patchCrmOpportunitiesIdHandler = defineHandler({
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
  json: OpportunitySchema,
  response: UpdateOpportunityResponseSchema,
})

export const getCrmPipelinesHandler = defineHandler({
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
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetPipelinesResponseSchema,
})

export const postCrmPipelinesHandler = defineHandler({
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
  json: PipelineSchema,
  response: CreatePipelineResponseSchema,
})

export const getCrmPipelinesIdHandler = defineHandler({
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
  response: GetPipelineResponseSchema,
})

export const deleteCrmPipelinesIdHandler = defineHandler({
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
  response: DeletePipelineResponseSchema,
})

export const patchCrmPipelinesIdHandler = defineHandler({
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
  json: PipelineSchema,
  response: UpdatePipelineResponseSchema,
})

export const getCrmUsersHandler = defineHandler({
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
    fields: v.optional(v.nullable(v.string())),
  }),
  header: v.object({
    'x-apideck-consumer-id': v.string(),
    'x-apideck-app-id': v.string(),
    'x-apideck-service-id': v.optional(v.string()),
  }),
  response: GetUsersResponseSchema,
})

export const postCrmUsersHandler = defineHandler({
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
  json: UserSchema,
  response: CreateUserResponseSchema,
})

export const getCrmUsersIdHandler = defineHandler({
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
  response: GetUserResponseSchema,
})

export const deleteCrmUsersIdHandler = defineHandler({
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
  response: DeleteUserResponseSchema,
})

export const patchCrmUsersIdHandler = defineHandler({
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
  json: UserSchema,
  response: UpdateUserResponseSchema,
})
