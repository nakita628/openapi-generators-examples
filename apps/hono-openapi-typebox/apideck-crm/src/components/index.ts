import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ActivitiesFilterSchema = Type.Object(
  {
    updated_since: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-09-30T07:43:32.000Z'] }),
    ),
  },
  {
    ref: 'ActivitiesFilter',
    additionalProperties: false,
    examples: [{ updated_since: '2020-09-30T07:43:32.000Z' }],
  },
)

export type ActivitiesFilter = Static<typeof ActivitiesFilterSchema>

export const ActivityAttendeeSchema = Type.Object(
  {
    contact_id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    email_address: Type.Optional(
      Type.Union([Type.String({ examples: ['elon@musk.com'] }), Type.Null()]),
    ),
    first_name: Type.Optional(Type.Union([Type.String({ examples: ['Elon'] }), Type.Null()])),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    is_organizer: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    last_name: Type.Optional(Type.Union([Type.String({ examples: ['Musk'] }), Type.Null()])),
    middle_name: Type.Optional(Type.Union([Type.String({ examples: ['D.'] }), Type.Null()])),
    name: Type.Optional(Type.String({ minLength: 1, examples: ['Elon Musk'] })),
    prefix: Type.Optional(Type.Union([Type.String({ examples: ['Mr.'] }), Type.Null()])),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('accepted'), Type.Literal('tentative'), Type.Literal('declined')],
          { examples: ['accepted'] },
        ),
        Type.Null(),
      ]),
    ),
    suffix: Type.Optional(Type.Union([Type.String({ examples: ['PhD'] }), Type.Null()])),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    user_id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
  },
  { ref: 'ActivityAttendee', additionalProperties: false },
)

export type ActivityAttendee = Static<typeof ActivityAttendeeSchema>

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
  { ref: 'CustomField', additionalProperties: false },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const RowVersionSchema = Type.Union([
  Type.String({
    ref: 'RowVersion',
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
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const ActivitySchema = Type.Object(
  {
    account_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    activity_date: Type.Optional(
      Type.Union([Type.String({ examples: ['2021-05-01'] }), Type.Null()]),
    ),
    activity_datetime: Type.Optional(
      Type.Union([Type.String({ examples: ['2021-05-01T12:00:00.000Z'] }), Type.Null()]),
    ),
    all_day_event: Type.Optional(Type.Boolean({ examples: [false] })),
    archived: Type.Optional(Type.Boolean({ examples: [false] })),
    asset_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    attendees: Type.Optional(Type.Array(ActivityAttendeeSchema)),
    campaign_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    case_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    child: Type.Optional(Type.Boolean({ examples: [false] })),
    company_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    contact_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    contract_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    created_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    custom_object_id: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'] }), Type.Null()]),
    ),
    deleted: Type.Optional(Type.Boolean({ examples: [false] })),
    description: Type.Optional(
      Type.Union([Type.String({ examples: ['More info about the meeting'] }), Type.Null()]),
    ),
    done: Type.Optional(
      Type.Boolean({ description: 'Whether the Activity is done or not', examples: [false] }),
    ),
    downstream_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The third-party API ID of original entity',
          examples: ['12345'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    duration_minutes: Type.Optional(
      Type.Union([Type.Integer({ examples: [30], readOnly: true }), Type.Null()]),
    ),
    duration_seconds: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, examples: [1800] }), Type.Null()]),
    ),
    end_date: Type.Optional(Type.Union([Type.String({ examples: ['2021-05-01'] }), Type.Null()])),
    end_datetime: Type.Optional(
      Type.Union([Type.String({ examples: ['2021-05-01T12:30:00.000Z'] }), Type.Null()]),
    ),
    event_sub_type: Type.Optional(
      Type.Union([Type.String({ examples: ['debrief'] }), Type.Null()]),
    ),
    group_event: Type.Optional(Type.Boolean({ examples: [true] })),
    group_event_type: Type.Optional(
      Type.Union([Type.String({ examples: ['Proposed'] }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    lead_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    location: Type.Optional(Type.Union([Type.String({ examples: ['Space'] }), Type.Null()])),
    location_address: Type.Optional(AddressSchema),
    note: Type.Optional(
      Type.Union([Type.String({ examples: ['An internal note about the meeting'] }), Type.Null()]),
    ),
    opportunity_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    owner_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    private: Type.Optional(Type.Boolean({ examples: [true] })),
    product_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    recurrent: Type.Optional(Type.Boolean({ examples: [false] })),
    reminder_datetime: Type.Optional(
      Type.Union([Type.String({ examples: ['2021-05-01T17:00:00.000Z'] }), Type.Null()]),
    ),
    reminder_set: Type.Optional(Type.Union([Type.Boolean({ examples: [false] }), Type.Null()])),
    show_as: Type.Optional(
      Type.Union([Type.Literal('free'), Type.Literal('busy')], { examples: ['busy'] }),
    ),
    solution_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    start_datetime: Type.Optional(
      Type.Union([Type.String({ examples: ['2021-05-01T12:00:00.000Z'] }), Type.Null()]),
    ),
    title: Type.Optional(Type.Union([Type.String({ examples: ['Meeting'] }), Type.Null()])),
    type: Type.Union(
      [
        Type.Literal('call'),
        Type.Literal('meeting'),
        Type.Literal('email'),
        Type.Literal('note'),
        Type.Literal('task'),
        Type.Literal('deadline'),
        Type.Literal('send-letter'),
        Type.Literal('send-quote'),
        Type.Literal('other'),
      ],
      { examples: ['meeting'] },
    ),
    updated_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    user_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    video_conference_id: Type.Optional(Type.String({ examples: ['zoom:88120759396'] })),
    video_conference_url: Type.Optional(
      Type.String({ examples: ['https://us02web.zoom.us/j/88120759396'] }),
    ),
  },
  { ref: 'Activity', additionalProperties: false },
)

export type Activity = Static<typeof ActivitySchema>

export const BadRequestResponseSchema = Type.Object(
  {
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
  },
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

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
      ref: 'Currency',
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
  { ref: 'BankAccount', additionalProperties: false },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const CompaniesFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the company to filter on', examples: ['SpaceX'] }),
    ),
  },
  { ref: 'CompaniesFilter', additionalProperties: false, examples: [{ name: 'SpaceX' }] },
)

export type CompaniesFilter = Static<typeof CompaniesFilterSchema>

export const SortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'SortDirection',
    description: 'The direction in which to sort the results',
    default: 'asc',
  }),
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const CompaniesSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([Type.Literal('created_at'), Type.Literal('updated_at'), Type.Literal('name')], {
        description: 'The field on which to sort the Companies',
        examples: ['created_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'CompaniesSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type CompaniesSort = Static<typeof CompaniesSortSchema>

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
  { ref: 'Email', additionalProperties: false },
)

export type Email = Static<typeof EmailSchema>

export const FirstNameSchema = Type.Union([
  Type.String({
    ref: 'FirstName',
    description: 'The first name of the person.',
    examples: ['Elon'],
  }),
  Type.Null(),
])

export type FirstName = Static<typeof FirstNameSchema>

export const LastNameSchema = Type.Union([
  Type.String({ ref: 'LastName', description: 'The last name of the person.', examples: ['Musk'] }),
  Type.Null(),
])

export type LastName = Static<typeof LastNameSchema>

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
  { ref: 'PhoneNumber', additionalProperties: false },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const SocialLinkSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String({ examples: ['twitter'] }), Type.Null()])),
    url: Type.String({ minLength: 1, examples: ['https://www.twitter.com/apideck-io'] }),
  },
  { ref: 'SocialLink', additionalProperties: false },
)

export type SocialLink = Static<typeof SocialLinkSchema>

export const TagsSchema = Type.Array(Type.String(), { ref: 'Tags', examples: [['New']] })

export type Tags = Static<typeof TagsSchema>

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
  { ref: 'Website', additionalProperties: false },
)

export type Website = Static<typeof WebsiteSchema>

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
  { ref: 'Company', additionalProperties: false },
)

export type Company = Static<typeof CompanySchema>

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
  { ref: 'Contact', additionalProperties: false },
)

export type Contact = Static<typeof ContactSchema>

export const ContactsFilterSchema = Type.Object(
  {
    company_id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the associated company of the contact to filter on',
        examples: ['12345'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email of the contact to filter on',
        examples: ['elon@tesla.com'],
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the contact to filter on', examples: ['Elon'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the contact to filter on', examples: ['Musk'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the contact to filter on', examples: ['Elon Musk'] }),
    ),
  },
  {
    ref: 'ContactsFilter',
    additionalProperties: false,
    examples: [
      { company_id: '12345', email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' },
    ],
  },
)

export type ContactsFilter = Static<typeof ContactsFilterSchema>

export const ContactsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union(
        [
          Type.Literal('created_at'),
          Type.Literal('updated_at'),
          Type.Literal('name'),
          Type.Literal('first_name'),
          Type.Literal('last_name'),
          Type.Literal('email'),
        ],
        { description: 'The field on which to sort the Contacts', examples: ['created_at'] },
      ),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'ContactsSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type ContactsSort = Static<typeof ContactsSortSchema>

export const UnifiedIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
  },
  { ref: 'UnifiedId' },
)

export type UnifiedId = Static<typeof UnifiedIdSchema>

export const CreateActivityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['activities'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateActivityResponse' },
)

export type CreateActivityResponse = Static<typeof CreateActivityResponseSchema>

export const CreateCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateCompanyResponse' },
)

export type CreateCompanyResponse = Static<typeof CreateCompanyResponseSchema>

export const CreateContactResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['contacts'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateContactResponse' },
)

export type CreateContactResponse = Static<typeof CreateContactResponseSchema>

export const CreateLeadResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateLeadResponse' },
)

export type CreateLeadResponse = Static<typeof CreateLeadResponseSchema>

export const CreateNoteResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['notes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateNoteResponse' },
)

export type CreateNoteResponse = Static<typeof CreateNoteResponseSchema>

export const CreateOpportunityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['opportunities'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateOpportunityResponse' },
)

export type CreateOpportunityResponse = Static<typeof CreateOpportunityResponseSchema>

export const CreatePipelineResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['pipelines'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreatePipelineResponse' },
)

export type CreatePipelineResponse = Static<typeof CreatePipelineResponseSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['users'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const CrmEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('crm.activity.created'),
    Type.Literal('crm.activity.updated'),
    Type.Literal('crm.activity.deleted'),
    Type.Literal('crm.company.created'),
    Type.Literal('crm.company.updated'),
    Type.Literal('crm.company.deleted'),
    Type.Literal('crm.contact.created'),
    Type.Literal('crm.contact.updated'),
    Type.Literal('crm.contact.deleted'),
    Type.Literal('crm.lead.created'),
    Type.Literal('crm.lead.updated'),
    Type.Literal('crm.lead.deleted'),
    Type.Literal('crm.note.created'),
    Type.Literal('crm.note.updated'),
    Type.Literal('crm.note.deleted'),
    Type.Literal('crm.opportunity.created'),
    Type.Literal('crm.opportunity.updated'),
    Type.Literal('crm.opportunity.deleted'),
  ],
  { ref: 'CrmEventType', examples: ['crm.company.created'] },
)

export type CrmEventType = Static<typeof CrmEventTypeSchema>

export const CrmWebhookEventSchema = Type.Intersect(
  [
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
    Type.Object({ event_type: Type.Optional(CrmEventTypeSchema) }),
  ],
  { ref: 'CrmWebhookEvent' },
)

export type CrmWebhookEvent = Static<typeof CrmWebhookEventSchema>

export const DeleteActivityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['activities'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteActivityResponse' },
)

export type DeleteActivityResponse = Static<typeof DeleteActivityResponseSchema>

export const DeleteCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteCompanyResponse' },
)

export type DeleteCompanyResponse = Static<typeof DeleteCompanyResponseSchema>

export const DeleteContactResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['contacts'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteContactResponse' },
)

export type DeleteContactResponse = Static<typeof DeleteContactResponseSchema>

export const DeleteLeadResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteLeadResponse' },
)

export type DeleteLeadResponse = Static<typeof DeleteLeadResponseSchema>

export const DeleteNoteResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['notes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteNoteResponse' },
)

export type DeleteNoteResponse = Static<typeof DeleteNoteResponseSchema>

export const DeleteOpportunityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteOpportunityResponse' },
)

export type DeleteOpportunityResponse = Static<typeof DeleteOpportunityResponseSchema>

export const DeletePipelineResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeletePipelineResponse' },
)

export type DeletePipelineResponse = Static<typeof DeletePipelineResponseSchema>

export const DeleteUserResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['users'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteUserResponse' },
)

export type DeleteUserResponse = Static<typeof DeleteUserResponseSchema>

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
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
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
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetActivitiesResponseSchema = Type.Object(
  {
    data: Type.Array(ActivitySchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['activities'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetActivitiesResponse' },
)

export type GetActivitiesResponse = Static<typeof GetActivitiesResponseSchema>

export const GetActivityResponseSchema = Type.Object(
  {
    data: ActivitySchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['activities'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetActivityResponse' },
)

export type GetActivityResponse = Static<typeof GetActivityResponseSchema>

export const GetCompaniesResponseSchema = Type.Object(
  {
    data: Type.Array(CompanySchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCompaniesResponse' },
)

export type GetCompaniesResponse = Static<typeof GetCompaniesResponseSchema>

export const GetCompanyResponseSchema = Type.Object(
  {
    data: CompanySchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCompanyResponse' },
)

export type GetCompanyResponse = Static<typeof GetCompanyResponseSchema>

export const GetContactResponseSchema = Type.Object(
  {
    data: ContactSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetContactResponse' },
)

export type GetContactResponse = Static<typeof GetContactResponseSchema>

export const GetContactsResponseSchema = Type.Object(
  {
    data: Type.Array(ContactSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['contacts'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetContactsResponse' },
)

export type GetContactsResponse = Static<typeof GetContactsResponseSchema>

export const LeadSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    company_id: Type.Optional(Type.Union([Type.String({ examples: ['2'] }), Type.Null()])),
    company_name: Type.Union([Type.String({ examples: ['Spacex'] }), Type.Null()]),
    contact_id: Type.Optional(Type.Union([Type.String({ examples: ['2'] }), Type.Null()])),
    created_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    description: Type.Optional(Type.Union([Type.String({ examples: ['A thinker'] }), Type.Null()])),
    emails: Type.Optional(Type.Array(EmailSchema)),
    fax: Type.Optional(Type.Union([Type.String({ examples: ['+12129876543'] }), Type.Null()])),
    first_name: Type.Optional(Type.Union([Type.String({ examples: ['Elon'] }), Type.Null()])),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    language: Type.Optional(
      Type.Union([
        Type.String({
          description: 'language code according to ISO 639-1. For the United States - EN',
          examples: ['EN'],
        }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(Type.Union([Type.String({ examples: ['Musk'] }), Type.Null()])),
    lead_source: Type.Optional(Type.Union([Type.String({ examples: ['Cold Call'] }), Type.Null()])),
    monetary_amount: Type.Optional(Type.Union([Type.Number({ examples: [75000] }), Type.Null()])),
    name: Type.String({ minLength: 1, examples: ['Elon Musk'] }),
    owner_id: Type.Optional(Type.String({ examples: ['54321'] })),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    prefix: Type.Optional(Type.Union([Type.String({ examples: ['Sir'] }), Type.Null()])),
    social_links: Type.Optional(Type.Array(SocialLinkSchema)),
    status: Type.Optional(Type.Union([Type.String({ examples: ['New'] }), Type.Null()])),
    tags: Type.Optional(TagsSchema),
    title: Type.Optional(Type.Union([Type.String({ examples: ['CEO'] }), Type.Null()])),
    updated_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    websites: Type.Optional(Type.Array(WebsiteSchema)),
  },
  { ref: 'Lead', additionalProperties: false },
)

export type Lead = Static<typeof LeadSchema>

export const GetLeadResponseSchema = Type.Object(
  {
    data: LeadSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetLeadResponse' },
)

export type GetLeadResponse = Static<typeof GetLeadResponseSchema>

export const GetLeadsResponseSchema = Type.Object(
  {
    data: Type.Array(LeadSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetLeadsResponse' },
)

export type GetLeadsResponse = Static<typeof GetLeadsResponseSchema>

export const NoteSchema = Type.Object(
  {
    active: Type.Optional(Type.Union([Type.Boolean({ examples: [true] }), Type.Null()])),
    company_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    contact_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    content: Type.Optional(Type.String({ examples: ['Office hours are 9AM-6PM'] })),
    created_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    created_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    lead_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    opportunity_id: Type.Optional(Type.Union([Type.String({ examples: ['12345'] }), Type.Null()])),
    owner_id: Type.Optional(Type.String({ examples: ['12345'] })),
    title: Type.Optional(Type.String({ examples: ['Meeting Notes'] })),
    updated_at: Type.Optional(
      Type.String({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
    updated_by: Type.Optional(
      Type.Union([Type.String({ examples: ['12345'], readOnly: true }), Type.Null()]),
    ),
  },
  { ref: 'Note', additionalProperties: false },
)

export type Note = Static<typeof NoteSchema>

export const GetNoteResponseSchema = Type.Object(
  {
    data: NoteSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['notes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetNoteResponse' },
)

export type GetNoteResponse = Static<typeof GetNoteResponseSchema>

export const GetNotesResponseSchema = Type.Object(
  {
    data: Type.Array(NoteSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['notes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetNotesResponse' },
)

export type GetNotesResponse = Static<typeof GetNotesResponseSchema>

export const OpportunitySchema = Type.Object(
  {
    close_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date',
          description:
            'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
          examples: ['2020-10-30'],
        }),
        Type.Null(),
      ]),
    ),
    company_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the company associated with the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    company_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the company associated with the opportunity.',
          examples: ['Copper'],
        }),
        Type.Null(),
      ]),
    ),
    contact_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the contact associated with the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    contact_ids: Type.Optional(
      Type.Array(Type.String({ examples: ['12345'] }), {
        description:
          'An array of unique identifiers of all contacts associated with the opportunity.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the opportunity was created.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    created_by: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the user who created the opportunity.',
          examples: ['12345'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Array(CustomFieldSchema)),
    date_last_contacted: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the opportunity was last contacted.',
          examples: ['2020-09-30T00:00:00.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    date_lead_created: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the lead associated with the opportunity was created.',
          examples: ['2020-09-30T00:00:00.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    date_stage_changed: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the stage of the opportunity was last changed.',
          examples: ['2020-09-30T00:00:00.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the opportunity has been deleted.',
        examples: [false],
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the opportunity.',
          examples: [
            'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    expected_revenue: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The expected revenue from the opportunity',
          examples: [75000],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A unique identifier for the opportunity.',
        examples: ['12345'],
        readOnly: true,
      }),
    ),
    interaction_count: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The number of interactions with the opportunity.',
          examples: [0],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    last_activity_at: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The date and time of the last activity associated with the opportunity.',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lead_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the lead associated with the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    lead_source: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The source of the lead associated with the opportunity.',
          examples: ['Website'],
        }),
        Type.Null(),
      ]),
    ),
    loss_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason why the opportunity was lost.',
          examples: ['No budget'],
        }),
        Type.Null(),
      ]),
    ),
    loss_reason_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the reason why the opportunity was lost.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    monetary_amount: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The monetary value associated with the opportunity',
          examples: [75000],
        }),
        Type.Null(),
      ]),
    ),
    owner_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the user who owns the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    pipeline_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the pipeline associated with the opportunity',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    pipeline_stage_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier of the stage in the pipeline associated with the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    primary_contact_id: Type.Union([
      Type.String({
        description:
          'The unique identifier of the primary contact associated with the opportunity.',
        examples: ['12345'],
      }),
      Type.Null(),
    ]),
    priority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority level of the opportunity.', examples: ['None'] }),
        Type.Null(),
      ]),
    ),
    source_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the source of the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    stage_last_changed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the stage of the opportunity was last changed.',
          examples: ['2020-09-30T07:43:32.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([
        Type.String({ description: 'The current status of the opportunity.', examples: ['Open'] }),
        Type.Null(),
      ]),
    ),
    status_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the current status of the opportunity.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(TagsSchema),
    title: Type.String({
      minLength: 1,
      description: 'The title or name of the opportunity.',
      examples: ['New Rocket'],
    }),
    type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of the opportunity',
          examples: ['Existing Customer - Upgrade'],
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the opportunity was last updated.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    updated_by: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the user who last updated the opportunity.',
          examples: ['12345'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    win_probability: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The probability of winning the opportunity, expressed as a percentage.',
          examples: [40],
        }),
        Type.Null(),
      ]),
    ),
    won_reason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reason why the opportunity was won.',
          examples: ['Best pitch'],
        }),
        Type.Null(),
      ]),
    ),
    won_reason_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the reason why the opportunity was won.',
          examples: ['12345'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Opportunity', additionalProperties: false },
)

export type Opportunity = Static<typeof OpportunitySchema>

export const GetOpportunitiesResponseSchema = Type.Object(
  {
    data: Type.Array(OpportunitySchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['opportunities'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOpportunitiesResponse' },
)

export type GetOpportunitiesResponse = Static<typeof GetOpportunitiesResponseSchema>

export const GetOpportunityResponseSchema = Type.Object(
  {
    data: OpportunitySchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['opportunities'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetOpportunityResponse' },
)

export type GetOpportunityResponse = Static<typeof GetOpportunityResponseSchema>

export const PipelineSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ examples: [false] })),
    archived: Type.Optional(Type.Boolean({ examples: [false] })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the object was created.',
        examples: ['2020-09-30T07:43:32.000Z'],
        readOnly: true,
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    display_order: Type.Optional(Type.Integer({ examples: [1] })),
    id: Type.Optional(Type.String({ examples: ['default'] })),
    name: Type.String({ minLength: 1, examples: ['Sales Pipeline'] }),
    stages: Type.Optional(
      Type.Array(
        Type.Object(
          {
            display_order: Type.Optional(Type.Integer({ examples: [1] })),
            id: Type.Optional(Type.String({ examples: ['contractsent'], readOnly: true })),
            name: Type.Optional(Type.String({ examples: ['Contract Sent'] })),
            value: Type.Optional(Type.String({ examples: ['CONTRACT_SENT'] })),
            win_probability: Type.Optional(
              Type.Integer({
                description:
                  'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                examples: [50],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the object was last updated.',
          examples: ['2020-09-30T07:43:32.000Z'],
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    win_probability_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'Pipeline', additionalProperties: false },
)

export type Pipeline = Static<typeof PipelineSchema>

export const GetPipelineResponseSchema = Type.Object(
  {
    data: PipelineSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['pipelines'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPipelineResponse' },
)

export type GetPipelineResponse = Static<typeof GetPipelineResponseSchema>

export const GetPipelinesResponseSchema = Type.Object(
  {
    data: Type.Array(PipelineSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['pipelines'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetPipelinesResponse' },
)

export type GetPipelinesResponse = Static<typeof GetPipelinesResponseSchema>

export const UserSchema = Type.Object(
  {
    addresses: Type.Optional(Type.Array(AddressSchema)),
    company_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the company.', examples: ['SpaceX'] }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.String({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    department: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
          examples: ['R&D'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'A description of the object.', examples: ['A description'] }),
        Type.Null(),
      ]),
    ),
    division: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The division the person is currently in. Usually a collection of departments or teams or regions.',
          examples: ['Europe'],
        }),
        Type.Null(),
      ]),
    ),
    emails: Type.Array(EmailSchema),
    employee_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
          examples: ['123456-AB'],
        }),
        Type.Null(),
      ]),
    ),
    first_name: Type.Optional(FirstNameSchema),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    image: Type.Optional(
      Type.Union([
        Type.String({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] }),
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
    last_name: Type.Optional(LastNameSchema),
    parent_id: Type.Optional(Type.Union([Type.String({ examples: ['54321'] }), Type.Null()])),
    password: Type.Optional(Type.String({ examples: ['supersecretpassword'], writeOnly: true })),
    phone_numbers: Type.Optional(Type.Array(PhoneNumberSchema)),
    status: Type.Optional(Type.Union([Type.String({ examples: ['active'] }), Type.Null()])),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'The job title of the person.', examples: ['CEO'] }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.String({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
    ),
    username: Type.Optional(Type.Union([Type.String({ examples: ['masterofcoin'] }), Type.Null()])),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const GetUserResponseSchema = Type.Object(
  {
    data: UserSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetUserResponse' },
)

export type GetUserResponse = Static<typeof GetUserResponseSchema>

export const GetUsersResponseSchema = Type.Object(
  {
    data: Type.Array(UserSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['users'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetUsersResponse' },
)

export type GetUsersResponse = Static<typeof GetUsersResponseSchema>

export const LeadsFilterSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'E-mail of the lead to filter on', examples: ['elon@tesla.com'] }),
    ),
    first_name: Type.Optional(
      Type.String({ description: 'First name of the lead to filter on', examples: ['Elon'] }),
    ),
    last_name: Type.Optional(
      Type.String({ description: 'Last name of the lead to filter on', examples: ['Musk'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the lead to filter on', examples: ['Elon Musk'] }),
    ),
  },
  {
    ref: 'LeadsFilter',
    additionalProperties: false,
    examples: [{ email: 'elon@tesla.com', first_name: 'Elon', last_name: 'Musk' }],
  },
)

export type LeadsFilter = Static<typeof LeadsFilterSchema>

export const LeadsSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union(
        [
          Type.Literal('created_at'),
          Type.Literal('updated_at'),
          Type.Literal('name'),
          Type.Literal('first_name'),
          Type.Literal('last_name'),
          Type.Literal('email'),
        ],
        { description: 'The field on which to sort the Leads', examples: ['created_at'] },
      ),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'LeadsSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type LeadsSort = Static<typeof LeadsSortSchema>

export const NotFoundResponseSchema = Type.Object(
  {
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
  },
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object(
  {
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
  },
  { ref: 'NotImplementedResponse' },
)

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const OpportunitiesFilterSchema = Type.Object(
  {
    company_id: Type.Optional(
      Type.String({ description: 'Company ID to filter on', examples: ['1234'] }),
    ),
    monetary_amount: Type.Optional(
      Type.Number({ description: 'Monetary amount to filter on', examples: [75000] }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Status to filter on', examples: ['Completed'] }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Title of the opportunity to filter on',
        examples: ['Tesla deal'],
      }),
    ),
    win_probability: Type.Optional(
      Type.Number({ description: 'Win probability to filter on', examples: [50] }),
    ),
  },
  {
    ref: 'OpportunitiesFilter',
    additionalProperties: false,
    examples: [{ monetary_amount: 75000, status: 'Completed' }],
  },
)

export type OpportunitiesFilter = Static<typeof OpportunitiesFilterSchema>

export const OpportunitiesSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union(
        [
          Type.Literal('created_at'),
          Type.Literal('updated_at'),
          Type.Literal('title'),
          Type.Literal('win_probability'),
          Type.Literal('monetary_amount'),
          Type.Literal('status'),
        ],
        { description: 'The field on which to sort the Opportunities', examples: ['created_at'] },
      ),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'OpportunitiesSort',
    additionalProperties: false,
    examples: [{ by: 'created_at', direction: 'desc' }],
  },
)

export type OpportunitiesSort = Static<typeof OpportunitiesSortSchema>

export const PaymentRequiredResponseSchema = Type.Object(
  {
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
  },
  { ref: 'PaymentRequiredResponse' },
)

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = Type.Object(
  {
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
  },
  { ref: 'TooManyRequestsResponse' },
)

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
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
  },
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object(
  {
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
  },
  { ref: 'UnexpectedErrorResponse' },
)

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object(
  {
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
  },
  { ref: 'UnprocessableResponse' },
)

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateActivityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['activities'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateActivityResponse' },
)

export type UpdateActivityResponse = Static<typeof UpdateActivityResponseSchema>

export const UpdateCompanyResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateCompanyResponse' },
)

export type UpdateCompanyResponse = Static<typeof UpdateCompanyResponseSchema>

export const UpdateContactResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['contacts'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateContactResponse' },
)

export type UpdateContactResponse = Static<typeof UpdateContactResponseSchema>

export const UpdateLeadResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateLeadResponse' },
)

export type UpdateLeadResponse = Static<typeof UpdateLeadResponseSchema>

export const UpdateNoteResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['notes'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateNoteResponse' },
)

export type UpdateNoteResponse = Static<typeof UpdateNoteResponseSchema>

export const UpdateOpportunityResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateOpportunityResponse' },
)

export type UpdateOpportunityResponse = Static<typeof UpdateOpportunityResponseSchema>

export const UpdatePipelineResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['pipelines'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdatePipelineResponse' },
)

export type UpdatePipelineResponse = Static<typeof UpdatePipelineResponseSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['companies'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['zoho-crm'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateUserResponse' },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const ActivitiesFilterParamsSchema = resolver(toStandardSchemaV1(ActivitiesFilterSchema))
export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CompaniesFilterParamsSchema = resolver(toStandardSchemaV1(CompaniesFilterSchema))
export const CompaniesSortParamsSchema = resolver(toStandardSchemaV1(CompaniesSortSchema))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContactsFilterParamsSchema = resolver(toStandardSchemaV1(ContactsFilterSchema))
export const ContactsSortParamsSchema = resolver(toStandardSchemaV1(ContactsSortSchema))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LeadsFilterParamsSchema = resolver(toStandardSchemaV1(LeadsFilterSchema))
export const LeadsSortParamsSchema = resolver(toStandardSchemaV1(LeadsSortSchema))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
    ),
  ),
)
export const OpportunitiesFilterParamsSchema = resolver(
  toStandardSchemaV1(OpportunitiesFilterSchema),
)
export const OpportunitiesSortParamsSchema = resolver(toStandardSchemaV1(OpportunitiesSortSchema))
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateActivityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateActivityResponseSchema)) },
  },
  description: 'Activity created',
}
export const CreateCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateCompanyResponseSchema)) },
  },
  description: 'Company created',
}
export const CreateContactResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateContactResponseSchema)) },
  },
  description: 'Contact created',
}
export const CreateLeadResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateLeadResponseSchema)) },
  },
  description: 'Lead created',
}
export const CreateNoteResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateNoteResponseSchema)) },
  },
  description: 'Note created',
}
export const CreateOpportunityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateOpportunityResponseSchema)) },
  },
  description: 'Opportunity created',
}
export const CreatePipelineResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreatePipelineResponseSchema)) },
  },
  description: 'Pipeline created',
}
export const CreateUserResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateUserResponseSchema)) },
  },
  description: 'User created',
}
export const DeleteActivityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteActivityResponseSchema)) },
  },
  description: 'Activity deleted',
}
export const DeleteCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteCompanyResponseSchema)) },
  },
  description: 'Company deleted',
}
export const DeleteContactResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteContactResponseSchema)) },
  },
  description: 'Contact deleted',
}
export const DeleteLeadResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteLeadResponseSchema)) },
  },
  description: 'Lead deleted',
}
export const DeleteNoteResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteNoteResponseSchema)) },
  },
  description: 'Note deleted',
}
export const DeleteOpportunityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteOpportunityResponseSchema)) },
  },
  description: 'Opportunity deleted',
}
export const DeletePipelineResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeletePipelineResponseSchema)) },
  },
  description: 'Pipeline deleted',
}
export const DeleteUserResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteUserResponseSchema)) },
  },
  description: 'User deleted',
}
export const GetActivitiesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetActivitiesResponseSchema)) },
  },
  description: 'Activities',
}
export const GetActivityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetActivityResponseSchema)) },
  },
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCompaniesResponseSchema)) },
  },
  description: 'Companies',
}
export const GetCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCompanyResponseSchema)) },
  },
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetContactResponseSchema)) },
  },
  description: 'Contact',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    lead: { operationId: 'leadsOne', parameters: { id: '$response.body#/data/lead_id' } },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetContactsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetContactsResponseSchema)) },
  },
  description: 'Contacts',
}
export const GetCrmLeadResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetLeadResponseSchema)) } },
  description: 'Lead',
  links: {
    company: { operationId: 'companiesOne', parameters: { id: '$response.body#/data/company_id' } },
    contact: { operationId: 'contactsOne', parameters: { id: '$response.body#/data/contact_id' } },
    owner: { operationId: 'usersOne', parameters: { id: '$response.body#/data/owner_id' } },
  },
}
export const GetLeadsResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetLeadsResponseSchema)) } },
  description: 'Leads',
}
export const GetNoteResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetNoteResponseSchema)) } },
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetNotesResponseSchema)) } },
  description: 'Notes',
}
export const GetOpportunitiesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetOpportunitiesResponseSchema)) },
  },
  description: 'Opportunities',
}
export const GetOpportunityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetOpportunityResponseSchema)) },
  },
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPipelineResponseSchema)) },
  },
  description: 'Pipeline',
}
export const GetPipelinesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetPipelinesResponseSchema)) },
  },
  description: 'Pipelines',
}
export const GetUserResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetUserResponseSchema)) } },
  description: 'User',
}
export const GetUsersResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetUsersResponseSchema)) } },
  description: 'Users',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotImplementedResponseSchema)) },
  },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TooManyRequestsResponseSchema)) },
  },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnexpectedErrorResponseSchema)) },
  },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprocessableResponseSchema)) },
  },
  description: 'Unprocessable',
}
export const UpdateActivityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateActivityResponseSchema)) },
  },
  description: 'Activity updated',
}
export const UpdateCompanyResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateCompanyResponseSchema)) },
  },
  description: 'Company updated',
}
export const UpdateContactResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateContactResponseSchema)) },
  },
  description: 'Contact updated',
}
export const UpdateLeadResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateLeadResponseSchema)) },
  },
  description: 'Lead updated',
}
export const UpdateNoteResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateNoteResponseSchema)) },
  },
  description: 'Note updated',
}
export const UpdateOpportunityResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateOpportunityResponseSchema)) },
  },
  description: 'Opportunity updated',
}
export const UpdatePipelineResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdatePipelineResponseSchema)) },
  },
  description: 'Pipeline updated',
}
export const UpdateUserResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateUserResponseSchema)) },
  },
  description: 'User updated',
}
