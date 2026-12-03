import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActivitiesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    updated_since: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['updated_since'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ updated_since: '2020-09-30T07:43:32.000Z' }] })

export type ActivitiesFilter = Schema.Schema.Type<typeof ActivitiesFilterSchema>

export const ActivityAttendeeSchema = Schema.StructWithRest(
  Schema.Struct({
    contact_id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    email_address: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['elon@musk.com'] }),
    ),
    first_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    is_organizer: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    last_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
    ),
    middle_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['D.'] }),
    ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    ),
    prefix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Mr.'] }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['accepted', 'tentative', 'declined'])).annotate({
        jsonSchemaExamples: ['accepted'],
      }),
    ),
    suffix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['PhD'] }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    user_id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'contact_id',
        'created_at',
        'email_address',
        'first_name',
        'id',
        'is_organizer',
        'last_name',
        'middle_name',
        'name',
        'prefix',
        'status',
        'suffix',
        'updated_at',
        'user_id',
      ].includes(key),
    ),
  ),
)

export type ActivityAttendee = Schema.Schema.Type<typeof ActivityAttendeeSchema>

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

export const ActivitySchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    activity_date: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
    ),
    activity_datetime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'] }),
    ),
    all_day_event: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    asset_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    attendees: Schema.optionalKey(Schema.Array(ActivityAttendeeSchema)),
    campaign_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    case_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    child: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    contact_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    contract_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    custom_object_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    deleted: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['More info about the meeting'],
      }),
    ),
    done: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the Activity is done or not',
        jsonSchemaExamples: [false],
      }),
    ),
    downstream_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The third-party API ID of original entity',
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    duration_minutes: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        jsonSchemaExamples: [30],
        readOnly: true,
      }),
    ),
    duration_seconds: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { jsonSchemaExamples: [1800] },
      ),
    ),
    end_date: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01'] }),
    ),
    end_datetime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01T12:30:00.000Z'] }),
    ),
    event_sub_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['debrief'] }),
    ),
    group_event: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    group_event_type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Proposed'] }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    lead_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    location: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Space'] }),
    ),
    location_address: Schema.optionalKey(AddressSchema),
    note: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        jsonSchemaExamples: ['An internal note about the meeting'],
      }),
    ),
    opportunity_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    owner_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    private: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    product_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    recurrent: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    reminder_datetime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01T17:00:00.000Z'] }),
    ),
    reminder_set: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [false] }),
    ),
    show_as: Schema.optionalKey(
      Schema.Literals(['free', 'busy']).annotate({ jsonSchemaExamples: ['busy'] }),
    ),
    solution_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    start_datetime: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2021-05-01T12:00:00.000Z'] }),
    ),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Meeting'] }),
    ),
    type: Schema.Literals([
      'call',
      'meeting',
      'email',
      'note',
      'task',
      'deadline',
      'send-letter',
      'send-quote',
      'other',
    ]).annotate({ jsonSchemaExamples: ['meeting'] }),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    user_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    video_conference_id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['zoom:88120759396'] }),
    ),
    video_conference_url: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['https://us02web.zoom.us/j/88120759396'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_id',
        'activity_date',
        'activity_datetime',
        'all_day_event',
        'archived',
        'asset_id',
        'attendees',
        'campaign_id',
        'case_id',
        'child',
        'company_id',
        'contact_id',
        'contract_id',
        'created_at',
        'created_by',
        'custom_fields',
        'custom_object_id',
        'deleted',
        'description',
        'done',
        'downstream_id',
        'duration_minutes',
        'duration_seconds',
        'end_date',
        'end_datetime',
        'event_sub_type',
        'group_event',
        'group_event_type',
        'id',
        'lead_id',
        'location',
        'location_address',
        'note',
        'opportunity_id',
        'owner_id',
        'private',
        'product_id',
        'recurrent',
        'reminder_datetime',
        'reminder_set',
        'show_as',
        'solution_id',
        'start_datetime',
        'title',
        'type',
        'updated_at',
        'updated_by',
        'user_id',
        'video_conference_id',
        'video_conference_url',
      ].includes(key),
    ),
  ),
)

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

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

export const CompaniesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the company to filter on',
        jsonSchemaExamples: ['SpaceX'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ name: 'SpaceX' }] })

export type CompaniesFilter = Schema.Schema.Type<typeof CompaniesFilterSchema>

export const SortDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'The direction in which to sort the results' })

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const CompaniesSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['created_at', 'updated_at', 'name']).annotate({
        description: 'The field on which to sort the Companies',
        jsonSchemaExamples: ['created_at'],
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
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type CompaniesSort = Schema.Schema.Type<typeof CompaniesSortSchema>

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

export const LastNameSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The last name of the person.',
  jsonSchemaExamples: ['Musk'],
})

export type LastName = Schema.Schema.Type<typeof LastNameSchema>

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

export const ContactsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    company_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for the associated company of the contact to filter on',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of the contact to filter on',
        jsonSchemaExamples: ['elon@tesla.com'],
      }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First name of the contact to filter on',
        jsonSchemaExamples: ['Elon'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last name of the contact to filter on',
        jsonSchemaExamples: ['Musk'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the contact to filter on',
        jsonSchemaExamples: ['Elon Musk'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['company_id', 'email', 'first_name', 'last_name', 'name'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { company_id: '12345', email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' },
    ],
  })

export type ContactsFilter = Schema.Schema.Type<typeof ContactsFilterSchema>

export const ContactsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals([
        'created_at',
        'updated_at',
        'name',
        'first_name',
        'last_name',
        'email',
      ]).annotate({
        description: 'The field on which to sort the Contacts',
        jsonSchemaExamples: ['created_at'],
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
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type ContactsSort = Schema.Schema.Type<typeof ContactsSortSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedId = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateActivityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['activities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateActivityResponse = Schema.Schema.Type<typeof CreateActivityResponseSchema>

export const CreateCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateCompanyResponse = Schema.Schema.Type<typeof CreateCompanyResponseSchema>

export const CreateContactResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['contacts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateContactResponse = Schema.Schema.Type<typeof CreateContactResponseSchema>

export const CreateLeadResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateLeadResponse = Schema.Schema.Type<typeof CreateLeadResponseSchema>

export const CreateNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateNoteResponse = Schema.Schema.Type<typeof CreateNoteResponseSchema>

export const CreateOpportunityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['opportunities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateOpportunityResponse = Schema.Schema.Type<typeof CreateOpportunityResponseSchema>

export const CreatePipelineResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['pipelines'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreatePipelineResponse = Schema.Schema.Type<typeof CreatePipelineResponseSchema>

export const CreateUserResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['users'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type CreateUserResponse = Schema.Schema.Type<typeof CreateUserResponseSchema>

export const CrmEventTypeSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['crm.company.created'] })

export type CrmEventType = Schema.Schema.Type<typeof CrmEventTypeSchema>

export const CrmWebhookEventSchema = Schema.Struct({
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
  ...Schema.Struct({ event_type: Schema.optionalKey(CrmEventTypeSchema) }).fields,
})

export type CrmWebhookEvent = Schema.Schema.Type<typeof CrmWebhookEventSchema>

export const DeleteActivityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['activities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteActivityResponse = Schema.Schema.Type<typeof DeleteActivityResponseSchema>

export const DeleteCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteCompanyResponse = Schema.Schema.Type<typeof DeleteCompanyResponseSchema>

export const DeleteContactResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['contacts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteContactResponse = Schema.Schema.Type<typeof DeleteContactResponseSchema>

export const DeleteLeadResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteLeadResponse = Schema.Schema.Type<typeof DeleteLeadResponseSchema>

export const DeleteNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteNoteResponse = Schema.Schema.Type<typeof DeleteNoteResponseSchema>

export const DeleteOpportunityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteOpportunityResponse = Schema.Schema.Type<typeof DeleteOpportunityResponseSchema>

export const DeletePipelineResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeletePipelineResponse = Schema.Schema.Type<typeof DeletePipelineResponseSchema>

export const DeleteUserResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['users'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type DeleteUserResponse = Schema.Schema.Type<typeof DeleteUserResponseSchema>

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

export const GetActivitiesResponseSchema = Schema.Struct({
  data: Schema.Array(ActivitySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['activities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetActivitiesResponse = Schema.Schema.Type<typeof GetActivitiesResponseSchema>

export const GetActivityResponseSchema = Schema.Struct({
  data: ActivitySchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['activities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetActivityResponse = Schema.Schema.Type<typeof GetActivityResponseSchema>

export const GetCompaniesResponseSchema = Schema.Struct({
  data: Schema.Array(CompanySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetCompaniesResponse = Schema.Schema.Type<typeof GetCompaniesResponseSchema>

export const GetCompanyResponseSchema = Schema.Struct({
  data: CompanySchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetCompanyResponse = Schema.Schema.Type<typeof GetCompanyResponseSchema>

export const GetContactResponseSchema = Schema.Struct({
  data: ContactSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetContactResponse = Schema.Schema.Type<typeof GetContactResponseSchema>

export const GetContactsResponseSchema = Schema.Struct({
  data: Schema.Array(ContactSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['contacts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetContactsResponse = Schema.Schema.Type<typeof GetContactsResponseSchema>

export const LeadSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
    ),
    company_name: Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Spacex'] }),
    contact_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['A thinker'] }),
    ),
    emails: Schema.optionalKey(Schema.Array(EmailSchema)),
    fax: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['+12129876543'] }),
    ),
    first_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Elon'] }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    language: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'language code according to ISO 639-1. For the United States - EN',
        jsonSchemaExamples: ['EN'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Musk'] }),
    ),
    lead_source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Cold Call'] }),
    ),
    monetary_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [75000] }),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['Elon Musk'] }),
    owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['54321'] })),
    phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
    prefix: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Sir'] }),
    ),
    social_links: Schema.optionalKey(Schema.Array(SocialLinkSchema)),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['New'] }),
    ),
    tags: Schema.optionalKey(TagsSchema),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['CEO'] }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    websites: Schema.optionalKey(Schema.Array(WebsiteSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'addresses',
        'company_id',
        'company_name',
        'contact_id',
        'created_at',
        'currency',
        'custom_fields',
        'description',
        'emails',
        'fax',
        'first_name',
        'id',
        'language',
        'last_name',
        'lead_source',
        'monetary_amount',
        'name',
        'owner_id',
        'phone_numbers',
        'prefix',
        'social_links',
        'status',
        'tags',
        'title',
        'updated_at',
        'websites',
      ].includes(key),
    ),
  ),
)

export type Lead = Schema.Schema.Type<typeof LeadSchema>

export const GetLeadResponseSchema = Schema.Struct({
  data: LeadSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetLeadResponse = Schema.Schema.Type<typeof GetLeadResponseSchema>

export const GetLeadsResponseSchema = Schema.Struct({
  data: Schema.Array(LeadSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetLeadsResponse = Schema.Schema.Type<typeof GetLeadsResponseSchema>

export const NoteSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
    ),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    contact_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    content: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['Office hours are 9AM-6PM'] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    lead_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    opportunity_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'] }),
    ),
    owner_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })),
    title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Meeting Notes'] })),
    updated_at: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'company_id',
        'contact_id',
        'content',
        'created_at',
        'created_by',
        'id',
        'lead_id',
        'opportunity_id',
        'owner_id',
        'title',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const GetNoteResponseSchema = Schema.Struct({
  data: NoteSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetNoteResponse = Schema.Schema.Type<typeof GetNoteResponseSchema>

export const GetNotesResponseSchema = Schema.Struct({
  data: Schema.Array(NoteSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetNotesResponse = Schema.Schema.Type<typeof GetNotesResponseSchema>

export const OpportunitySchema = Schema.StructWithRest(
  Schema.Struct({
    close_date: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ).annotate({
        description:
          'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
        jsonSchemaExamples: ['2020-10-30'],
      }),
    ),
    company_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the company associated with the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    company_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the company associated with the opportunity.',
        jsonSchemaExamples: ['Copper'],
      }),
    ),
    contact_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the contact associated with the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    contact_ids: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['12345'] })).annotate({
        description:
          'An array of unique identifiers of all contacts associated with the opportunity.',
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the opportunity was created.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    created_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the user who created the opportunity.',
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    custom_fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
    date_last_contacted: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the opportunity was last contacted.',
        jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      }),
    ),
    date_lead_created: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the lead associated with the opportunity was created.',
        jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      }),
    ),
    date_stage_changed: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the stage of the opportunity was last changed.',
        jsonSchemaExamples: ['2020-09-30T00:00:00.000Z'],
        readOnly: true,
      }),
    ),
    deleted: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether the opportunity has been deleted.',
        jsonSchemaExamples: [false],
        readOnly: true,
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A description of the opportunity.',
        jsonSchemaExamples: [
          'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
        ],
      }),
    ),
    expected_revenue: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The expected revenue from the opportunity',
        jsonSchemaExamples: [75000],
        readOnly: true,
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A unique identifier for the opportunity.',
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    interaction_count: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The number of interactions with the opportunity.',
        jsonSchemaExamples: [0],
        readOnly: true,
      }),
    ),
    last_activity_at: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The date and time of the last activity associated with the opportunity.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    lead_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the lead associated with the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    lead_source: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The source of the lead associated with the opportunity.',
        jsonSchemaExamples: ['Website'],
      }),
    ),
    loss_reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The reason why the opportunity was lost.',
        jsonSchemaExamples: ['No budget'],
      }),
    ),
    loss_reason_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the reason why the opportunity was lost.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    monetary_amount: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The monetary value associated with the opportunity',
        jsonSchemaExamples: [75000],
      }),
    ),
    owner_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the user who owns the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    pipeline_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the pipeline associated with the opportunity',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    pipeline_stage_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The unique identifier of the stage in the pipeline associated with the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    primary_contact_id: Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier of the primary contact associated with the opportunity.',
      jsonSchemaExamples: ['12345'],
    }),
    priority: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The priority level of the opportunity.',
        jsonSchemaExamples: ['None'],
      }),
    ),
    source_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the source of the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    stage_last_changed_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the stage of the opportunity was last changed.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
      }),
    ),
    status: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The current status of the opportunity.',
        jsonSchemaExamples: ['Open'],
      }),
    ),
    status_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the current status of the opportunity.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
    tags: Schema.optionalKey(TagsSchema),
    title: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'The title or name of the opportunity.',
      jsonSchemaExamples: ['New Rocket'],
    }),
    type: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The type of the opportunity',
        jsonSchemaExamples: ['Existing Customer - Upgrade'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the opportunity was last updated.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    updated_by: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the user who last updated the opportunity.',
        jsonSchemaExamples: ['12345'],
        readOnly: true,
      }),
    ),
    win_probability: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The probability of winning the opportunity, expressed as a percentage.',
        jsonSchemaExamples: [40],
      }),
    ),
    won_reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The reason why the opportunity was won.',
        jsonSchemaExamples: ['Best pitch'],
      }),
    ),
    won_reason_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The unique identifier of the reason why the opportunity was won.',
        jsonSchemaExamples: ['12345'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'close_date',
        'company_id',
        'company_name',
        'contact_id',
        'contact_ids',
        'created_at',
        'created_by',
        'currency',
        'custom_fields',
        'date_last_contacted',
        'date_lead_created',
        'date_stage_changed',
        'deleted',
        'description',
        'expected_revenue',
        'id',
        'interaction_count',
        'last_activity_at',
        'lead_id',
        'lead_source',
        'loss_reason',
        'loss_reason_id',
        'monetary_amount',
        'owner_id',
        'pipeline_id',
        'pipeline_stage_id',
        'primary_contact_id',
        'priority',
        'source_id',
        'stage_last_changed_at',
        'status',
        'status_id',
        'tags',
        'title',
        'type',
        'updated_at',
        'updated_by',
        'win_probability',
        'won_reason',
        'won_reason_id',
      ].includes(key),
    ),
  ),
)

export type Opportunity = Schema.Schema.Type<typeof OpportunitySchema>

export const GetOpportunitiesResponseSchema = Schema.Struct({
  data: Schema.Array(OpportunitySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['opportunities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetOpportunitiesResponse = Schema.Schema.Type<typeof GetOpportunitiesResponseSchema>

export const GetOpportunityResponseSchema = Schema.Struct({
  data: OpportunitySchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['opportunities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetOpportunityResponse = Schema.Schema.Type<typeof GetOpportunityResponseSchema>

export const PipelineSchema = Schema.StructWithRest(
  Schema.Struct({
    active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the object was created.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    currency: Schema.optionalKey(CurrencySchema),
    display_order: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['default'] })),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ jsonSchemaExamples: ['Sales Pipeline'] }),
    stages: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            display_order: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contractsent'], readOnly: true }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Contract Sent'] }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['CONTRACT_SENT'] }),
            ),
            win_probability: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                jsonSchemaExamples: [50],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['display_order', 'id', 'name', 'value', 'win_probability'].includes(key),
            ),
          ),
        ),
      ),
    ),
    updated_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the object was last updated.',
        jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    win_probability_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'active',
        'archived',
        'created_at',
        'currency',
        'display_order',
        'id',
        'name',
        'stages',
        'updated_at',
        'win_probability_enabled',
      ].includes(key),
    ),
  ),
)

export type Pipeline = Schema.Schema.Type<typeof PipelineSchema>

export const GetPipelineResponseSchema = Schema.Struct({
  data: PipelineSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['pipelines'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetPipelineResponse = Schema.Schema.Type<typeof GetPipelineResponseSchema>

export const GetPipelinesResponseSchema = Schema.Struct({
  data: Schema.Array(PipelineSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['pipelines'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetPipelinesResponse = Schema.Schema.Type<typeof GetPipelinesResponseSchema>

export const UserSchema = Schema.Struct({
  addresses: Schema.optionalKey(Schema.Array(AddressSchema)),
  company_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the company.',
      jsonSchemaExamples: ['SpaceX'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
  ),
  department: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      jsonSchemaExamples: ['R&D'],
      jsonSchemaDeprecated: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the object.',
      jsonSchemaExamples: ['A description'],
    }),
  ),
  division: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The division the person is currently in. Usually a collection of departments or teams or regions.',
      jsonSchemaExamples: ['Europe'],
    }),
  ),
  emails: Schema.Array(EmailSchema),
  employee_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
      jsonSchemaExamples: ['123456-AB'],
    }),
  ),
  first_name: Schema.optionalKey(FirstNameSchema),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true })),
  image: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: ['https://logo.clearbit.com/spacex.com?s=128'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'language code according to ISO 639-1. For the United States - EN',
      jsonSchemaExamples: ['EN'],
    }),
  ),
  last_name: Schema.optionalKey(LastNameSchema),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['54321'] }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['supersecretpassword'], writeOnly: true }),
  ),
  phone_numbers: Schema.optionalKey(Schema.Array(PhoneNumberSchema)),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['active'] }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The job title of the person.',
      jsonSchemaExamples: ['CEO'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
  ),
  username: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['masterofcoin'] }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const GetUserResponseSchema = Schema.Struct({
  data: UserSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetUserResponse = Schema.Schema.Type<typeof GetUserResponseSchema>

export const GetUsersResponseSchema = Schema.Struct({
  data: Schema.Array(UserSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['users'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type GetUsersResponse = Schema.Schema.Type<typeof GetUsersResponseSchema>

export const LeadsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'E-mail of the lead to filter on',
        jsonSchemaExamples: ['elon@tesla.com'],
      }),
    ),
    first_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'First name of the lead to filter on',
        jsonSchemaExamples: ['Elon'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Last name of the lead to filter on',
        jsonSchemaExamples: ['Musk'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the lead to filter on',
        jsonSchemaExamples: ['Elon Musk'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'first_name', 'last_name', 'name'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }],
  })

export type LeadsFilter = Schema.Schema.Type<typeof LeadsFilterSchema>

export const LeadsSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals([
        'created_at',
        'updated_at',
        'name',
        'first_name',
        'last_name',
        'email',
      ]).annotate({
        description: 'The field on which to sort the Leads',
        jsonSchemaExamples: ['created_at'],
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
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type LeadsSort = Schema.Schema.Type<typeof LeadsSortSchema>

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

export const OpportunitiesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    company_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Company ID to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    monetary_amount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Monetary amount to filter on',
        jsonSchemaExamples: [75000],
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Status to filter on',
        jsonSchemaExamples: ['Completed'],
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Title of the opportunity to filter on',
        jsonSchemaExamples: ['Tesla deal'],
      }),
    ),
    win_probability: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Win probability to filter on',
        jsonSchemaExamples: [50],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['company_id', 'monetary_amount', 'status', 'title', 'win_probability'].includes(key),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ monetary_amount: 75000, status: 'Completed' }] })

export type OpportunitiesFilter = Schema.Schema.Type<typeof OpportunitiesFilterSchema>

export const OpportunitiesSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals([
        'created_at',
        'updated_at',
        'title',
        'win_probability',
        'monetary_amount',
        'status',
      ]).annotate({
        description: 'The field on which to sort the Opportunities',
        jsonSchemaExamples: ['created_at'],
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
  .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] })

export type OpportunitiesSort = Schema.Schema.Type<typeof OpportunitiesSortSchema>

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

export const UpdateActivityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['activities'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateActivityResponse = Schema.Schema.Type<typeof UpdateActivityResponseSchema>

export const UpdateCompanyResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateCompanyResponse = Schema.Schema.Type<typeof UpdateCompanyResponseSchema>

export const UpdateContactResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['contacts'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateContactResponse = Schema.Schema.Type<typeof UpdateContactResponseSchema>

export const UpdateLeadResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateLeadResponse = Schema.Schema.Type<typeof UpdateLeadResponseSchema>

export const UpdateNoteResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['notes'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateNoteResponse = Schema.Schema.Type<typeof UpdateNoteResponseSchema>

export const UpdateOpportunityResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateOpportunityResponse = Schema.Schema.Type<typeof UpdateOpportunityResponseSchema>

export const UpdatePipelineResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['pipelines'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdatePipelineResponse = Schema.Schema.Type<typeof UpdatePipelineResponseSchema>

export const UpdateUserResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['companies'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['zoho-crm'],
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

export type UpdateUserResponse = Schema.Schema.Type<typeof UpdateUserResponseSchema>

export const ActivitiesFilterParamsSchema = ActivitiesFilterSchema
export const ApplicationIdParamsSchema = Schema.String
export const CompaniesFilterParamsSchema = CompaniesFilterSchema
export const CompaniesSortParamsSchema = CompaniesSortSchema
export const ConsumerIdParamsSchema = Schema.String
export const ContactsFilterParamsSchema = ContactsFilterSchema
export const ContactsSortParamsSchema = ContactsSortSchema
export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const FieldsParamsSchema = Schema.NullOr(Schema.String)
export const IdParamsSchema = Schema.String
export const LeadsFilterParamsSchema = LeadsFilterSchema
export const LeadsSortParamsSchema = LeadsSortSchema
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
export const OpportunitiesFilterParamsSchema = OpportunitiesFilterSchema
export const OpportunitiesSortParamsSchema = OpportunitiesSortSchema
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
      filter: Schema.optionalKey(ActivitiesFilterSchema),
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
  response: Schema.toStandardSchemaV1(GetActivitiesResponseSchema),
})

export const postCrmActivitiesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ActivitySchema),
  response: Schema.toStandardSchemaV1(CreateActivityResponseSchema),
})

export const getCrmActivitiesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetActivityResponseSchema),
})

export const deleteCrmActivitiesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteActivityResponseSchema),
})

export const patchCrmActivitiesIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ActivitySchema),
  response: Schema.toStandardSchemaV1(UpdateActivityResponseSchema),
})

export const getCrmCompaniesHandler = defineHandler({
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
      filter: Schema.optionalKey(CompaniesFilterSchema),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals(['created_at', 'updated_at', 'name']).annotate({
              description: 'The field on which to sort the Companies',
              jsonSchemaExamples: ['created_at'],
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
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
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
  response: Schema.toStandardSchemaV1(GetCompaniesResponseSchema),
})

export const postCrmCompaniesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CompanySchema),
  response: Schema.toStandardSchemaV1(CreateCompanyResponseSchema),
})

export const getCrmCompaniesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetCompanyResponseSchema),
})

export const deleteCrmCompaniesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteCompanyResponseSchema),
})

export const patchCrmCompaniesIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(CompanySchema),
  response: Schema.toStandardSchemaV1(UpdateCompanyResponseSchema),
})

export const getCrmContactsHandler = defineHandler({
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
      filter: Schema.optionalKey(ContactsFilterSchema),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              'updated_at',
              'name',
              'first_name',
              'last_name',
              'email',
            ]).annotate({
              description: 'The field on which to sort the Contacts',
              jsonSchemaExamples: ['created_at'],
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
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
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
  response: Schema.toStandardSchemaV1(GetContactsResponseSchema),
})

export const postCrmContactsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ContactSchema),
  response: Schema.toStandardSchemaV1(CreateContactResponseSchema),
})

export const getCrmContactsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetContactResponseSchema),
})

export const deleteCrmContactsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteContactResponseSchema),
})

export const patchCrmContactsIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ContactSchema),
  response: Schema.toStandardSchemaV1(UpdateContactResponseSchema),
})

export const getCrmLeadsHandler = defineHandler({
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
      filter: Schema.optionalKey(LeadsFilterSchema),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              'updated_at',
              'name',
              'first_name',
              'last_name',
              'email',
            ]).annotate({
              description: 'The field on which to sort the Leads',
              jsonSchemaExamples: ['created_at'],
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
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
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
  response: Schema.toStandardSchemaV1(GetLeadsResponseSchema),
})

export const postCrmLeadsHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(LeadSchema),
  response: Schema.toStandardSchemaV1(CreateLeadResponseSchema),
})

export const getCrmLeadsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetLeadResponseSchema),
})

export const deleteCrmLeadsIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteLeadResponseSchema),
})

export const patchCrmLeadsIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(LeadSchema),
  response: Schema.toStandardSchemaV1(UpdateLeadResponseSchema),
})

export const getCrmNotesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetNotesResponseSchema),
})

export const postCrmNotesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(NoteSchema),
  response: Schema.toStandardSchemaV1(CreateNoteResponseSchema),
})

export const getCrmNotesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetNoteResponseSchema),
})

export const deleteCrmNotesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteNoteResponseSchema),
})

export const patchCrmNotesIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(NoteSchema),
  response: Schema.toStandardSchemaV1(UpdateNoteResponseSchema),
})

export const getCrmOpportunitiesHandler = defineHandler({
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
            company_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Company ID to filter on',
                jsonSchemaExamples: ['1234'],
              }),
            ),
            monetary_amount: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({
                  description: 'Monetary amount to filter on',
                  jsonSchemaExamples: [75000],
                }),
            ),
            status: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Status to filter on',
                jsonSchemaExamples: ['Completed'],
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Title of the opportunity to filter on',
                jsonSchemaExamples: ['Tesla deal'],
              }),
            ),
            win_probability: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .annotate({
                  description: 'Win probability to filter on',
                  jsonSchemaExamples: [50],
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['company_id', 'monetary_amount', 'status', 'title', 'win_probability'].includes(
                  key,
                ),
              ),
            ),
          )
          .annotate({ jsonSchemaExamples: [{ monetary_amount: 75000, status: 'Completed' }] }),
      ),
      sort: Schema.StructWithRest(
        Schema.Struct({
          by: Schema.optionalKey(
            Schema.Literals([
              'created_at',
              'updated_at',
              'title',
              'win_probability',
              'monetary_amount',
              'status',
            ]).annotate({
              description: 'The field on which to sort the Opportunities',
              jsonSchemaExamples: ['created_at'],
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
        .annotate({ jsonSchemaExamples: [{ by: 'created_at', direction: 'desc' }] }),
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
  response: Schema.toStandardSchemaV1(GetOpportunitiesResponseSchema),
})

export const postCrmOpportunitiesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OpportunitySchema),
  response: Schema.toStandardSchemaV1(CreateOpportunityResponseSchema),
})

export const getCrmOpportunitiesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetOpportunityResponseSchema),
})

export const deleteCrmOpportunitiesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteOpportunityResponseSchema),
})

export const patchCrmOpportunitiesIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OpportunitySchema),
  response: Schema.toStandardSchemaV1(UpdateOpportunityResponseSchema),
})

export const getCrmPipelinesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetPipelinesResponseSchema),
})

export const postCrmPipelinesHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PipelineSchema),
  response: Schema.toStandardSchemaV1(CreatePipelineResponseSchema),
})

export const getCrmPipelinesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetPipelineResponseSchema),
})

export const deleteCrmPipelinesIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeletePipelineResponseSchema),
})

export const patchCrmPipelinesIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(PipelineSchema),
  response: Schema.toStandardSchemaV1(UpdatePipelineResponseSchema),
})

export const getCrmUsersHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetUsersResponseSchema),
})

export const postCrmUsersHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(CreateUserResponseSchema),
})

export const getCrmUsersIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(GetUserResponseSchema),
})

export const deleteCrmUsersIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DeleteUserResponseSchema),
})

export const patchCrmUsersIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UpdateUserResponseSchema),
})
