import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CurrencySchema = Schema.Literals([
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
  'BIF',
  'BMD',
  'BND',
  'BOB',
  'BRL',
  'BSD',
  'BWP',
  'BYN',
  'BZD',
  'CAD',
  'CDF',
  'CHF',
  'CLF',
  'CLP',
  'CNY',
  'COP',
  'CRC',
  'CVE',
  'CZK',
  'DJF',
  'DKK',
  'DOP',
  'DZD',
  'EGP',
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
  'ISK',
  'JMD',
  'JPY',
  'KES',
  'KGS',
  'KHR',
  'KMF',
  'KRW',
  'KYD',
  'KZT',
  'LAK',
  'LBP',
  'LKR',
  'LRD',
  'LSL',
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
  'MYR',
  'MZN',
  'NAD',
  'NGN',
  'NIO',
  'NOK',
  'NPR',
  'NZD',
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
  'SEK',
  'SGD',
  'SHP',
  'SLL',
  'SOS',
  'SRD',
  'STD',
  'SYP',
  'SZL',
  'THB',
  'TJS',
  'TND',
  'TOP',
  'TRY',
  'TTD',
  'TWD',
  'TZS',
  'UAH',
  'UGX',
  'USD',
  'UYU',
  'UZS',
  'VND',
  'VUV',
  'WST',
  'XAF',
  'XCD',
  'XOF',
  'XPF',
  'YER',
  'ZAR',
  'ZMW',
])
  .annotate({ jsonSchemaExamples: ['USD'] })
  .annotate({ identifier: 'Currency' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const PaymentTermObjectSchema = Schema.Struct({
  term_type: Schema.Literals([
    'due_on_receipt',
    'net',
    'end_of_month',
    'net_end_of_month',
    'days_end_of_month',
    'day_of_month',
  ]).annotate({
    description:
      'The type of payment term. It decides which other fields are accepted and returned.',
    jsonSchemaExamples: ['net'],
  }),
  days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(365),
    ).annotate({
      description:
        'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
      jsonSchemaExamples: [30],
    }),
  ),
  day_of_month: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(31),
    ).annotate({
      description:
        'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
      jsonSchemaExamples: [15],
    }),
  ),
  month_offset: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(12),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
      jsonSchemaExamples: [1],
    }),
})
  .annotate({
    description:
      'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
  })
  .annotate({ identifier: 'PaymentTermObject' })

export type PaymentTermObject = Schema.Schema.Type<typeof PaymentTermObjectSchema>

export const CountryOrNullSchema = Schema.NullOr(
  Schema.Literals([
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AO',
    'AQ',
    'AR',
    'AS',
    'AT',
    'AU',
    'AW',
    'AX',
    'AZ',
    'BA',
    'BB',
    'BD',
    'BE',
    'BF',
    'BG',
    'BH',
    'BI',
    'BJ',
    'BL',
    'BM',
    'BN',
    'BO',
    'BQ',
    'BR',
    'BS',
    'BT',
    'BV',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CC',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CU',
    'CV',
    'CW',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'FM',
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GF',
    'GG',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GP',
    'GQ',
    'GR',
    'GS',
    'GT',
    'GU',
    'GW',
    'GY',
    'HK',
    'HM',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IR',
    'IS',
    'IT',
    'JE',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KP',
    'KR',
    'KW',
    'KY',
    'KZ',
    'LA',
    'LB',
    'LC',
    'LI',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MC',
    'MD',
    'ME',
    'MF',
    'MG',
    'MH',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
    'MP',
    'MQ',
    'MR',
    'MS',
    'MT',
    'MU',
    'MV',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NF',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PF',
    'PG',
    'PH',
    'PK',
    'PL',
    'PM',
    'PN',
    'PR',
    'PS',
    'PT',
    'PW',
    'PY',
    'QA',
    'RE',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SD',
    'SE',
    'SG',
    'SH',
    'SI',
    'SJ',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'SS',
    'ST',
    'SV',
    'SX',
    'SY',
    'SZ',
    'TC',
    'TD',
    'TF',
    'TG',
    'TH',
    'TJ',
    'TK',
    'TL',
    'TM',
    'TN',
    'TO',
    'TR',
    'TT',
    'TV',
    'TW',
    'TZ',
    'UA',
    'UG',
    'UM',
    'US',
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW',
  ]),
)
  .annotate({ jsonSchemaExamples: ['US'] })
  .annotate({ identifier: 'CountryOrNull' })

export type CountryOrNull = Schema.Schema.Type<typeof CountryOrNullSchema>

export const TimezoneSchema = Schema.Literals([
  'UTC',
  'Africa/Algiers',
  'Africa/Cairo',
  'Africa/Casablanca',
  'Africa/Harare',
  'Africa/Johannesburg',
  'Africa/Monrovia',
  'Africa/Nairobi',
  'America/Argentina/Buenos_Aires',
  'America/Bogota',
  'America/Caracas',
  'America/Chicago',
  'America/Chihuahua',
  'America/Denver',
  'America/Guatemala',
  'America/Guyana',
  'America/Halifax',
  'America/Indiana/Indianapolis',
  'America/Juneau',
  'America/La_Paz',
  'America/Lima',
  'America/Los_Angeles',
  'America/Mazatlan',
  'America/Mexico_City',
  'America/Monterrey',
  'America/Montevideo',
  'America/New_York',
  'America/Nuuk',
  'America/Phoenix',
  'America/Puerto_Rico',
  'America/Regina',
  'America/Santiago',
  'America/Sao_Paulo',
  'America/St_Johns',
  'America/Tijuana',
  'Asia/Almaty',
  'Asia/Baghdad',
  'Asia/Baku',
  'Asia/Bangkok',
  'Asia/Chongqing',
  'Asia/Colombo',
  'Asia/Dhaka',
  'Asia/Hong_Kong',
  'Asia/Irkutsk',
  'Asia/Jakarta',
  'Asia/Jerusalem',
  'Asia/Kabul',
  'Asia/Kamchatka',
  'Asia/Karachi',
  'Asia/Kathmandu',
  'Asia/Kolkata',
  'Asia/Krasnoyarsk',
  'Asia/Kuala_Lumpur',
  'Asia/Kuwait',
  'Asia/Magadan',
  'Asia/Muscat',
  'Asia/Novosibirsk',
  'Asia/Riyadh',
  'Asia/Seoul',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Srednekolymsk',
  'Asia/Taipei',
  'Asia/Tashkent',
  'Asia/Tbilisi',
  'Asia/Tehran',
  'Asia/Tokyo',
  'Asia/Ulaanbaatar',
  'Asia/Urumqi',
  'Asia/Vladivostok',
  'Asia/Yakutsk',
  'Asia/Yangon',
  'Asia/Yekaterinburg',
  'Asia/Yerevan',
  'Atlantic/Azores',
  'Atlantic/Cape_Verde',
  'Atlantic/South_Georgia',
  'Australia/Adelaide',
  'Australia/Brisbane',
  'Australia/Darwin',
  'Australia/Hobart',
  'Australia/Melbourne',
  'Australia/Perth',
  'Australia/Sydney',
  'Europe/Amsterdam',
  'Europe/Athens',
  'Europe/Belgrade',
  'Europe/Berlin',
  'Europe/Bratislava',
  'Europe/Brussels',
  'Europe/Bucharest',
  'Europe/Budapest',
  'Europe/Copenhagen',
  'Europe/Dublin',
  'Europe/Helsinki',
  'Europe/Istanbul',
  'Europe/Kaliningrad',
  'Europe/Kyiv',
  'Europe/Lisbon',
  'Europe/Ljubljana',
  'Europe/London',
  'Europe/Madrid',
  'Europe/Minsk',
  'Europe/Moscow',
  'Europe/Paris',
  'Europe/Prague',
  'Europe/Riga',
  'Europe/Rome',
  'Europe/Samara',
  'Europe/Sarajevo',
  'Europe/Skopje',
  'Europe/Sofia',
  'Europe/Stockholm',
  'Europe/Tallinn',
  'Europe/Vienna',
  'Europe/Vilnius',
  'Europe/Volgograd',
  'Europe/Warsaw',
  'Europe/Zagreb',
  'Europe/Zurich',
  'GMT+12',
  'Pacific/Apia',
  'Pacific/Auckland',
  'Pacific/Chatham',
  'Pacific/Fakaofo',
  'Pacific/Fiji',
  'Pacific/Guadalcanal',
  'Pacific/Guam',
  'Pacific/Honolulu',
  'Pacific/Majuro',
  'Pacific/Midway',
  'Pacific/Noumea',
  'Pacific/Pago_Pago',
  'Pacific/Port_Moresby',
  'Pacific/Tongatapu',
])
  .annotate({ jsonSchemaExamples: ['America/Los_Angeles'] })
  .annotate({ identifier: 'Timezone' })

export type Timezone = Schema.Schema.Type<typeof TimezoneSchema>

export const BillingEntityObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'A unique identifier for the billing entity in the Lago application',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  code: Schema.String.annotate({
    description: 'The unique code of the billing entity',
    jsonSchemaExamples: ['acme_corp'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the billing entity',
    jsonSchemaExamples: ['Acme Corp'],
  }),
  default_currency: CurrencySchema.annotate({
    description: 'The default currency of the billing entity',
    jsonSchemaExamples: ['USD'],
  }),
  document_locale: Schema.String.annotate({
    description:
      'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
    jsonSchemaExamples: ['en'],
  }),
  document_numbering: Schema.Literals(['per_customer', 'per_billing_entity']).annotate({
    description:
      'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
    jsonSchemaExamples: ['per_customer'],
  }),
  document_number_prefix: Schema.NullOr(Schema.String).annotate({
    description:
      'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
    jsonSchemaExamples: ['ABC-123'],
  }),
  finalize_zero_amount_invoice: Schema.Boolean.annotate({
    description: 'Whether to finalize invoices with zero amount for this billing entity',
    jsonSchemaExamples: [true],
  }),
  invoice_footer: Schema.NullOr(Schema.String).annotate({
    description: 'The footer text to be displayed on invoices for this billing entity',
    jsonSchemaExamples: ['Thank you for your business'],
  }),
  invoice_grace_period: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The grace period (in days) for invoice finalization',
    jsonSchemaExamples: [0],
  }),
  subscription_invoice_issuing_date_anchor: Schema.Literals([
    'current_period_end',
    'next_period_start',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('next_period_start')))
    .annotate({
      description:
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
    }),
  subscription_invoice_issuing_date_adjustment: Schema.Literals([
    'align_with_finalization_date',
    'keep_anchor',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('align_with_finalization_date')))
    .annotate({
      description:
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
    }),
  is_default: Schema.Boolean.annotate({
    description:
      "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
    jsonSchemaExamples: [false],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
  }),
  net_payment_term: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
    jsonSchemaExamples: [0],
    jsonSchemaDeprecated: true,
  }),
  address_line1: Schema.NullOr(Schema.String).annotate({
    description: 'The first line of the billing address',
    jsonSchemaExamples: ['5230 Penfield Ave'],
  }),
  address_line2: Schema.NullOr(Schema.String).annotate({
    description: 'The second line of the billing address',
    jsonSchemaExamples: ['Suite 100'],
  }),
  phone: Schema.NullOr(Schema.String).annotate({
    description: 'The phone number of the billing entity',
    jsonSchemaExamples: ['1-171-883-3711 x245'],
  }),
  city: Schema.NullOr(Schema.String).annotate({
    description: 'The city of the billing address',
    jsonSchemaExamples: ['Woodland Hills'],
  }),
  state: Schema.NullOr(Schema.String).annotate({
    description: 'The state of the billing address',
    jsonSchemaExamples: ['CA'],
  }),
  country: CountryOrNullSchema.annotate({ description: 'The country code of the billing address' }),
  zipcode: Schema.NullOr(Schema.String).annotate({
    description: 'The zipcode of the billing address',
    jsonSchemaExamples: ['91364'],
  }),
  email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'The email address of the billing entity',
    jsonSchemaExamples: ['billing@acme.com'],
  }),
  legal_name: Schema.NullOr(Schema.String).annotate({
    description: 'The legal name of the billing entity',
    jsonSchemaExamples: ['Acme Corporation'],
  }),
  legal_number: Schema.NullOr(Schema.String).annotate({
    description: 'The legal registration number of the billing entity',
    jsonSchemaExamples: ['US123456789'],
  }),
  tax_identification_number: Schema.NullOr(Schema.String).annotate({
    description: 'The tax identification number of the billing entity',
    jsonSchemaExamples: ['EU123456789'],
  }),
  timezone: TimezoneSchema.annotate({
    description: 'The timezone of the billing entity',
    jsonSchemaExamples: ['UTC'],
  }),
  email_settings: Schema.Array(
    Schema.Literals(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
  ).annotate({ description: 'The email notification settings for this billing entity' }),
  eu_tax_management: Schema.NullOr(Schema.Boolean).annotate({
    description:
      'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
    jsonSchemaExamples: [false],
  }),
  einvoicing: Schema.Boolean.annotate({
    description:
      'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
    jsonSchemaExamples: [false],
  }),
  logo_url: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({
    description: "The URL of the billing entity's logo",
    jsonSchemaExamples: ['https://getlago.com/logo.png'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the billing entity was created',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the billing entity was last updated',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
})
  .annotate({ description: 'Billing entity object' })
  .annotate({ identifier: 'BillingEntityObject' })

export type BillingEntityObject = Schema.Schema.Type<typeof BillingEntityObjectSchema>

export const ApiErrorUnauthorizedSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [401] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
}).annotate({ identifier: 'ApiErrorUnauthorized' })

export type ApiErrorUnauthorized = Schema.Schema.Type<typeof ApiErrorUnauthorizedSchema>

export const ApiErrorForbiddenSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [403] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
  code: Schema.String.annotate({ jsonSchemaExamples: ['feature_unavailable'] }),
}).annotate({ identifier: 'ApiErrorForbidden' })

export type ApiErrorForbidden = Schema.Schema.Type<typeof ApiErrorForbiddenSchema>

export const BillingEntityCreateInputSchema = Schema.Struct({
  billing_entity: Schema.Struct({
    code: Schema.String.annotate({
      description: 'The unique code of the billing entity',
      jsonSchemaExamples: ['acme_corp'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the billing entity',
      jsonSchemaExamples: ['Acme Corp'],
    }),
    default_currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'The default currency of the billing entity',
        jsonSchemaExamples: ['USD'],
      }),
    ),
    document_numbering: Schema.optionalKey(
      Schema.Literals(['per_customer', 'per_billing_entity']).annotate({
        description:
          'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
      }),
    ),
    document_number_prefix: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10, {
            expected: 'a string of at most 10 characters',
          }),
        ),
      ).annotate({
        description:
          'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
        jsonSchemaExamples: ['ABC-123'],
      }),
    ),
    finalize_zero_amount_invoice: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to finalize invoices with zero amount for this billing entity',
        jsonSchemaExamples: [true],
      }),
    ),
    billing_configuration: Schema.Struct({
      invoice_footer: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 600, {
            expected: 'a string of at most 600 characters',
          }),
        ).annotate({
          description:
            'The footer text to be displayed on invoices for this billing entity (600 characters max).',
          jsonSchemaExamples: ['Thank you for your business'],
        }),
      ),
      document_locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
          jsonSchemaExamples: ['en'],
        }),
      ),
      invoice_grace_period: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
          jsonSchemaExamples: [0],
        }),
      ),
      subscription_invoice_issuing_date_anchor: Schema.Literals([
        'current_period_end',
        'next_period_start',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('next_period_start')))
        .annotate({
          description:
            "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
        }),
      subscription_invoice_issuing_date_adjustment: Schema.Literals([
        'align_with_finalization_date',
        'keep_anchor',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('align_with_finalization_date')))
        .annotate({
          description:
            'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
        }),
    }),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
      }),
    ),
    net_payment_term: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(365),
        ),
      ).annotate({
        description:
          '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
        jsonSchemaExamples: [0],
        jsonSchemaDeprecated: true,
      }),
    ),
    address_line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The first line of the billing address',
        jsonSchemaExamples: ['5230 Penfield Ave'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The second line of the billing address',
        jsonSchemaExamples: ['Suite 100'],
      }),
    ),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the billing entity',
        jsonSchemaExamples: ['1-171-883-3711 x245'],
      }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The city of the billing address',
        jsonSchemaExamples: ['Woodland Hills'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The state of the billing address',
        jsonSchemaExamples: ['CA'],
      }),
    ),
    country: Schema.optionalKey(
      CountryOrNullSchema.annotate({ description: 'The country code of the billing address' }),
    ),
    zipcode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The zipcode of the billing address',
        jsonSchemaExamples: ['91364'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description: 'The email address of the billing entity',
        jsonSchemaExamples: ['billing@acme.com'],
      }),
    ),
    legal_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal name of the billing entity',
        jsonSchemaExamples: ['Acme Corporation'],
      }),
    ),
    legal_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal registration number of the billing entity',
        jsonSchemaExamples: ['US123456789'],
      }),
    ),
    tax_identification_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The tax identification number of the billing entity',
        jsonSchemaExamples: ['EU123456789'],
      }),
    ),
    timezone: Schema.optionalKey(
      TimezoneSchema.annotate({
        description:
          'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
        jsonSchemaExamples: ['UTC'],
      }),
    ),
    email_settings: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
      ).annotate({
        description:
          'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
      }),
    ),
    eu_tax_management: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        jsonSchemaExamples: [false],
      }),
    ),
    einvoicing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        jsonSchemaExamples: [false],
      }),
    ),
    logo: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
        jsonSchemaExamples: ['data:image/png;base64,...'],
      }),
    ),
  }),
})
  .annotate({ description: 'Billing entity create input' })
  .annotate({ identifier: 'BillingEntityCreateInput' })

export type BillingEntityCreateInput = Schema.Schema.Type<typeof BillingEntityCreateInputSchema>

export const ApiErrorBadRequestSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [400] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Bad request'] }),
}).annotate({ identifier: 'ApiErrorBadRequest' })

export type ApiErrorBadRequest = Schema.Schema.Type<typeof ApiErrorBadRequestSchema>

export const ApiErrorUnprocessableEntitySchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [422] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Unprocessable entity'] }),
  code: Schema.String.annotate({ jsonSchemaExamples: ['validation_errors'] }),
  error_details: Schema.Struct({}),
}).annotate({ identifier: 'ApiErrorUnprocessableEntity' })

export type ApiErrorUnprocessableEntity = Schema.Schema.Type<
  typeof ApiErrorUnprocessableEntitySchema
>

export const TaxObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the tax, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({ description: 'Name of the tax.', jsonSchemaExamples: ['TVA'] }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the tax associated with the API request.',
    jsonSchemaExamples: ['french_standard_vat'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Internal description of the tax.',
    jsonSchemaExamples: ['French standard VAT'],
  }),
  rate: Schema.Number.annotate({
    description: 'The percentage rate of the tax.',
    jsonSchemaExamples: [20],
  }),
  applied_to_organization: Schema.Boolean.annotate({
    description:
      "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
    jsonSchemaExamples: [true],
    jsonSchemaDeprecated: true,
  }),
  applied_to_billing_entities_codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
      jsonSchemaExamples: [['acme_corp', 'foo_bar']],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation date of the tax.',
    jsonSchemaExamples: ['2023-07-06T14:35:58Z'],
  }),
}).annotate({ identifier: 'TaxObject' })

export type TaxObject = Schema.Schema.Type<typeof TaxObjectSchema>

export const InvoiceCustomSectionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the invoice custom section.',
    jsonSchemaExamples: ['EU Bank Details'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code identifying the invoice custom section for the API request.',
    jsonSchemaExamples: ['eu_bank_details'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal description of the invoice custom section.',
      jsonSchemaExamples: ['This section contains the bank details for EU customers.'],
    }),
  ),
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value shown on the invoice PDF.',
      jsonSchemaExamples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the invoice custom section displayed on the invoice.',
      jsonSchemaExamples: ['Bank Details:'],
    }),
  ),
  applied_to_organization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      jsonSchemaExamples: [true],
      jsonSchemaDeprecated: true,
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier for the organization associated with the invoice custom section.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Creation date of the tax.',
      jsonSchemaExamples: ['2023-07-06T14:35:58Z'],
    }),
  ),
}).annotate({ identifier: 'InvoiceCustomSectionObject' })

export type InvoiceCustomSectionObject = Schema.Schema.Type<typeof InvoiceCustomSectionObjectSchema>

export const BillingEntityObjectExtendedSchema = (() => {
  const M0 = BillingEntityObjectSchema
  const M1 = Schema.Struct({
    taxes: Schema.optionalKey(Schema.Array(TaxObjectSchema)),
    selected_invoice_custom_sections: Schema.optionalKey(
      Schema.Array(InvoiceCustomSectionObjectSchema),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BillingEntityObjectExtended' })

export type BillingEntityObjectExtended = Schema.Schema.Type<
  typeof BillingEntityObjectExtendedSchema
>

export const ApiErrorNotFoundSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [404] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Not Found'] }),
  code: Schema.String.annotate({ jsonSchemaExamples: ['object_not_found'] }),
}).annotate({ identifier: 'ApiErrorNotFound' })

export type ApiErrorNotFound = Schema.Schema.Type<typeof ApiErrorNotFoundSchema>

export const TaxCodesSchema = Schema.Array(Schema.String)
  .annotate({
    description: 'List of unique code used to identify the taxes.',
    jsonSchemaExamples: [['french_standard_vat']],
  })
  .annotate({ identifier: 'TaxCodes' })

export type TaxCodes = Schema.Schema.Type<typeof TaxCodesSchema>

export const BillingEntityUpdateInputSchema = Schema.Struct({
  billing_entity: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the billing entity',
        jsonSchemaExamples: ['Acme Corp'],
      }),
    ),
    default_currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'The default currency of the billing entity',
        jsonSchemaExamples: ['USD'],
      }),
    ),
    document_numbering: Schema.optionalKey(
      Schema.Literals(['per_customer', 'per_billing_entity']).annotate({
        description:
          'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
      }),
    ),
    document_number_prefix: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ).annotate({
        description:
          'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
        jsonSchemaExamples: ['ABC-123'],
      }),
    ),
    finalize_zero_amount_invoice: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to finalize invoices with zero amount for this billing entity',
        jsonSchemaExamples: [true],
      }),
    ),
    billing_configuration: Schema.Struct({
      invoice_footer: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 600, {
            expected: 'a string of at most 600 characters',
          }),
        ).annotate({
          description:
            'The footer text to be displayed on invoices for this billing entity (600 characters max).',
          jsonSchemaExamples: ['Thank you for your business'],
        }),
      ),
      document_locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
          jsonSchemaExamples: ['en'],
        }),
      ),
      invoice_grace_period: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
          jsonSchemaExamples: [0],
        }),
      ),
      subscription_invoice_issuing_date_anchor: Schema.Literals([
        'current_period_end',
        'next_period_start',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('next_period_start')))
        .annotate({
          description:
            "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
        }),
      subscription_invoice_issuing_date_adjustment: Schema.Literals([
        'align_with_finalization_date',
        'keep_anchor',
      ])
        .pipe(Schema.withDecodingDefault(Effect.succeed('align_with_finalization_date')))
        .annotate({
          description:
            'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
        }),
    }),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
      }),
    ),
    net_payment_term: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(365),
        ),
      ).annotate({
        description:
          "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
        jsonSchemaExamples: [0],
        jsonSchemaDeprecated: true,
      }),
    ),
    address_line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The first line of the billing address',
        jsonSchemaExamples: ['5230 Penfield Ave'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The second line of the billing address',
        jsonSchemaExamples: ['Suite 100'],
      }),
    ),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the billing entity',
        jsonSchemaExamples: ['1-171-883-3711 x245'],
      }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The city of the billing address',
        jsonSchemaExamples: ['Woodland Hills'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The state of the billing address',
        jsonSchemaExamples: ['CA'],
      }),
    ),
    country: Schema.optionalKey(
      CountryOrNullSchema.annotate({ description: 'The country code of the billing address' }),
    ),
    zipcode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The zipcode of the billing address',
        jsonSchemaExamples: ['91364'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description: 'The email address of the billing entity',
        jsonSchemaExamples: ['billing@acme.com'],
      }),
    ),
    legal_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal name of the billing entity',
        jsonSchemaExamples: ['Acme Corporation'],
      }),
    ),
    legal_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal registration number of the billing entity',
        jsonSchemaExamples: ['US123456789'],
      }),
    ),
    tax_identification_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The tax identification number of the billing entity',
        jsonSchemaExamples: ['EU123456789'],
      }),
    ),
    timezone: Schema.optionalKey(
      TimezoneSchema.annotate({
        description:
          'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
        jsonSchemaExamples: ['UTC'],
      }),
    ),
    tax_codes: Schema.optionalKey(
      TaxCodesSchema.annotate({
        description:
          'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
      }),
    ),
    email_settings: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
      ).annotate({
        description:
          'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
      }),
    ),
    eu_tax_management: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        jsonSchemaExamples: [false],
      }),
    ),
    einvoicing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        jsonSchemaExamples: [false],
      }),
    ),
    logo: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({
        description:
          'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
        jsonSchemaExamples: ['data:image/png;base64,...'],
      }),
    ),
    invoice_custom_section_codes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The codes of the invoice custom section that should be associated with this billing entity',
        jsonSchemaExamples: [['custom_section_1', 'custom_section_2']],
      }),
    ),
  }),
})
  .annotate({ description: 'Billing entity update input' })
  .annotate({ identifier: 'BillingEntityUpdateInput' })

export type BillingEntityUpdateInput = Schema.Schema.Type<typeof BillingEntityUpdateInputSchema>

export const ActivityLogObjectSchema = Schema.Struct({
  activity_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  user_email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description:
      'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
    jsonSchemaExamples: ['dinesh@piedpiper.example'],
  }),
  activity_type: Schema.String.annotate({
    description: 'The action that was performed on the resource.',
    jsonSchemaExamples: ['billable_metric.created'],
  }),
  activity_source: Schema.Literals(['api', 'front', 'system']).annotate({
    description: 'The source that triggered the action.',
    jsonSchemaExamples: ['api'],
  }),
  activity_object: Schema.Struct({}).annotate({
    description:
      'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
    jsonSchemaExamples: [
      {
        lago_id: 'dad68bc7-c01a-4ad8-a87b-13e78693a5bc',
        plan_id: 'b9155544-e261-4e92-b54e-f65d7609294c',
      },
    ],
  }),
  activity_object_changes: Schema.Struct({}).annotate({
    description:
      'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
    jsonSchemaExamples: [{ plan_id: '[null,"b9155544-e261-4e92-b54e-f65d7609294c"]' }],
  }),
  external_customer_id: Schema.NullOr(Schema.String).annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  external_subscription_id: Schema.NullOr(Schema.String).annotate({
    description: 'Unique identifier assigned to the subscription in your application.',
    jsonSchemaExamples: ['external_id'],
  }),
  resource_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the resource the action was applied to.',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  resource_type: Schema.String.annotate({
    description: 'The type of the resource the action was applied to.',
    jsonSchemaExamples: ['BillableMetric'],
  }),
  logged_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2025-03-31T12:31:44Z'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'ActivityLogObject' })

export type ActivityLogObject = Schema.Schema.Type<typeof ActivityLogObjectSchema>

export const PaginationMetaSchema = Schema.Struct({
  current_page: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current page.',
    jsonSchemaExamples: [2],
  }),
  next_page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Next page.',
      jsonSchemaExamples: [3],
    }),
  ),
  prev_page: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Previous page.',
      jsonSchemaExamples: [1],
    }),
  ),
  total_pages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages.',
    jsonSchemaExamples: [4],
  }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of records.',
    jsonSchemaExamples: [70],
  }),
}).annotate({ identifier: 'PaginationMeta' })

export type PaginationMeta = Schema.Schema.Type<typeof PaginationMetaSchema>

export const ActivityLogsPaginatedSchema = Schema.Struct({
  activity_logs: Schema.Array(ActivityLogObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'ActivityLogsPaginated' })

export type ActivityLogsPaginated = Schema.Schema.Type<typeof ActivityLogsPaginatedSchema>

export const ActivityLogSchema = Schema.Struct({ activity_log: ActivityLogObjectSchema }).annotate({
  identifier: 'ActivityLog',
})

export type ActivityLog = Schema.Schema.Type<typeof ActivityLogSchema>

export const AddOnObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the add-on, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the add-on.',
    jsonSchemaExamples: ['Setup Fee'],
  }),
  invoice_display_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
    jsonSchemaExamples: ['Setup Fee (SF1)'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the add-on.',
    jsonSchemaExamples: ['setup_fee'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
    jsonSchemaExamples: [50000],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of the add-on.',
    jsonSchemaExamples: ['USD'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the add-on.',
    jsonSchemaExamples: ['Implementation fee for new customers.'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  taxes: Schema.Array(TaxObjectSchema).annotate({
    description: 'All taxes applied to the add-on.',
  }),
}).annotate({ identifier: 'AddOnObject' })

export type AddOnObject = Schema.Schema.Type<typeof AddOnObjectSchema>

export const AddOnsPaginatedSchema = Schema.Struct({
  add_ons: Schema.Array(AddOnObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'AddOnsPaginated' })

export type AddOnsPaginated = Schema.Schema.Type<typeof AddOnsPaginatedSchema>

export const AddOnBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the add-on.',
      jsonSchemaExamples: ['Setup Fee'],
    }),
  ),
  invoice_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      jsonSchemaExamples: ['Setup Fee (SF1)'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique code used to identify the add-on.',
      jsonSchemaExamples: ['setup_fee'],
    }),
  ),
  amount_cents: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
      jsonSchemaExamples: [50000],
    }),
  ),
  amount_currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description: 'The currency of the add-on.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the add-on.',
      jsonSchemaExamples: ['Implementation fee for new customers.'],
    }),
  ),
  tax_codes: Schema.optionalKey(TaxCodesSchema),
}).annotate({ identifier: 'AddOnBaseInput' })

export type AddOnBaseInput = Schema.Schema.Type<typeof AddOnBaseInputSchema>

export const AddOnCreateInputSchema = Schema.Struct({ add_on: AddOnBaseInputSchema }).annotate({
  identifier: 'AddOnCreateInput',
})

export type AddOnCreateInput = Schema.Schema.Type<typeof AddOnCreateInputSchema>

export const AddOnSchema = Schema.Struct({ add_on: AddOnObjectSchema }).annotate({
  identifier: 'AddOn',
})

export type AddOn = Schema.Schema.Type<typeof AddOnSchema>

export const AddOnUpdateInputSchema = Schema.Struct({ add_on: AddOnBaseInputSchema }).annotate({
  identifier: 'AddOnUpdateInput',
})

export type AddOnUpdateInput = Schema.Schema.Type<typeof AddOnUpdateInputSchema>

export const ApiLogObjectSchema = Schema.Struct({
  api_version: Schema.String.annotate({
    description: 'Lago API version used in the request.',
    jsonSchemaExamples: ['v1'],
  }),
  client: Schema.String.annotate({
    description: 'The client that made the request, as reported by its user agent.',
    jsonSchemaExamples: ['Lago Ruby v1.26.0'],
  }),
  http_method: Schema.Literals(['post', 'put', 'patch', 'delete']).annotate({
    description:
      'The HTTP method of the request. Requests made with the GET method are not logged.',
    jsonSchemaExamples: ['post'],
  }),
  http_status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The HTTP status Lago returned for the request.',
    jsonSchemaExamples: [200],
  }),
  logged_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2025-03-31T12:31:44Z'],
  }),
  request_body: Schema.Unknown.annotate({
    description:
      'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    jsonSchemaExamples: [{ billable_metric: '{"name":"Storage","code":"storage"}' }],
  }),
  request_origin: Schema.String.annotate({
    description: 'The base URL the request was sent to.',
    jsonSchemaExamples: ['https://api.getlago.com'],
  }),
  request_path: Schema.String.annotate({
    description: 'The path of the request.',
    jsonSchemaExamples: ['/api/v1/billable_metrics'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  request_id: Schema.String.annotate({
    description:
      'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  request_response: Schema.Unknown.annotate({
    description:
      'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    jsonSchemaExamples: [{ billable_metric: '{"lago_id":"b9155544-e261-4e92-b54e-f65d7609294c"}' }],
  }),
}).annotate({ identifier: 'ApiLogObject' })

export type ApiLogObject = Schema.Schema.Type<typeof ApiLogObjectSchema>

export const ApiLogsPaginatedSchema = Schema.Struct({
  api_logs: Schema.Array(ApiLogObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'ApiLogsPaginated' })

export type ApiLogsPaginated = Schema.Schema.Type<typeof ApiLogsPaginatedSchema>

export const ApiLogSchema = Schema.Struct({ api_log: ApiLogObjectSchema }).annotate({
  identifier: 'ApiLog',
})

export type ApiLog = Schema.Schema.Type<typeof ApiLogSchema>

export const GrossRevenueObjectSchema = Schema.Struct({
  month: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The month the revenue is reported for, returned as the first instant of that month in UTC.',
    jsonSchemaExamples: ['2023-11-01T00:00:00.000Z'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount of revenue for a period, expressed in cents.',
    jsonSchemaExamples: [50000],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of revenue analytics. Format must be ISO 4217.',
    jsonSchemaExamples: ['USD'],
  }),
  invoices_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
    jsonSchemaExamples: [10],
  }),
  billing_entity_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
}).annotate({ identifier: 'GrossRevenueObject' })

export type GrossRevenueObject = Schema.Schema.Type<typeof GrossRevenueObjectSchema>

export const GrossRevenuesSchema = Schema.Struct({
  gross_revenues: Schema.Array(GrossRevenueObjectSchema),
}).annotate({ identifier: 'GrossRevenues' })

export type GrossRevenues = Schema.Schema.Type<typeof GrossRevenuesSchema>

export const InvoiceCollectionObjectSchema = Schema.Struct({
  month: Schema.String.annotate({
    description: 'Identifies the month of the invoice issuing date.',
    jsonSchemaExamples: ['2023-11-01T00:00:00.000Z'],
  }),
  payment_status: Schema.NullOr(Schema.Literals(['pending', 'succeeded', 'failed'])).annotate({
    description:
      'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
    jsonSchemaExamples: ['succeeded'],
  }),
  invoices_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of finalized invoices issued during the month with this payment status.',
    jsonSchemaExamples: [10],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total amount of the finalized invoices counted in this row, expressed in cents.',
    jsonSchemaExamples: [50000],
  }),
  currency: Schema.Union([CurrencySchema, Schema.Null]).annotate({
    description:
      'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ identifier: 'InvoiceCollectionObject' })

export type InvoiceCollectionObject = Schema.Schema.Type<typeof InvoiceCollectionObjectSchema>

export const InvoiceCollectionsSchema = Schema.Struct({
  invoice_collections: Schema.Array(InvoiceCollectionObjectSchema),
}).annotate({ identifier: 'InvoiceCollections' })

export type InvoiceCollections = Schema.Schema.Type<typeof InvoiceCollectionsSchema>

export const InvoicedUsageObjectSchema = Schema.Struct({
  month: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
    jsonSchemaExamples: ['2023-11-01T00:00:00.000Z'],
  }),
  code: Schema.String.annotate({
    description: 'The code of the billable metric the usage fees were charged for.',
    jsonSchemaExamples: ['code1'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
    jsonSchemaExamples: [50000],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of revenue analytics. Format must be ISO 4217.',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ identifier: 'InvoicedUsageObject' })

export type InvoicedUsageObject = Schema.Schema.Type<typeof InvoicedUsageObjectSchema>

export const InvoicedUsagesSchema = Schema.Struct({
  invoiced_usages: Schema.Array(InvoicedUsageObjectSchema),
}).annotate({ identifier: 'InvoicedUsages' })

export type InvoicedUsages = Schema.Schema.Type<typeof InvoicedUsagesSchema>

export const MrrObjectSchema = Schema.Struct({
  month: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The month the MRR is reported for, returned as the first instant of that month in UTC.',
    jsonSchemaExamples: ['2023-11-01T00:00:00.000Z'],
  }),
  amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
    jsonSchemaExamples: [50000],
  }),
  currency: Schema.Union([CurrencySchema, Schema.Null]).annotate({
    description:
      'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({ identifier: 'MrrObject' })

export type MrrObject = Schema.Schema.Type<typeof MrrObjectSchema>

export const MrrsSchema = Schema.Struct({ mrrs: Schema.Array(MrrObjectSchema) }).annotate({
  identifier: 'Mrrs',
})

export type Mrrs = Schema.Schema.Type<typeof MrrsSchema>

export const OverdueBalanceObjectSchema = Schema.Struct({
  month: Schema.String.annotate({
    description: 'Identifies the month of the payment due date of the overdue invoices.',
    jsonSchemaExamples: ['2023-11-01T00:00:00.000Z'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
    jsonSchemaExamples: [50000],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of the overdue invoices. Format must be ISO 4217.',
    jsonSchemaExamples: ['USD'],
  }),
  lago_invoice_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
    jsonSchemaExamples: [['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba']],
  }),
  billing_entity_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
}).annotate({ identifier: 'OverdueBalanceObject' })

export type OverdueBalanceObject = Schema.Schema.Type<typeof OverdueBalanceObjectSchema>

export const OverdueBalancesSchema = Schema.Struct({
  overdue_balances: Schema.Array(OverdueBalanceObjectSchema),
}).annotate({ identifier: 'OverdueBalances' })

export type OverdueBalances = Schema.Schema.Type<typeof OverdueBalancesSchema>

export const CountrySchema = Schema.Literals([
  'AD',
  'AE',
  'AF',
  'AG',
  'AI',
  'AL',
  'AM',
  'AO',
  'AQ',
  'AR',
  'AS',
  'AT',
  'AU',
  'AW',
  'AX',
  'AZ',
  'BA',
  'BB',
  'BD',
  'BE',
  'BF',
  'BG',
  'BH',
  'BI',
  'BJ',
  'BL',
  'BM',
  'BN',
  'BO',
  'BQ',
  'BR',
  'BS',
  'BT',
  'BV',
  'BW',
  'BY',
  'BZ',
  'CA',
  'CC',
  'CD',
  'CF',
  'CG',
  'CH',
  'CI',
  'CK',
  'CL',
  'CM',
  'CN',
  'CO',
  'CR',
  'CU',
  'CV',
  'CW',
  'CX',
  'CY',
  'CZ',
  'DE',
  'DJ',
  'DK',
  'DM',
  'DO',
  'DZ',
  'EC',
  'EE',
  'EG',
  'EH',
  'ER',
  'ES',
  'ET',
  'FI',
  'FJ',
  'FK',
  'FM',
  'FO',
  'FR',
  'GA',
  'GB',
  'GD',
  'GE',
  'GF',
  'GG',
  'GH',
  'GI',
  'GL',
  'GM',
  'GN',
  'GP',
  'GQ',
  'GR',
  'GS',
  'GT',
  'GU',
  'GW',
  'GY',
  'HK',
  'HM',
  'HN',
  'HR',
  'HT',
  'HU',
  'ID',
  'IE',
  'IL',
  'IM',
  'IN',
  'IO',
  'IQ',
  'IR',
  'IS',
  'IT',
  'JE',
  'JM',
  'JO',
  'JP',
  'KE',
  'KG',
  'KH',
  'KI',
  'KM',
  'KN',
  'KP',
  'KR',
  'KW',
  'KY',
  'KZ',
  'LA',
  'LB',
  'LC',
  'LI',
  'LK',
  'LR',
  'LS',
  'LT',
  'LU',
  'LV',
  'LY',
  'MA',
  'MC',
  'MD',
  'ME',
  'MF',
  'MG',
  'MH',
  'MK',
  'ML',
  'MM',
  'MN',
  'MO',
  'MP',
  'MQ',
  'MR',
  'MS',
  'MT',
  'MU',
  'MV',
  'MW',
  'MX',
  'MY',
  'MZ',
  'NA',
  'NC',
  'NE',
  'NF',
  'NG',
  'NI',
  'NL',
  'NO',
  'NP',
  'NR',
  'NU',
  'NZ',
  'OM',
  'PA',
  'PE',
  'PF',
  'PG',
  'PH',
  'PK',
  'PL',
  'PM',
  'PN',
  'PR',
  'PS',
  'PT',
  'PW',
  'PY',
  'QA',
  'RE',
  'RO',
  'RS',
  'RU',
  'RW',
  'SA',
  'SB',
  'SC',
  'SD',
  'SE',
  'SG',
  'SH',
  'SI',
  'SJ',
  'SK',
  'SL',
  'SM',
  'SN',
  'SO',
  'SR',
  'SS',
  'ST',
  'SV',
  'SX',
  'SY',
  'SZ',
  'TC',
  'TD',
  'TF',
  'TG',
  'TH',
  'TJ',
  'TK',
  'TL',
  'TM',
  'TN',
  'TO',
  'TR',
  'TT',
  'TV',
  'TW',
  'TZ',
  'UA',
  'UG',
  'UM',
  'US',
  'UY',
  'UZ',
  'VA',
  'VC',
  'VE',
  'VG',
  'VI',
  'VN',
  'VU',
  'WF',
  'WS',
  'YE',
  'YT',
  'ZA',
  'ZM',
  'ZW',
])
  .annotate({ jsonSchemaExamples: ['US'] })
  .annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const UsageObjectSchema = Schema.Struct({
  organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The unique identifier of the organization for which the usage analytics is calculated.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  start_of_period_dt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The start date of the period for which the usage analytics is calculated.',
    jsonSchemaExamples: ['2023-11-01'],
  }),
  end_of_period_dt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The end date of the period for which the usage analytics is calculated.',
    jsonSchemaExamples: ['2023-11-30'],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of usage analytics. Format must be ISO 4217.',
    jsonSchemaExamples: ['USD'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount for usages for a period, expressed in cents.',
    jsonSchemaExamples: [50000],
  }),
  billable_metric_code: Schema.String.annotate({
    description: 'The code of the usage-based billable metrics.',
    jsonSchemaExamples: ['code1'],
  }),
  units: Schema.Number.annotate({
    description: 'The total number of units for the usage-based billable metrics.',
    jsonSchemaExamples: [1],
  }),
  is_billable_metric_deleted: Schema.Boolean.annotate({
    description:
      'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'UsageObject' })

export type UsageObject = Schema.Schema.Type<typeof UsageObjectSchema>

export const UsagesSchema = Schema.Struct({ usages: Schema.Array(UsageObjectSchema) }).annotate({
  identifier: 'Usages',
})

export type Usages = Schema.Schema.Type<typeof UsagesSchema>

export const CurrencyOrNullSchema = Schema.NullOr(
  Schema.Literals([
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
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BRL',
    'BSD',
    'BWP',
    'BYN',
    'BZD',
    'CAD',
    'CDF',
    'CHF',
    'CLF',
    'CLP',
    'CNY',
    'COP',
    'CRC',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EGP',
    'ETB',
    'EUR',
    'FJD',
    'FKP',
    'GBP',
    'GEL',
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
    'ISK',
    'JMD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KRW',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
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
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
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
    'SEK',
    'SGD',
    'SHP',
    'SLL',
    'SOS',
    'SRD',
    'STD',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TND',
    'TOP',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'UYU',
    'UZS',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XCD',
    'XOF',
    'XPF',
    'YER',
    'ZAR',
    'ZMW',
  ]),
)
  .annotate({ jsonSchemaExamples: ['USD'] })
  .annotate({ identifier: 'CurrencyOrNull' })

export type CurrencyOrNull = Schema.Schema.Type<typeof CurrencyOrNullSchema>

export const AppliedCouponObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the applied coupon, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_coupon_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the coupon, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  coupon_code: Schema.String.annotate({
    description: 'Unique code used to identify the coupon.',
    jsonSchemaExamples: ['startup_deal'],
  }),
  coupon_name: Schema.String.annotate({
    description: 'The name of the coupon.',
    jsonSchemaExamples: ['Startup Deal'],
  }),
  coupon_description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the parent coupon.',
      jsonSchemaExamples: ['I am a coupon description'],
    }),
  ),
  coupon_status: Schema.Literals(['active', 'terminated']).annotate({
    description: 'The status of the parent coupon. Can be either `active` or `terminated`.',
    jsonSchemaExamples: ['active'],
  }),
  coupon_deleted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the customer, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  status: Schema.Literals(['active', 'terminated']).annotate({
    description: 'The status of the coupon. Can be either `active` or `terminated`.',
    jsonSchemaExamples: ['active'],
  }),
  amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
      jsonSchemaExamples: [2000],
    }),
  ),
  amount_cents_remaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
      jsonSchemaExamples: [50],
    }),
  ),
  amount_currency: Schema.optionalKey(
    CurrencyOrNullSchema.annotate({
      description:
        'The currency of the coupon amount. It is set for a coupon with the `fixed_amount` type.',
      jsonSchemaExamples: ['EUR'],
    }),
  ),
  percentage_rate: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
      description:
        'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
      jsonSchemaExamples: [null],
    }),
  ),
  frequency: Schema.Literals(['once', 'recurring', 'forever']).annotate({
    description:
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    jsonSchemaExamples: ['recurring'],
  }),
  frequency_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
      jsonSchemaExamples: [3],
    }),
  ),
  frequency_duration_remaining: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
      jsonSchemaExamples: [1],
    }),
  ),
  expiration_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  terminated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
}).annotate({ identifier: 'AppliedCouponObject' })

export type AppliedCouponObject = Schema.Schema.Type<typeof AppliedCouponObjectSchema>

export const CreditObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of credit associated with the invoice, expressed in cents.',
    jsonSchemaExamples: [1200],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of the credit.',
    jsonSchemaExamples: ['EUR'],
  }),
  before_taxes: Schema.Boolean.annotate({
    description:
      'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
    jsonSchemaExamples: [false],
  }),
  item: Schema.Struct({
    lago_item_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier assigned to the credit item within the Lago application.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    type: Schema.Literals(['coupon', 'credit_note', 'invoice']).annotate({
      description:
        'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
      jsonSchemaExamples: ['coupon'],
    }),
    code: Schema.String.annotate({
      description:
        "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
      jsonSchemaExamples: ['startup_deal'],
    }),
    name: Schema.String.annotate({
      description:
        "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
      jsonSchemaExamples: ['Startup Deal'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description:
        'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
      jsonSchemaExamples: ['I am a coupon description'],
    }),
  }).annotate({ description: 'The item attached to the credit.' }),
  invoice: Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    payment_status: Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
      jsonSchemaExamples: ['succeeded'],
    }),
  }),
}).annotate({ identifier: 'CreditObject' })

export type CreditObject = Schema.Schema.Type<typeof CreditObjectSchema>

export const AppliedCouponObjectExtendedSchema = (() => {
  const M0 = AppliedCouponObjectSchema
  const M1 = Schema.Struct({ credits: Schema.Array(CreditObjectSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AppliedCouponObjectExtended' })

export type AppliedCouponObjectExtended = Schema.Schema.Type<
  typeof AppliedCouponObjectExtendedSchema
>

export const AppliedCouponsPaginatedSchema = Schema.Struct({
  applied_coupons: Schema.Array(AppliedCouponObjectExtendedSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'AppliedCouponsPaginated' })

export type AppliedCouponsPaginated = Schema.Schema.Type<typeof AppliedCouponsPaginatedSchema>

export const AppliedCouponInputSchema = Schema.Struct({
  applied_coupon: Schema.Struct({
    external_customer_id: Schema.String.annotate({
      description: 'The customer external unique identifier (provided by your own application)',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    coupon_code: Schema.String.annotate({
      description: 'Unique code used to identify the coupon.',
      jsonSchemaExamples: ['startup_deal'],
    }),
    frequency: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['once', 'recurring', 'forever'])).annotate({
        description:
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
        jsonSchemaExamples: ['recurring'],
      }),
    ),
    frequency_duration: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
        jsonSchemaExamples: [3],
      }),
    ),
    amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
        jsonSchemaExamples: [2000],
      }),
    ),
    amount_currency: Schema.optionalKey(
      CurrencyOrNullSchema.annotate({
        description:
          'The currency of the coupon amount. If it is not set, the currency of the coupon is used.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    percentage_rate: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)), Schema.Number]),
      ).annotate({
        description:
          'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
        jsonSchemaExamples: [null],
      }),
    ),
  }),
}).annotate({ identifier: 'AppliedCouponInput' })

export type AppliedCouponInput = Schema.Schema.Type<typeof AppliedCouponInputSchema>

export const AppliedCouponSchema = Schema.Struct({
  applied_coupon: AppliedCouponObjectSchema,
}).annotate({ identifier: 'AppliedCoupon' })

export type AppliedCoupon = Schema.Schema.Type<typeof AppliedCouponSchema>

export const ApiErrorNotAllowedSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [405] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Method Not Allowed'] }),
  code: Schema.String.annotate({ jsonSchemaExamples: ['not_allowed'] }),
}).annotate({ identifier: 'ApiErrorNotAllowed' })

export type ApiErrorNotAllowed = Schema.Schema.Type<typeof ApiErrorNotAllowedSchema>

export const BillableMetricFilterObjectSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'Filter key to add to the event properties payload',
    jsonSchemaExamples: ['region'],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['us-east-1'] })).annotate({
    description: 'List of possible filter values',
  }),
})
  .annotate({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })
  .annotate({ identifier: 'BillableMetricFilterObject' })

export type BillableMetricFilterObject = Schema.Schema.Type<typeof BillableMetricFilterObjectSchema>

export const BillableMetricObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the billable metric created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the billable metric.',
    jsonSchemaExamples: ['Storage'],
  }),
  code: Schema.String.annotate({
    description:
      'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
    jsonSchemaExamples: ['storage'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Internal description of the billable metric.',
    jsonSchemaExamples: ['GB of storage used in my application'],
  }),
  recurring: Schema.Boolean.annotate({
    description:
      'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
    jsonSchemaExamples: [false],
  }),
  rounding_function: Schema.NullOr(Schema.Literals(['ceil', 'floor', 'round'])).annotate({
    description:
      'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
    jsonSchemaExamples: ['round'],
  }),
  rounding_precision: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
    jsonSchemaExamples: [2],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation date of the billable metric.',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  expression: Schema.NullOr(Schema.String).annotate({
    description:
      'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
    jsonSchemaExamples: [
      'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
    ],
  }),
  field_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
    jsonSchemaExamples: ['gb'],
  }),
  aggregation_type: Schema.Literals([
    'count_agg',
    'sum_agg',
    'max_agg',
    'unique_count_agg',
    'weighted_sum_agg',
    'latest_agg',
  ]).annotate({
    description: 'Aggregation method used to compute usage for this billable metric.',
    jsonSchemaExamples: ['sum_agg'],
  }),
  weighted_interval: Schema.NullOr(Schema.Literal('seconds')).annotate({
    description:
      'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
    jsonSchemaExamples: ['seconds'],
  }),
  filters: Schema.Array(BillableMetricFilterObjectSchema),
}).annotate({ identifier: 'BillableMetricObject' })

export type BillableMetricObject = Schema.Schema.Type<typeof BillableMetricObjectSchema>

export const BillableMetricsPaginatedSchema = Schema.Struct({
  billable_metrics: Schema.Array(BillableMetricObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'BillableMetricsPaginated' })

export type BillableMetricsPaginated = Schema.Schema.Type<typeof BillableMetricsPaginatedSchema>

export const BillableMetricFilterInputSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'Filter key to add to the event properties payload',
    jsonSchemaExamples: ['region'],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['us-east-1'] })).annotate({
    description: 'List of possible filter values. It must hold at least one value.',
  }),
})
  .annotate({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })
  .annotate({ identifier: 'BillableMetricFilterInput' })

export type BillableMetricFilterInput = Schema.Schema.Type<typeof BillableMetricFilterInputSchema>

export const BillableMetricBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the billable metric.',
      jsonSchemaExamples: ['Storage'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
      jsonSchemaExamples: ['storage'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Internal description of the billable metric.',
      jsonSchemaExamples: ['GB of storage used in my application'],
    }),
  ),
  recurring: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
      jsonSchemaExamples: [false],
    }),
  ),
  expression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      jsonSchemaExamples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
  ),
  rounding_function: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['ceil', 'floor', 'round'])).annotate({
      description:
        'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
      jsonSchemaExamples: ['round'],
    }),
  ),
  rounding_precision: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
      jsonSchemaExamples: [2],
    }),
  ),
  field_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
      jsonSchemaExamples: ['gb'],
    }),
  ),
  aggregation_type: Schema.optionalKey(
    Schema.Literals([
      'count_agg',
      'sum_agg',
      'max_agg',
      'unique_count_agg',
      'weighted_sum_agg',
      'latest_agg',
    ]).annotate({
      description: 'Aggregation method used to compute usage for this billable metric.',
      jsonSchemaExamples: ['sum_agg'],
    }),
  ),
  weighted_interval: Schema.optionalKey(
    Schema.NullOr(Schema.Literal('seconds')).annotate({
      description:
        'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
      jsonSchemaExamples: ['seconds'],
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(BillableMetricFilterInputSchema).annotate({
      description:
        'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
    }),
  ),
}).annotate({ identifier: 'BillableMetricBaseInput' })

export type BillableMetricBaseInput = Schema.Schema.Type<typeof BillableMetricBaseInputSchema>

export const BillableMetricCreateInputSchema = Schema.Struct({
  billable_metric: BillableMetricBaseInputSchema,
}).annotate({ identifier: 'BillableMetricCreateInput' })

export type BillableMetricCreateInput = Schema.Schema.Type<typeof BillableMetricCreateInputSchema>

export const BillableMetricSchema = Schema.Struct({
  billable_metric: BillableMetricObjectSchema,
}).annotate({ identifier: 'BillableMetric' })

export type BillableMetric = Schema.Schema.Type<typeof BillableMetricSchema>

export const BillableMetricEvaluateExpressionInputSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
    jsonSchemaExamples: [
      'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
    ],
  }),
  event: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code that identifies a targeted billable metric.',
        jsonSchemaExamples: ['storage'],
      }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
        description:
          'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
        jsonSchemaExamples: ['1651240791'],
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number]),
      ).annotate({
        description:
          'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
        jsonSchemaExamples: [{ gb: 10 }],
      }),
    ),
  }),
}).annotate({ identifier: 'BillableMetricEvaluateExpressionInput' })

export type BillableMetricEvaluateExpressionInput = Schema.Schema.Type<
  typeof BillableMetricEvaluateExpressionInputSchema
>

export const BillableMetricEvaluateExpressionResultSchema = Schema.Struct({
  expression_result: Schema.Struct({
    value: Schema.String.annotate({
      description:
        'Result of evaluating the expression. A numeric result is returned as a decimal string.',
      jsonSchemaExamples: ['2.0'],
    }),
  }),
}).annotate({ identifier: 'BillableMetricEvaluateExpressionResult' })

export type BillableMetricEvaluateExpressionResult = Schema.Schema.Type<
  typeof BillableMetricEvaluateExpressionResultSchema
>

export const BillableMetricUpdateInputSchema = Schema.Struct({
  billable_metric: BillableMetricBaseInputSchema,
}).annotate({ identifier: 'BillableMetricUpdateInput' })

export type BillableMetricUpdateInput = Schema.Schema.Type<typeof BillableMetricUpdateInputSchema>

export const FeaturePrivilegeObjectSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Unique code for the privilege.',
    jsonSchemaExamples: ['max'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Display name for the privilege.',
    jsonSchemaExamples: ['Maximum'],
  }),
  value_type: Schema.Literals(['integer', 'boolean', 'string', 'select']).annotate({
    description: 'Data type of the privilege value. It defaults to `string`.',
    jsonSchemaExamples: ['integer'],
  }),
  config: Schema.Struct({
    select_options: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The values the privilege accepts. It is only sent when the value type is `select`.',
        jsonSchemaExamples: [['google', 'okta']],
      }),
    ),
  }).annotate({
    description:
      'Extra configuration of the privilege. It is empty unless the value type is `select`.',
  }),
}).annotate({ identifier: 'FeaturePrivilegeObject' })

export type FeaturePrivilegeObject = Schema.Schema.Type<typeof FeaturePrivilegeObjectSchema>

export const FeatureObjectSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Unique code used to identify the feature. Max 255 characters.',
    jsonSchemaExamples: ['seats'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the feature. Max 255 characters.',
    jsonSchemaExamples: ['Number of seats'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the feature. Max 600 characters.',
    jsonSchemaExamples: ['Number of users of the account'],
  }),
  privileges: Schema.Array(FeaturePrivilegeObjectSchema).annotate({
    description: 'Privileges associated with this feature. Can be empty.',
    jsonSchemaExamples: [
      [
        { code: 'max', name: 'Maximum', value_type: 'integer', config: {} },
        { code: 'max_admins', name: 'Max Admins', value_type: 'integer', config: {} },
        { code: 'root', name: 'Allow root user', value_type: 'boolean', config: {} },
        {
          code: 'provider',
          name: 'SSO Provider',
          value_type: 'select',
          config: { select_options: ['google', 'okta'] },
        },
      ],
    ],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation date of the feature.',
    jsonSchemaExamples: ['2025-07-17T12:34:35Z'],
  }),
}).annotate({ identifier: 'FeatureObject' })

export type FeatureObject = Schema.Schema.Type<typeof FeatureObjectSchema>

export const FeaturesPaginatedSchema = Schema.Struct({
  features: Schema.Array(FeatureObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'FeaturesPaginated' })

export type FeaturesPaginated = Schema.Schema.Type<typeof FeaturesPaginatedSchema>

export const FeatureBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Name of the feature. Max 255 characters.',
      jsonSchemaExamples: ['Number of seats'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 600, {
          expected: 'a string of at most 600 characters',
        }),
      ),
    ).annotate({
      description: 'Internal description of the feature. Max 600 characters.',
      jsonSchemaExamples: ['Number of users of the account'],
    }),
  ),
  privileges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description: 'Unique code for the privilege. Max 255 characters.',
          jsonSchemaExamples: ['max'],
        }),
        name: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ).annotate({
            description: 'Display name for the privilege. Max 255 characters.',
            jsonSchemaExamples: ['Maximum'],
          }),
        ),
        value_type: Schema.optionalKey(
          Schema.Literals(['integer', 'boolean', 'string', 'select']).annotate({
            description:
              'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
            jsonSchemaExamples: ['integer'],
          }),
        ),
        config: Schema.optionalKey(
          Schema.Struct({
            select_options: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
                jsonSchemaExamples: [['google', 'okta']],
              }),
            ),
          }).annotate({
            description:
              'Extra configuration of the privilege. It must be left out unless the value type is `select`.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Privileges associated with this feature. Can be empty. Each privilege code must appear only once in the list.',
      jsonSchemaExamples: [
        [
          { code: 'max', name: 'Maximum', value_type: 'integer' },
          { code: 'max_admins', name: 'Max Admins', value_type: 'integer' },
          { code: 'root', name: 'Allow root user', value_type: 'boolean' },
          {
            code: 'provider',
            name: 'SSO Provider',
            value_type: 'select',
            config: { select_options: ['google', 'okta'] },
          },
        ],
      ],
    }),
  ),
}).annotate({ identifier: 'FeatureBaseInput' })

export type FeatureBaseInput = Schema.Schema.Type<typeof FeatureBaseInputSchema>

export const FeatureCreateInputSchema = Schema.Struct({
  feature: (() => {
    const M0 = FeatureBaseInputSchema
    const M1 = Schema.Struct({
      code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'Unique code used to identify the feature. Max 255 characters.',
        jsonSchemaExamples: ['seats'],
      }),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'FeatureCreateInput' })

export type FeatureCreateInput = Schema.Schema.Type<typeof FeatureCreateInputSchema>

export const FeatureSchema = Schema.Struct({ feature: FeatureObjectSchema }).annotate({
  identifier: 'Feature',
})

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const FeatureUpdateInputSchema = Schema.Struct({ feature: FeatureBaseInputSchema }).annotate(
  { identifier: 'FeatureUpdateInput' },
)

export type FeatureUpdateInput = Schema.Schema.Type<typeof FeatureUpdateInputSchema>

export const CouponObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the coupon, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the coupon.',
    jsonSchemaExamples: ['Startup Deal'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the coupon.',
    jsonSchemaExamples: ['startup_deal'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description of the coupon.',
      jsonSchemaExamples: ['I am a coupon description'],
    }),
  ),
  coupon_type: Schema.Literals(['fixed_amount', 'percentage']).annotate({
    description:
      'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
    jsonSchemaExamples: ['fixed_amount'],
  }),
  amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      jsonSchemaExamples: [5000],
    }),
  ),
  amount_currency: Schema.optionalKey(
    CurrencyOrNullSchema.annotate({
      description:
        'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  reusable: Schema.Boolean.annotate({
    description:
      'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
    jsonSchemaExamples: [true],
  }),
  limited_plans: Schema.Boolean.annotate({
    description:
      'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
    jsonSchemaExamples: [true],
  }),
  plan_codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
      jsonSchemaExamples: [['startup_plan']],
    }),
  ),
  limited_billable_metrics: Schema.Boolean.annotate({
    description:
      'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
    jsonSchemaExamples: [false],
  }),
  billable_metric_codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
      jsonSchemaExamples: [[]],
    }),
  ),
  percentage_rate: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
      description:
        'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
      jsonSchemaExamples: [null],
    }),
  ),
  frequency: Schema.Literals(['once', 'recurring', 'forever']).annotate({
    description:
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    jsonSchemaExamples: ['recurring'],
  }),
  frequency_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      jsonSchemaExamples: [6],
    }),
  ),
  expiration: Schema.Literals(['no_expiration', 'time_limit']).annotate({
    description:
      'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
    jsonSchemaExamples: ['time_limit'],
  }),
  expiration_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      jsonSchemaExamples: ['2022-08-08T23:59:59Z'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  terminated_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
      jsonSchemaExamples: ['2022-08-08T23:59:59Z'],
    }),
  ),
}).annotate({ identifier: 'CouponObject' })

export type CouponObject = Schema.Schema.Type<typeof CouponObjectSchema>

export const CouponsPaginatedSchema = Schema.Struct({
  coupons: Schema.Array(CouponObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'CouponsPaginated' })

export type CouponsPaginated = Schema.Schema.Type<typeof CouponsPaginatedSchema>

export const CouponBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the coupon.',
      jsonSchemaExamples: ['Startup Deal'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique code used to identify the coupon.',
      jsonSchemaExamples: ['startup_deal'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description of the coupon.',
      jsonSchemaExamples: ['I am a coupon description'],
    }),
  ),
  coupon_type: Schema.optionalKey(
    Schema.Literals(['fixed_amount', 'percentage']).annotate({
      description:
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      jsonSchemaExamples: ['fixed_amount'],
    }),
  ),
  amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      jsonSchemaExamples: [5000],
    }),
  ),
  amount_currency: Schema.optionalKey(
    CurrencyOrNullSchema.annotate({
      description:
        'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  reusable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
      jsonSchemaExamples: [false],
    }),
  ),
  percentage_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)), Schema.Number]),
    ).annotate({
      description:
        'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
      jsonSchemaExamples: [null],
    }),
  ),
  frequency: Schema.optionalKey(
    Schema.Literals(['once', 'recurring', 'forever']).annotate({
      description:
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      jsonSchemaExamples: ['recurring'],
    }),
  ),
  frequency_duration: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      jsonSchemaExamples: [6],
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.Literals(['no_expiration', 'time_limit']).annotate({
      description:
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      jsonSchemaExamples: ['time_limit'],
    }),
  ),
  expiration_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      jsonSchemaExamples: ['2022-08-08T23:59:59Z'],
    }),
  ),
  applies_to: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        plan_codes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
            jsonSchemaExamples: [['startup_plan']],
          }),
        ),
        billable_metric_codes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
            jsonSchemaExamples: [[]],
          }),
        ),
      }),
    ).annotate({ description: 'Set coupon limitations to plans or specific metrics.' }),
  ),
}).annotate({ identifier: 'CouponBaseInput' })

export type CouponBaseInput = Schema.Schema.Type<typeof CouponBaseInputSchema>

export const CouponCreateInputSchema = Schema.Struct({ coupon: CouponBaseInputSchema }).annotate({
  identifier: 'CouponCreateInput',
})

export type CouponCreateInput = Schema.Schema.Type<typeof CouponCreateInputSchema>

export const CouponSchema = Schema.Struct({ coupon: CouponObjectSchema }).annotate({
  identifier: 'Coupon',
})

export type Coupon = Schema.Schema.Type<typeof CouponSchema>

export const CouponUpdateInputSchema = Schema.Struct({ coupon: CouponBaseInputSchema }).annotate({
  identifier: 'CouponUpdateInput',
})

export type CouponUpdateInput = Schema.Schema.Type<typeof CouponUpdateInputSchema>

export const FeeAmountDetailsSchema = Schema.Struct({
  plan_amount_cents: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      jsonSchemaExamples: [10000],
    }),
  ),
  graduated_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description: 'Total units received in Lago.',
          jsonSchemaExamples: ['10.0'],
        }),
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_unit_amount: Schema.String.annotate({
          description: 'Flat unit amount within a specified tier.',
          jsonSchemaExamples: ['1.0'],
        }),
        per_unit_amount: Schema.String.annotate({
          description: 'Amount per unit within a specified tier.',
          jsonSchemaExamples: ['1.0'],
        }),
        per_unit_total_amount: Schema.String.annotate({
          description: 'Total amount of received units to be charged within a specified tier.',
          jsonSchemaExamples: ['10.0'],
        }),
        total_with_flat_amount: Schema.String.annotate({
          description:
            'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
          jsonSchemaExamples: ['11.0'],
        }),
      }),
    ).annotate({ description: 'Graduated ranges, used for a `graduated` charge model.' }),
  ),
  graduated_percentage_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description: 'Total units received in Lago.',
          jsonSchemaExamples: ['10.0'],
        }),
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_unit_amount: Schema.String.annotate({
          description: 'Flat unit amount within a specified tier.',
          jsonSchemaExamples: ['1.0'],
        }),
        rate: Schema.String.annotate({
          description: 'Percentage rate applied within a specified tier.',
          jsonSchemaExamples: ['1.0'],
        }),
        per_unit_total_amount: Schema.String.annotate({
          description: 'Total amount of received units to be charged within a specified tier.',
          jsonSchemaExamples: ['10.0'],
        }),
        total_with_flat_amount: Schema.String.annotate({
          description:
            'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
          jsonSchemaExamples: ['11.0'],
        }),
      }),
    ).annotate({
      description: 'Graduated percentage ranges, used for a `graduated_percentage` charge model.',
    }),
  ),
  free_units: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
      jsonSchemaExamples: ['10.0'],
    }),
  ),
  paid_units: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
      jsonSchemaExamples: ['40.0'],
    }),
  ),
  per_package_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of units included, defined for Package or Percentage charge model.',
      jsonSchemaExamples: [1000],
    }),
  ),
  per_package_unit_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
      jsonSchemaExamples: ['0.5'],
    }),
  ),
  per_unit_total_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'Total amount of received units to be charged for the Volume or Percentage charge model.',
      jsonSchemaExamples: ['10.0'],
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description: 'The total units received in Lago for the Percentage charge model.',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  free_events: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of free events allowed for the Percentage charge model.',
      jsonSchemaExamples: [10],
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Percentage rate applied for the Percentage charge model.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  paid_events: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of paid events for the Percentage charge model.',
      jsonSchemaExamples: [20],
    }),
  ),
  fixed_fee_unit_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Fixed fee unit price per received paid_event for the Percentage charge model.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  fixed_fee_total_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total amount to charge for received paid_events for the Percentage charge model.',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  min_max_adjustment_total_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  per_unit_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description: 'The flat amount for a whole tier, excluding tax, for a `volume` charge model.',
      jsonSchemaExamples: ['0.5'],
    }),
  ),
  flat_unit_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description: 'The unit price, excluding tax, for a specific tier of a `volume` charge model.',
      jsonSchemaExamples: ['10.0'],
    }),
  ),
}).annotate({ identifier: 'FeeAmountDetails' })

export type FeeAmountDetails = Schema.Schema.Type<typeof FeeAmountDetailsSchema>

export const BaseAppliedTaxSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the applied tax, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_tax_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Unique identifier of the tax, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  tax_name: Schema.String.annotate({
    description: 'Name of the tax.',
    jsonSchemaExamples: ['TVA'],
  }),
  tax_code: Schema.String.annotate({
    description: 'Unique code used to identify the tax associated with the API request.',
    jsonSchemaExamples: ['french_standard_vat'],
  }),
  tax_rate: Schema.Number.annotate({
    description: 'The percentage rate of the tax',
    jsonSchemaExamples: [20],
  }),
  tax_description: Schema.NullOr(Schema.String).annotate({
    description: 'Internal description of the tax',
    jsonSchemaExamples: ['French standard VAT'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Amount of the tax',
    jsonSchemaExamples: [2000],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'Currency of the tax',
    jsonSchemaExamples: ['USD'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
}).annotate({ identifier: 'BaseAppliedTax' })

export type BaseAppliedTax = Schema.Schema.Type<typeof BaseAppliedTaxSchema>

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type FeeAppliedTaxObject = Schema.Schema.Type<typeof FeeAppliedTaxObjectSchema>

export const PricingUnitDetailsObjectSchema = Schema.Struct({
  lago_pricing_unit_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the pricing unit, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  pricing_unit_code: Schema.String.annotate({
    description: 'The code of the pricing unit.',
    jsonSchemaExamples: ['credits'],
  }),
  short_name: Schema.String.annotate({
    description:
      'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
    jsonSchemaExamples: ['CR'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents in the pricing unit.',
    jsonSchemaExamples: [200],
  }),
  precise_amount_cents: Schema.String.annotate({
    description: 'The precise amount in cents in the pricing unit.',
    jsonSchemaExamples: ['200.0'],
  }),
  unit_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The unit amount in cents in the pricing unit.',
    jsonSchemaExamples: [100],
  }),
  precise_unit_amount: Schema.String.annotate({
    description: 'The precise unit amount in the pricing unit.',
    jsonSchemaExamples: ['100.0'],
  }),
  conversion_rate: Schema.String.annotate({
    description: "The conversion rate from pricing units to the plan's currency.",
    jsonSchemaExamples: ['0.5'],
  }),
}).annotate({ identifier: 'PricingUnitDetailsObject' })

export type PricingUnitDetailsObject = Schema.Schema.Type<typeof PricingUnitDetailsObjectSchema>

export const PresentationBreakdownsObjectSchema = Schema.Array(
  Schema.Struct({
    presentation_by: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Key value list of event properties used for presentation grouping.',
      }),
    ),
    units: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The number of units consumed for a specific presentation group.',
        jsonSchemaExamples: ['9.0'],
      }),
    ),
  }),
)
  .annotate({
    description:
      'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  })
  .annotate({ identifier: 'PresentationBreakdownsObject' })

export type PresentationBreakdownsObject = Schema.Schema.Type<
  typeof PresentationBreakdownsObjectSchema
>

export const FeeObjectSchema = Schema.Struct({
  lago_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_charge_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier assigned to the charge that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_charge_filter_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_fixed_charge_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier assigned to the fixed charge that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_invoice_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier assigned to the invoice that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_true_up_fee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_true_up_parent_fee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_original_fee_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_subscription_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_customer_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  external_customer_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['external_id'],
    }),
  ),
  external_subscription_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['external_id'],
    }),
  ),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The cost of this specific fee, excluding any applicable taxes.',
    jsonSchemaExamples: [100],
  }),
  precise_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost of this specific fee, excluding any applicable taxes, with precision.',
      jsonSchemaExamples: ['1.0001'],
    }),
  ),
  precise_total_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost of this specific fee, including any applicable taxes, with precision.',
      jsonSchemaExamples: ['1.0212'],
    }),
  ),
  amount_currency: CurrencySchema.annotate({
    description:
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    jsonSchemaExamples: ['EUR'],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The cost of the tax associated with this specific fee.',
    jsonSchemaExamples: [20],
  }),
  taxes_precise_amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost of the tax associated with this specific fee, with precision.',
      jsonSchemaExamples: ['0.20123'],
    }),
  ),
  taxes_rate: Schema.Number.annotate({
    description: 'The tax rate associated with this specific fee.',
    jsonSchemaExamples: [20],
  }),
  units: Schema.String.annotate({
    description:
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
    jsonSchemaExamples: ['0.32'],
  }),
  precise_unit_amount: Schema.String.annotate({
    description: 'The unit amount of the fee per unit, with precision.',
    jsonSchemaExamples: ['312.5'],
  }),
  total_aggregated_units: Schema.NullOr(Schema.String).annotate({
    description:
      'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
    jsonSchemaExamples: ['0.32'],
  }),
  total_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The cost of this specific fee, including any applicable taxes.',
    jsonSchemaExamples: [120],
  }),
  total_amount_currency: CurrencySchema.annotate({
    description: 'The currency of this specific fee, including any applicable taxes.',
    jsonSchemaExamples: ['EUR'],
  }),
  events_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      jsonSchemaExamples: [23],
    }),
  ),
  pay_in_advance: Schema.Boolean.annotate({
    description:
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
    jsonSchemaExamples: [true],
  }),
  invoiceable: Schema.Boolean.annotate({
    description:
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
    jsonSchemaExamples: [true],
  }),
  from_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
  to_date: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
      jsonSchemaExamples: ['2022-05-29T08:59:51Z'],
    }),
  ),
  payment_status: Schema.Literals(['pending', 'succeeded', 'failed', 'refunded']).annotate({
    description:
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
    jsonSchemaExamples: ['pending'],
  }),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
      jsonSchemaExamples: ['2022-08-24T14:58:59Z'],
    }),
  ),
  succeeded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
      jsonSchemaExamples: ['2022-08-24T14:58:59Z'],
    }),
  ),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
      jsonSchemaExamples: ['2022-08-24T14:58:59Z'],
    }),
  ),
  refunded_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
      jsonSchemaExamples: ['2022-08-24T14:58:59Z'],
    }),
  ),
  event_transaction_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      jsonSchemaExamples: ['transaction_1234567890'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the fee.',
      jsonSchemaExamples: ['Fee description'],
    }),
  ),
  precise_coupons_amount_cents: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The coupon amount applied to the fee, with precision.',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  sub_total_excluding_taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The sub total of the fee excluding taxes, in cents.',
    jsonSchemaExamples: [100],
  }),
  sub_total_excluding_taxes_precise_amount_cents: Schema.String.annotate({
    description: 'The sub total of the fee excluding taxes, with precision.',
    jsonSchemaExamples: ['100.0'],
  }),
  amount_details: Schema.optionalKey(
    FeeAmountDetailsSchema.annotate({
      description: 'List of all unit amount details for calculating the fee.',
    }),
  ),
  self_billed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
      jsonSchemaExamples: [false],
    }),
  ),
  item: Schema.Struct({
    type: Schema.Literals([
      'charge',
      'fixed_charge',
      'add_on',
      'subscription',
      'credit',
      'commitment',
    ]).annotate({
      description:
        'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
      jsonSchemaExamples: ['subscription'],
    }),
    code: Schema.String.annotate({
      description:
        'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
      jsonSchemaExamples: ['startup'],
    }),
    name: Schema.String.annotate({
      description:
        'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
      jsonSchemaExamples: ['Startup'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description:
        'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
      jsonSchemaExamples: ['Startup'],
    }),
    invoice_display_name: Schema.String.annotate({
      description:
        "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
      jsonSchemaExamples: ['Setup Fee (SF1)'],
    }),
    filter_invoice_display_name: Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
      jsonSchemaExamples: ['AWS eu-east-1'],
    }),
    filters: Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
      description: 'Key value list of event properties',
    }),
    lago_item_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    item_type: Schema.Literals([
      'AddOn',
      'BillableMetric',
      'Subscription',
      'WalletTransaction',
    ]).annotate({
      description:
        'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
      jsonSchemaExamples: ['Subscription'],
    }),
    grouped_by: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Key value list of event properties aggregated by the charge model',
    }),
  }).annotate({ description: 'Item attached to the fee' }),
  applied_taxes: Schema.optionalKey(
    Schema.Array(FeeAppliedTaxObjectSchema).annotate({ description: 'List of fee applied taxes' }),
  ),
  pricing_unit_details: Schema.optionalKey(
    Schema.Union([PricingUnitDetailsObjectSchema, Schema.Null]).annotate({
      description:
        'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
    }),
  ),
  presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
}).annotate({ identifier: 'FeeObject' })

export type FeeObject = Schema.Schema.Type<typeof FeeObjectSchema>

export const CreditNoteItemObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "The credit note's item unique identifier, created by Lago.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: "The credit note's item amount, expressed in cents.",
    jsonSchemaExamples: [100],
  }),
  precise_amount_cents: Schema.String.annotate({
    description: "The credit note's item amount, expressed in cents, with precision.",
    jsonSchemaExamples: ['100.0001'],
  }),
  amount_currency: CurrencySchema.annotate({
    description: "The credit note's item currency.",
    jsonSchemaExamples: ['EUR'],
  }),
  fee: FeeObjectSchema.annotate({ description: 'The fee object related to the credit note item.' }),
}).annotate({ identifier: 'CreditNoteItemObject' })

export type CreditNoteItemObject = Schema.Schema.Type<typeof CreditNoteItemObjectSchema>

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type CreditNoteAppliedTaxObject = Schema.Schema.Type<typeof CreditNoteAppliedTaxObjectSchema>

export const TimezoneOrNullSchema = Schema.NullOr(
  Schema.Literals([
    'UTC',
    'Africa/Algiers',
    'Africa/Cairo',
    'Africa/Casablanca',
    'Africa/Harare',
    'Africa/Johannesburg',
    'Africa/Monrovia',
    'Africa/Nairobi',
    'America/Argentina/Buenos_Aires',
    'America/Bogota',
    'America/Caracas',
    'America/Chicago',
    'America/Chihuahua',
    'America/Denver',
    'America/Godthab',
    'America/Guatemala',
    'America/Guyana',
    'America/Halifax',
    'America/Indiana/Indianapolis',
    'America/Juneau',
    'America/La_Paz',
    'America/Lima',
    'America/Los_Angeles',
    'America/Mazatlan',
    'America/Mexico_City',
    'America/Monterrey',
    'America/Montevideo',
    'America/New_York',
    'America/Phoenix',
    'America/Puerto_Rico',
    'America/Regina',
    'America/Santiago',
    'America/Sao_Paulo',
    'America/St_Johns',
    'America/Tijuana',
    'Asia/Almaty',
    'Asia/Baghdad',
    'Asia/Baku',
    'Asia/Bangkok',
    'Asia/Chongqing',
    'Asia/Colombo',
    'Asia/Dhaka',
    'Asia/Hong_Kong',
    'Asia/Irkutsk',
    'Asia/Jakarta',
    'Asia/Jerusalem',
    'Asia/Kabul',
    'Asia/Kamchatka',
    'Asia/Karachi',
    'Asia/Kathmandu',
    'Asia/Kolkata',
    'Asia/Krasnoyarsk',
    'Asia/Kuala_Lumpur',
    'Asia/Kuwait',
    'Asia/Magadan',
    'Asia/Muscat',
    'Asia/Novosibirsk',
    'Asia/Rangoon',
    'Asia/Riyadh',
    'Asia/Seoul',
    'Asia/Shanghai',
    'Asia/Singapore',
    'Asia/Srednekolymsk',
    'Asia/Taipei',
    'Asia/Tashkent',
    'Asia/Tbilisi',
    'Asia/Tehran',
    'Asia/Tokyo',
    'Asia/Ulaanbaatar',
    'Asia/Urumqi',
    'Asia/Vladivostok',
    'Asia/Yakutsk',
    'Asia/Yekaterinburg',
    'Asia/Yerevan',
    'Atlantic/Azores',
    'Atlantic/Cape_Verde',
    'Atlantic/South_Georgia',
    'Australia/Adelaide',
    'Australia/Brisbane',
    'Australia/Darwin',
    'Australia/Hobart',
    'Australia/Melbourne',
    'Australia/Perth',
    'Australia/Sydney',
    'Europe/Amsterdam',
    'Europe/Athens',
    'Europe/Belgrade',
    'Europe/Berlin',
    'Europe/Bratislava',
    'Europe/Brussels',
    'Europe/Bucharest',
    'Europe/Budapest',
    'Europe/Copenhagen',
    'Europe/Dublin',
    'Europe/Helsinki',
    'Europe/Istanbul',
    'Europe/Kaliningrad',
    'Europe/Kiev',
    'Europe/Lisbon',
    'Europe/Ljubljana',
    'Europe/London',
    'Europe/Madrid',
    'Europe/Minsk',
    'Europe/Moscow',
    'Europe/Paris',
    'Europe/Prague',
    'Europe/Riga',
    'Europe/Rome',
    'Europe/Samara',
    'Europe/Sarajevo',
    'Europe/Skopje',
    'Europe/Sofia',
    'Europe/Stockholm',
    'Europe/Tallinn',
    'Europe/Vienna',
    'Europe/Vilnius',
    'Europe/Volgograd',
    'Europe/Warsaw',
    'Europe/Zagreb',
    'Europe/Zurich',
    'GMT+12',
    'Pacific/Apia',
    'Pacific/Auckland',
    'Pacific/Chatham',
    'Pacific/Fakaofo',
    'Pacific/Fiji',
    'Pacific/Guadalcanal',
    'Pacific/Guam',
    'Pacific/Honolulu',
    'Pacific/Majuro',
    'Pacific/Midway',
    'Pacific/Noumea',
    'Pacific/Pago_Pago',
    'Pacific/Port_Moresby',
    'Pacific/Tongatapu',
  ]),
)
  .annotate({ jsonSchemaExamples: ['America/Los_Angeles'] })
  .annotate({ identifier: 'TimezoneOrNull' })

export type TimezoneOrNull = Schema.Schema.Type<typeof TimezoneOrNullSchema>

export const CustomerBillingConfigurationSchema = Schema.Struct({
  invoice_grace_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
      jsonSchemaExamples: [3],
    }),
  ),
  subscription_invoice_issuing_date_anchor: Schema.NullOr(
    Schema.Literals(['current_period_end', 'next_period_start']),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      jsonSchemaExamples: ['next_period_start'],
    }),
  subscription_invoice_issuing_date_adjustment: Schema.NullOr(
    Schema.Literals(['align_with_finalization_date', 'keep_anchor']),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      jsonSchemaExamples: ['keep_anchor'],
    }),
  payment_provider: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals(['stripe', 'adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash']),
    ).annotate({
      description:
        'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
      jsonSchemaExamples: ['stripe'],
    }),
  ),
  payment_provider_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Unique code used to identify a payment provider connection.',
      jsonSchemaExamples: ['stripe-eu-1'],
    }),
  ),
  document_locale: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
      jsonSchemaExamples: ['fr'],
    }),
  ),
  provider_payment_methods: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'Specifies the available payment methods that can be used for this customer when `payment_provider` is set to `stripe`. The `provider_payment_methods` field is an array that allows multiple payment options to be defined. If this field is not explicitly set, the payment methods will be set to `card`. For now, possible values are `card`, `sepa_debit`, `us_bank_account`, `bacs_debit`, `boleto`, `link`, `crypto` and `customer_balance`. Note that when `link` is selected, `card` should also be provided in the array. When `customer_balance` is selected, no other payment can be selected.',
      jsonSchemaExamples: [
        [
          'card',
          'sepa_debit',
          'us_bank_account',
          'bacs_debit',
          'link',
          'boleto',
          'crypto',
          'customer_balance',
        ],
      ],
    }),
  ),
})
  .annotate({
    description:
      'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
  })
  .annotate({ identifier: 'CustomerBillingConfiguration' })

export type CustomerBillingConfiguration = Schema.Schema.Type<
  typeof CustomerBillingConfigurationSchema
>

export const CustomerBillingConfigurationObjectSchema = (() => {
  const M0 = CustomerBillingConfigurationSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      provider_customer_id: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
          jsonSchemaExamples: ['cus_12345'],
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        [
          'invoice_grace_period',
          'subscription_invoice_issuing_date_anchor',
          'subscription_invoice_issuing_date_adjustment',
          'payment_provider',
          'payment_provider_code',
          'document_locale',
        ].every((key) => key in input),
      ),
    )
    .annotate({
      description:
        'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
    })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomerBillingConfigurationObject' })

export type CustomerBillingConfigurationObject = Schema.Schema.Type<
  typeof CustomerBillingConfigurationObjectSchema
>

export const AddressSchema = Schema.Struct({
  address_line1: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The first line of the shipping address',
      jsonSchemaExamples: ['5230 Penfield Ave'],
    }),
  ),
  address_line2: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The second line of the shipping address',
      jsonSchemaExamples: [null],
    }),
  ),
  city: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The city of the customer's shipping address",
      jsonSchemaExamples: ['Woodland Hills'],
    }),
  ),
  country: Schema.optionalKey(
    CountryOrNullSchema.annotate({
      description:
        "Country code of the customer's shipping address. Format must be ISO 3166 (alpha-2)",
      jsonSchemaExamples: ['US'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The state of the customer's shipping address",
      jsonSchemaExamples: ['CA'],
    }),
  ),
  zipcode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The zipcode of the customer's shipping address",
      jsonSchemaExamples: ['91364'],
    }),
  ),
})
  .annotate({ description: 'The shipping address of the customer.' })
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CustomerMetadataSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  key: Schema.String.annotate({
    description: 'The metadata object key',
    jsonSchemaExamples: ['Purchase Order'],
  }),
  value: Schema.String.annotate({
    description: 'The metadata object value',
    jsonSchemaExamples: ['123456789'],
  }),
  display_in_invoice: Schema.Boolean.annotate({
    description:
      'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
    jsonSchemaExamples: [true],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
})
  .annotate({
    description:
      'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
  })
  .annotate({ identifier: 'CustomerMetadata' })

export type CustomerMetadata = Schema.Schema.Type<typeof CustomerMetadataSchema>

export const CustomerBaseObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  sequential_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
    jsonSchemaExamples: [1],
  }),
  slug: Schema.String.annotate({
    description:
      "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
    jsonSchemaExamples: ['LAG-1234-001'],
  }),
  external_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  billing_entity_code: Schema.String.annotate({
    description: 'The unique code of the billing entity associated with the customer.',
    jsonSchemaExamples: ['acme_corp'],
  }),
  address_line1: Schema.NullOr(Schema.String).annotate({
    description: 'The first line of the billing address',
    jsonSchemaExamples: ['5230 Penfield Ave'],
  }),
  address_line2: Schema.NullOr(Schema.String).annotate({
    description: 'The second line of the billing address',
    jsonSchemaExamples: [null],
  }),
  applicable_timezone: TimezoneSchema.annotate({
    description:
      "The customer's applicable timezone, used for billing purposes in their local time.",
  }),
  city: Schema.NullOr(Schema.String).annotate({
    description: "The city of the customer's billing address",
    jsonSchemaExamples: ['Woodland Hills'],
  }),
  country: CountryOrNullSchema.annotate({
    description:
      "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
    jsonSchemaExamples: ['US'],
  }),
  currency: CurrencyOrNullSchema.annotate({
    description: 'Currency of the customer. Format must be ISO 4217',
    jsonSchemaExamples: ['USD'],
  }),
  email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'The email of the customer',
    jsonSchemaExamples: ['dinesh@piedpiper.example'],
  }),
  legal_name: Schema.NullOr(Schema.String).annotate({
    description: 'The legal company name of the customer',
    jsonSchemaExamples: ['Coleman-Blair'],
  }),
  legal_number: Schema.NullOr(Schema.String).annotate({
    description: 'The legal company number of the customer',
    jsonSchemaExamples: ['49-008-2965'],
  }),
  logo_url: Schema.NullOr(Schema.String).annotate({
    description: 'The logo URL of the customer',
    jsonSchemaExamples: ['http://hooli.com/logo.png'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The full name of the customer',
    jsonSchemaExamples: ['Gavin Belson'],
  }),
  firstname: Schema.NullOr(Schema.String).annotate({
    description: 'First name of the customer',
    jsonSchemaExamples: ['Gavin'],
  }),
  lastname: Schema.NullOr(Schema.String).annotate({
    description: 'Last name of the customer',
    jsonSchemaExamples: ['Belson'],
  }),
  account_type: Schema.Literals(['customer', 'partner']).annotate({
    description:
      'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
    jsonSchemaExamples: ['customer'],
  }),
  customer_type: Schema.NullOr(Schema.Literals(['company', 'individual'])).annotate({
    description:
      'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
    jsonSchemaExamples: ['company'],
  }),
  phone: Schema.NullOr(Schema.String).annotate({
    description: 'The phone number of the customer',
    jsonSchemaExamples: ['1-171-883-3711 x245'],
  }),
  state: Schema.NullOr(Schema.String).annotate({
    description: "The state of the customer's billing address",
    jsonSchemaExamples: ['CA'],
  }),
  tax_identification_number: Schema.NullOr(Schema.String).annotate({
    description: 'The tax identification number of the customer',
    jsonSchemaExamples: ['EU123456789'],
  }),
  timezone: TimezoneOrNullSchema.annotate({
    description:
      "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
  }),
  url: Schema.NullOr(Schema.String).annotate({
    description: 'The custom website URL of the customer',
    jsonSchemaExamples: ['http://hooli.com'],
  }),
  zipcode: Schema.NullOr(Schema.String).annotate({
    description: "The zipcode of the customer's billing address",
    jsonSchemaExamples: ['91364'],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
  }),
  net_payment_term: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
    jsonSchemaExamples: [30],
    jsonSchemaDeprecated: true,
  }),
  external_salesforce_id: Schema.NullOr(Schema.String).annotate({
    description: 'The customer ID within the Salesforce system',
    jsonSchemaExamples: ['0015p00001JQx1QAAT'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  finalize_zero_amount_invoice: Schema.Literals(['inherit', 'skip', 'finalize']).annotate({
    description:
      'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
    jsonSchemaExamples: ['inherit'],
  }),
  skip_invoice_custom_sections: Schema.Boolean.annotate({
    description:
      'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
    jsonSchemaExamples: [false],
  }),
  billing_configuration: CustomerBillingConfigurationObjectSchema,
  shipping_address: AddressSchema,
  metadata: Schema.Array(CustomerMetadataSchema),
}).annotate({ identifier: 'CustomerBaseObject' })

export type CustomerBaseObject = Schema.Schema.Type<typeof CustomerBaseObjectSchema>

export const IntegrationCustomerSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'A unique identifier for the integration customer object in the Lago application.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  type: Schema.Literals(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce']).annotate(
    {
      description:
        'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
      jsonSchemaExamples: ['netsuite'],
    },
  ),
  integration_code: Schema.String.annotate({
    description: 'Unique code used to identify an integration connection.',
    jsonSchemaExamples: ['netsuite-eu-1'],
  }),
  code: Schema.NullOr(Schema.String).annotate({
    description:
      'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
    jsonSchemaExamples: ['netsuite-eu-1'],
  }),
  is_default: Schema.Boolean.annotate({
    description:
      'Whether this integration customer is the default one of its category for the customer.',
    jsonSchemaExamples: [true],
  }),
  category: Schema.NullOr(Schema.Literals(['payment', 'tax', 'accounting', 'crm'])).annotate({
    description:
      'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
    jsonSchemaExamples: ['accounting'],
  }),
  external_customer_id: Schema.NullOr(Schema.String).annotate({
    description:
      "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
    jsonSchemaExamples: ['cus_12345'],
  }),
  sync_with_provider: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
      jsonSchemaExamples: [true],
    }),
  ),
  subsidiary_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This optional field is needed only when working with `netsuite` connection.',
      jsonSchemaExamples: ['2'],
    }),
  ),
  targeted_object: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This optional field is present only when working with `hubspot` connection.',
      jsonSchemaExamples: ['contacts'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This optional field is present only when working with `hubspot` connection.',
      jsonSchemaExamples: ['dinesh@piedpiper.example'],
    }),
  ),
})
  .annotate({
    description:
      'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
  })
  .annotate({ identifier: 'IntegrationCustomer' })

export type IntegrationCustomer = Schema.Schema.Type<typeof IntegrationCustomerSchema>

export const CustomerObjectSchema = (() => {
  const M0 = CustomerBaseObjectSchema
  const M1 = Schema.Struct({
    integration_customers: Schema.optionalKey(Schema.Array(IntegrationCustomerSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomerObject' })

export type CustomerObject = Schema.Schema.Type<typeof CustomerObjectSchema>

export const MetadataObjectSchema = Schema.NullOr(
  Schema.Record(Schema.String, Schema.NullOr(Schema.String)),
)
  .annotate({
    description:
      'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    jsonSchemaExamples: [{ external_id: 'ext-123', synced_at: '2024-01-15', source: null }],
  })
  .annotate({ identifier: 'MetadataObject' })

export type MetadataObject = Schema.Schema.Type<typeof MetadataObjectSchema>

export const CreditNoteErrorDetailsObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The credit note error details unique identifier, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  error_code: Schema.Literals([
    'not_provided',
    'tax_error',
    'tax_voiding_error',
    'invoice_generation_error',
  ]).annotate({ description: 'The type of the error.', jsonSchemaExamples: ['tax_error'] }),
  details: Schema.Struct({}).annotate({ description: 'The details of the error.' }),
}).annotate({ identifier: 'CreditNoteErrorDetailsObject' })

export type CreditNoteErrorDetailsObject = Schema.Schema.Type<
  typeof CreditNoteErrorDetailsObjectSchema
>

export const CreditNoteObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The credit note unique identifier, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  billing_entity_code: Schema.String.annotate({
    description: 'The unique code of the billing entity associated with the credit note.',
    jsonSchemaExamples: ['acme_corp'],
  }),
  sequential_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
    jsonSchemaExamples: [2],
  }),
  number: Schema.String.annotate({
    description: 'The credit note unique number.',
    jsonSchemaExamples: ['LAG-1234-CN2'],
  }),
  lago_invoice_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier assigned to the invoice that the credit note belongs to',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  invoice_number: Schema.String.annotate({
    description: 'The invoice unique number, related to the credit note.',
    jsonSchemaExamples: ['LAG-1234'],
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description: 'The purchase order number of the invoice the credit note belongs to.',
    jsonSchemaExamples: ['PO-123'],
  }),
  issuing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
    jsonSchemaExamples: ['2022-12-06'],
  }),
  credit_status: Schema.NullOr(Schema.Literals(['available', 'consumed', 'voided'])).annotate({
    description:
      'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
    jsonSchemaExamples: ['available'],
  }),
  refund_status: Schema.NullOr(Schema.Literals(['pending', 'succeeded', 'failed'])).annotate({
    description:
      'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
    jsonSchemaExamples: ['pending'],
  }),
  reason: Schema.Literals([
    'duplicated_charge',
    'product_unsatisfactory',
    'order_change',
    'order_cancellation',
    'fraudulent_charge',
    'other',
  ]).annotate({
    description:
      'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
    jsonSchemaExamples: ['other'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'The description of the credit note.',
    jsonSchemaExamples: ['Free text'],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of the credit note.',
    jsonSchemaExamples: ['EUR'],
  }),
  total_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount of the credit note, expressed in cents.',
    jsonSchemaExamples: [120],
  }),
  precise_total_amount_cents: Schema.String.annotate({
    description: 'The total amount of the credit note, expressed in cents, with precision.',
    jsonSchemaExamples: ['120.0001'],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The tax amount of the credit note, expressed in cents.',
    jsonSchemaExamples: [20],
  }),
  precise_taxes_amount_cents: Schema.String.annotate({
    description: 'The tax amount of the credit note, expressed in cents, with precision.',
    jsonSchemaExamples: ['20.0001'],
  }),
  taxes_rate: Schema.Number.annotate({
    description: 'The tax rate associated with this specific credit note.',
    jsonSchemaExamples: [20],
  }),
  sub_total_excluding_taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
    jsonSchemaExamples: [100],
  }),
  balance_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The remaining credit note amount, expressed in cents.',
    jsonSchemaExamples: [100],
  }),
  credit_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The credited amount of the credit note, expressed in cents.',
    jsonSchemaExamples: [100],
  }),
  refund_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The refunded amount of the credit note, expressed in cents.',
    jsonSchemaExamples: [0],
  }),
  offset_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
    jsonSchemaExamples: [0],
  }),
  coupons_adjustment_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The pro-rated amount of the coupons applied to the source invoice.',
    jsonSchemaExamples: [20],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  file_url: Schema.NullOr(Schema.String).annotate({
    description: 'The PDF file of the credit note. It is `null` while no PDF has been generated.',
    jsonSchemaExamples: ['https://getlago.com/credit_note/file'],
  }),
  xml_url: Schema.NullOr(Schema.String).annotate({
    description:
      'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
    jsonSchemaExamples: ['https://getlago.com/credit_note/xml'],
  }),
  items: Schema.optionalKey(
    Schema.Array(CreditNoteItemObjectSchema).annotate({
      description: "Array of credit note's items.",
    }),
  ),
  applied_taxes: Schema.optionalKey(Schema.Array(CreditNoteAppliedTaxObjectSchema)),
  self_billed: Schema.Boolean.annotate({
    description:
      'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
    jsonSchemaExamples: [false],
  }),
  customer: Schema.optionalKey(CustomerObjectSchema),
  metadata: Schema.optionalKey(MetadataObjectSchema),
  error_details: Schema.optionalKey(
    Schema.Array(CreditNoteErrorDetailsObjectSchema).annotate({
      description:
        'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
    }),
  ),
}).annotate({ identifier: 'CreditNoteObject' })

export type CreditNoteObject = Schema.Schema.Type<typeof CreditNoteObjectSchema>

export const CreditNotesPaginatedSchema = Schema.Struct({
  credit_notes: Schema.Array(CreditNoteObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'CreditNotesPaginated' })

export type CreditNotesPaginated = Schema.Schema.Type<typeof CreditNotesPaginatedSchema>

export const MetadataInputSchema = Schema.Record(Schema.String, Schema.NullOr(Schema.String))
  .annotate({
    description:
      'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    jsonSchemaExamples: [{ external_id: 'ext-123', synced_at: '2024-01-15' }],
  })
  .annotate({ identifier: 'MetadataInput' })

export type MetadataInput = Schema.Schema.Type<typeof MetadataInputSchema>

export const CreditNoteCreateInputSchema = Schema.Struct({
  credit_note: Schema.Struct({
    invoice_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The invoice unique identifier, created by Lago.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    reason: Schema.optionalKey(
      Schema.NullOr(
        Schema.Literals([
          'duplicated_charge',
          'product_unsatisfactory',
          'order_change',
          'order_cancellation',
          'fraudulent_charge',
          'other',
        ]),
      ).annotate({
        description:
          'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
        jsonSchemaExamples: ['duplicated_charge'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the credit note.',
        jsonSchemaExamples: ['description'],
      }),
    ),
    credit_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        jsonSchemaExamples: [100],
      }),
    ),
    refund_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        jsonSchemaExamples: [500],
      }),
    ),
    offset_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        jsonSchemaExamples: [200],
      }),
    ),
    items: Schema.Array(
      Schema.Struct({
        fee_id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The fee unique identifier, created by Lago.',
          jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        amount_cents: Schema.Number.check(Schema.isInt()).annotate({
          description:
            'This is the amount of the credit note item excluding taxes, expressed in cents.',
          jsonSchemaExamples: [100],
        }),
      }),
    ).annotate({
      description: "The list of credit note's items.",
      jsonSchemaExamples: [
        [
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 100 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 500 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a92', amount_cents: 200 },
        ],
      ],
    }),
    metadata: Schema.optionalKey(MetadataInputSchema),
  }),
}).annotate({ identifier: 'CreditNoteCreateInput' })

export type CreditNoteCreateInput = Schema.Schema.Type<typeof CreditNoteCreateInputSchema>

export const CreditNoteExtendedObjectSchema = (() => {
  const M0 = CreditNoteObjectSchema
  const M1 = Schema.Struct({ customer: Schema.optionalKey(CustomerObjectSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CreditNoteExtendedObject' })

export type CreditNoteExtendedObject = Schema.Schema.Type<typeof CreditNoteExtendedObjectSchema>

export const CreditNoteExtendedSchema = Schema.Struct({
  credit_note: CreditNoteExtendedObjectSchema,
}).annotate({ identifier: 'CreditNoteExtended' })

export type CreditNoteExtended = Schema.Schema.Type<typeof CreditNoteExtendedSchema>

export const CreditNoteUpdateInputSchema = Schema.Struct({
  credit_note: Schema.Struct({
    refund_status: Schema.optionalKey(
      Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
        description:
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        jsonSchemaExamples: ['succeeded'],
      }),
    ),
    metadata: Schema.optionalKey(
      MetadataInputSchema.annotate({
        description:
          'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
      }),
    ),
  }),
}).annotate({ identifier: 'CreditNoteUpdateInput' })

export type CreditNoteUpdateInput = Schema.Schema.Type<typeof CreditNoteUpdateInputSchema>

export const CreditNoteSchema = Schema.Struct({ credit_note: CreditNoteObjectSchema }).annotate({
  identifier: 'CreditNote',
})

export type CreditNote = Schema.Schema.Type<typeof CreditNoteSchema>

export const CreditNoteEstimateInputSchema = Schema.Struct({
  credit_note: Schema.Struct({
    invoice_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The invoice unique identifier, created by Lago.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    items: Schema.Array(
      Schema.Struct({
        fee_id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The fee unique identifier, created by Lago.',
          jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        amount_cents: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The amount of the credit note item, expressed in cents.',
          jsonSchemaExamples: [10],
        }),
      }),
    ).annotate({
      description: "The list of credit note's items.",
      jsonSchemaExamples: [
        [
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 10 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 5 },
        ],
      ],
    }),
  }),
}).annotate({ identifier: 'CreditNoteEstimateInput' })

export type CreditNoteEstimateInput = Schema.Schema.Type<typeof CreditNoteEstimateInputSchema>

export const CreditNoteEstimatedSchema = Schema.Struct({
  estimated_credit_note: Schema.Struct({
    lago_invoice_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier assigned to the invoice that the credit note belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    invoice_number: Schema.String.annotate({
      description: 'The invoice unique number, related to the credit note.',
      jsonSchemaExamples: ['LAG-1234'],
    }),
    currency: CurrencySchema.annotate({
      description: 'The currency of the credit note.',
      jsonSchemaExamples: ['EUR'],
    }),
    taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The tax amount of the credit note, expressed in cents.',
      jsonSchemaExamples: [20],
    }),
    precise_taxes_amount_cents: Schema.String.annotate({
      description:
        'The precise tax amount of the credit note, expressed in cents with decimal precision.',
      jsonSchemaExamples: ['20.1'],
    }),
    taxes_rate: Schema.Number.annotate({
      description: 'The tax rate associated with this specific credit note.',
      jsonSchemaExamples: [20],
    }),
    sub_total_excluding_taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
      jsonSchemaExamples: [100],
    }),
    max_creditable_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
      jsonSchemaExamples: [100],
    }),
    max_refundable_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
      jsonSchemaExamples: [0],
    }),
    max_offsettable_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
      jsonSchemaExamples: [0],
    }),
    coupons_adjustment_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The pro-rated amount of the coupons applied to the source invoice.',
      jsonSchemaExamples: [20],
    }),
    precise_coupons_adjustment_amount_cents: Schema.String.annotate({
      description:
        'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
      jsonSchemaExamples: ['20.1'],
    }),
    items: Schema.Array(
      Schema.Struct({
        amount_cents: Schema.Number.check(Schema.isInt()).annotate({
          description: "The credit note's item amount, expressed in cents.",
          jsonSchemaExamples: [100],
        }),
        lago_fee_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
          description:
            "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
          jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      }),
    ).annotate({ description: "Array of credit note's items." }),
    applied_taxes: Schema.Array(
      Schema.Struct({
        lago_tax_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the tax, created by Lago.',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        tax_name: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the tax.', jsonSchemaExamples: ['TVA'] }),
        ),
        tax_code: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique code used to identify the tax associated with the API request.',
            jsonSchemaExamples: ['french_standard_vat'],
          }),
        ),
        tax_rate: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The percentage rate of the tax',
            jsonSchemaExamples: [20],
          }),
        ),
        tax_description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Internal description of the tax',
            jsonSchemaExamples: ['French standard VAT'],
          }),
        ),
        base_amount_cents: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
        ),
        amount_cents: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Amount of the tax',
            jsonSchemaExamples: [2000],
          }),
        ),
        amount_currency: Schema.optionalKey(
          CurrencySchema.annotate({
            description: 'Currency of the tax',
            jsonSchemaExamples: ['USD'],
          }),
        ),
      }),
    ),
  }),
}).annotate({ identifier: 'CreditNoteEstimated' })

export type CreditNoteEstimated = Schema.Schema.Type<typeof CreditNoteEstimatedSchema>

export const CreditNoteMetadataRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(MetadataInputSchema),
}).annotate({ identifier: 'CreditNoteMetadataRequest' })

export type CreditNoteMetadataRequest = Schema.Schema.Type<typeof CreditNoteMetadataRequestSchema>

export const CreditNoteMetadataResponseSchema = Schema.Struct({
  metadata: MetadataObjectSchema,
}).annotate({ identifier: 'CreditNoteMetadataResponse' })

export type CreditNoteMetadataResponse = Schema.Schema.Type<typeof CreditNoteMetadataResponseSchema>

export const ErrorDetailObjectSchema = Schema.Struct({
  lago_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  error_code: Schema.String.annotate({
    description:
      'Code that specifies part of the application / connection, where the error originally happened',
    jsonSchemaExamples: ['tax_error'],
  }),
  details: Schema.Record(Schema.String, Schema.String).annotate({
    description:
      'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
    jsonSchemaExamples: [{ tax_error: 'taxDateTooFarInFuture' }],
  }),
}).annotate({ identifier: 'ErrorDetailObject' })

export type ErrorDetailObject = Schema.Schema.Type<typeof ErrorDetailObjectSchema>

export const CustomerObjectExtendedSchema = (() => {
  const M0 = CustomerObjectSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(Schema.Array(CustomerMetadataSchema)),
    taxes: Schema.optionalKey(
      Schema.Array(TaxObjectSchema).annotate({ description: 'List of customer taxes' }),
    ),
    applicable_invoice_custom_sections: Schema.optionalKey(
      Schema.Array(InvoiceCustomSectionObjectSchema).annotate({
        description: "The customer's invoice custom sections used for generating invoices.",
      }),
    ),
    error_details: Schema.optionalKey(
      Schema.Array(ErrorDetailObjectSchema).annotate({
        description:
          'List of errors with details that might have been raised while processing background actions for the customer',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomerObjectExtended' })

export type CustomerObjectExtended = Schema.Schema.Type<typeof CustomerObjectExtendedSchema>

export const CustomersPaginatedSchema = Schema.Struct({
  customers: Schema.Array(CustomerObjectExtendedSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'CustomersPaginated' })

export type CustomersPaginated = Schema.Schema.Type<typeof CustomersPaginatedSchema>

export const CustomerBillingConfigurationInputSchema = (() => {
  const M0 = CustomerBillingConfigurationSchema
  const M1 = Schema.Struct({
    provider_customer_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
        jsonSchemaExamples: ['cus_12345'],
      }),
    ),
    sync: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
        jsonSchemaExamples: [true],
      }),
    ),
    sync_with_provider: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        jsonSchemaExamples: [true],
      }),
    ),
  }).annotate({
    description:
      'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomerBillingConfigurationInput' })

export type CustomerBillingConfigurationInput = Schema.Schema.Type<
  typeof CustomerBillingConfigurationInputSchema
>

export const CustomerCreateInputSchema = Schema.Struct({
  customer: Schema.Struct({
    external_id: Schema.String.annotate({
      description: 'The customer external unique identifier (provided by your own application)',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    billing_entity_code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
        jsonSchemaExamples: ['acme_corp'],
      }),
    ),
    address_line1: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ).annotate({
        description: 'The first line of the billing address (500 characters max).',
        jsonSchemaExamples: ['5230 Penfield Ave'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ).annotate({
        description: 'The second line of the billing address (500 characters max).',
        jsonSchemaExamples: [''],
      }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: "The city of the customer's billing address (255 characters max).",
        jsonSchemaExamples: ['Woodland Hills'],
      }),
    ),
    country: Schema.optionalKey(
      CountryOrNullSchema.annotate({
        description:
          "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
        jsonSchemaExamples: ['US'],
      }),
    ),
    currency: Schema.optionalKey(
      CurrencyOrNullSchema.annotate({
        description: 'Currency of the customer. Format must be ISO 4217',
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description: 'The email of the customer',
        jsonSchemaExamples: ['dinesh@piedpiper.example'],
      }),
    ),
    legal_name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'The legal company name of the customer (255 characters max).',
        jsonSchemaExamples: ['Coleman-Blair'],
      }),
    ),
    legal_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal company number of the customer',
        jsonSchemaExamples: ['49-008-2965'],
      }),
    ),
    logo_url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The logo URL of the customer',
        jsonSchemaExamples: ['http://hooli.com/logo.png'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'The full name of the customer (255 characters max).',
        jsonSchemaExamples: ['Gavin Belson'],
      }),
    ),
    firstname: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'First name of the customer (255 characters max).',
        jsonSchemaExamples: ['Gavin'],
      }),
    ),
    lastname: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'Last name of the customer (255 characters max).',
        jsonSchemaExamples: ['Belson'],
      }),
    ),
    account_type: Schema.optionalKey(
      Schema.Literals(['customer', 'partner']).annotate({
        description:
          'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
        jsonSchemaExamples: ['customer'],
      }),
    ),
    customer_type: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['company', 'individual'])).annotate({
        description:
          'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
        jsonSchemaExamples: ['company'],
      }),
    ),
    phone: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The phone number of the customer',
        jsonSchemaExamples: ['1-171-883-3711 x245'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: "The state of the customer's billing address (255 characters max).",
        jsonSchemaExamples: ['CA'],
      }),
    ),
    tax_codes: Schema.optionalKey(TaxCodesSchema),
    tax_identification_number: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: 'The tax identification number of the customer (255 characters max).',
        jsonSchemaExamples: ['EU123456789'],
      }),
    ),
    timezone: Schema.optionalKey(
      TimezoneOrNullSchema.annotate({
        description:
          "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone. This is a premium feature, the value is ignored without a premium license.",
      }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The custom website URL of the customer',
        jsonSchemaExamples: ['http://hooli.com'],
      }),
    ),
    zipcode: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ).annotate({
        description: "The zipcode of the customer's billing address (255 characters max).",
        jsonSchemaExamples: ['91364'],
      }),
    ),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
      }),
    ),
    net_payment_term: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(365),
        ),
      ).annotate({
        description:
          "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
        jsonSchemaExamples: [30],
        jsonSchemaDeprecated: true,
      }),
    ),
    external_salesforce_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The customer ID within the Salesforce system',
        jsonSchemaExamples: ['0015p00001JQx1QAAT'],
      }),
    ),
    finalize_zero_amount_invoice: Schema.optionalKey(
      Schema.Literals(['inherit', 'skip', 'finalize']).annotate({
        description:
          'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
        jsonSchemaExamples: ['inherit'],
      }),
    ),
    billing_configuration: Schema.optionalKey(CustomerBillingConfigurationInputSchema),
    shipping_address: Schema.optionalKey(
      (() => {
        const M0 = AddressSchema
        const M1 = Schema.Struct({
          address_line1: Schema.optionalKey(Schema.Unknown),
          address_line2: Schema.optionalKey(Schema.Unknown),
          city: Schema.optionalKey(Schema.Unknown),
          state: Schema.optionalKey(Schema.Unknown),
          zipcode: Schema.optionalKey(Schema.Unknown),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({
        description:
          'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
      }),
    ),
    integration_customers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'A unique identifier for the integration customer object in the Lago application.',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          integration_type: Schema.optionalKey(
            Schema.Literals([
              'netsuite',
              'anrok',
              'avalara',
              'xero',
              'hubspot',
              'salesforce',
            ]).annotate({
              description:
                'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
              jsonSchemaExamples: ['netsuite'],
            }),
          ),
          integration_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique code used to identify an integration connection.',
              jsonSchemaExamples: ['netsuite-eu-1'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
              jsonSchemaExamples: ['netsuite-eu-1'],
            }),
          ),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
              jsonSchemaExamples: ['cus_12345'],
            }),
          ),
          sync_with_provider: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
              jsonSchemaExamples: [true],
            }),
          ),
          subsidiary_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This optional field is needed only when working with `netsuite` connection.',
              jsonSchemaExamples: ['2'],
            }),
          ),
          targeted_object: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This optional field is needed only when working with `hubspot` connection.',
              jsonSchemaExamples: ['contacts'],
            }),
          ),
        }),
      ).annotate({
        description:
          'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Identifier for the metadata object, only required when updating a key-value pair',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({
            description:
              'The metadata object key (20 characters max). It must be unique for the customer.',
            jsonSchemaExamples: ['Purchase Order'],
          }),
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description: 'The metadata object value (100 characters max).',
            jsonSchemaExamples: ['123456789'],
          }),
          display_in_invoice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      )
        .check(Schema.isMaxLength(5))
        .annotate({
          description:
            'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format. A customer can hold up to 5 key-value pairs.',
        }),
    ),
    skip_invoice_custom_sections: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
        jsonSchemaExamples: [false],
      }),
    ),
    invoice_custom_section_codes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of unique codes identifying the invoice custom sections.',
        jsonSchemaExamples: [['eu_bank_details']],
      }),
    ),
  }),
}).annotate({ identifier: 'CustomerCreateInput' })

export type CustomerCreateInput = Schema.Schema.Type<typeof CustomerCreateInputSchema>

export const CustomerSchema = Schema.Struct({ customer: CustomerObjectExtendedSchema }).annotate({
  identifier: 'Customer',
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const InvoiceBaseObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  billing_entity_code: Schema.String.annotate({
    description: 'The unique code of the billing entity the invoice was issued from.',
    jsonSchemaExamples: ['acme_corp'],
  }),
  sequential_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
    jsonSchemaExamples: [2],
  }),
  number: Schema.String.annotate({
    description:
      'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
    jsonSchemaExamples: ['LAG-1234-001-002'],
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description:
      'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
    jsonSchemaExamples: ['PO-123'],
  }),
  issuing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The date when the invoice was issued. It is provided in the ISO 8601 date format.',
    jsonSchemaExamples: ['2022-04-30'],
  }),
  payment_dispute_lost_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  payment_due_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({
    description: 'The payment due date for the invoice, specified in the ISO 8601 date format.',
    jsonSchemaExamples: ['2022-04-30'],
  }),
  payment_overdue: Schema.Boolean.annotate({
    description: 'Specifies if the payment is considered as overdue.',
    jsonSchemaExamples: [true],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
  }),
  net_payment_term: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
    jsonSchemaExamples: [30],
    jsonSchemaDeprecated: true,
  }),
  invoice_type: Schema.Literals([
    'subscription',
    'add_on',
    'credit',
    'one_off',
    'advance_charges',
    'progressive_billing',
  ]).annotate({
    description:
      'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
    jsonSchemaExamples: ['subscription'],
  }),
  status: Schema.Literals([
    'draft',
    'finalized',
    'voided',
    'failed',
    'pending',
    'deleted',
  ]).annotate({
    description:
      "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
    jsonSchemaExamples: ['finalized'],
  }),
  payment_status: Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
    description:
      'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
    jsonSchemaExamples: ['succeeded'],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of the invoice issued.',
    jsonSchemaExamples: ['EUR'],
  }),
  fees_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
    jsonSchemaExamples: [100],
  }),
  coupons_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
    jsonSchemaExamples: [10],
  }),
  credit_notes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
    jsonSchemaExamples: [10],
  }),
  sub_total_excluding_taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
    jsonSchemaExamples: [100],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The sum of tax amount associated with the invoice, expressed in cents.',
    jsonSchemaExamples: [20],
  }),
  sub_total_including_taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
    jsonSchemaExamples: [120],
  }),
  prepaid_credit_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
    jsonSchemaExamples: [0],
  }),
  prepaid_granted_credit_amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    jsonSchemaExamples: [0],
  }),
  prepaid_purchased_credit_amount_cents: Schema.NullOr(
    Schema.Number.check(Schema.isInt()),
  ).annotate({
    description:
      'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    jsonSchemaExamples: [0],
  }),
  progressive_billing_credit_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
    jsonSchemaExamples: [0],
  }),
  progressive_billing_trigger: Schema.NullOr(
    Schema.Literals(['usage_threshold', 'wallet_expiration']),
  ).annotate({
    description:
      'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
    jsonSchemaExamples: ['usage_threshold'],
  }),
  total_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
    jsonSchemaExamples: [100],
  }),
  total_paid_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount already paid on the invoice, expressed in cents.',
    jsonSchemaExamples: [40],
  }),
  total_offsetted_credit_note_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of the invoice settled by finalized credit notes, expressed in cents.',
    jsonSchemaExamples: [10],
  }),
  total_due_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
    jsonSchemaExamples: [50],
  }),
  version_number: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
    jsonSchemaExamples: [3],
  }),
  self_billed: Schema.Boolean.annotate({
    description:
      'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
    jsonSchemaExamples: [false],
  }),
  file_url: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({
    description:
      'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
    jsonSchemaExamples: ['https://getlago.com/invoice/file'],
  }),
  xml_url: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({
    description:
      'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
    jsonSchemaExamples: ['https://getlago.com/invoice/xml'],
  }),
  web_url: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({
    description:
      'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
    jsonSchemaExamples: [
      'https://app.getlago.com/acme/customer/1a901a90-1a90-1a90-1a90-1a901a901a90/invoice/2b012b01-2b01-2b01-2b01-2b012b012b01/overview',
    ],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  voided_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'InvoiceBaseObject' })

export type InvoiceBaseObject = Schema.Schema.Type<typeof InvoiceBaseObjectSchema>

export const InvoiceMetadataObjectSchema = Schema.Struct({
  lago_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier assigned to the invoice metadata within the Lago application.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: "Represents the key of the metadata's key-value pair.",
      jsonSchemaExamples: ['digital_ref_id'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description: "Represents the value of the metadata's key-value pair (140 characters max).",
      jsonSchemaExamples: ['INV-0123456-98765'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
}).annotate({ identifier: 'InvoiceMetadataObject' })

export type InvoiceMetadataObject = Schema.Schema.Type<typeof InvoiceMetadataObjectSchema>

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type InvoiceAppliedTaxObject = Schema.Schema.Type<typeof InvoiceAppliedTaxObjectSchema>

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the applied invoice custom section in the Lago application.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_invoice_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the invoice this custom section is applied to.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code identifying the invoice custom section.',
    jsonSchemaExamples: ['eu_bank_details'],
  }),
  details: Schema.String.annotate({
    description: 'The value shown on the invoice PDF.',
    jsonSchemaExamples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
  }),
  display_name: Schema.String.annotate({
    description: 'The name of the invoice custom section displayed on the invoice.',
    jsonSchemaExamples: ['Bank Details:'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2023-07-06T14:35:58Z'],
  }),
}).annotate({ identifier: 'InvoiceAppliedInvoiceCustomSectionObject' })

export type InvoiceAppliedInvoiceCustomSectionObject = Schema.Schema.Type<
  typeof InvoiceAppliedInvoiceCustomSectionObjectSchema
>

export const UsageThresholdObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the usage threshold created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  threshold_display_name: Schema.NullOr(Schema.String).annotate({
    description: 'The display name of the usage threshold.',
    jsonSchemaExamples: ['Threshold 1'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
    jsonSchemaExamples: [10000],
  }),
  recurring: Schema.Boolean.annotate({
    description:
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    jsonSchemaExamples: [true],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2023-06-27T19:43:42Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2023-06-27T19:43:42Z'],
  }),
}).annotate({ identifier: 'UsageThresholdObject' })

export type UsageThresholdObject = Schema.Schema.Type<typeof UsageThresholdObjectSchema>

export const AppliedUsageThresholdObjectSchema = Schema.Struct({
  lifetime_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
    jsonSchemaExamples: [2000],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2025-03-31T12:31:44Z'],
  }),
  usage_threshold: UsageThresholdObjectSchema,
}).annotate({ identifier: 'AppliedUsageThresholdObject' })

export type AppliedUsageThresholdObject = Schema.Schema.Type<
  typeof AppliedUsageThresholdObjectSchema
>

export const InvoiceObjectSchema = (() => {
  const M0 = InvoiceBaseObjectSchema
  const M1 = Schema.Struct({
    customer: Schema.optionalKey(
      CustomerObjectSchema.annotate({
        description:
          'The customer on which the invoice applies. It refers to the customer account or entity associated with the invoice.',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Array(InvoiceMetadataObjectSchema)),
    applied_taxes: Schema.optionalKey(Schema.Array(InvoiceAppliedTaxObjectSchema)),
    applied_invoice_custom_sections: Schema.optionalKey(
      Schema.Array(InvoiceAppliedInvoiceCustomSectionObjectSchema).annotate({
        description: 'The invoice custom sections applied to this invoice for PDF generation.',
      }),
    ),
    applied_usage_thresholds: Schema.optionalKey(Schema.Array(AppliedUsageThresholdObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvoiceObject' })

export type InvoiceObject = Schema.Schema.Type<typeof InvoiceObjectSchema>

export const InvoicesPaginatedSchema = Schema.Struct({
  invoices: Schema.Array(InvoiceObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'InvoicesPaginated' })

export type InvoicesPaginated = Schema.Schema.Type<typeof InvoicesPaginatedSchema>

export const PaymentMethodObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the payment method, created by Lago.',
    jsonSchemaExamples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
  }),
  is_default: Schema.Boolean.annotate({
    description: 'Indicates whether this payment method is the default one for the customer.',
    jsonSchemaExamples: [true],
  }),
  payment_provider_code: Schema.NullOr(Schema.String).annotate({
    description: 'Code of the payment provider associated with this payment method.',
    jsonSchemaExamples: ['stripe_prod'],
  }),
  payment_provider_name: Schema.NullOr(Schema.String).annotate({
    description: 'Human-readable name of the payment provider.',
    jsonSchemaExamples: ['Stripe'],
  }),
  payment_provider_type: Schema.NullOr(
    Schema.Literals(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash']),
  ).annotate({
    description:
      'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
    jsonSchemaExamples: ['stripe'],
  }),
  provider_method_id: Schema.String.annotate({
    description: 'Unique identifier of the payment method within the payment provider.',
    jsonSchemaExamples: ['pm_1N8ZQX2eZvKYlo2CkL9Y8XYZ'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: "Timestamp when the payment method was created in Lago's database.",
    jsonSchemaExamples: ['2025-01-21T00:10:29Z'],
  }),
}).annotate({ identifier: 'PaymentMethodObject' })

export type PaymentMethodObject = Schema.Schema.Type<typeof PaymentMethodObjectSchema>

export const PaymentObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the payment, created by Lago.',
    jsonSchemaExamples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the customer, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  invoice_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'],
    }),
  ).annotate({ description: 'List of invoice IDs associated with the payment.' }),
  invoice_numbers: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['HOO-202D-005-001'] }),
  ).annotate({ description: 'List of invoice numbers associated with the payment.' }),
  lago_payable_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier of the paid resource, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  payable_type: Schema.Literals(['Invoice', 'PaymentRequest']).annotate({
    description: 'The type of the paid resource, associated with the `lago_payable_id`.',
    jsonSchemaExamples: ['Invoice'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of the payment in cents.',
    jsonSchemaExamples: [1099],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of the payment amount.',
    jsonSchemaExamples: ['USD'],
  }),
  status: Schema.String.annotate({
    description:
      'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
    jsonSchemaExamples: ['Completed'],
  }),
  payment_status: Schema.NullOr(
    Schema.Literals(['succeeded', 'failed', 'pending', 'processing']),
  ).annotate({
    description:
      'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
    jsonSchemaExamples: ['succeeded'],
  }),
  type: Schema.Literals(['manual', 'provider']).annotate({
    description: 'The type of payment.',
    jsonSchemaExamples: ['manual'],
  }),
  reference: Schema.NullOr(Schema.String).annotate({
    description:
      'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
    jsonSchemaExamples: ['ref1'],
  }),
  payment_provider_code: Schema.NullOr(Schema.String).annotate({
    description:
      'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
    jsonSchemaExamples: ['stripe_prod'],
  }),
  payment_provider_type: Schema.NullOr(
    Schema.Literals(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash']),
  ).annotate({
    description:
      'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
    jsonSchemaExamples: ['stripe'],
  }),
  external_payment_id: Schema.NullOr(Schema.String).annotate({
    description: '**Deprecated.** Use `provider_payment_id` instead. It holds the same value.',
    jsonSchemaExamples: ['pi_5eb0285741bc6ba'],
    jsonSchemaDeprecated: true,
  }),
  provider_payment_id: Schema.NullOr(Schema.String).annotate({
    description: 'Unique identifier of the payment within the payment provider (if applicable).',
    jsonSchemaExamples: ['pi_5eb0285741bc6ba'],
  }),
  provider_customer_id: Schema.NullOr(Schema.String).annotate({
    description:
      'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
    jsonSchemaExamples: ['cus_5eb0285bcf941bc6ba'],
  }),
  next_action: Schema.Unknown.annotate({
    description:
      'The next action to be taken by the customer to complete the payment. Should usually be empty, except when receiving the `payment.requires_action` webhook.',
    jsonSchemaExamples: [
      {
        type: 'redirect_to_url',
        redirect_to_url: {
          url: 'https://hooks.stripe.com/3d_secure_2/hosted?merchant=acct_AAA&payment_intent=pi_BBB&payment_intent_client_secret=pi_BBB&publishable_key=pk_test_CCC',
          return_url: 'https://app.example.com',
        },
      },
    ],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
    jsonSchemaExamples: ['2025-01-21T00:10:29Z'],
  }),
  payment_method: Schema.optionalKey(
    PaymentMethodObjectSchema.annotate({
      description:
        'The payment method used for the payment. It is only sent on the `payment.succeeded` webhook, and only when a payment method is attached to the payment.',
    }),
  ),
}).annotate({ identifier: 'PaymentObject' })

export type PaymentObject = Schema.Schema.Type<typeof PaymentObjectSchema>

export const PaymentsPaginatedSchema = Schema.Struct({
  payments: Schema.Array(PaymentObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'PaymentsPaginated' })

export type PaymentsPaginated = Schema.Schema.Type<typeof PaymentsPaginatedSchema>

export const PaymentRequestObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the payment request, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description:
      "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
    jsonSchemaExamples: ['dinesh@piedpiper.example'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
    jsonSchemaExamples: [100],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of the payment request.',
    jsonSchemaExamples: ['EUR'],
  }),
  payment_status: Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
    description:
      'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
    jsonSchemaExamples: ['succeeded'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  customer: CustomerBaseObjectSchema.annotate({
    description:
      'The customer on which the payment request applies. It refers to the customer account or entity associated with the payment request.',
  }),
  invoices: Schema.Array(InvoiceBaseObjectSchema).annotate({
    description: 'The overdue invoices the payment request collects the payment for.',
  }),
}).annotate({ identifier: 'PaymentRequestObject' })

export type PaymentRequestObject = Schema.Schema.Type<typeof PaymentRequestObjectSchema>

export const PaymentRequestsPaginatedSchema = Schema.Struct({
  payment_requests: Schema.Array(PaymentRequestObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'PaymentRequestsPaginated' })

export type PaymentRequestsPaginated = Schema.Schema.Type<typeof PaymentRequestsPaginatedSchema>

export const AppliedInvoiceCustomSectionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the applied invoice custom section in the Lago application.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2023-07-06T14:35:58Z'],
  }),
  invoice_custom_section_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      jsonSchemaDeprecated: true,
    }),
  ),
  invoice_custom_section: InvoiceCustomSectionObjectSchema,
}).annotate({ identifier: 'AppliedInvoiceCustomSectionObject' })

export type AppliedInvoiceCustomSectionObject = Schema.Schema.Type<
  typeof AppliedInvoiceCustomSectionObjectSchema
>

export const PaymentMethodReferenceSchema = Schema.Struct({
  payment_method_type: Schema.optionalKey(
    Schema.Literals(['provider', 'manual']).annotate({
      description: 'The type of payment method to use.',
      jsonSchemaExamples: ['provider'],
    }),
  ),
  payment_method_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The unique identifier of the payment method (required when using a specific provider payment method).',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
})
  .annotate({ description: 'Reference to a specific payment method for processing the payment.' })
  .annotate({ identifier: 'PaymentMethodReference' })

export type PaymentMethodReference = Schema.Schema.Type<typeof PaymentMethodReferenceSchema>

export const SubscriptionActivationRuleObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  type: Schema.Literal('payment').annotate({
    description:
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
    jsonSchemaExamples: ['payment'],
  }),
  timeout_hours: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
    jsonSchemaExamples: [48],
  }),
  status: Schema.Literals([
    'inactive',
    'pending',
    'satisfied',
    'declined',
    'failed',
    'expired',
    'not_applicable',
  ]).annotate({
    description:
      'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
    jsonSchemaExamples: ['pending'],
  }),
  expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
    jsonSchemaExamples: ['2022-08-10T00:00:00Z'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
}).annotate({ identifier: 'SubscriptionActivationRuleObject' })

export type SubscriptionActivationRuleObject = Schema.Schema.Type<
  typeof SubscriptionActivationRuleObjectSchema
>

export const SubscriptionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_id: Schema.String.annotate({
    description: 'The subscription external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  billing_entity_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The code of the billing entity associated with the subscription.',
      jsonSchemaExamples: ['default'],
    }),
  ),
  billing_time: Schema.Literals(['calendar', 'anniversary']).annotate({
    description:
      'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
    jsonSchemaExamples: ['anniversary'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description:
      "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
    jsonSchemaExamples: ['Repository A'],
  }),
  plan_code: Schema.String.annotate({
    description:
      'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
    jsonSchemaExamples: ['premium'],
  }),
  plan_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
    jsonSchemaExamples: [10000],
  }),
  plan_amount_currency: CurrencySchema.annotate({
    description:
      "The currency of the related plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    jsonSchemaExamples: ['USD'],
  }),
  status: Schema.Literals(['active', 'canceled', 'incomplete', 'pending', 'terminated']).annotate({
    description:
      'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
    jsonSchemaExamples: ['active'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  canceled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  started_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  ending_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-10-08T00:00:00Z'],
  }),
  subscription_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  terminated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  previous_plan_code: Schema.NullOr(Schema.String).annotate({
    description: 'The code identifying the previous plan associated with this subscription.',
    jsonSchemaExamples: [null],
  }),
  next_plan_code: Schema.NullOr(Schema.String).annotate({
    description: 'The code identifying the next plan in the case of a downgrade.',
    jsonSchemaExamples: [null],
  }),
  downgrade_plan_date: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ).annotate({
    description: 'The date when the plan will be downgraded, represented in ISO 8601 date format.',
    jsonSchemaExamples: ['2022-04-30'],
  }),
  trial_ended_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'The date when the free trial is ended, represented in ISO 8601 date format.',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  current_billing_period_started_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time when the current billing period started, represented in ISO 8601 date format.',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  current_billing_period_ending_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time when the current billing period ends, represented in ISO 8601 date format.',
    jsonSchemaExamples: ['2022-09-08T00:00:00Z'],
  }),
  on_termination_credit_note: Schema.NullOr(
    Schema.Literals(['credit', 'refund', 'offset', 'skip']),
  ).annotate({
    description:
      'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
    jsonSchemaExamples: ['credit'],
  }),
  on_termination_invoice: Schema.Literals(['generate', 'skip'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('generate')))
    .annotate({
      description:
        'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
      jsonSchemaExamples: ['generate'],
    }),
  applied_invoice_custom_sections: Schema.optionalKey(
    Schema.Array(AppliedInvoiceCustomSectionObjectSchema).annotate({
      description:
        'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema.annotate({
    description: 'The payment method assigned to this subscription for processing payments.',
  }),
  consolidate_invoice: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
    jsonSchemaExamples: [true],
  }),
  progressive_billing_disabled: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
    jsonSchemaExamples: [false],
  }),
  cancellation_reason: Schema.NullOr(
    Schema.Literals(['payment_failed', 'timeout', 'manual']),
  ).annotate({
    description:
      'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
    jsonSchemaExamples: ['payment_failed'],
  }),
  activated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  activation_rules: Schema.Array(SubscriptionActivationRuleObjectSchema).annotate({
    description:
      'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description:
      'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
    jsonSchemaExamples: ['PO-123'],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
  }),
}).annotate({ identifier: 'SubscriptionObject' })

export type SubscriptionObject = Schema.Schema.Type<typeof SubscriptionObjectSchema>

export const SubscriptionsPaginatedSchema = Schema.Struct({
  subscriptions: Schema.Array(SubscriptionObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'SubscriptionsPaginated' })

export type SubscriptionsPaginated = Schema.Schema.Type<typeof SubscriptionsPaginatedSchema>

export const WalletFeeTypeEnumSchema = Schema.Literals([
  'charge',
  'subscription',
  'commitment',
  'fixed_charge',
  'credit',
])
  .annotate({
    description:
      'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
  })
  .annotate({ identifier: 'WalletFeeTypeEnum' })

export type WalletFeeTypeEnum = Schema.Schema.Type<typeof WalletFeeTypeEnumSchema>

export const WalletRecurringTransactionRuleSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  trigger: Schema.Literals(['interval', 'threshold']).annotate({
    description: 'The trigger. Possible values are `interval` or `threshold`.',
    jsonSchemaExamples: ['interval'],
  }),
  method: Schema.Literals(['fixed', 'target']).annotate({
    description: 'The method used for recurring top-up. Possible values are `fixed` or `target`.',
    jsonSchemaExamples: ['target'],
  }),
  interval: Schema.NullOr(
    Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
  ).annotate({
    description:
      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
    jsonSchemaExamples: ['monthly'],
  }),
  status: Schema.Literals(['active', 'terminated']).annotate({
    description:
      'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
    jsonSchemaExamples: ['active'],
  }),
  threshold_credits: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
    jsonSchemaExamples: ['20.0'],
  }),
  paid_credits: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of paid credits. Required only if there is no granted credits.',
    jsonSchemaExamples: ['20.0'],
  }),
  granted_credits: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of free granted credits. Required only if there is no paid credits.',
    jsonSchemaExamples: ['10.0'],
  }),
  grants_target_top_up: Schema.NullOr(Schema.Boolean).annotate({
    description:
      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
    jsonSchemaExamples: [false],
  }),
  started_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
  }),
  target_ongoing_balance: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
  ).annotate({
    description:
      'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
    jsonSchemaExamples: ['200.0'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  expiration_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2023-09-30T23:59:59Z'],
  }),
  invoice_requires_successful_payment: Schema.Boolean.annotate({
    description:
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    jsonSchemaExamples: [false],
  }),
  transaction_metadata: Schema.Array(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'The unique identifier for the attribute.' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'The value associated with the key.' }),
      ),
    }),
  ).annotate({
    description:
      'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
    jsonSchemaExamples: [
      [
        { key: 'example_key', value: 'example_value' },
        { key: 'another_key', value: 'another_value' },
      ],
    ],
  }),
  transaction_name: Schema.NullOr(Schema.String).annotate({
    description:
      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
    jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
  }),
  ignore_paid_top_up_limits: Schema.Boolean.annotate({
    description:
      'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
    jsonSchemaExamples: [false],
  }),
  applied_invoice_custom_sections: Schema.Array(AppliedInvoiceCustomSectionObjectSchema).annotate({
    description:
      'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
  }),
  payment_method: PaymentMethodReferenceSchema.annotate({
    description:
      'The payment method assigned to this recurring transaction rule for processing top-up payments.',
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description:
      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
    jsonSchemaExamples: ['PO-123'],
  }),
})
  .annotate({ description: 'Object that represents rule for wallet recurring transactions.' })
  .annotate({ identifier: 'WalletRecurringTransactionRule' })

export type WalletRecurringTransactionRule = Schema.Schema.Type<
  typeof WalletRecurringTransactionRuleSchema
>

export const WalletObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['hooli_1234'],
  }),
  billing_entity_code: Schema.String.annotate({
    description: 'The code of the billing entity associated with the wallet.',
    jsonSchemaExamples: ['default'],
  }),
  status: Schema.Literals(['active', 'terminated']).annotate({
    description: 'The status of the wallet. Possible values are `active` or `terminated`.',
    jsonSchemaExamples: ['active'],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of the wallet.',
    jsonSchemaExamples: ['USD'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the wallet.',
    jsonSchemaExamples: ['Prepaid'],
  }),
  code: Schema.NullOr(Schema.String).annotate({
    description: 'The code of the wallet.',
    jsonSchemaExamples: ['prepaid'],
  }),
  priority: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(50),
  ).annotate({
    description:
      'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
    jsonSchemaExamples: [50],
  }),
  rate_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
    jsonSchemaExamples: ['1.5'],
  }),
  credits_balance: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
    jsonSchemaExamples: ['28.0'],
  }),
  balance_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
    jsonSchemaExamples: [1000],
  }),
  consumed_credits: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of consumed credits.',
    jsonSchemaExamples: ['2.0'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  expiration_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: [null],
  }),
  last_balance_sync_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  last_consumed_credit_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  terminated_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  invoice_requires_successful_payment: Schema.Boolean.annotate({
    description:
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    jsonSchemaExamples: [false],
  }),
  invoice_usage_on_expiration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
      jsonSchemaExamples: [true],
    }),
  ),
  applies_to: Schema.optionalKey(
    Schema.Struct({
      fee_types: Schema.optionalKey(
        Schema.Array(WalletFeeTypeEnumSchema).annotate({
          description:
            "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
          jsonSchemaExamples: [['charge']],
        }),
      ),
      billable_metric_codes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
          jsonSchemaExamples: [['bm1']],
        }),
      ),
    }).annotate({
      description:
        'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
    }),
  ),
  recurring_transaction_rules: Schema.optionalKey(
    Schema.Array(WalletRecurringTransactionRuleSchema).annotate({
      description:
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
    }),
  ),
  ongoing_balance_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
    jsonSchemaExamples: [800],
  }),
  ongoing_usage_balance_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
    jsonSchemaExamples: [200],
  }),
  credits_ongoing_balance: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
    jsonSchemaExamples: ['8.0'],
  }),
  credits_ongoing_usage_balance: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate(
    {
      description:
        'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
      jsonSchemaExamples: ['2.0'],
    },
  ),
  paid_top_up_min_amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The minimum amount, in cents, of a single paid top-up transaction.',
    jsonSchemaExamples: [100],
  }),
  paid_top_up_max_amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The maximum amount, in cents, of a single paid top-up transaction.',
    jsonSchemaExamples: [1000],
  }),
  applied_invoice_custom_sections: Schema.optionalKey(
    Schema.Array(AppliedInvoiceCustomSectionObjectSchema).annotate({
      description: 'The invoice custom sections applied to invoices generated by this wallet.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema.annotate({
    description: 'The payment method assigned to this wallet for processing top-up payments.',
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description:
      'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
    jsonSchemaExamples: ['PO-123'],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
  }),
  metadata: Schema.optionalKey(MetadataObjectSchema),
}).annotate({ identifier: 'WalletObject' })

export type WalletObject = Schema.Schema.Type<typeof WalletObjectSchema>

export const WalletsPaginatedSchema = Schema.Struct({
  wallets: Schema.Array(WalletObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'WalletsPaginated' })

export type WalletsPaginated = Schema.Schema.Type<typeof WalletsPaginatedSchema>

export const InvoiceCustomSectionInputSchema = Schema.Struct({
  skip_invoice_custom_sections: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
      jsonSchemaExamples: [false],
    }),
  ),
  invoice_custom_section_codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
      jsonSchemaExamples: [['eu_bank_details']],
    }),
  ),
})
  .annotate({
    description:
      'Configuration for invoice custom sections to apply to invoices generated by this resource.',
  })
  .annotate({ identifier: 'InvoiceCustomSectionInput' })

export type InvoiceCustomSectionInput = Schema.Schema.Type<typeof InvoiceCustomSectionInputSchema>

export const WalletBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the wallet.',
      jsonSchemaExamples: ['Prepaid'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The code of the wallet.',
      jsonSchemaExamples: ['prepaid'],
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
      jsonSchemaExamples: [50],
    }),
  ),
  rate_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
      jsonSchemaExamples: ['1.5'],
    }),
  ),
  currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description:
        "The currency of the wallet. Required when the customer has no currency yet. When omitted, the wallet uses the customer's currency. When provided on a customer without a currency, it also sets the customer's currency.",
      jsonSchemaExamples: ['USD'],
    }),
  ),
  paid_credits: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
      description: 'The number of paid credits. Required only if there is no granted credits.',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  granted_credits: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
      description: 'The number of free granted credits. Required only if there is no paid credits.',
      jsonSchemaExamples: ['10.0'],
    }),
  ),
  billing_entity_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
      jsonSchemaExamples: ['default'],
    }),
  ),
  expiration_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      jsonSchemaExamples: ['2022-07-07T23:59:59Z'],
    }),
  ),
  invoice_requires_successful_payment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      jsonSchemaExamples: [false],
    }),
  ),
  invoice_usage_on_expiration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
      jsonSchemaExamples: [false],
    }),
  ),
  transaction_metadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique identifier for the attribute.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'The corresponding value for the key.' }),
          ),
        }),
      ),
    ).annotate({
      description:
        'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
      jsonSchemaExamples: [
        [
          { key: 'example_key', value: 'example_value' },
          { key: 'another_key', value: 'another_value' },
        ],
      ],
    }),
  ),
  transaction_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
      jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
    }),
  ),
  transaction_priority: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    ).annotate({
      description:
        'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
      jsonSchemaExamples: [50],
    }),
  ),
  purchase_order_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
      jsonSchemaExamples: ['PO-123'],
    }),
  ),
  payment_term: Schema.optionalKey(
    Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
      description:
        'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
    }),
  ),
  applies_to: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        fee_types: Schema.optionalKey(
          Schema.NullOr(Schema.Array(WalletFeeTypeEnumSchema)).annotate({
            description:
              "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
            jsonSchemaExamples: [['charge']],
          }),
        ),
        billable_metric_codes: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.String)).annotate({
            description:
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            jsonSchemaExamples: [[]],
          }),
        ),
      }),
    ).annotate({
      description:
        'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
    }),
  ),
  paid_top_up_min_amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The minimum amount, in cents, of a single paid top-up transaction.',
      jsonSchemaExamples: [100],
    }),
  ),
  paid_top_up_max_amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The maximum amount, in cents, of a single paid top-up transaction.',
      jsonSchemaExamples: [1000],
    }),
  ),
  ignore_paid_top_up_limits_on_creation: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'If set to true, the wallet will ignore paid top-up limits on creation.',
      jsonSchemaExamples: [false],
    }),
  ),
  invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
  recurring_transaction_rules: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          paid_credits: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
              description: 'The number of paid credits used for recurring top-up.',
              jsonSchemaExamples: ['20.0'],
            }),
          ),
          granted_credits: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
              description: 'The number of free granted credits used for recurring top-up.',
              jsonSchemaExamples: ['10.0'],
            }),
          ),
          grants_target_top_up: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
              jsonSchemaExamples: [false],
            }),
          ),
          method: Schema.optionalKey(
            Schema.Literals(['fixed', 'target']).annotate({
              description:
                'The method used for recurring top-up. Possible values are `fixed` or `target`.',
              jsonSchemaExamples: ['target'],
            }),
          ),
          trigger: Schema.Literals(['interval', 'threshold']).annotate({
            description: 'The trigger. Possible values are `interval` or `threshold`.',
            jsonSchemaExamples: ['interval'],
          }),
          interval: Schema.optionalKey(
            Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
              description:
                'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          started_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
            }),
          ),
          expiration_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
              jsonSchemaExamples: ['2023-09-30T23:59:59Z'],
            }),
          ),
          threshold_credits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
              description:
                'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
              jsonSchemaExamples: ['20.0'],
            }),
          ),
          target_ongoing_balance: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
              description:
                'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
              jsonSchemaExamples: ['200.0'],
            }),
          ),
          invoice_requires_successful_payment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              jsonSchemaExamples: [false],
            }),
          ),
          transaction_metadata: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The unique identifier for the attribute.',
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value associated with the key.' }),
                ),
              }),
            ).annotate({
              description:
                'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
              jsonSchemaExamples: [
                [
                  { key: 'example_key', value: 'example_value' },
                  { key: 'another_key', value: 'another_value' },
                ],
              ],
            }),
          ),
          transaction_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
              jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
            }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
              jsonSchemaExamples: ['PO-123'],
            }),
          ),
          ignore_paid_top_up_limits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
              jsonSchemaExamples: [false],
            }),
          ),
          invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
          payment_method: Schema.optionalKey(
            PaymentMethodReferenceSchema.annotate({
              description:
                'Optional payment method to use for processing recurring top-up payments.',
            }),
          ),
        }).annotate({
          description: 'Object that represents rule for wallet recurring transactions.',
        }),
      ),
    ).annotate({
      description:
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
    }),
  ),
  payment_method: Schema.optionalKey(
    PaymentMethodReferenceSchema.annotate({
      description: 'Optional payment method to use for processing wallet top-up payments.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataInputSchema),
})
  .annotate({
    description:
      'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
  })
  .annotate({ identifier: 'WalletBaseInput' })

export type WalletBaseInput = Schema.Schema.Type<typeof WalletBaseInputSchema>

export const CustomerWalletCreateInputSchema = Schema.Struct({
  wallet: WalletBaseInputSchema,
}).annotate({ identifier: 'CustomerWalletCreateInput' })

export type CustomerWalletCreateInput = Schema.Schema.Type<typeof CustomerWalletCreateInputSchema>

export const WalletSchema = Schema.Struct({ wallet: WalletObjectSchema }).annotate({
  identifier: 'Wallet',
})

export type Wallet = Schema.Schema.Type<typeof WalletSchema>

export const WalletUpdateInputSchema = Schema.Struct({
  wallet: Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the wallet.',
        jsonSchemaExamples: ['new_name'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The code of the wallet.',
        jsonSchemaExamples: ['prepaid'],
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(50),
      ).annotate({
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        jsonSchemaExamples: [50],
      }),
    ),
    expiration_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
        jsonSchemaExamples: ['2022-07-07T23:59:59Z'],
      }),
    ),
    invoice_requires_successful_payment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        jsonSchemaExamples: [false],
      }),
    ),
    invoice_usage_on_expiration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
        jsonSchemaExamples: [false],
      }),
    ),
    paid_top_up_min_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        jsonSchemaExamples: [100],
      }),
    ),
    paid_top_up_max_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        jsonSchemaExamples: [1000],
      }),
    ),
    billing_entity_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The code of the billing entity associated with the wallet.',
        jsonSchemaExamples: ['default'],
      }),
    ),
    purchase_order_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        jsonSchemaExamples: ['PO-123'],
      }),
    ),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
      }),
    ),
    invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
    recurring_transaction_rules: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          lago_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          trigger: Schema.Literals(['interval', 'threshold']).annotate({
            description: 'The trigger. Possible values are `interval` or `threshold`.',
            jsonSchemaExamples: ['interval'],
          }),
          method: Schema.optionalKey(
            Schema.Literals(['fixed', 'target']).annotate({
              description:
                'The method used for recurring top-up. Possible values are `fixed` or `target`.',
              jsonSchemaExamples: ['target'],
            }),
          ),
          interval: Schema.optionalKey(
            Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
              description:
                'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          threshold_credits: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
              description:
                'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
              jsonSchemaExamples: ['20.0'],
            }),
          ),
          paid_credits: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
              description:
                'The number of paid credits. Required only if there is no granted credits.',
              jsonSchemaExamples: ['20.0'],
            }),
          ),
          granted_credits: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
              description:
                'The number of free granted credits. Required only if there is no paid credits.',
              jsonSchemaExamples: ['10.0'],
            }),
          ),
          grants_target_top_up: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
              jsonSchemaExamples: [false],
            }),
          ),
          started_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
            }),
          ),
          expiration_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
              jsonSchemaExamples: ['2023-09-30T23:59:59Z'],
            }),
          ),
          target_ongoing_balance: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
              description:
                'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
              jsonSchemaExamples: ['200.0'],
            }),
          ),
          invoice_requires_successful_payment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              jsonSchemaExamples: [false],
            }),
          ),
          transaction_metadata: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The unique identifier for the attribute.',
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The value associated with the key.' }),
                ),
              }),
            ).annotate({
              description:
                'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
              jsonSchemaExamples: [
                [
                  { key: 'example_key', value: 'example_value' },
                  { key: 'another_key', value: 'another_value' },
                ],
              ],
            }),
          ),
          transaction_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
              jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
            }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
              jsonSchemaExamples: ['PO-123'],
            }),
          ),
          ignore_paid_top_up_limits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
              jsonSchemaExamples: [false],
            }),
          ),
          invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
          payment_method: Schema.optionalKey(
            PaymentMethodReferenceSchema.annotate({
              description:
                'Optional payment method to use for processing recurring top-up payments.',
            }),
          ),
        }).annotate({
          description: 'Object that represents rule for wallet recurring transactions.',
        }),
      ).annotate({
        description:
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
      }),
    ),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description: 'Optional payment method to use for processing wallet top-up payments.',
      }),
    ),
    applies_to: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          fee_types: Schema.optionalKey(
            Schema.NullOr(Schema.Array(WalletFeeTypeEnumSchema)).annotate({
              description:
                "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
              jsonSchemaExamples: [['charge']],
            }),
          ),
          billable_metric_codes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
              jsonSchemaExamples: [[]],
            }),
          ),
        }),
      ).annotate({
        description:
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      }),
    ),
    metadata: Schema.optionalKey(MetadataInputSchema),
  }),
}).annotate({ identifier: 'WalletUpdateInput' })

export type WalletUpdateInput = Schema.Schema.Type<typeof WalletUpdateInputSchema>

export const WalletMetadataResponseSchema = Schema.Struct({
  metadata: MetadataObjectSchema,
}).annotate({ identifier: 'WalletMetadataResponse' })

export type WalletMetadataResponse = Schema.Schema.Type<typeof WalletMetadataResponseSchema>

export const AlertThresholdBaseObjectSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
      jsonSchemaExamples: ['warn'],
    }),
  ),
  notify_on: Schema.Array(Schema.Literals(['triggered', 'resolved']))
    .pipe(Schema.withDecodingDefault(Effect.succeed(['triggered'])))
    .annotate({
      description:
        'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
      jsonSchemaExamples: [['triggered', 'resolved']],
    }),
  recurring: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'AlertThresholdBaseObject' })

export type AlertThresholdBaseObject = Schema.Schema.Type<typeof AlertThresholdBaseObjectSchema>

export const AlertThresholdObjectSchema = (() => {
  const M0 = AlertThresholdBaseObjectSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      value: Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)).annotate({
        description:
          'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        jsonSchemaExamples: ['99.0'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => ['code', 'recurring', 'notify_on'].every((key) => key in input)),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AlertThresholdObject' })

export type AlertThresholdObject = Schema.Schema.Type<typeof AlertThresholdObjectSchema>

export const WalletAlertObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the alert, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.Null.annotate({
    description:
      'Always null. An alert returned by the wallet endpoints is never attached to a subscription.',
  }),
  lago_wallet_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the wallet, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  wallet_code: Schema.String.annotate({
    description: 'The wallet external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['wallet_code'],
  }),
  billable_metric: Schema.Null.annotate({
    description: 'Always null. A wallet alert is never based on a billable metric.',
  }),
  alert_type: Schema.Literals([
    'wallet_balance_amount',
    'wallet_credits_balance',
    'wallet_ongoing_balance_amount',
    'wallet_credits_ongoing_balance',
  ]).annotate({ description: 'The type of alert.', jsonSchemaExamples: ['wallet_balance_amount'] }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the alert.',
    jsonSchemaExamples: ['wallet_balance_alert'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the alert.',
    jsonSchemaExamples: ['Wallet Balance Alert'],
  }),
  direction: Schema.Literals(['increasing', 'decreasing']).annotate({
    description:
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
    jsonSchemaExamples: ['decreasing'],
  }),
  previous_value: Schema.String.annotate({
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['1000.0'],
  }),
  last_processed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    jsonSchemaExamples: ['2025-05-19T10:04:21Z'],
  }),
  thresholds: Schema.Array(AlertThresholdObjectSchema).annotate({
    description: 'Array of thresholds associated with the alert.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the alert was created.',
    jsonSchemaExamples: ['2025-03-20T10:00:00Z'],
  }),
}).annotate({ identifier: 'WalletAlertObject' })

export type WalletAlertObject = Schema.Schema.Type<typeof WalletAlertObjectSchema>

export const WalletAlertsSchema = Schema.Struct({
  alerts: Schema.Array(WalletAlertObjectSchema),
  meta: Schema.optionalKey(PaginationMetaSchema),
}).annotate({ identifier: 'WalletAlerts' })

export type WalletAlerts = Schema.Schema.Type<typeof WalletAlertsSchema>

export const AlertThresholdInputSchema = (() => {
  const M0 = AlertThresholdBaseObjectSchema
  const M1 = Schema.Struct({
    value: Schema.Union([Schema.Number, Schema.String]).annotate({
      description:
        'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
      jsonSchemaExamples: [99],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AlertThresholdInput' })

export type AlertThresholdInput = Schema.Schema.Type<typeof AlertThresholdInputSchema>

export const AlertBaseInputSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique code used to identify the alert.',
      jsonSchemaExamples: ['storage_threshold_alert'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The name of the alert.',
      jsonSchemaExamples: ['Storage Usage Alert'],
    }),
  ),
  thresholds: Schema.optionalKey(
    Schema.Array(AlertThresholdInputSchema)
      .check(Schema.isMaxLength(20))
      .annotate({
        description:
          'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
      }),
  ),
}).annotate({ identifier: 'AlertBaseInput' })

export type AlertBaseInput = Schema.Schema.Type<typeof AlertBaseInputSchema>

export const WalletAlertCreateInputSchema = Schema.Struct({
  alert: (() => {
    const M0 = AlertBaseInputSchema
    const M1 = Schema.StructWithRest(
      Schema.Struct({
        alert_type: Schema.Literals([
          'wallet_balance_amount',
          'wallet_credits_balance',
          'wallet_ongoing_balance_amount',
          'wallet_credits_ongoing_balance',
        ]).annotate({
          description: 'The type of alert.',
          jsonSchemaExamples: ['wallet_balance_amount'],
        }),
        code: Schema.String.annotate({
          description: 'Unique code used to identify the alert.',
          jsonSchemaExamples: ['wallet_balance_alert'],
        }),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The name of the alert.',
            jsonSchemaExamples: ['Wallet Balance Alert'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['thresholds'].every((key) => key in input)))
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'WalletAlertCreateInput' })

export type WalletAlertCreateInput = Schema.Schema.Type<typeof WalletAlertCreateInputSchema>

export const WalletAlertBatchCreateInputSchema = Schema.Struct({
  alerts: Schema.Array(
    (() => {
      const M0 = AlertBaseInputSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
          alert_type: Schema.Literals([
            'wallet_balance_amount',
            'wallet_credits_balance',
            'wallet_ongoing_balance_amount',
            'wallet_credits_ongoing_balance',
          ]).annotate({
            description: 'The type of alert.',
            jsonSchemaExamples: ['wallet_balance_amount'],
          }),
          code: Schema.String.annotate({
            description: 'Unique code used to identify the alert.',
            jsonSchemaExamples: ['wallet_balance_alert'],
          }),
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the alert.',
              jsonSchemaExamples: ['Wallet Balance Alert'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['thresholds'].every((key) => key in input)))
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ).annotate({
    description:
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
  }),
}).annotate({ identifier: 'WalletAlertBatchCreateInput' })

export type WalletAlertBatchCreateInput = Schema.Schema.Type<
  typeof WalletAlertBatchCreateInputSchema
>

export const WalletAlertSchema = Schema.Struct({ alert: WalletAlertObjectSchema }).annotate({
  identifier: 'WalletAlert',
})

export type WalletAlert = Schema.Schema.Type<typeof WalletAlertSchema>

export const WalletAlertUpdateInputSchema = Schema.Struct({
  alert: (() => {
    const M0 = AlertBaseInputSchema
    const M1 = Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique code used to identify the alert.',
          jsonSchemaExamples: ['wallet_balance_alert'],
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The name of the alert.',
          jsonSchemaExamples: ['Wallet Balance Alert'],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'WalletAlertUpdateInput' })

export type WalletAlertUpdateInput = Schema.Schema.Type<typeof WalletAlertUpdateInputSchema>

export const UsagePricingUnitDetailsObjectSchema = Schema.NullOr(
  Schema.Struct({
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount in cents in the pricing unit.',
      jsonSchemaExamples: [200],
    }),
    short_name: Schema.String.annotate({
      description: 'The short name of the pricing unit.',
      jsonSchemaExamples: ['CR'],
    }),
    conversion_rate: Schema.String.annotate({
      description: "The conversion rate from pricing units to the plan's currency.",
      jsonSchemaExamples: ['0.5'],
    }),
  }),
)
  .annotate({ description: 'Details about the pricing unit used for charge usage.' })
  .annotate({ identifier: 'UsagePricingUnitDetailsObject' })

export type UsagePricingUnitDetailsObject = Schema.Schema.Type<
  typeof UsagePricingUnitDetailsObjectSchema
>

export const ChargeModelEnumSchema = Schema.Literals([
  'dynamic',
  'graduated',
  'graduated_percentage',
  'package',
  'percentage',
  'standard',
  'volume',
])
  .annotate({
    description:
      'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
  })
  .annotate({ identifier: 'ChargeModelEnum' })

export type ChargeModelEnum = Schema.Schema.Type<typeof ChargeModelEnumSchema>

export const CustomerChargeFiltersUsageObjectSchema = Schema.Array(
  Schema.Struct({
    units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: ['0.9'],
    }),
    total_aggregated_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      jsonSchemaExamples: ['1.0'],
    }),
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: [1000],
    }),
    events_count: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      jsonSchemaExamples: [10],
    }),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        jsonSchemaExamples: ['AWS eu-east-1'],
      }),
    ),
    pricing_unit_details: Schema.optionalKey(UsagePricingUnitDetailsObjectSchema),
    values: Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
      description:
        'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      jsonSchemaExamples: [{ region: ['us-east-1'] }],
    }),
    presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
  }),
)
  .annotate({
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  })
  .annotate({ identifier: 'CustomerChargeFiltersUsageObject' })

export type CustomerChargeFiltersUsageObject = Schema.Schema.Type<
  typeof CustomerChargeFiltersUsageObjectSchema
>

export const CustomerChargeGroupedUsageObjectSchema = Schema.Array(
  Schema.Struct({
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
      jsonSchemaExamples: [1000],
    }),
    events_count: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      jsonSchemaExamples: [10],
    }),
    units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description: 'The number of units consumed for a specific group related to a charge item.',
      jsonSchemaExamples: ['0.9'],
    }),
    total_aggregated_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      jsonSchemaExamples: ['1.0'],
    }),
    pricing_unit_details: Schema.optionalKey(UsagePricingUnitDetailsObjectSchema),
    grouped_by: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: Schema.optionalKey(CustomerChargeFiltersUsageObjectSchema),
    presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
  }),
)
  .annotate({
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  })
  .annotate({ identifier: 'CustomerChargeGroupedUsageObject' })

export type CustomerChargeGroupedUsageObject = Schema.Schema.Type<
  typeof CustomerChargeGroupedUsageObjectSchema
>

export const CustomerChargeUsageObjectSchema = Schema.Struct({
  units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of units consumed by the customer for a specific charge item.',
    jsonSchemaExamples: ['1.0'],
  }),
  total_aggregated_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
    jsonSchemaExamples: ['1.0'],
  }),
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    jsonSchemaExamples: [10],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
    jsonSchemaExamples: [123],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of a usage item consumed by the customer.',
    jsonSchemaExamples: ['EUR'],
  }),
  pricing_unit_details: Schema.optionalKey(UsagePricingUnitDetailsObjectSchema),
  charge: Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    code: Schema.String.annotate({
      description: 'The code of the charge, unique within the plan.',
      jsonSchemaExamples: ['storage'],
    }),
    charge_model: ChargeModelEnumSchema,
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        jsonSchemaExamples: ['Setup'],
      }),
    ),
  }).annotate({ description: 'Object listing all the properties for a specific charge item.' }),
  billable_metric: Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the billable metric used for this charge.',
      jsonSchemaExamples: ['Storage'],
    }),
    code: Schema.String.annotate({
      description: 'The code of the billable metric used for this charge.',
      jsonSchemaExamples: ['storage'],
    }),
    aggregation_type: Schema.Literals([
      'count_agg',
      'sum_agg',
      'max_agg',
      'unique_count_agg',
      'weighted_sum_agg',
      'latest_agg',
    ]).annotate({
      description: 'The aggregation type of the billable metric used for this charge.',
      jsonSchemaExamples: ['sum_agg'],
    }),
  }).annotate({ description: 'The related billable metric object.' }),
  filters: Schema.optionalKey(CustomerChargeFiltersUsageObjectSchema),
  grouped_usage: Schema.optionalKey(CustomerChargeGroupedUsageObjectSchema),
  presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
}).annotate({ identifier: 'CustomerChargeUsageObject' })

export type CustomerChargeUsageObject = Schema.Schema.Type<typeof CustomerChargeUsageObjectSchema>

export const CustomerUsageObjectSchema = Schema.Struct({
  from_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-07-01T00:00:00Z'],
  }),
  to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-07-31T23:59:59Z'],
  }),
  issuing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The date of creation of the invoice.',
    jsonSchemaExamples: ['2022-08-01'],
  }),
  lago_invoice_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  currency: CurrencySchema.annotate({
    description: "The currency of the customer's current usage.",
    jsonSchemaExamples: ['EUR'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents, tax excluded.',
    jsonSchemaExamples: [123],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The tax amount in cents.',
    jsonSchemaExamples: [200],
  }),
  total_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount in cents, tax included.',
    jsonSchemaExamples: [123],
  }),
  charges_usage: Schema.Array(CustomerChargeUsageObjectSchema).annotate({
    description:
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
  }),
}).annotate({ identifier: 'CustomerUsageObject' })

export type CustomerUsageObject = Schema.Schema.Type<typeof CustomerUsageObjectSchema>

export const CustomerUsageSchema = Schema.Struct({
  customer_usage: CustomerUsageObjectSchema,
}).annotate({ identifier: 'CustomerUsage' })

export type CustomerUsage = Schema.Schema.Type<typeof CustomerUsageSchema>

export const ProjectedUsagePricingUnitDetailsObjectSchema = Schema.NullOr(
  Schema.Struct({
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount in cents in the pricing unit.',
      jsonSchemaExamples: [200],
    }),
    projected_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The projected amount in cents in the pricing unit.',
      jsonSchemaExamples: [400],
    }),
    short_name: Schema.String.annotate({
      description: 'The short name of the pricing unit.',
      jsonSchemaExamples: ['CR'],
    }),
    conversion_rate: Schema.String.annotate({
      description: "The conversion rate from pricing units to the plan's currency.",
      jsonSchemaExamples: ['0.5'],
    }),
  }),
)
  .annotate({ description: 'Details about the pricing unit used for charge usage.' })
  .annotate({ identifier: 'ProjectedUsagePricingUnitDetailsObject' })

export type ProjectedUsagePricingUnitDetailsObject = Schema.Schema.Type<
  typeof ProjectedUsagePricingUnitDetailsObjectSchema
>

export const CustomerProjectedChargeFiltersUsageObjectSchema = Schema.Array(
  Schema.Struct({
    units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: ['0.9'],
    }),
    projected_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: ['1.8'],
    }),
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: [1000],
    }),
    projected_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
      jsonSchemaExamples: [2000],
    }),
    events_count: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      jsonSchemaExamples: [10],
    }),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        jsonSchemaExamples: ['AWS eu-east-1'],
      }),
    ),
    pricing_unit_details: Schema.optionalKey(ProjectedUsagePricingUnitDetailsObjectSchema),
    values: Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
      description:
        'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      jsonSchemaExamples: [{ region: ['us-east-1'] }],
    }),
    presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
  }),
)
  .annotate({
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  })
  .annotate({ identifier: 'CustomerProjectedChargeFiltersUsageObject' })

export type CustomerProjectedChargeFiltersUsageObject = Schema.Schema.Type<
  typeof CustomerProjectedChargeFiltersUsageObjectSchema
>

export const CustomerProjectedChargeGroupedUsageObjectSchema = Schema.Array(
  Schema.Struct({
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
      jsonSchemaExamples: [1000],
    }),
    projected_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
      jsonSchemaExamples: [2000],
    }),
    events_count: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      jsonSchemaExamples: [10],
    }),
    units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description: 'The number of units consumed for a specific group related to a charge item.',
      jsonSchemaExamples: ['0.9'],
    }),
    projected_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The projected number of units that can be consumed for a specific group related to a charge item.',
      jsonSchemaExamples: ['1.8'],
    }),
    pricing_unit_details: Schema.optionalKey(ProjectedUsagePricingUnitDetailsObjectSchema),
    grouped_by: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: Schema.optionalKey(CustomerProjectedChargeFiltersUsageObjectSchema),
    presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
  }),
)
  .annotate({
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  })
  .annotate({ identifier: 'CustomerProjectedChargeGroupedUsageObject' })

export type CustomerProjectedChargeGroupedUsageObject = Schema.Schema.Type<
  typeof CustomerProjectedChargeGroupedUsageObjectSchema
>

export const CustomerProjectedChargeUsageObjectSchema = Schema.Struct({
  units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of units consumed by the customer for a specific charge item.',
    jsonSchemaExamples: ['1.0'],
  }),
  projected_units: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description:
      'The projected number of units that can be consumed by the customer for a specific charge item.',
    jsonSchemaExamples: ['2.0'],
  }),
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    jsonSchemaExamples: [10],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
    jsonSchemaExamples: [123],
  }),
  projected_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
    jsonSchemaExamples: [256],
  }),
  amount_currency: CurrencySchema.annotate({
    description: 'The currency of a usage item consumed by the customer.',
    jsonSchemaExamples: ['EUR'],
  }),
  pricing_unit_details: Schema.optionalKey(ProjectedUsagePricingUnitDetailsObjectSchema),
  charge: Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    charge_model: ChargeModelEnumSchema,
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        jsonSchemaExamples: ['Setup'],
      }),
    ),
  }).annotate({ description: 'Object listing all the properties for a specific charge item.' }),
  billable_metric: Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the billable metric used for this charge.',
      jsonSchemaExamples: ['Storage'],
    }),
    code: Schema.String.annotate({
      description: 'The code of the billable metric used for this charge.',
      jsonSchemaExamples: ['storage'],
    }),
    aggregation_type: Schema.Literals([
      'count_agg',
      'sum_agg',
      'max_agg',
      'unique_count_agg',
      'weighted_sum_agg',
      'latest_agg',
    ]).annotate({
      description: 'The aggregation type of the billable metric used for this charge.',
      jsonSchemaExamples: ['sum_agg'],
    }),
  }).annotate({ description: 'The related billable metric object.' }),
  filters: Schema.optionalKey(CustomerProjectedChargeFiltersUsageObjectSchema),
  grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
  presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
  projected_presentation_breakdowns: Schema.optionalKey(PresentationBreakdownsObjectSchema),
}).annotate({ identifier: 'CustomerProjectedChargeUsageObject' })

export type CustomerProjectedChargeUsageObject = Schema.Schema.Type<
  typeof CustomerProjectedChargeUsageObjectSchema
>

export const CustomerProjectedUsageObjectSchema = Schema.Struct({
  from_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-07-01T00:00:00Z'],
  }),
  to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-07-31T23:59:59Z'],
  }),
  issuing_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The date of creation of the invoice.',
    jsonSchemaExamples: ['2022-08-01'],
  }),
  lago_invoice_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  currency: CurrencySchema.annotate({
    description: "The currency of the customer's current usage.",
    jsonSchemaExamples: ['EUR'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount in cents, tax excluded.',
    jsonSchemaExamples: [123],
  }),
  projected_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The projected amount in cents, tax excluded.',
    jsonSchemaExamples: [256],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The tax amount in cents.',
    jsonSchemaExamples: [200],
  }),
  total_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total amount in cents, tax included.',
    jsonSchemaExamples: [123],
  }),
  charges_usage: Schema.Array(CustomerProjectedChargeUsageObjectSchema).annotate({
    description:
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
  }),
}).annotate({ identifier: 'CustomerProjectedUsageObject' })

export type CustomerProjectedUsageObject = Schema.Schema.Type<
  typeof CustomerProjectedUsageObjectSchema
>

export const CustomerProjectedUsageSchema = Schema.Struct({
  customer_projected_usage: CustomerProjectedUsageObjectSchema,
}).annotate({ identifier: 'CustomerProjectedUsage' })

export type CustomerProjectedUsage = Schema.Schema.Type<typeof CustomerProjectedUsageSchema>

export const CustomerPastUsageSchema = Schema.Struct({
  usage_periods: Schema.Array(CustomerUsageObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'CustomerPastUsage' })

export type CustomerPastUsage = Schema.Schema.Type<typeof CustomerPastUsageSchema>

export const AttributedUsageChargeUsageObjectSchema = Schema.Struct({
  lago_charge_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the charge, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  charge_code: Schema.String.annotate({
    description: 'Code of the charge.',
    jsonSchemaExamples: ['tokens'],
  }),
  billable_metric_code: Schema.String.annotate({
    description: 'Code of the billable metric of the charge.',
    jsonSchemaExamples: ['tokens'],
  }),
  lago_charge_filter_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  charge_filter_values: Schema.NullOr(
    Schema.Record(Schema.String, Schema.Array(Schema.String)),
  ).annotate({
    description:
      'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
    jsonSchemaExamples: [{ model: ['opus'] }],
  }),
  charge_filter_invoice_display_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
    jsonSchemaExamples: ['Opus tokens'],
  }),
  units: Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)).annotate({
    description: 'Number of units consumed, sent as a decimal string.',
    jsonSchemaExamples: ['1250.5'],
  }),
  amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
    jsonSchemaExamples: [1200],
  }),
  precise_amount_cents: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)),
  ).annotate({
    description:
      'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
    jsonSchemaExamples: ['1200.4567'],
  }),
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of events.',
    jsonSchemaExamples: [42],
  }),
}).annotate({ identifier: 'AttributedUsageChargeUsageObject' })

export type AttributedUsageChargeUsageObject = Schema.Schema.Type<
  typeof AttributedUsageChargeUsageObjectSchema
>

export const AttributedUsageRowObjectSchema = Schema.Struct({
  value: Schema.String.annotate({
    description:
      'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
    jsonSchemaExamples: ['engineering'],
  }),
  rank: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
    jsonSchemaExamples: [1],
  }),
  amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    jsonSchemaExamples: [1200],
  }),
  precise_amount_cents: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)),
  ).annotate({
    description:
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    jsonSchemaExamples: ['1200.4567'],
  }),
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of events.',
    jsonSchemaExamples: [42],
  }),
  split_charge_units: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)),
  ).annotate({
    description:
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    jsonSchemaExamples: ['15000.5'],
  }),
  charges_usage: Schema.Array(AttributedUsageChargeUsageObjectSchema).annotate({
    description:
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
  }),
}).annotate({ identifier: 'AttributedUsageRowObject' })

export type AttributedUsageRowObject = Schema.Schema.Type<typeof AttributedUsageRowObjectSchema>

export const AttributedUsageTotalsObjectSchema = Schema.Struct({
  amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    jsonSchemaExamples: [1200],
  }),
  precise_amount_cents: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)),
  ).annotate({
    description:
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    jsonSchemaExamples: ['1200.4567'],
  }),
  events_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of events.',
    jsonSchemaExamples: [42],
  }),
  split_charge_units: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)),
  ).annotate({
    description:
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    jsonSchemaExamples: ['15000.5'],
  }),
  charges_usage: Schema.Array(AttributedUsageChargeUsageObjectSchema).annotate({
    description:
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
  }),
}).annotate({ identifier: 'AttributedUsageTotalsObject' })

export type AttributedUsageTotalsObject = Schema.Schema.Type<
  typeof AttributedUsageTotalsObjectSchema
>

export const AttributedUsageObjectSchema = Schema.Struct({
  lago_subscription_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the subscription, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.String.annotate({
    description: 'Unique identifier of the subscription in your application.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  group_by: Schema.String.annotate({
    description: 'Code of the usage attribution type the usage is grouped by.',
    jsonSchemaExamples: ['team'],
  }),
  basis: Schema.Literals(['units', 'amount']).annotate({
    description:
      'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
    jsonSchemaExamples: ['amount'],
  }),
  from_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Start of the period of the usage, in UTC.',
    jsonSchemaExamples: ['2022-04-01T00:00:00Z'],
  }),
  to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'End of the period of the usage, in UTC.',
    jsonSchemaExamples: ['2022-04-30T23:59:59Z'],
  }),
  currency: CurrencySchema,
  split_filters_count: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
    jsonSchemaExamples: [42],
  }),
  rows: Schema.Array(AttributedUsageRowObjectSchema).annotate({
    description: 'Usage of each attribution value of the page, ordered by rank.',
  }),
  unattributed: AttributedUsageTotalsObjectSchema.annotate({
    description:
      'Usage of the events that carry no value for the `group_by` usage attribution type.',
  }),
  totals: AttributedUsageTotalsObjectSchema.annotate({
    description:
      'Usage of the whole level, attributed and unattributed, for all pages. A `search_term` does not narrow the totals.',
  }),
}).annotate({ identifier: 'AttributedUsageObject' })

export type AttributedUsageObject = Schema.Schema.Type<typeof AttributedUsageObjectSchema>

export const AttributedUsageSchema = Schema.Struct({
  attributed_usage: AttributedUsageObjectSchema,
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'AttributedUsage' })

export type AttributedUsage = Schema.Schema.Type<typeof AttributedUsageSchema>

export const ApiErrorAttributedUsageQueryLimitSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [422] }),
  error: Schema.String.annotate({ jsonSchemaExamples: ['Unprocessable Entity'] }),
  code: Schema.Literals(['too_many_groups', 'query_timeout', 'memory_limit_exceeded']).annotate({
    description:
      'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
    jsonSchemaExamples: ['too_many_groups'],
  }),
}).annotate({ identifier: 'ApiErrorAttributedUsageQueryLimit' })

export type ApiErrorAttributedUsageQueryLimit = Schema.Schema.Type<
  typeof ApiErrorAttributedUsageQueryLimitSchema
>

export const CustomerCheckoutUrlSchema = Schema.Struct({
  lago_customer_id: Schema.String.annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  payment_provider: Schema.String.annotate({
    description: 'The Payment Provider name linked to the Customer.',
    jsonSchemaExamples: ['stripe'],
  }),
  payment_provider_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of the payment provider',
      jsonSchemaExamples: ['Stripe Prod'],
    }),
  ),
  checkout_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new generated Payment Provider Checkout URL for the Customer.',
      jsonSchemaExamples: ['https://foo.bar'],
    }),
  ),
}).annotate({ identifier: 'CustomerCheckoutUrl' })

export type CustomerCheckoutUrl = Schema.Schema.Type<typeof CustomerCheckoutUrlSchema>

export const PaymentMethodsPaginatedSchema = Schema.Struct({
  payment_methods: Schema.Array(PaymentMethodObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'PaymentMethodsPaginated' })

export type PaymentMethodsPaginated = Schema.Schema.Type<typeof PaymentMethodsPaginatedSchema>

export const PaymentMethodSchema = Schema.Struct({
  payment_method: PaymentMethodObjectSchema,
}).annotate({ identifier: 'PaymentMethod' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const EventObjectSchema = Schema.Struct({
  lago_id: Schema.NullOr(Schema.String).annotate({
    description:
      "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  transaction_id: Schema.String.annotate({
    description:
      'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
    jsonSchemaExamples: ['transaction_1234567890'],
  }),
  lago_customer_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  code: Schema.String.annotate({
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    jsonSchemaExamples: ['storage'],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
    jsonSchemaExamples: ['2022-04-29T08:59:51.123Z'],
  }),
  precise_total_amount_cents: Schema.NullOr(Schema.String).annotate({
    description:
      'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
    jsonSchemaExamples: ['1234.56'],
  }),
  properties: Schema.StructWithRest(
    Schema.Struct({
      operation_type: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['add', 'remove'])).annotate({
          description:
            'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['operation_type'].includes(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number]),
              ),
            )(value),
        ),
      ),
    )
    .annotate({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      jsonSchemaExamples: [{ gb: 10 }],
    }),
  lago_subscription_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.String.annotate({
    description:
      'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  created_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'EventObject' })

export type EventObject = Schema.Schema.Type<typeof EventObjectSchema>

export const EventsPaginatedSchema = Schema.Struct({
  events: Schema.Array(EventObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'EventsPaginated' })

export type EventsPaginated = Schema.Schema.Type<typeof EventsPaginatedSchema>

export const EventInputObjectSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
    jsonSchemaExamples: ['transaction_1234567890'],
  }),
  external_subscription_id: Schema.String.annotate({
    description:
      'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  code: Schema.String.annotate({
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    jsonSchemaExamples: ['storage'],
  }),
  timestamp: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description:
        'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
      jsonSchemaExamples: ['1651240791.123'],
    }),
  ),
  precise_total_amount_cents: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
      jsonSchemaExamples: ['1234.56'],
    }),
  ),
  properties: Schema.optionalKey(
    Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          operation_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['add', 'remove'])).annotate({
              description:
                'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
            }),
          ),
          target_wallet_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
              jsonSchemaExamples: ['main_wallet'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['operation_type', 'target_wallet_code'].includes(key) ||
              Schema.is(
                Schema.toEncoded(
                  Schema.Union([Schema.String, Schema.Number.check(Schema.isInt()), Schema.Number]),
                ),
              )(value),
          ),
        ),
      ),
    ).annotate({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      jsonSchemaExamples: [{ gb: 10 }],
    }),
  ),
}).annotate({ identifier: 'EventInputObject' })

export type EventInputObject = Schema.Schema.Type<typeof EventInputObjectSchema>

export const EventInputSchema = Schema.Struct({ event: EventInputObjectSchema }).annotate({
  identifier: 'EventInput',
})

export type EventInput = Schema.Schema.Type<typeof EventInputSchema>

export const EventCreatedSchema = Schema.Struct({
  event: (() => {
    const M0 = EventObjectSchema
    const M1 = Schema.Struct({
      lago_customer_id: Schema.optionalKey(
        Schema.Null.annotate({
          description:
            'The value will always be null in this response as the event processing is done asynchronously',
          jsonSchemaExamples: [null],
        }),
      ),
      lago_subscription_id: Schema.optionalKey(
        Schema.Null.annotate({
          description:
            'The value will always be null in this response as the event processing is done asynchronously',
          jsonSchemaExamples: [null],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'EventCreated' })

export type EventCreated = Schema.Schema.Type<typeof EventCreatedSchema>

export const EventBatchInputSchema = Schema.Struct({
  events: Schema.Array(EventInputObjectSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
    }),
}).annotate({ identifier: 'EventBatchInput' })

export type EventBatchInput = Schema.Schema.Type<typeof EventBatchInputSchema>

export const EventsCreatedSchema = Schema.Struct({
  events: Schema.Array(
    (() => {
      const M0 = EventObjectSchema
      const M1 = Schema.Struct({
        lago_customer_id: Schema.optionalKey(
          Schema.Null.annotate({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            jsonSchemaExamples: [null],
          }),
        ),
        lago_subscription_id: Schema.optionalKey(
          Schema.Null.annotate({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            jsonSchemaExamples: [null],
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'EventsCreated' })

export type EventsCreated = Schema.Schema.Type<typeof EventsCreatedSchema>

export const EventEstimateFeesInputSchema = Schema.Struct({
  event: Schema.Struct({
    code: Schema.String.annotate({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      jsonSchemaExamples: ['storage'],
    }),
    external_subscription_id: Schema.String.annotate({
      description: 'The unique identifier of the subscription within your application.',
      jsonSchemaExamples: ['sub_1234567890'],
    }),
    precise_total_amount_cents: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
        jsonSchemaExamples: ['1234.56'],
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Struct({
        target_wallet_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
            jsonSchemaExamples: ['main_wallet'],
          }),
        ),
      }).annotate({
        description:
          'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required. Any property of the targeted billable metric can be sent here, in addition to the documented fields below.',
      }),
    ),
  }),
}).annotate({ identifier: 'EventEstimateFeesInput' })

export type EventEstimateFeesInput = Schema.Schema.Type<typeof EventEstimateFeesInputSchema>

export const FeesSchema = Schema.Struct({ fees: Schema.Array(FeeObjectSchema) }).annotate({
  identifier: 'Fees',
})

export type Fees = Schema.Schema.Type<typeof FeesSchema>

export const EventEstimateInstantFeesInputObjectSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    jsonSchemaExamples: ['storage'],
  }),
  external_subscription_id: Schema.String.annotate({
    description: 'The unique identifier of the subscription within your application.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  properties: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'This field represents a unique identifier for the event.',
      jsonSchemaExamples: ['transaction_1234567890'],
    }),
  ),
}).annotate({ identifier: 'EventEstimateInstantFeesInputObject' })

export type EventEstimateInstantFeesInputObject = Schema.Schema.Type<
  typeof EventEstimateInstantFeesInputObjectSchema
>

export const EventEstimateInstantFeesInputSchema = Schema.Struct({
  event: EventEstimateInstantFeesInputObjectSchema,
}).annotate({ identifier: 'EventEstimateInstantFeesInput' })

export type EventEstimateInstantFeesInput = Schema.Schema.Type<
  typeof EventEstimateInstantFeesInputSchema
>

export const FeeEstimateObjectSchema = Schema.Struct({
  lago_id: Schema.optionalKey(Schema.Null),
  lago_charge_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier assigned to the charge that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_charge_filter_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_invoice_id: Schema.optionalKey(Schema.Null),
  lago_true_up_fee_id: Schema.optionalKey(Schema.Null),
  lago_true_up_parent_fee_id: Schema.optionalKey(Schema.Null),
  lago_subscription_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  lago_customer_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  external_customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['external_id'],
    }),
  ),
  external_subscription_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      jsonSchemaExamples: ['external_id'],
    }),
  ),
  amount_cents: Schema.String.annotate({
    description:
      'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
    jsonSchemaExamples: ['40.0'],
  }),
  precise_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
      jsonSchemaExamples: ['0.4'],
    }),
  ),
  precise_total_amount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
      jsonSchemaExamples: ['0.4'],
    }),
  ),
  amount_currency: CurrencySchema.annotate({
    description:
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    jsonSchemaExamples: ['EUR'],
  }),
  taxes_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
    jsonSchemaExamples: [0],
  }),
  taxes_precise_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
      jsonSchemaExamples: [0],
    }),
  ),
  taxes_rate: Schema.Number.annotate({
    description:
      'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
    jsonSchemaExamples: [0],
  }),
  units: Schema.String.annotate({
    description:
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
    jsonSchemaExamples: ['0.32'],
  }),
  description: Schema.optionalKey(Schema.Null),
  precise_unit_amount: Schema.String.annotate({
    description: 'The cost of one unit of this specific fee, in cents and with precision.',
    jsonSchemaExamples: ['0.1'],
  }),
  precise_coupons_amount_cents: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The coupon amount applied to the estimated instant fee. It is always `0.0`.',
      jsonSchemaExamples: ['0.0'],
    }),
  ),
  total_amount_cents: Schema.String.annotate({
    description:
      'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
    jsonSchemaExamples: ['40.0'],
  }),
  total_amount_currency: CurrencySchema.annotate({
    description: 'The currency of this specific fee, including any applicable taxes.',
    jsonSchemaExamples: ['EUR'],
  }),
  events_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      jsonSchemaExamples: [1],
    }),
  ),
  pay_in_advance: Schema.Boolean.annotate({
    description:
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
    jsonSchemaExamples: [true],
  }),
  invoiceable: Schema.Boolean.annotate({
    description:
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
    jsonSchemaExamples: [true],
  }),
  payment_status: Schema.Literal('pending').annotate({
    description:
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
    jsonSchemaExamples: ['pending'],
  }),
  created_at: Schema.optionalKey(Schema.Null),
  succeeded_at: Schema.optionalKey(Schema.Null),
  failed_at: Schema.optionalKey(Schema.Null),
  refunded_at: Schema.optionalKey(Schema.Null),
  event_transaction_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      jsonSchemaExamples: ['transaction_1234567890'],
    }),
  ),
  amount_details: Schema.optionalKey(Schema.Null),
  item: Schema.Struct({
    type: Schema.Literal('charge').annotate({
      description: 'The fee type. The value will be `charge`.',
      jsonSchemaExamples: ['charge'],
    }),
    code: Schema.String.annotate({
      description: 'The code of the fee item. It will be the code of the `billable_metric`.',
      jsonSchemaExamples: ['startup'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the fee item. It will be the name of the `billable_metric`.',
      jsonSchemaExamples: ['Startup'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The description of the fee item. It will be the description of the `billable_metric`.',
        jsonSchemaExamples: ['Startup description'],
      }),
    ),
    invoice_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        jsonSchemaExamples: ['Setup Fee (SF1)'],
      }),
    ),
    filter_invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
        jsonSchemaExamples: ['AWS eu-east-1'],
      }),
    ),
    filters: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
        description: 'Key value list of event properties',
      }),
    ),
    lago_item_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    item_type: Schema.Literal('BillableMetric').annotate({
      description: 'The type of the fee item. The value is `BillableMetric`.',
      jsonSchemaExamples: ['BillableMetric'],
    }),
    grouped_by: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Key value list of event properties aggregated by the charge model',
      }),
    ),
  }).annotate({ description: 'Item attached to the fee' }),
}).annotate({ identifier: 'FeeEstimateObject' })

export type FeeEstimateObject = Schema.Schema.Type<typeof FeeEstimateObjectSchema>

export const FeesEstimateSchema = Schema.Struct({
  fees: Schema.Array(FeeEstimateObjectSchema),
}).annotate({ identifier: 'FeesEstimate' })

export type FeesEstimate = Schema.Schema.Type<typeof FeesEstimateSchema>

export const EventBatchEstimateInstantFeesInputSchema = Schema.Struct({
  events: Schema.Array(EventEstimateInstantFeesInputObjectSchema),
}).annotate({ identifier: 'EventBatchEstimateInstantFeesInput' })

export type EventBatchEstimateInstantFeesInput = Schema.Schema.Type<
  typeof EventBatchEstimateInstantFeesInputSchema
>

export const EventSchema = Schema.Struct({ event: EventObjectSchema }).annotate({
  identifier: 'Event',
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const FeesPaginatedSchema = Schema.Struct({
  fees: Schema.Array(FeeObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'FeesPaginated' })

export type FeesPaginated = Schema.Schema.Type<typeof FeesPaginatedSchema>

export const FeeSchema = Schema.Struct({ fee: FeeObjectSchema }).annotate({ identifier: 'Fee' })

export type Fee = Schema.Schema.Type<typeof FeeSchema>

export const FeeUpdateInputSchema = Schema.Struct({
  fee: Schema.Struct({
    payment_status: Schema.Literals(['pending', 'succeeded', 'failed', 'refunded']).annotate({
      description:
        'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
      jsonSchemaExamples: ['succeeded'],
    }),
  }),
}).annotate({ identifier: 'FeeUpdateInput' })

export type FeeUpdateInput = Schema.Schema.Type<typeof FeeUpdateInputSchema>

export const InvoiceOneOffCreateInputSchema = Schema.Struct({
  invoice: Schema.Struct({
    external_customer_id: Schema.String.annotate({
      description: 'Unique identifier assigned to the customer in your application.',
      jsonSchemaExamples: ['hooli_1234'],
    }),
    billing_entity_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
        jsonSchemaExamples: ['default'],
      }),
    ),
    currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'The currency of the invoice.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    skip_psp: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
      .annotate({
        description: 'If true, the invoice will be created but not sent to the payment provider.',
        jsonSchemaExamples: [true],
      }),
    purchase_order_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The purchase order number to associate with the invoice.',
        jsonSchemaExamples: ['PO-123'],
      }),
    ),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
      }),
    ),
    fees: Schema.Array(
      Schema.Struct({
        add_on_code: Schema.String.annotate({
          description: 'The code of the add-on used as invoice item.',
          jsonSchemaExamples: ['setup_fee'],
        }),
        invoice_display_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            jsonSchemaExamples: ['Setup Fee (SF1)'],
          }),
        ),
        unit_amount_cents: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
            jsonSchemaExamples: [12000],
          }),
        ),
        units: Schema.optionalKey(
          Schema.NullOr(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
              Schema.Number,
            ]),
          ).annotate({
            description:
              'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
            jsonSchemaExamples: ['2.5'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
            jsonSchemaExamples: ['Onboarding session, June 2024'],
          }),
        ),
        from_datetime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
          }),
        ),
        to_datetime: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
          }),
        ),
        tax_codes: Schema.optionalKey(TaxCodesSchema),
      }),
    ),
    invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description: 'Optional payment method to use for processing the invoice payment.',
      }),
    ),
  }),
}).annotate({ identifier: 'InvoiceOneOffCreateInput' })

export type InvoiceOneOffCreateInput = Schema.Schema.Type<typeof InvoiceOneOffCreateInputSchema>

export const BillingPeriodObjectSchema = Schema.Struct({
  lago_subscription_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier assigned to the subscription, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.String.annotate({
    description: 'Unique identifier assigned to the subscription in your application.',
    jsonSchemaExamples: ['external_id'],
  }),
  lago_plan_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier assigned to the plan, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  subscription_from_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  subscription_to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
    jsonSchemaExamples: ['2022-05-29T08:59:51Z'],
  }),
  charges_from_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  charges_to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
    jsonSchemaExamples: ['2022-05-29T08:59:51Z'],
  }),
  fixed_charges_from_datetime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
  ),
  fixed_charges_to_datetime: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      jsonSchemaExamples: ['2022-05-29T08:59:51Z'],
    }),
  ),
  invoicing_reason: Schema.Literals([
    'subscription_starting',
    'subscription_periodic',
    'subscription_terminating',
    'in_advance_charge',
    'in_advance_charge_periodic',
    'progressive_billing',
  ]).annotate({
    description: 'The reason explaining why this subscription appears on the invoice.',
    jsonSchemaExamples: ['subscription_starting'],
  }),
}).annotate({ identifier: 'BillingPeriodObject' })

export type BillingPeriodObject = Schema.Schema.Type<typeof BillingPeriodObjectSchema>

export const InvoiceObjectExtendedSchema = (() => {
  const M0 = InvoiceObjectSchema
  const M1 = Schema.Struct({
    billing_periods: Schema.optionalKey(Schema.Array(BillingPeriodObjectSchema)),
    credits: Schema.optionalKey(Schema.Array(CreditObjectSchema)),
    fees: Schema.optionalKey(Schema.Array(FeeObjectSchema)),
    subscriptions: Schema.optionalKey(Schema.Array(SubscriptionObjectSchema)),
    error_details: Schema.optionalKey(Schema.Array(ErrorDetailObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InvoiceObjectExtended' })

export type InvoiceObjectExtended = Schema.Schema.Type<typeof InvoiceObjectExtendedSchema>

export const InvoiceSchema = Schema.Struct({ invoice: InvoiceObjectExtendedSchema }).annotate({
  identifier: 'Invoice',
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceUpdateInputSchema = Schema.Struct({
  invoice: Schema.Struct({
    payment_status: Schema.optionalKey(
      Schema.Literals(['pending', 'succeeded', 'failed']).annotate({
        description:
          'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
        jsonSchemaExamples: ['succeeded'],
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The metadata object identifier. Only required when updating existing metadata.',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key in the key-value pair of the metadata.',
              jsonSchemaExamples: ['digital_ref_id'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 140, {
                expected: 'a string of at most 140 characters',
              }),
            ).annotate({
              description: 'The value in the key-value pair of the metadata (140 characters max).',
              jsonSchemaExamples: ['INV-0123456-98765'],
            }),
          ),
        }),
      ),
    ),
  }),
}).annotate({ identifier: 'InvoiceUpdateInput' })

export type InvoiceUpdateInput = Schema.Schema.Type<typeof InvoiceUpdateInputSchema>

export const InvoicePaymentUrlSchema = Schema.Struct({
  invoice_payment_details: Schema.optionalKey(
    Schema.Struct({
      lago_customer_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
          jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      ),
      lago_invoice_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
          jsonSchemaExamples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
        }),
      ),
      external_customer_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The customer external unique identifier (provided by your own application)',
          jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
        }),
      ),
      payment_provider: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Payment Provider name linked to the Customer.',
          jsonSchemaExamples: ['stripe'],
        }),
      ),
      payment_url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The generated Payment URL for the Invoice.',
          jsonSchemaExamples: ['https://foo.bar'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
  })
  .annotate({ identifier: 'InvoicePaymentUrl' })

export type InvoicePaymentUrl = Schema.Schema.Type<typeof InvoicePaymentUrlSchema>

export const InvoicePreviewInputSchema = Schema.Struct({
  customer: Schema.Struct({
    address_line1: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The first line of the billing address',
        jsonSchemaExamples: ['5230 Penfield Ave'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The second line of the billing address',
        jsonSchemaExamples: [null],
      }),
    ),
    city: Schema.optionalKey(
      Schema.String.annotate({
        description: "The city of the customer's billing address",
        jsonSchemaExamples: ['Woodland Hills'],
      }),
    ),
    country: Schema.optionalKey(
      CountrySchema.annotate({
        description:
          "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
        jsonSchemaExamples: ['US'],
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier assigned to the customer in your application.',
        jsonSchemaExamples: ['hooli_1234'],
      }),
    ),
    integration_customers: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          integration_type: Schema.Literals([
            'anrok',
            'avalara',
            'xero',
            'hubspot',
            'salesforce',
          ]).annotate({
            description:
              'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
            jsonSchemaExamples: ['anrok'],
          }),
          integration_code: Schema.String.annotate({
            description: 'Unique code used to identify an integration connection.',
            jsonSchemaExamples: ['anrok1'],
          }),
        }),
      ),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The full name of the customer',
        jsonSchemaExamples: ['Gavin Belson'],
      }),
    ),
    currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'The currency of the invoice.',
        jsonSchemaExamples: ['EUR'],
      }),
    ),
    shipping_address: Schema.optionalKey(AddressSchema),
    state: Schema.optionalKey(
      Schema.String.annotate({
        description: "The state of the customer's billing address",
        jsonSchemaExamples: ['CA'],
      }),
    ),
    zipcode: Schema.optionalKey(
      Schema.String.annotate({
        description: "The zipcode of the customer's billing address.",
        jsonSchemaExamples: ['91364'],
      }),
    ),
    tax_identification_number: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The tax identification number of the customer',
        jsonSchemaExamples: ['EU123456789'],
      }),
    ),
    timezone: Schema.optionalKey(
      TimezoneSchema.annotate({
        description:
          "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
      }),
    ),
  }),
  plan_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      jsonSchemaExamples: ['startup'],
    }),
  ),
  subscription_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
    }),
  ),
  billing_time: Schema.optionalKey(
    Schema.Literals(['calendar', 'anniversary']).annotate({
      description:
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      jsonSchemaExamples: ['anniversary'],
    }),
  ),
  coupons: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the coupon.',
            jsonSchemaExamples: ['Startup Deal'],
          }),
        ),
        code: Schema.String.annotate({
          description: 'Unique code used to identify the coupon.',
          jsonSchemaExamples: ['startup_deal'],
        }),
        coupon_type: Schema.optionalKey(
          Schema.Literals(['fixed_amount', 'percentage']).annotate({
            description:
              'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
            jsonSchemaExamples: ['fixed_amount'],
          }),
        ),
        amount_cents: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
            jsonSchemaExamples: [5000],
          }),
        ),
        amount_currency: Schema.optionalKey(
          CurrencyOrNullSchema.annotate({
            description:
              'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
            jsonSchemaExamples: ['USD'],
          }),
        ),
        percentage_rate: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
            description:
              'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
          }),
        ),
        frequency: Schema.optionalKey(
          Schema.Literals(['once', 'recurring', 'forever']).annotate({
            description:
              'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
            jsonSchemaExamples: ['once'],
          }),
        ),
        frequency_duration: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
            jsonSchemaExamples: [6],
          }),
        ),
      }),
    ),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Struct({
      external_ids: Schema.Array(
        Schema.String.annotate({
          description: "External identifiers of the customer's subscription.",
          jsonSchemaExamples: ['441edbe3-9136-4688-a763-e57b6f1dca82'],
        }),
      ),
      plan_code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
          jsonSchemaExamples: ['new_code'],
        }),
      ),
      terminated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the subscription is terminated. It should defined in the future.',
          jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
        }),
      ),
    }),
  ),
  billing_entity_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
      jsonSchemaExamples: ['acme_corp'],
    }),
  ),
  payment_term: Schema.optionalKey(
    Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
      description:
        "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
    }),
  ),
}).annotate({ identifier: 'InvoicePreviewInput' })

export type InvoicePreviewInput = Schema.Schema.Type<typeof InvoicePreviewInputSchema>

export const InvoiceVoidInputSchema = Schema.Struct({
  generate_credit_note: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set to `true` to force voiding the invoice and generate a credit note.',
      jsonSchemaExamples: [true],
    }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
      jsonSchemaExamples: [2000],
    }),
  ),
  credit_amount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
      jsonSchemaExamples: [1150],
    }),
  ),
})
  .annotate({
    description:
      'Parameters available when voiding an invoice that optionally generate credit notes.',
  })
  .annotate({ identifier: 'InvoiceVoidInput' })

export type InvoiceVoidInput = Schema.Schema.Type<typeof InvoiceVoidInputSchema>

export const OrderFormStatusEnumSchema = Schema.Literals([
  'generated',
  'signed',
  'expired',
  'voided',
])
  .annotate({
    description:
      "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
    jsonSchemaExamples: ['generated'],
  })
  .annotate({ identifier: 'OrderFormStatusEnum' })

export type OrderFormStatusEnum = Schema.Schema.Type<typeof OrderFormStatusEnumSchema>

export const OrderFormVoidReasonEnumSchema = Schema.NullOr(
  Schema.Literals(['manual', 'expired', 'invalid']),
)
  .annotate({
    description:
      'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
    jsonSchemaExamples: ['manual'],
  })
  .annotate({ identifier: 'OrderFormVoidReasonEnum' })

export type OrderFormVoidReasonEnum = Schema.Schema.Type<typeof OrderFormVoidReasonEnumSchema>

export const OrderFormObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the order form, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  number: Schema.String.annotate({
    description: 'The unique number assigned to the order form by Lago.',
    jsonSchemaExamples: ['OF-2026-0001'],
  }),
  status: OrderFormStatusEnumSchema,
  void_reason: OrderFormVoidReasonEnumSchema,
  expires_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
    jsonSchemaExamples: ['2026-06-30T23:59:59Z'],
  }),
  signed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  voided_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  signed_document_url: Schema.NullOr(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ).annotate({
    description:
      'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
    jsonSchemaExamples: [
      'https://api.getlago.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMi/OF-2026-0001',
    ],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the customer the order form is addressed to, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_quote_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the quote the order form comes from, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_quote_version_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the order form was created.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the order form was last updated.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'OrderFormObject' })

export type OrderFormObject = Schema.Schema.Type<typeof OrderFormObjectSchema>

export const OrderFormsPaginatedSchema = Schema.Struct({
  order_forms: Schema.Array(OrderFormObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'OrderFormsPaginated' })

export type OrderFormsPaginated = Schema.Schema.Type<typeof OrderFormsPaginatedSchema>

export const OrderFormSchema = Schema.Struct({ order_form: OrderFormObjectSchema }).annotate({
  identifier: 'OrderForm',
})

export type OrderForm = Schema.Schema.Type<typeof OrderFormSchema>

export const OrderExecutionModeEnumSchema = Schema.Literals(['execute_in_lago', 'order_only'])
  .annotate({
    description:
      'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    jsonSchemaExamples: ['execute_in_lago'],
  })
  .annotate({ identifier: 'OrderExecutionModeEnum' })

export type OrderExecutionModeEnum = Schema.Schema.Type<typeof OrderExecutionModeEnumSchema>

export const OrderFormMarkAsSignedInputSchema = Schema.Struct({
  order_form: Schema.optionalKey(
    Schema.Struct({
      signed_document: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
          jsonSchemaExamples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
        }),
      ),
      execution_mode: Schema.optionalKey(
        OrderExecutionModeEnumSchema.annotate({
          description:
            'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
        }),
      ),
      execute_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
          jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
  })
  .annotate({ identifier: 'OrderFormMarkAsSignedInput' })

export type OrderFormMarkAsSignedInput = Schema.Schema.Type<typeof OrderFormMarkAsSignedInputSchema>

export const OrderStatusEnumSchema = Schema.Literals(['created', 'executed', 'failed'])
  .annotate({
    description:
      'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
    jsonSchemaExamples: ['created'],
  })
  .annotate({ identifier: 'OrderStatusEnum' })

export type OrderStatusEnum = Schema.Schema.Type<typeof OrderStatusEnumSchema>

export const QuoteOrderTypeEnumSchema = Schema.Literals([
  'subscription_creation',
  'subscription_amendment',
  'one_off',
])
  .annotate({
    description:
      "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
    jsonSchemaExamples: ['subscription_creation'],
  })
  .annotate({ identifier: 'QuoteOrderTypeEnum' })

export type QuoteOrderTypeEnum = Schema.Schema.Type<typeof QuoteOrderTypeEnumSchema>

export const OrderExecutionModeEnumOrNullSchema = Schema.NullOr(
  Schema.Literals(['execute_in_lago', 'order_only']),
)
  .annotate({
    description:
      'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    jsonSchemaExamples: ['execute_in_lago'],
  })
  .annotate({ identifier: 'OrderExecutionModeEnumOrNull' })

export type OrderExecutionModeEnumOrNull = Schema.Schema.Type<
  typeof OrderExecutionModeEnumOrNullSchema
>

export const OrderExecutionRecordObjectSchema = Schema.Struct({
  executed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
    jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
  }),
  execution_mode: OrderExecutionModeEnumOrNullSchema.annotate({
    description: 'The mode the execution ran in.',
  }),
  invoice_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  subscription_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifiers of the subscriptions created by the execution, created by Lago.',
    jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
  }),
  terminated_subscription_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
    jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
  }),
  applied_coupon_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
    jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
  }),
  wallet_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
    jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
  }),
  errors: Schema.Array(Schema.String).annotate({
    description:
      'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
    jsonSchemaExamples: [['plan_not_found']],
  }),
})
  .annotate({
    description:
      'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
  })
  .annotate({ identifier: 'OrderExecutionRecordObject' })

export type OrderExecutionRecordObject = Schema.Schema.Type<typeof OrderExecutionRecordObjectSchema>

export const OrderObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the order, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  number: Schema.String.annotate({
    description: 'The unique number assigned to the order by Lago.',
    jsonSchemaExamples: ['OR-2026-0001'],
  }),
  status: OrderStatusEnumSchema,
  order_type: QuoteOrderTypeEnumSchema,
  execution_mode: OrderExecutionModeEnumOrNullSchema,
  currency: CurrencyOrNullSchema.annotate({
    description:
      'The currency the order is denominated in, inherited from the quote version it comes from.',
  }),
  executed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
    jsonSchemaExamples: ['2026-07-01T00:00:00Z'],
  }),
  execution_record: OrderExecutionRecordObjectSchema,
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the customer the order was placed for, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_order_form_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the order was created.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the order was last updated.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'OrderObject' })

export type OrderObject = Schema.Schema.Type<typeof OrderObjectSchema>

export const QuoteBillingItemAddOnObjectSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  localId: Schema.String.annotate({
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    jsonSchemaExamples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
  }),
  type: Schema.Literal('add_on').annotate({
    description: 'The kind of billing item.',
    jsonSchemaExamples: ['add_on'],
  }),
  payload: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique code identifying the add-on.',
        jsonSchemaExamples: ['setup_fee'],
      }),
    ),
    units: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of units billed. It must be greater than 0.',
        jsonSchemaExamples: [1],
      }),
    ),
    unitAmountCents: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The amount of one unit, in cents, in the currency of the quote version.',
        jsonSchemaExamples: [10000],
      }),
    ),
    totalAmountCents: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The total amount billed for the entry, in cents, in the currency of the quote version.',
        jsonSchemaExamples: [10000],
      }),
    ),
    fromDatetime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The beginning of the period covered by the entry, in UTC (ISO 8601).',
        jsonSchemaExamples: ['2026-01-01T00:00:00Z'],
      }),
    ),
    toDatetime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The end of the period covered by the entry, in UTC (ISO 8601).',
        jsonSchemaExamples: ['2026-12-31T23:59:59Z'],
      }),
    ),
  }).annotate({
    description:
      'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
  }),
  overrides: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Overrides the description of the add-on.',
          jsonSchemaExamples: ['Onboarding package, discounted for the first year'],
        }),
      ),
      units: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Overrides the number of units billed. It must be greater than 0.',
          jsonSchemaExamples: [2],
        }),
      ),
      unitAmountCents: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Overrides the amount of one unit, in cents.',
          jsonSchemaExamples: [8000],
        }),
      ),
      totalAmountCents: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Overrides the total amount billed for the entry, in cents.',
          jsonSchemaExamples: [16000],
        }),
      ),
      invoiceDisplayName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Overrides the name of the add-on as it appears on the invoice.',
          jsonSchemaExamples: ['Onboarding'],
        }),
      ),
      fromDatetime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).',
          jsonSchemaExamples: ['2026-01-01T00:00:00Z'],
        }),
      ),
      toDatetime: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description: 'Overrides the end of the period covered by the entry, in UTC (ISO 8601).',
          jsonSchemaExamples: ['2026-12-31T23:59:59Z'],
        }),
      ),
    }).annotate({
      description:
        'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
    }),
  ),
}).annotate({ identifier: 'QuoteBillingItemAddOnObject' })

export type QuoteBillingItemAddOnObject = Schema.Schema.Type<
  typeof QuoteBillingItemAddOnObjectSchema
>

export const QuoteBillingItemPlanObjectSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  localId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      jsonSchemaExamples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
  ),
  type: Schema.Literal('plan').annotate({
    description: 'The kind of billing item.',
    jsonSchemaExamples: ['plan'],
  }),
  payload: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique code identifying the plan.',
        jsonSchemaExamples: ['premium_plan'],
      }),
    ),
    subscriptionExternalId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
        jsonSchemaExamples: ['sub_1234567890'],
      }),
    ),
    subscriptionName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name to assign to the subscription created from the entry.',
        jsonSchemaExamples: ['Premium plan - Acme Corp'],
      }),
    ),
    billingTime: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['calendar', 'anniversary'])).annotate({
        description: 'The billing time of the subscription created from the entry.',
        jsonSchemaExamples: ['calendar'],
      }),
    ),
    startDate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
        jsonSchemaExamples: ['2026-01-01T00:00:00Z'],
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
        jsonSchemaExamples: ['2027-01-01T00:00:00Z'],
      }),
    ),
    paymentMethodId: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Unique identifier of the payment method to charge for the subscription, created by Lago.',
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    charges: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Unique identifier of the charge in Lago. It is required to approve the version.',
                jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            billableMetric: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique code identifying the billable metric. It is required to approve the version.',
                    jsonSchemaExamples: ['api_calls'],
                  }),
                ),
              }).annotate({ description: 'The billable metric the charge is based on.' }),
            ),
            chargeModel: Schema.optionalKey(
              Schema.NullOr(
                Schema.Literals([
                  'standard',
                  'graduated',
                  'graduated_percentage',
                  'package',
                  'percentage',
                  'volume',
                  'custom',
                  'dynamic',
                ]),
              ).annotate({
                description: 'The pricing model of the charge.',
                jsonSchemaExamples: ['standard'],
              }),
            ),
          }),
        ),
      ).annotate({
        description:
          'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
      }),
    ),
    fixedCharges: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
                jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            addOn: Schema.optionalKey(
              Schema.Struct({
                code: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique code identifying the add-on. It is required to approve the version.',
                    jsonSchemaExamples: ['seats'],
                  }),
                ),
              }).annotate({ description: 'The add-on the fixed charge is based on.' }),
            ),
            chargeModel: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['standard', 'graduated', 'volume'])).annotate({
                description: 'The pricing model of the fixed charge.',
                jsonSchemaExamples: ['standard'],
              }),
            ),
          }),
        ),
      ).annotate({
        description:
          'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
      }),
    ),
  }).annotate({
    description:
      'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
  }),
  overrides: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        amountCents: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Overrides the base amount of the plan, in cents.',
            jsonSchemaExamples: [50000],
          }),
        ),
        amountCurrency: Schema.optionalKey(
          CurrencyOrNullSchema.annotate({
            description:
              'Overrides the currency the plan is priced in, which is how a catalog plan is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
          }),
        ),
        invoiceDisplayName: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Overrides the name of the plan as it appears on the invoice.',
            jsonSchemaExamples: ['Premium'],
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Overrides the name of the plan.',
            jsonSchemaExamples: ['Premium plan - Acme Corp'],
          }),
        ),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Overrides the description of the plan.',
            jsonSchemaExamples: ['Negotiated premium plan'],
          }),
        ),
        trialPeriod: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'Overrides the trial period of the plan, in days.',
            jsonSchemaExamples: [30],
          }),
        ),
        minimumCommitment: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              amountCents: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'The amount of the minimum commitment, in cents. It must be greater than 0.',
                  jsonSchemaExamples: [100000],
                }),
              ),
              invoiceDisplayName: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The name of the minimum commitment as it appears on the invoice.',
                  jsonSchemaExamples: ['Annual commitment'],
                }),
              ),
            }),
          ).annotate({ description: 'Overrides the minimum commitment of the plan.' }),
        ),
        usageThresholds: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                amountCents: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
                  jsonSchemaExamples: [100000],
                }),
                recurring: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'Whether the threshold applies to every period, instead of only once.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                thresholdDisplayName: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The name of the threshold as it appears on the invoice.',
                    jsonSchemaExamples: ['First 1,000 EUR of usage'],
                  }),
                ),
              }),
            ),
          ).annotate({ description: 'Overrides the progressive billing thresholds of the plan.' }),
        ),
        charges: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                billableMetricCode: Schema.String.annotate({
                  description:
                    'Unique code identifying the billable metric of the charge to override.',
                  jsonSchemaExamples: ['api_calls'],
                }),
                chargeModel: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals([
                      'standard',
                      'graduated',
                      'graduated_percentage',
                      'package',
                      'percentage',
                      'volume',
                      'custom',
                      'dynamic',
                    ]),
                  ).annotate({
                    description: 'The pricing model of the charge.',
                    jsonSchemaExamples: ['standard'],
                  }),
                ),
                properties: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                    jsonSchemaExamples: [{ amount: '0.02' }],
                  }),
                ),
                minAmountCents: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'The minimum amount billed for the charge, in cents.',
                    jsonSchemaExamples: [10000],
                  }),
                ),
                invoiceDisplayName: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The name of the charge as it appears on the invoice.',
                    jsonSchemaExamples: ['API calls'],
                  }),
                ),
              }),
            ),
          ).annotate({
            description:
              'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
          }),
        ),
        fixedCharges: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                addOnCode: Schema.String.annotate({
                  description:
                    'Unique code identifying the add-on of the fixed charge to override.',
                  jsonSchemaExamples: ['seats'],
                }),
                units: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The number of units billed by the fixed charge.',
                    jsonSchemaExamples: ['10'],
                  }),
                ),
                properties: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                    jsonSchemaExamples: [{ amount: '5' }],
                  }),
                ),
                invoiceDisplayName: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The name of the fixed charge as it appears on the invoice.',
                    jsonSchemaExamples: ['Seats'],
                  }),
                ),
              }),
            ),
          ).annotate({
            description:
              'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
          }),
        ),
      }),
    ).annotate({
      description:
        'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
    }),
  ),
}).annotate({ identifier: 'QuoteBillingItemPlanObject' })

export type QuoteBillingItemPlanObject = Schema.Schema.Type<typeof QuoteBillingItemPlanObjectSchema>

export const QuoteBillingItemCouponObjectSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  localId: Schema.String.annotate({
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    jsonSchemaExamples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
  }),
  type: Schema.Literal('coupon').annotate({
    description: 'The kind of billing item.',
    jsonSchemaExamples: ['coupon'],
  }),
  payload: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique code identifying the coupon.',
        jsonSchemaExamples: ['welcome_offer'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['fixed_amount', 'percentage']).annotate({
        description: 'Whether the coupon deducts a fixed amount or a percentage.',
        jsonSchemaExamples: ['fixed_amount'],
      }),
    ),
    amountCents: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
        jsonSchemaExamples: [10000],
      }),
    ),
    currency: Schema.optionalKey(
      CurrencyOrNullSchema.annotate({
        description: 'The currency of `amountCents`. Only for a `fixed_amount` coupon.',
      }),
    ),
    percentageRate: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
        jsonSchemaExamples: [10.5],
      }),
    ),
    frequency: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['once', 'recurring', 'forever'])).annotate({
        description: 'How often the coupon is deducted.',
        jsonSchemaExamples: ['once'],
      }),
    ),
    frequencyDuration: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
        jsonSchemaExamples: [3],
      }),
    ),
  }).annotate({
    description:
      'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
  }),
  overrides: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        amountCents: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Overrides the amount deducted by the coupon, in cents.',
            jsonSchemaExamples: [15000],
          }),
        ),
        amountCurrency: Schema.optionalKey(
          CurrencyOrNullSchema.annotate({
            description:
              'Overrides the currency the coupon is priced in, which is how a catalog coupon is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
          }),
        ),
        percentageRate: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description:
              'Overrides the percentage deducted by the coupon. It must be greater than 0.',
            jsonSchemaExamples: [15],
          }),
        ),
        frequency: Schema.optionalKey(
          Schema.NullOr(Schema.Literals(['once', 'recurring', 'forever'])).annotate({
            description: 'Overrides how often the coupon is deducted.',
            jsonSchemaExamples: ['recurring'],
          }),
        ),
        frequencyDuration: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
            jsonSchemaExamples: [6],
          }),
        ),
      }),
    ).annotate({
      description:
        'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
    }),
  ),
}).annotate({ identifier: 'QuoteBillingItemCouponObject' })

export type QuoteBillingItemCouponObject = Schema.Schema.Type<
  typeof QuoteBillingItemCouponObjectSchema
>

export const QuoteBillingItemWalletCreditObjectSchema = Schema.Struct({
  localId: Schema.String.annotate({
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    jsonSchemaExamples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
  }),
  type: Schema.Literal('wallet_credit').annotate({
    description: 'The kind of billing item.',
    jsonSchemaExamples: ['wallet_credit'],
  }),
  payload: Schema.Struct({
    paidCredits: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The number of credits the customer pays for.',
        jsonSchemaExamples: ['100.0'],
      }),
    ),
    grantedCredits: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The number of credits granted for free.',
        jsonSchemaExamples: ['20.0'],
      }),
    ),
    rateAmount: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The value of one credit, in the currency of the wallet.',
        jsonSchemaExamples: ['1.0'],
      }),
    ),
    currency: Schema.optionalKey(
      CurrencyOrNullSchema.annotate({ description: 'The currency of the wallet.' }),
    ),
    expirationAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time in UTC (ISO 8601) when the credits expire.',
        jsonSchemaExamples: ['2027-01-01T00:00:00Z'],
      }),
    ),
    appliesTo: Schema.optionalKey(
      Schema.NullOr(
        Schema.Struct({
          feeTypes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Literals([
                  'charge',
                  'add_on',
                  'subscription',
                  'credit',
                  'commitment',
                  'fixed_charge',
                  'product',
                ]),
              ),
            ).annotate({
              description: 'The fee types the credits can be spent on.',
              jsonSchemaExamples: [['charge']],
            }),
          ),
          billableMetricCodes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'The codes of the billable metrics the credits can be spent on.',
              jsonSchemaExamples: [['api_calls']],
            }),
          ),
        }),
      ).annotate({ description: 'The limitations restricting what the credits can be spent on.' }),
    ),
    recurringTransactionRules: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            trigger: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['interval', 'threshold'])).annotate({
                description: 'What triggers the top-up.',
                jsonSchemaExamples: ['interval'],
              }),
            ),
            interval: Schema.optionalKey(
              Schema.NullOr(
                Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
              ).annotate({
                description: 'How often the wallet is topped up. Only for an `interval` trigger.',
                jsonSchemaExamples: ['monthly'],
              }),
            ),
            thresholdCredits: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
                jsonSchemaExamples: ['10.0'],
              }),
            ),
            method: Schema.optionalKey(
              Schema.NullOr(Schema.Literals(['fixed', 'target'])).annotate({
                description:
                  'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
                jsonSchemaExamples: ['fixed'],
              }),
            ),
            targetOngoingBalance: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The balance the top-up brings the wallet up to. Only for a `target` method.',
                jsonSchemaExamples: ['100.0'],
              }),
            ),
            grantsTargetTopUp: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'Whether the granted credits count towards the target balance.',
                jsonSchemaExamples: [false],
              }),
            ),
            paidCredits: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The number of credits the customer pays for on every top-up.',
                jsonSchemaExamples: ['100.0'],
              }),
            ),
            grantedCredits: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The number of credits granted for free on every top-up.',
                jsonSchemaExamples: ['20.0'],
              }),
            ),
            startedAt: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description: 'The date and time in UTC (ISO 8601) when the rule starts applying.',
                jsonSchemaExamples: ['2026-01-01T00:00:00Z'],
              }),
            ),
            expirationAt: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description: 'The date and time in UTC (ISO 8601) when the rule stops applying.',
                jsonSchemaExamples: ['2027-01-01T00:00:00Z'],
              }),
            ),
            transactionName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The name given to the wallet transactions created by the rule.',
                jsonSchemaExamples: ['Monthly top-up'],
              }),
            ),
            invoiceRequiresSuccessfulPayment: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether the credits are granted only once the top-up invoice is paid.',
                jsonSchemaExamples: [false],
              }),
            ),
          }),
        ),
      ).annotate({
        description:
          'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
      }),
    ),
  }).annotate({
    description:
      'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
  }),
}).annotate({ identifier: 'QuoteBillingItemWalletCreditObject' })

export type QuoteBillingItemWalletCreditObject = Schema.Schema.Type<
  typeof QuoteBillingItemWalletCreditObjectSchema
>

export const QuoteBillingItemsSchema = Schema.NullOr(
  Schema.Struct({
    addOns: Schema.optionalKey(
      Schema.Array(QuoteBillingItemAddOnObjectSchema).annotate({
        description:
          'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
      }),
    ),
    plans: Schema.optionalKey(
      Schema.Array(QuoteBillingItemPlanObjectSchema).annotate({
        description:
          'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
      }),
    ),
    coupons: Schema.optionalKey(
      Schema.Array(QuoteBillingItemCouponObjectSchema).annotate({
        description: 'The coupons applied to the customer when the quote is executed.',
      }),
    ),
    walletCredits: Schema.optionalKey(
      Schema.Array(QuoteBillingItemWalletCreditObjectSchema).annotate({
        description:
          'The prepaid credit wallets created for the customer when the quote is executed.',
      }),
    ),
  }),
)
  .annotate({
    description:
      "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
  })
  .annotate({ identifier: 'QuoteBillingItems' })

export type QuoteBillingItems = Schema.Schema.Type<typeof QuoteBillingItemsSchema>

export const OrderObjectExtendedSchema = (() => {
  const M0 = OrderObjectSchema
  const M1 = Schema.Struct({
    billing_snapshot: QuoteBillingItemsSchema.annotate({
      description:
        'The billing items of the quote version the order comes from, as they stood when it was approved. This is what the execution applies. It is omitted from the webhook payloads, being a heavy blob.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OrderObjectExtended' })

export type OrderObjectExtended = Schema.Schema.Type<typeof OrderObjectExtendedSchema>

export const OrdersPaginatedSchema = Schema.Struct({
  orders: Schema.Array(OrderObjectExtendedSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'OrdersPaginated' })

export type OrdersPaginated = Schema.Schema.Type<typeof OrdersPaginatedSchema>

export const OrderSchema = Schema.Struct({ order: OrderObjectExtendedSchema }).annotate({
  identifier: 'Order',
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OrderExecuteInputSchema = Schema.Struct({
  order: Schema.optionalKey(
    Schema.Struct({
      execution_mode: Schema.optionalKey(
        OrderExecutionModeEnumSchema.annotate({
          description:
            'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
  })
  .annotate({ identifier: 'OrderExecuteInput' })

export type OrderExecuteInput = Schema.Schema.Type<typeof OrderExecuteInputSchema>

export const OrganizationBillingConfigurationSchema = Schema.Struct({
  invoice_footer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
      jsonSchemaExamples: ['This is my customer footer'],
    }),
  ),
  invoice_grace_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
      jsonSchemaExamples: [3],
    }),
  ),
  document_locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
      jsonSchemaExamples: ['en'],
    }),
  ),
})
  .annotate({ description: 'The custom billing settings for your organization.' })
  .annotate({ identifier: 'OrganizationBillingConfiguration' })

export type OrganizationBillingConfiguration = Schema.Schema.Type<
  typeof OrganizationBillingConfigurationSchema
>

export const OrganizationObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'The name of your organization.',
    jsonSchemaExamples: ['Name1'],
  }),
  slug: Schema.String.annotate({
    description:
      'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
    jsonSchemaExamples: ['name1'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-05-02T13:04:09Z'],
  }),
  webhook_url: Schema.String.annotate({
    description:
      'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
    jsonSchemaExamples: ['https://webhook.brex.com'],
  }),
  webhook_urls: Schema.Array(Schema.String).annotate({
    description:
      'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
    jsonSchemaExamples: [['https://webhook.brex.com', 'https://webhook2.brex.com']],
  }),
  country: CountryOrNullSchema.annotate({
    description: 'The country of your organization.',
    jsonSchemaExamples: ['US'],
  }),
  default_currency: CurrencySchema.annotate({
    description: 'The default currency of an organization.',
    jsonSchemaExamples: ['USD'],
  }),
  address_line1: Schema.NullOr(Schema.String).annotate({
    description: "The first line of your organization's billing address.",
    jsonSchemaExamples: ['100 Brex Street'],
  }),
  address_line2: Schema.NullOr(Schema.String).annotate({
    description: "The second line of your organization's billing address.",
    jsonSchemaExamples: [null],
  }),
  state: Schema.NullOr(Schema.String).annotate({
    description: "The state of your organization's billing address.",
    jsonSchemaExamples: ['NYC'],
  }),
  zipcode: Schema.NullOr(Schema.String).annotate({
    description: "The zipcode of your organization's billing address.",
    jsonSchemaExamples: ['10000'],
  }),
  email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'The email address of your organization used to bill your customers.',
    jsonSchemaExamples: ['brex@brex.com'],
  }),
  city: Schema.NullOr(Schema.String).annotate({
    description: "The city of your organization's billing address.",
    jsonSchemaExamples: ['New York'],
  }),
  legal_name: Schema.NullOr(Schema.String).annotate({
    description: 'The legal name of your organization.',
    jsonSchemaExamples: [null],
  }),
  legal_number: Schema.NullOr(Schema.String).annotate({
    description: 'The legal number of your organization.',
    jsonSchemaExamples: [null],
  }),
  document_numbering: Schema.Literals(['per_customer', 'per_organization']).annotate({
    description:
      "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
    jsonSchemaExamples: ['per_customer'],
  }),
  document_number_prefix: Schema.String.annotate({
    description:
      'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
    jsonSchemaExamples: ['ORG-1234'],
  }),
  payment_term: Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
    description:
      "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
  }),
  net_payment_term: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
    jsonSchemaExamples: [30],
    jsonSchemaDeprecated: true,
  }),
  tax_identification_number: Schema.NullOr(Schema.String).annotate({
    description: 'The tax identification number of your organization.',
    jsonSchemaExamples: ['US123456789'],
  }),
  timezone: TimezoneSchema.annotate({
    description:
      "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone.",
    jsonSchemaExamples: ['America/New_York'],
  }),
  email_settings: Schema.Array(
    Schema.Literals(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
  ).annotate({
    description:
      'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
    jsonSchemaExamples: [['invoice.finalized', 'credit_note.created']],
  }),
  customer_portal_locked_fields: Schema.Array(
    Schema.Literals([
      'customer_type',
      'document_locale',
      'email',
      'firstname',
      'lastname',
      'legal_name',
      'name',
      'tax_identification_number',
      'address_line1',
      'address_line2',
      'city',
      'country',
      'state',
      'zipcode',
      'shipping_address',
    ]),
  ).annotate({
    description:
      'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
    jsonSchemaExamples: [['country', 'zipcode', 'tax_identification_number']],
  }),
  billing_configuration: OrganizationBillingConfigurationSchema,
  taxes: Schema.Array(TaxObjectSchema).annotate({
    description: 'List of default organization taxes',
  }),
  finalize_zero_amount_invoice: Schema.Boolean.annotate({
    description:
      'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
    jsonSchemaExamples: [false],
  }),
  document_url_expiration_days: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(30),
    Schema.isLessThanOrEqualTo(120),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
    .annotate({
      description:
        'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
      jsonSchemaExamples: [30],
    }),
  events_store: Schema.Literals(['clickhouse', 'postgres']).annotate({
    description:
      'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
    jsonSchemaExamples: ['clickhouse'],
  }),
}).annotate({ identifier: 'OrganizationObject' })

export type OrganizationObject = Schema.Schema.Type<typeof OrganizationObjectSchema>

export const OrganizationSchema = Schema.Struct({
  organization: OrganizationObjectSchema,
}).annotate({ identifier: 'Organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const OrganizationUpdateInputSchema = Schema.Struct({
  organization: Schema.Struct({
    webhook_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
        jsonSchemaExamples: ['https://webhook.brex.com'],
      }),
    ),
    country: Schema.optionalKey(
      CountryOrNullSchema.annotate({
        description: 'The country of your organization.',
        jsonSchemaExamples: ['US'],
      }),
    ),
    default_currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description: 'The default currency of an organization.',
        jsonSchemaExamples: ['USD'],
      }),
    ),
    address_line1: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The first line of your organization's billing address.",
        jsonSchemaExamples: ['100 Brex Street'],
      }),
    ),
    address_line2: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The second line of your organization's billing address.",
        jsonSchemaExamples: [null],
      }),
    ),
    state: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The state of your organization's billing address.",
        jsonSchemaExamples: ['NYC'],
      }),
    ),
    zipcode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The zipcode of your organization's billing address.",
        jsonSchemaExamples: ['10000'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).annotate({
        description: 'The email address of your organization used to bill your customers.',
        jsonSchemaExamples: ['brex@brex.com'],
      }),
    ),
    city: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The city of your organization's billing address.",
        jsonSchemaExamples: ['New York'],
      }),
    ),
    legal_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal name of your organization.',
        jsonSchemaExamples: [null],
      }),
    ),
    legal_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The legal number of your organization.',
        jsonSchemaExamples: [null],
      }),
    ),
    document_numbering: Schema.optionalKey(
      Schema.Literals(['per_customer', 'per_organization']).annotate({
        description:
          "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
        jsonSchemaExamples: ['per_customer'],
      }),
    ),
    document_number_prefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
        jsonSchemaExamples: ['ORG-1234'],
      }),
    ),
    net_payment_term: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(365),
      ).annotate({
        description:
          "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
        jsonSchemaExamples: [30],
        jsonSchemaDeprecated: true,
      }),
    ),
    tax_identification_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The tax identification number of your organization.',
        jsonSchemaExamples: ['US123456789'],
      }),
    ),
    timezone: Schema.optionalKey(
      TimezoneSchema.annotate({
        description:
          "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone. This is a premium feature, the value is ignored without a premium license.",
        jsonSchemaExamples: ['America/New_York'],
      }),
    ),
    email_settings: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
      ).annotate({
        description:
          'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
        jsonSchemaExamples: [['invoice.finalized', 'credit_note.created']],
      }),
    ),
    customer_portal_locked_fields: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'customer_type',
          'document_locale',
          'email',
          'firstname',
          'lastname',
          'legal_name',
          'name',
          'tax_identification_number',
          'address_line1',
          'address_line2',
          'city',
          'country',
          'state',
          'zipcode',
          'shipping_address',
        ]),
      ).annotate({
        description:
          'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
        jsonSchemaExamples: [['country', 'zipcode', 'tax_identification_number']],
      }),
    ),
    billing_configuration: Schema.optionalKey(OrganizationBillingConfigurationSchema),
    finalize_zero_amount_invoice: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
        jsonSchemaExamples: [false],
      }),
    ),
    document_url_expiration_days: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(30),
      Schema.isLessThanOrEqualTo(120),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
      .annotate({
        description:
          'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
        jsonSchemaExamples: [30],
      }),
    slug: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
        jsonSchemaExamples: ['name1'],
      }),
    ),
  }),
}).annotate({ identifier: 'OrganizationUpdateInput' })

export type OrganizationUpdateInput = Schema.Schema.Type<typeof OrganizationUpdateInputSchema>

export const PaymentReceiptObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the payment receipt, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  number: Schema.String.annotate({
    description: 'The unique number assigned to the payment receipt.',
    jsonSchemaExamples: ['LAG-1234-001-002'],
  }),
  file_url: Schema.NullOr(Schema.String).annotate({
    description:
      'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
    jsonSchemaExamples: ['https://getlago.com/payment_receipt/file'],
  }),
  xml_url: Schema.NullOr(Schema.String).annotate({
    description:
      'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
    jsonSchemaExamples: ['https://getlago.com/payment_receipt/xml'],
  }),
  payment: PaymentObjectSchema,
}).annotate({ identifier: 'PaymentReceiptObject' })

export type PaymentReceiptObject = Schema.Schema.Type<typeof PaymentReceiptObjectSchema>

export const PaymentReceiptsPaginatedSchema = Schema.Struct({
  payment_receipts: Schema.Array(PaymentReceiptObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'PaymentReceiptsPaginated' })

export type PaymentReceiptsPaginated = Schema.Schema.Type<typeof PaymentReceiptsPaginatedSchema>

export const PaymentReceiptSchema = Schema.Struct({
  payment_receipt: PaymentReceiptObjectSchema,
}).annotate({ identifier: 'PaymentReceipt' })

export type PaymentReceipt = Schema.Schema.Type<typeof PaymentReceiptSchema>

export const PaymentRequestCreateInputSchema = Schema.Struct({
  payment_request: Schema.Struct({
    external_customer_id: Schema.String.annotate({
      description: 'The customer external unique identifier (provided by your own application).',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    email: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({
        description:
          "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
        jsonSchemaExamples: ['dinesh@piedpiper.example'],
      }),
    ),
    lago_invoice_ids: Schema.Array(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ).annotate({
      description:
        "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
    }),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description: 'Optional payment method to use for processing the payment request.',
      }),
    ),
  }),
}).annotate({ identifier: 'PaymentRequestCreateInput' })

export type PaymentRequestCreateInput = Schema.Schema.Type<typeof PaymentRequestCreateInputSchema>

export const PaymentRequestSchema = Schema.Struct({
  payment_request: PaymentRequestObjectSchema,
}).annotate({ identifier: 'PaymentRequest' })

export type PaymentRequest = Schema.Schema.Type<typeof PaymentRequestSchema>

export const PaymentCreateInputSchema = Schema.Struct({
  payment: Schema.Struct({
    invoice_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the invoice the payment is recorded on, created by Lago.',
      jsonSchemaExamples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'],
    }),
    amount_cents: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The payment amount in cents. It must be greater than zero.',
      jsonSchemaExamples: [100],
    }),
    reference: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description: 'Reference for the payment, such as the bank transfer or cheque number.',
      jsonSchemaExamples: ['ref1'],
    }),
    paid_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description:
          "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
        jsonSchemaExamples: ['2025-02-20'],
      }),
    ),
  }),
}).annotate({ identifier: 'PaymentCreateInput' })

export type PaymentCreateInput = Schema.Schema.Type<typeof PaymentCreateInputSchema>

export const PaymentSchema = Schema.Struct({ payment: PaymentObjectSchema }).annotate({
  identifier: 'Payment',
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const MinimumCommitmentObjectSchema = Schema.NullOr(
  Schema.Struct({
    lago_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier of the minimum commitment, created by Lago.',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    plan_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The unique code representing the plan to be attached to the customer.',
        jsonSchemaExamples: ['premium'],
      }),
    ),
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of the minimum commitment in cents.',
      jsonSchemaExamples: [100000],
    }),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        jsonSchemaExamples: ['Minimum Commitment (C1)'],
      }),
    ),
    interval: Schema.optionalKey(
      Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
        jsonSchemaExamples: ['monthly'],
      }),
    ),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
      jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
    }),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
        jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
      }),
    ),
    taxes: Schema.optionalKey(
      Schema.Array(TaxObjectSchema).annotate({
        description: 'All taxes applied to the minimum commitment.',
      }),
    ),
  }),
).annotate({ identifier: 'MinimumCommitmentObject' })

export type MinimumCommitmentObject = Schema.Schema.Type<typeof MinimumCommitmentObjectSchema>

export const ChargePropertiesSchema = Schema.Struct({
  grouped_by: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
      jsonSchemaExamples: [['agent_name']],
      jsonSchemaDeprecated: true,
    }),
  ),
  pricing_group_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of event properties that are used to group the events on the invoice.',
      jsonSchemaExamples: [['agent_name']],
    }),
  ),
  graduated_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['10'],
        }),
        per_unit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['0.5'],
        }),
      }),
    ).annotate({
      description:
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    }),
  ),
  graduated_percentage_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          jsonSchemaExamples: [10],
        }),
        rate: Schema.String.annotate({
          description:
            'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['1'],
        }),
        flat_amount: Schema.String.annotate({
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['10'],
        }),
      }),
    ).annotate({
      description:
        'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      jsonSchemaExamples: ['30'],
    }),
  ),
  free_units: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
      jsonSchemaExamples: [100],
    }),
  ),
  package_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
      jsonSchemaExamples: [1000],
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  fixed_amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      jsonSchemaExamples: ['0.5'],
    }),
  ),
  free_units_per_events: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      jsonSchemaExamples: [5],
    }),
  ),
  free_units_per_total_aggregation: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
      description:
        'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      jsonSchemaExamples: ['500'],
    }),
  ),
  per_transaction_max_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
      jsonSchemaExamples: ['3.75'],
    }),
  ),
  per_transaction_min_amount: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
      jsonSchemaExamples: ['1.75'],
    }),
  ),
  volume_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['10'],
        }),
        per_unit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['0.5'],
        }),
      }),
    ).annotate({
      description:
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
    }),
  ),
}).annotate({ identifier: 'ChargeProperties' })

export type ChargeProperties = Schema.Schema.Type<typeof ChargePropertiesSchema>

export const ChargeObjectPropertiesSchema = (() => {
  const M0 = ChargePropertiesSchema
  const M1 = Schema.Struct({
    presentation_group_keys: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The event property to group by.',
              jsonSchemaExamples: ['region'],
            }),
          ),
          options: Schema.optionalKey(
            Schema.Struct({
              display_in_invoice: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
              ),
            }),
          ),
        }),
      ).annotate({
        description:
          'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
        jsonSchemaExamples: [[{ value: 'region', options: { display_in_invoice: true } }]],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ChargeObjectProperties' })

export type ChargeObjectProperties = Schema.Schema.Type<typeof ChargeObjectPropertiesSchema>

export const ChargeFilterObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the charge filter, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  charge_code: Schema.String.annotate({
    description: 'Unique code identifying the charge this filter belongs to.',
    jsonSchemaExamples: ['api_requests_charge'],
  }),
  invoice_display_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
    jsonSchemaExamples: ['AWS'],
  }),
  properties: ChargePropertiesSchema.annotate({
    description: 'List of all thresholds utilized for calculating the charge.',
  }),
  values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'List of possible filter values. The key and values must match one of the billable metric filters.',
    jsonSchemaExamples: [{ region: ['us-east-1'] }],
  }),
})
  .annotate({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })
  .annotate({ identifier: 'ChargeFilterObject' })

export type ChargeFilterObject = Schema.Schema.Type<typeof ChargeFilterObjectSchema>

export const ChargeObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of charge, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_billable_metric_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the billable metric created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique code identifying the charge within the plan.',
      jsonSchemaExamples: ['api_requests_charge'],
    }),
  ),
  billable_metric_code: Schema.String.annotate({
    description: 'Unique code identifying a billable metric.',
    jsonSchemaExamples: ['requests'],
  }),
  invoice_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      jsonSchemaExamples: ['Setup'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2022-09-14T16:35:31Z'],
  }),
  charge_model: ChargeModelEnumSchema,
  pay_in_advance: Schema.Boolean.annotate({
    description:
      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
    jsonSchemaExamples: [true],
  }),
  invoiceable: Schema.Boolean.annotate({
    description:
      'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
    jsonSchemaExamples: [true],
  }),
  regroup_paid_fees: Schema.NullOr(Schema.Literal('invoice')).annotate({
    description:
      'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
    jsonSchemaExamples: ['invoice'],
  }),
  prorated: Schema.Boolean.annotate({
    description:
      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
    jsonSchemaExamples: [false],
  }),
  min_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
    jsonSchemaExamples: [1200],
  }),
  properties: ChargeObjectPropertiesSchema.annotate({
    description: 'List of all thresholds utilized for calculating the charge.',
  }),
  filters: Schema.Array(ChargeFilterObjectSchema).annotate({
    description:
      'List of filters used to apply differentiated pricing based on additional event properties.',
  }),
  taxes: Schema.optionalKey(
    Schema.Array(TaxObjectSchema).annotate({ description: 'All taxes applied to the charge.' }),
  ),
  applied_pricing_unit: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        code: Schema.String.annotate({
          description: 'The code of the pricing unit.',
          jsonSchemaExamples: ['unit_code'],
        }),
        conversion_rate: Schema.String.annotate({
          description: "The conversion rate from pricing units to the plan's currency.",
          jsonSchemaExamples: ['0.5'],
        }),
      }),
    ).annotate({ description: 'The pricing unit applied to the charge.' }),
  ),
  accepts_target_wallet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
      jsonSchemaExamples: [false],
    }),
  ),
  lago_parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier of the parent charge (if this is an override).',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
}).annotate({ identifier: 'ChargeObject' })

export type ChargeObject = Schema.Schema.Type<typeof ChargeObjectSchema>

export const FixedChargePropertiesSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      jsonSchemaExamples: ['30'],
    }),
  ),
  graduated_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['10'],
        }),
        per_unit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['0.5'],
        }),
      }),
    ).annotate({
      description:
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    }),
  ),
  volume_ranges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        from_value: Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
          jsonSchemaExamples: [0],
        }),
        to_value: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description:
            'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
          jsonSchemaExamples: [10],
        }),
        flat_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['10'],
        }),
        per_unit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
          description:
            'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
          jsonSchemaExamples: ['0.5'],
        }),
      }),
    ).annotate({
      description:
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
    }),
  ),
}).annotate({ identifier: 'FixedChargeProperties' })

export type FixedChargeProperties = Schema.Schema.Type<typeof FixedChargePropertiesSchema>

export const FixedChargeObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the fixed charge, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_add_on_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the add-on associated with this fixed charge.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  invoice_display_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    jsonSchemaExamples: ['Setup fee'],
  }),
  add_on_code: Schema.String.annotate({
    description: 'Unique code used to identify the add-on.',
    jsonSchemaExamples: ['setup_fee'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    jsonSchemaExamples: ['2023-06-27T19:43:42Z'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code for the fixed charge.',
    jsonSchemaExamples: ['setup_fee'],
  }),
  charge_model: Schema.Literals(['standard', 'graduated', 'volume']).annotate({
    description:
      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
    jsonSchemaExamples: ['standard'],
  }),
  pay_in_advance: Schema.Boolean.annotate({
    description:
      'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
    jsonSchemaExamples: [false],
  }),
  prorated: Schema.Boolean.annotate({
    description:
      'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
    jsonSchemaExamples: [false],
  }),
  properties: FixedChargePropertiesSchema.annotate({
    description: 'List of all thresholds utilized for calculating the fixed charge.',
  }),
  units: Schema.String.annotate({
    description:
      'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
    jsonSchemaExamples: ['1.0'],
  }),
  lago_parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Unique identifier of the parent fixed charge (for plan versions).',
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(TaxObjectSchema).annotate({
      description: 'List of taxes applied to the fixed charge.',
    }),
  ),
}).annotate({ identifier: 'FixedChargeObject' })

export type FixedChargeObject = Schema.Schema.Type<typeof FixedChargeObjectSchema>

export const ApplicableUsageThresholdSchema = Schema.Struct({
  threshold_display_name: Schema.NullOr(Schema.String).annotate({
    description: 'The display name of the usage threshold.',
    jsonSchemaExamples: ['Threshold 1'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
    jsonSchemaExamples: [10000],
  }),
  recurring: Schema.Boolean.annotate({
    description:
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    jsonSchemaExamples: [true],
  }),
}).annotate({ identifier: 'ApplicableUsageThreshold' })

export type ApplicableUsageThreshold = Schema.Schema.Type<typeof ApplicableUsageThresholdSchema>

export const PlanEntitlementPrivilegeObjectSchema = (() => {
  const M0 = FeaturePrivilegeObjectSchema
  const M1 = Schema.Struct({
    value: Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Value for integer type privileges',
      }),
      Schema.Boolean.annotate({ description: 'Value for boolean type privileges' }),
      Schema.String.annotate({ description: 'Value for string or select type privileges' }),
    ]).annotate({
      description:
        "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
      jsonSchemaExamples: [10],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'PlanEntitlementPrivilegeObject' })

export type PlanEntitlementPrivilegeObject = Schema.Schema.Type<
  typeof PlanEntitlementPrivilegeObjectSchema
>

export const PlanEntitlementObjectSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Unique code used to identify the feature. Max 255 characters.',
    jsonSchemaExamples: ['seats'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the feature. Max 255 characters.',
    jsonSchemaExamples: ['Number of seats'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the feature. Max 600 characters.',
    jsonSchemaExamples: ['Number of users of the account'],
  }),
  privileges: Schema.Array(PlanEntitlementPrivilegeObjectSchema).annotate({
    description:
      'Privileges associated with this feature. Each privilege must have a value assigned.',
    jsonSchemaExamples: [
      [
        { code: 'max', name: 'Maximum', value_type: 'integer', config: {}, value: 10 },
        { code: 'max_admins', name: 'Max Admins', value_type: 'integer', config: {}, value: 5 },
        { code: 'root', name: 'Allow root user', value_type: 'boolean', config: {}, value: true },
        {
          code: 'provider',
          name: 'SSO Provider',
          value_type: 'select',
          value: 'google',
          config: { select_options: ['google', 'okta'] },
        },
      ],
    ],
  }),
}).annotate({ identifier: 'PlanEntitlementObject' })

export type PlanEntitlementObject = Schema.Schema.Type<typeof PlanEntitlementObjectSchema>

export const PlanEntitlementSchema = Schema.Struct({
  entitlement: PlanEntitlementObjectSchema,
}).annotate({ identifier: 'PlanEntitlement' })

export type PlanEntitlement = Schema.Schema.Type<typeof PlanEntitlementSchema>

export const PlanObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the plan created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the plan.',
    jsonSchemaExamples: ['Startup'],
  }),
  invoice_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      jsonSchemaExamples: ['Startup plan'],
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
    jsonSchemaExamples: ['2023-06-27T19:43:42Z'],
  }),
  code: Schema.String.annotate({
    description:
      'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    jsonSchemaExamples: ['startup'],
  }),
  interval: Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
    description:
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
    jsonSchemaExamples: ['monthly'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description on the plan.',
      jsonSchemaExamples: ['Plan for early stage startups.'],
    }),
  ),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    jsonSchemaExamples: [10000],
  }),
  amount_currency: CurrencySchema.annotate({
    description:
      "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    jsonSchemaExamples: ['USD'],
  }),
  trial_period: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'The duration in days during which the base cost of the plan is offered for free.',
      jsonSchemaExamples: [5],
    }),
  ),
  pay_in_advance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      jsonSchemaExamples: [true],
    }),
  ),
  bill_charges_monthly: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      jsonSchemaExamples: [null],
    }),
  ),
  bill_fixed_charges_monthly: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      jsonSchemaExamples: [null],
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description:
        'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
      jsonSchemaExamples: [null],
    }),
  ),
  pending_deletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
      jsonSchemaExamples: [false],
    }),
  ),
  minimum_commitment: Schema.optionalKey(MinimumCommitmentObjectSchema),
  charges: Schema.optionalKey(
    Schema.Array(ChargeObjectSchema).annotate({
      description: 'Additional usage-based charges for this plan.',
      jsonSchemaExamples: [
        [
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
            lago_billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
            billable_metric_code: 'requests',
            created_at: '2023-06-27T19:43:42Z',
            charge_model: 'package',
            invoiceable: true,
            invoice_display_name: 'Setup',
            pay_in_advance: false,
            regroup_paid_fees: null,
            prorated: false,
            min_amount_cents: 3000,
            properties: { amount: '30', free_units: 100, package_size: 1000 },
            filters: [],
          },
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
            lago_billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
            billable_metric_code: 'cpu',
            created_at: '2023-06-27T19:43:42Z',
            charge_model: 'graduated',
            invoiceable: true,
            invoice_display_name: 'Setup',
            pay_in_advance: false,
            regroup_paid_fees: null,
            prorated: false,
            min_amount_cents: 0,
            properties: {
              graduated_ranges: [
                { from_value: 0, to_value: 10, flat_amount: '10', per_unit_amount: '0.5' },
                { from_value: 11, to_value: null, flat_amount: '0', per_unit_amount: '0.4' },
              ],
            },
            filters: [],
          },
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
            lago_billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
            billable_metric_code: 'seats',
            created_at: '2023-06-27T19:43:42Z',
            charge_model: 'standard',
            invoiceable: true,
            invoice_display_name: 'Setup',
            pay_in_advance: true,
            regroup_paid_fees: null,
            prorated: false,
            min_amount_cents: 0,
            properties: {},
            filters: [
              {
                lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
                charge_code: 'seats_standard',
                invoice_display_name: 'Europe',
                properties: { amount: '10' },
                values: { region: ['Europe'] },
              },
              {
                lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a96',
                charge_code: 'seats_standard',
                invoice_display_name: 'USA',
                properties: { amount: '5' },
                values: { region: ['USA'] },
              },
              {
                lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a97',
                charge_code: 'seats_standard',
                invoice_display_name: 'Africa',
                properties: { amount: '8' },
                values: { region: ['Africa'] },
              },
            ],
          },
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
            lago_billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
            billable_metric_code: 'storage',
            created_at: '2023-06-27T19:43:42Z',
            charge_model: 'volume',
            invoiceable: true,
            invoice_display_name: 'Setup',
            pay_in_advance: false,
            regroup_paid_fees: null,
            prorated: false,
            min_amount_cents: 0,
            properties: {
              volume_ranges: [
                { from_value: 0, to_value: 100, flat_amount: '0', per_unit_amount: '0' },
                { from_value: 101, to_value: null, flat_amount: '0', per_unit_amount: '0.5' },
              ],
            },
            filters: [],
          },
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
            lago_billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
            billable_metric_code: 'payments',
            created_at: '2023-06-27T19:43:42Z',
            charge_model: 'percentage',
            invoiceable: false,
            invoice_display_name: 'Setup',
            pay_in_advance: true,
            regroup_paid_fees: 'invoice',
            prorated: false,
            min_amount_cents: 0,
            properties: {
              rate: '1',
              fixed_amount: '0.5',
              free_units_per_events: 5,
              free_units_per_total_aggregation: '500',
            },
            filters: [],
          },
        ],
      ],
    }),
  ),
  fixed_charges: Schema.optionalKey(
    Schema.Array(FixedChargeObjectSchema).annotate({
      description:
        'List of fixed charges for this plan. Only returned when creating, retrieving, updating or deleting a plan. It is not returned when listing plans, in the plan webhooks, or on the plan nested in a subscription.',
      jsonSchemaExamples: [
        [
          {
            lago_id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            lago_add_on_id: '2b802b80-2b80-2b80-2b80-2b802b802b80',
            code: 'setup_fee',
            invoice_display_name: 'Setup Fee',
            add_on_code: 'setup',
            created_at: '2026-01-15T10:30:00Z',
            charge_model: 'standard',
            pay_in_advance: true,
            prorated: false,
            properties: { amount: '500' },
            units: '1.0',
            lago_parent_id: null,
            taxes: [
              {
                lago_id: '3c703c70-3c70-3c70-3c70-3c703c703c70',
                name: 'VAT',
                code: 'vat_20',
                rate: 20,
                description: 'Standard VAT rate',
                applied_to_organization: true,
                created_at: '2026-01-01T00:00:00Z',
              },
            ],
          },
          {
            lago_id: '4d604d60-4d60-4d60-4d60-4d604d604d60',
            lago_add_on_id: '5e505e50-5e50-5e50-5e50-5e505e505e50',
            code: 'support_tier',
            invoice_display_name: 'Support Tier',
            add_on_code: 'premium_support',
            created_at: '2026-01-15T10:30:00Z',
            charge_model: 'graduated',
            pay_in_advance: false,
            prorated: true,
            properties: {
              graduated_ranges: [
                { from_value: 0, to_value: 10, per_unit_amount: '5', flat_amount: '200' },
                { from_value: 11, to_value: null, per_unit_amount: '1', flat_amount: '300' },
              ],
            },
            units: '1.0',
            lago_parent_id: null,
            taxes: [],
          },
          {
            lago_id: '6f406f40-6f40-6f40-6f40-6f406f406f40',
            lago_add_on_id: '7a307a30-7a30-7a30-7a30-7a307a307a30',
            code: 'storage',
            invoice_display_name: 'Storage Allocation',
            add_on_code: 'cloud_storage',
            created_at: '2026-01-15T10:30:00Z',
            charge_model: 'volume',
            pay_in_advance: false,
            prorated: false,
            properties: {
              volume_ranges: [
                { from_value: 0, to_value: 100, per_unit_amount: '2', flat_amount: '1' },
                { from_value: 101, to_value: null, per_unit_amount: '1', flat_amount: '0' },
              ],
            },
            units: '50.0',
            lago_parent_id: null,
            taxes: [],
          },
        ],
      ],
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(TaxObjectSchema).annotate({ description: 'All taxes applied to the plan.' }),
  ),
  usage_thresholds: Schema.optionalKey(
    Schema.Array(UsageThresholdObjectSchema).annotate({
      description: 'List of usage thresholds applied to the plan.',
    }),
  ),
  applicable_usage_thresholds: Schema.optionalKey(
    Schema.Array(ApplicableUsageThresholdSchema).annotate({
      description:
        'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(PlanEntitlementSchema).annotate({
      description:
        'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
    }),
  ),
  metadata: Schema.optionalKey(MetadataObjectSchema),
}).annotate({ identifier: 'PlanObject' })

export type PlanObject = Schema.Schema.Type<typeof PlanObjectSchema>

export const PlansPaginatedSchema = Schema.Struct({
  plans: Schema.Array(PlanObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'PlansPaginated' })

export type PlansPaginated = Schema.Schema.Type<typeof PlansPaginatedSchema>

export const MinimumCommitmentInputSchema = Schema.NullOr(
  Schema.Struct({
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of the minimum commitment in cents.',
      jsonSchemaExamples: [100000],
    }),
    invoice_display_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        jsonSchemaExamples: ['Minimum Commitment (C1)'],
      }),
    ),
    tax_codes: Schema.optionalKey(TaxCodesSchema),
  }),
)
  .annotate({ description: 'Minimum commitment for this plan.' })
  .annotate({ identifier: 'MinimumCommitmentInput' })

export type MinimumCommitmentInput = Schema.Schema.Type<typeof MinimumCommitmentInputSchema>

export const ChargeFilterInputSchema = Schema.Struct({
  invoice_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
      jsonSchemaExamples: ['AWS'],
    }),
  ),
  properties: Schema.optionalKey(
    ChargePropertiesSchema.annotate({
      description: 'List of all thresholds utilized for calculating the charge.',
    }),
  ),
  values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'List of possible filter values. The key and values must match one of the billable metric filters.',
    jsonSchemaExamples: [{ region: ['us-east-1'] }],
  }),
})
  .annotate({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })
  .annotate({ identifier: 'ChargeFilterInput' })

export type ChargeFilterInput = Schema.Schema.Type<typeof ChargeFilterInputSchema>

export const UsageThresholdInputSchema = Schema.Struct({
  threshold_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The display name of the usage threshold.',
      jsonSchemaExamples: ['Threshold 1'],
    }),
  ),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
    jsonSchemaExamples: [10000],
  }),
  recurring: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    jsonSchemaExamples: [true],
  }),
}).annotate({ identifier: 'UsageThresholdInput' })

export type UsageThresholdInput = Schema.Schema.Type<typeof UsageThresholdInputSchema>

export const PlanCreateInputSchema = Schema.Struct({
  plan: Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the plan.',
      jsonSchemaExamples: ['Startup'],
    }),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        jsonSchemaExamples: ['Startup plan'],
      }),
    ),
    code: Schema.String.annotate({
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      jsonSchemaExamples: ['startup'],
    }),
    interval: Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
      description:
        'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
      jsonSchemaExamples: ['monthly'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description on the plan.',
        jsonSchemaExamples: ['Plan for early stage startups.'],
      }),
    ),
    amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      jsonSchemaExamples: [10000],
    }),
    amount_currency: CurrencySchema.annotate({
      description:
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      jsonSchemaExamples: ['USD'],
    }),
    trial_period: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        jsonSchemaExamples: [5],
      }),
    ),
    pay_in_advance: Schema.Boolean.annotate({
      description:
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      jsonSchemaExamples: [true],
    }),
    bill_charges_monthly: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        jsonSchemaExamples: [null],
      }),
    ),
    bill_fixed_charges_monthly: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        jsonSchemaExamples: [null],
      }),
    ),
    tax_codes: Schema.optionalKey(TaxCodesSchema),
    minimum_commitment: Schema.optionalKey(MinimumCommitmentInputSchema),
    charges: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          billable_metric_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the billable metric created by Lago.',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
              jsonSchemaExamples: ['api_requests_charge'],
            }),
          ),
          charge_model: ChargeModelEnumSchema,
          pay_in_advance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
              jsonSchemaExamples: [false],
            }),
          ),
          invoiceable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
              jsonSchemaExamples: [true],
            }),
          ),
          regroup_paid_fees: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('invoice')).annotate({
              description:
                'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              jsonSchemaExamples: ['invoice'],
            }),
          ),
          invoice_display_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              jsonSchemaExamples: ['Setup'],
            }),
          ),
          prorated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
              jsonSchemaExamples: [false],
            }),
          ),
          min_amount_cents: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              jsonSchemaExamples: [0],
            }),
          ),
          properties: Schema.optionalKey(
            ChargeObjectPropertiesSchema.annotate({
              description: 'List of all thresholds utilized for calculating the charge.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ChargeFilterInputSchema).annotate({
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: Schema.optionalKey(TaxCodesSchema),
          applied_pricing_unit: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code of the pricing unit.',
                  jsonSchemaExamples: ['credits'],
                }),
              ),
              conversion_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
                  jsonSchemaExamples: ['0.5'],
                }),
              ),
            }).annotate({ description: 'The pricing unit to apply to the charge.' }),
          ),
          accepts_target_wallet: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ).annotate({
        description: 'Additional usage-based charges for this plan.',
        jsonSchemaExamples: [
          [
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
              charge_model: 'package',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              regroup_paid_fees: null,
              prorated: false,
              min_amount_cents: 3000,
              properties: { amount: '30', free_units: 100, package_size: 1000 },
              tax_codes: ['french_standard_vat'],
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
              charge_model: 'graduated',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              prorated: false,
              min_amount_cents: 0,
              properties: {
                graduated_ranges: [
                  { to_value: 10, from_value: 0, flat_amount: '10', per_unit_amount: '0.5' },
                  { to_value: null, from_value: 11, flat_amount: '0', per_unit_amount: '0.4' },
                ],
              },
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
              charge_model: 'standard',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: true,
              prorated: false,
              min_amount_cents: 0,
              properties: {},
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
              charge_model: 'volume',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              prorated: false,
              min_amount_cents: 0,
              properties: {
                volume_ranges: [
                  { from_value: 0, to_value: 100, flat_amount: '0', per_unit_amount: '0' },
                  { from_value: 101, to_value: null, flat_amount: '0', per_unit_amount: '0.5' },
                ],
              },
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
              charge_model: 'percentage',
              invoiceable: false,
              invoice_display_name: 'Setup',
              pay_in_advance: true,
              regroup_paid_fees: 'invoice',
              prorated: false,
              min_amount_cents: 0,
              properties: {
                rate: '1',
                fixed_amount: '0.5',
                free_units_per_events: 5,
                free_units_per_total_aggregation: '500',
              },
            },
          ],
        ],
      }),
    ),
    fixed_charges: Schema.Array(
      Schema.Struct({
        add_on_id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier of the add-on associated with this fixed charge.',
          jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
            jsonSchemaExamples: ['setup_fee'],
          }),
        ),
        invoice_display_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            jsonSchemaExamples: ['Setup fee'],
          }),
        ),
        units: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
          description: 'The number of units for the fixed charge. Defaults to 0 if not provided.',
          jsonSchemaExamples: [1],
        }),
        charge_model: Schema.Literals(['standard', 'graduated', 'volume']).annotate({
          description:
            'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
          jsonSchemaExamples: ['standard'],
        }),
        pay_in_advance: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
          jsonSchemaExamples: [false],
        }),
        prorated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
          jsonSchemaExamples: [false],
        }),
        properties: Schema.optionalKey(
          FixedChargePropertiesSchema.annotate({
            description: 'List of all thresholds utilized for calculating the fixed charge.',
          }),
        ),
        tax_codes: Schema.optionalKey(
          TaxCodesSchema.annotate({ description: 'List of taxes applied to the fixed charge.' }),
        ),
        apply_units_immediately: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
          jsonSchemaExamples: [false],
        }),
      }),
    ).annotate({
      description: 'Additional fixed charges for this plan.',
      jsonSchemaExamples: [
        [
          {
            add_on_id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            code: 'setup_fee',
            invoice_display_name: 'Setup Fee',
            charge_model: 'standard',
            pay_in_advance: true,
            prorated: false,
            properties: { amount: '500' },
            units: 1,
            apply_units_immediately: false,
            tax_codes: ['french_standard_vat'],
          },
          {
            add_on_id: '4d604d60-4d60-4d60-4d60-4d604d604d60',
            invoice_display_name: 'Support Tier',
            charge_model: 'graduated',
            pay_in_advance: false,
            prorated: true,
            properties: {
              graduated_ranges: [
                { from_value: 0, to_value: 10, per_unit_amount: '5', flat_amount: '200' },
                { from_value: 11, to_value: null, per_unit_amount: '1', flat_amount: '300' },
              ],
            },
            units: 2,
          },
          {
            add_on_id: '6f406f40-6f40-6f40-6f40-6f406f406f40',
            charge_model: 'volume',
            properties: {
              volume_ranges: [
                { from_value: 0, to_value: 100, per_unit_amount: '2', flat_amount: '1' },
                { from_value: 101, to_value: null, per_unit_amount: '1', flat_amount: '0' },
              ],
            },
            units: 50,
          },
        ],
      ],
    }),
    usage_thresholds: Schema.optionalKey(
      Schema.Array(UsageThresholdInputSchema).annotate({
        description: 'List of usage thresholds to apply to the plan.',
      }),
    ),
    metadata: Schema.optionalKey(MetadataInputSchema),
  }),
}).annotate({ identifier: 'PlanCreateInput' })

export type PlanCreateInput = Schema.Schema.Type<typeof PlanCreateInputSchema>

export const PlanSchema = Schema.Struct({ plan: PlanObjectSchema }).annotate({ identifier: 'Plan' })

export type Plan = Schema.Schema.Type<typeof PlanSchema>

export const PlanUpdateInputSchema = Schema.Struct({
  plan: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the plan.',
        jsonSchemaExamples: ['Startup'],
      }),
    ),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        jsonSchemaExamples: ['Startup plan'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        jsonSchemaExamples: ['startup'],
      }),
    ),
    interval: Schema.optionalKey(
      Schema.Literals(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']).annotate({
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        jsonSchemaExamples: ['monthly'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description on the plan.',
        jsonSchemaExamples: ['Plan for early stage startups.'],
      }),
    ),
    amount_cents: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        jsonSchemaExamples: [10000],
      }),
    ),
    amount_currency: Schema.optionalKey(
      CurrencySchema.annotate({
        description:
          "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
        jsonSchemaExamples: ['USD'],
      }),
    ),
    trial_period: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        jsonSchemaExamples: [5],
      }),
    ),
    pay_in_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        jsonSchemaExamples: [true],
      }),
    ),
    bill_charges_monthly: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        jsonSchemaExamples: [null],
      }),
    ),
    bill_fixed_charges_monthly: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        jsonSchemaExamples: [null],
      }),
    ),
    tax_codes: Schema.optionalKey(TaxCodesSchema),
    minimum_commitment: Schema.optionalKey(MinimumCommitmentInputSchema),
    charges: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier of the charge created by Lago.',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          billable_metric_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Unique identifier of the billable metric created by Lago.',
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
              jsonSchemaExamples: ['api_requests_charge'],
            }),
          ),
          charge_model: Schema.optionalKey(ChargeModelEnumSchema),
          pay_in_advance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
              jsonSchemaExamples: [false],
            }),
          ),
          invoiceable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
              jsonSchemaExamples: [true],
            }),
          ),
          regroup_paid_fees: Schema.optionalKey(
            Schema.NullOr(Schema.Literal('invoice')).annotate({
              description:
                'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              jsonSchemaExamples: ['invoice'],
            }),
          ),
          invoice_display_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              jsonSchemaExamples: ['Setup'],
            }),
          ),
          prorated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
              jsonSchemaExamples: [false],
            }),
          ),
          min_amount_cents: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              jsonSchemaExamples: [0],
            }),
          ),
          properties: Schema.optionalKey(
            ChargeObjectPropertiesSchema.annotate({
              description: 'List of all thresholds utilized for calculating the charge.',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Array(ChargeFilterInputSchema).annotate({
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: Schema.optionalKey(TaxCodesSchema),
          applied_pricing_unit: Schema.optionalKey(
            Schema.Struct({
              code: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The code of the pricing unit. Only used when the charge is created by this request.',
                  jsonSchemaExamples: ['credits'],
                }),
              ),
              conversion_rate: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                  jsonSchemaExamples: ['0.5'],
                }),
              ),
            }).annotate({
              description:
                'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
            }),
          ),
          accepts_target_wallet: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ).annotate({
        description: 'Additional usage-based charges for this plan.',
        jsonSchemaExamples: [
          [
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a91',
              charge_model: 'package',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              prorated: false,
              min_amount_cents: 3000,
              properties: { amount: '30', free_units: 100, package_size: 1000 },
              tax_codes: ['french_standard_vat'],
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a92',
              charge_model: 'graduated',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              prorated: false,
              min_amount_cents: 0,
              properties: {
                graduated_ranges: [
                  { to_value: 10, from_value: 0, flat_amount: '10', per_unit_amount: '0.5' },
                  { to_value: null, from_value: 11, flat_amount: '0', per_unit_amount: '0.4' },
                ],
              },
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a93',
              charge_model: 'standard',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: true,
              regroup_paid_fees: null,
              prorated: false,
              min_amount_cents: 0,
              properties: {},
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a94',
              charge_model: 'volume',
              invoiceable: true,
              invoice_display_name: 'Setup',
              pay_in_advance: false,
              prorated: false,
              min_amount_cents: 0,
              properties: {
                volume_ranges: [
                  { from_value: 0, to_value: 100, flat_amount: '0', per_unit_amount: '0' },
                  { from_value: 101, to_value: null, flat_amount: '0', per_unit_amount: '0.5' },
                ],
              },
            },
            {
              billable_metric_id: '1a901a90-1a90-1a90-1a90-1a901a901a95',
              charge_model: 'percentage',
              invoiceable: false,
              invoice_display_name: 'Setup',
              pay_in_advance: true,
              regroup_paid_fees: 'invoice',
              prorated: false,
              min_amount_cents: 0,
              properties: {
                rate: '1',
                fixed_amount: '0.5',
                free_units_per_events: 5,
                free_units_per_total_aggregation: '500',
              },
            },
          ],
        ],
      }),
    ),
    fixed_charges: Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description:
              'Unique identifier of the fixed charge created by Lago (required for updates).',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        add_on_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the add-on associated with this fixed charge.',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        code: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
            jsonSchemaExamples: ['setup_fee'],
          }),
        ),
        invoice_display_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            jsonSchemaExamples: ['Setup fee'],
          }),
        ),
        units: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
          description: 'The number of units for the fixed charge. Defaults to 0 if not provided.',
          jsonSchemaExamples: [1],
        }),
        charge_model: Schema.optionalKey(
          Schema.Literals(['standard', 'graduated', 'volume']).annotate({
            description:
              'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
            jsonSchemaExamples: ['standard'],
          }),
        ),
        pay_in_advance: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
          jsonSchemaExamples: [false],
        }),
        prorated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
          jsonSchemaExamples: [false],
        }),
        properties: Schema.optionalKey(
          FixedChargePropertiesSchema.annotate({
            description: 'List of all thresholds utilized for calculating the fixed charge.',
          }),
        ),
        tax_codes: Schema.optionalKey(
          TaxCodesSchema.annotate({ description: 'List of taxes applied to the fixed charge.' }),
        ),
        apply_units_immediately: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
    ).annotate({
      description: 'Additional fixed charges for this plan.',
      jsonSchemaExamples: [
        [
          {
            id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            invoice_display_name: 'New Setup Fee',
            charge_model: 'standard',
            apply_units_immediately: true,
            units: 5,
          },
          {
            add_on_id: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            code: 'setup_fee',
            invoice_display_name: 'Setup Fee',
            charge_model: 'standard',
            pay_in_advance: true,
            prorated: false,
            properties: { amount: '500' },
            units: 1,
            apply_units_immediately: false,
            tax_codes: ['french_standard_vat'],
          },
          {
            add_on_id: '4d604d60-4d60-4d60-4d60-4d604d604d60',
            invoice_display_name: 'Support Tier',
            charge_model: 'graduated',
            pay_in_advance: false,
            prorated: true,
            properties: {
              graduated_ranges: [
                { from_value: 0, to_value: 10, per_unit_amount: '5', flat_amount: '200' },
                { from_value: 11, to_value: null, per_unit_amount: '1', flat_amount: '300' },
              ],
            },
            units: 2,
          },
          {
            add_on_id: '6f406f40-6f40-6f40-6f40-6f406f406f40',
            charge_model: 'volume',
            properties: {
              volume_ranges: [
                { from_value: 0, to_value: 100, per_unit_amount: '2', flat_amount: '1' },
                { from_value: 101, to_value: null, per_unit_amount: '1', flat_amount: '0' },
              ],
            },
            units: 50,
          },
        ],
      ],
    }),
    usage_thresholds: Schema.optionalKey(
      Schema.Array(UsageThresholdInputSchema).annotate({
        description: 'List of usage thresholds to apply to the plan.',
      }),
    ),
    cascade_updates: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    metadata: Schema.optionalKey(MetadataInputSchema),
  }),
}).annotate({ identifier: 'PlanUpdateInput' })

export type PlanUpdateInput = Schema.Schema.Type<typeof PlanUpdateInputSchema>

export const PlanEntitlementsSchema = Schema.Struct({
  entitlements: Schema.Array(PlanEntitlementObjectSchema),
}).annotate({ identifier: 'PlanEntitlements' })

export type PlanEntitlements = Schema.Schema.Type<typeof PlanEntitlementsSchema>

export const EntitlementUpdateInputSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Boolean, Schema.String]),
      ).annotate({
        description: 'Privilege values for this feature. All privileges must exist on the feature.',
      }),
    ).annotate({
      description:
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
      jsonSchemaExamples: [
        { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
      ],
    }),
  ),
}).annotate({ identifier: 'EntitlementUpdateInput' })

export type EntitlementUpdateInput = Schema.Schema.Type<typeof EntitlementUpdateInputSchema>

export const PlanMetadataResponseSchema = Schema.Struct({
  metadata: MetadataObjectSchema,
}).annotate({ identifier: 'PlanMetadataResponse' })

export type PlanMetadataResponse = Schema.Schema.Type<typeof PlanMetadataResponseSchema>

export const ChargesPaginatedSchema = Schema.Struct({
  charges: Schema.Array(ChargeObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'ChargesPaginated' })

export type ChargesPaginated = Schema.Schema.Type<typeof ChargesPaginatedSchema>

export const ChargeOverridableInputSchema = Schema.Struct({
  invoice_display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      jsonSchemaExamples: ['Setup'],
    }),
  ),
  min_amount_cents: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
      jsonSchemaExamples: [0],
    }),
  ),
  properties: Schema.optionalKey(
    ChargeObjectPropertiesSchema.annotate({
      description: 'List of all thresholds utilized for calculating the charge.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Array(ChargeFilterInputSchema).annotate({
      description:
        'List of filters used to apply differentiated pricing based on additional event properties.',
    }),
  ),
  tax_codes: Schema.optionalKey(TaxCodesSchema),
  applied_pricing_unit: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The code of the pricing unit.',
          jsonSchemaExamples: ['credits'],
        }),
      ),
      conversion_rate: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
          jsonSchemaExamples: ['0.5'],
        }),
      ),
    }).annotate({ description: 'The pricing unit to apply to the charge.' }),
  ),
})
  .annotate({
    description: 'Properties of a charge that can be overridden at the subscription level.',
  })
  .annotate({ identifier: 'ChargeOverridableInput' })

export type ChargeOverridableInput = Schema.Schema.Type<typeof ChargeOverridableInputSchema>

export const ChargeInputSchema = (() => {
  const M0 = ChargeOverridableInputSchema
  const M1 = Schema.Struct({
    billable_metric_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier of the billable metric created by Lago.',
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique code identifying the charge within the plan.',
        jsonSchemaExamples: ['api_requests_charge'],
      }),
    ),
    charge_model: Schema.optionalKey(ChargeModelEnumSchema),
    pay_in_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
        jsonSchemaExamples: [false],
      }),
    ),
    invoiceable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
        jsonSchemaExamples: [true],
      }),
    ),
    regroup_paid_fees: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('invoice')).annotate({
        description:
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        jsonSchemaExamples: [null],
      }),
    ),
    prorated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
        jsonSchemaExamples: [false],
      }),
    ),
    accepts_target_wallet: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ChargeInput' })

export type ChargeInput = Schema.Schema.Type<typeof ChargeInputSchema>

export const ChargeCreateInputSchema = Schema.Struct({
  charge: (() => {
    const M0 = ChargeInputSchema
    const M1 = Schema.Unknown
    const M2 = Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          jsonSchemaExamples: [true],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ChargeCreateInput' })

export type ChargeCreateInput = Schema.Schema.Type<typeof ChargeCreateInputSchema>

export const ChargeSchema = Schema.Struct({ charge: ChargeObjectSchema }).annotate({
  identifier: 'Charge',
})

export type Charge = Schema.Schema.Type<typeof ChargeSchema>

export const ChargeUpdateInputSchema = Schema.Struct({
  charge: (() => {
    const M0 = ChargeInputSchema
    const M1 = Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          jsonSchemaExamples: [true],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'ChargeUpdateInput' })

export type ChargeUpdateInput = Schema.Schema.Type<typeof ChargeUpdateInputSchema>

export const ChargeDeleteInputSchema = Schema.Struct({
  charge: Schema.optionalKey(
    Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ChargeDeleteInput' })

export type ChargeDeleteInput = Schema.Schema.Type<typeof ChargeDeleteInputSchema>

export const ChargeFilterFullObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the charge filter, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  charge_code: Schema.String.annotate({
    description: 'Unique code identifying the charge this filter belongs to.',
    jsonSchemaExamples: ['api_requests_charge'],
  }),
  invoice_display_name: Schema.NullOr(Schema.String).annotate({
    description:
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
    jsonSchemaExamples: ['AWS'],
  }),
  properties: ChargePropertiesSchema.annotate({
    description: 'List of all thresholds utilized for calculating the charge.',
  }),
  values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description:
      'List of possible filter values. The key and values must match one of the billable metric filters.',
    jsonSchemaExamples: [{ region: ['us-east-1'] }],
  }),
})
  .annotate({
    description:
      'Charge filter values used to apply differentiated pricing based on additional event properties.',
  })
  .annotate({ identifier: 'ChargeFilterFullObject' })

export type ChargeFilterFullObject = Schema.Schema.Type<typeof ChargeFilterFullObjectSchema>

export const ChargeFiltersPaginatedSchema = Schema.Struct({
  filters: Schema.Array(ChargeFilterFullObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'ChargeFiltersPaginated' })

export type ChargeFiltersPaginated = Schema.Schema.Type<typeof ChargeFiltersPaginatedSchema>

export const ChargeFilterCreateInputSchema = Schema.Struct({
  filter: Schema.Struct({
    cascade_updates: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        jsonSchemaExamples: [true],
      }),
    ),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        jsonSchemaExamples: ['AWS'],
      }),
    ),
    properties: Schema.optionalKey(
      ChargePropertiesSchema.annotate({
        description: 'List of all thresholds utilized for calculating the charge.',
      }),
    ),
    values: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      jsonSchemaExamples: [{ region: ['us-east-1'] }],
    }),
  }),
}).annotate({ identifier: 'ChargeFilterCreateInput' })

export type ChargeFilterCreateInput = Schema.Schema.Type<typeof ChargeFilterCreateInputSchema>

export const ChargeFilterResponseSchema = Schema.Struct({
  filter: ChargeFilterFullObjectSchema,
}).annotate({ identifier: 'ChargeFilterResponse' })

export type ChargeFilterResponse = Schema.Schema.Type<typeof ChargeFilterResponseSchema>

export const ChargeFilterUpdateInputSchema = Schema.Struct({
  filter: Schema.Struct({
    cascade_updates: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        jsonSchemaExamples: [true],
      }),
    ),
    invoice_display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        jsonSchemaExamples: ['AWS'],
      }),
    ),
    properties: Schema.optionalKey(
      ChargePropertiesSchema.annotate({
        description: 'List of all thresholds utilized for calculating the charge.',
      }),
    ),
    values: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        jsonSchemaExamples: [{ region: ['us-east-1'] }],
      }),
    ),
  }),
}).annotate({ identifier: 'ChargeFilterUpdateInput' })

export type ChargeFilterUpdateInput = Schema.Schema.Type<typeof ChargeFilterUpdateInputSchema>

export const ChargeFilterDeleteInputSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ChargeFilterDeleteInput' })

export type ChargeFilterDeleteInput = Schema.Schema.Type<typeof ChargeFilterDeleteInputSchema>

export const FixedChargesPaginatedSchema = Schema.Struct({
  fixed_charges: Schema.Array(FixedChargeObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'FixedChargesPaginated' })

export type FixedChargesPaginated = Schema.Schema.Type<typeof FixedChargesPaginatedSchema>

export const FixedChargeOverridableInputSchema = Schema.Struct({
  invoice_display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      jsonSchemaExamples: ['Setup Fee'],
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quantity of units for the fixed charge.',
      jsonSchemaExamples: ['1.0'],
    }),
  ),
  apply_units_immediately: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
      jsonSchemaExamples: [false],
    }),
  ),
  properties: Schema.optionalKey(
    ChargePropertiesSchema.annotate({
      description: 'List of all thresholds utilized for calculating the fixed charge.',
    }),
  ),
  tax_codes: Schema.optionalKey(TaxCodesSchema),
})
  .annotate({
    description: 'Properties of a fixed charge that can be overridden at the subscription level.',
  })
  .annotate({ identifier: 'FixedChargeOverridableInput' })

export type FixedChargeOverridableInput = Schema.Schema.Type<
  typeof FixedChargeOverridableInputSchema
>

export const FixedChargeModelEnumSchema = Schema.Literals(['standard', 'graduated', 'volume'])
  .annotate({
    description:
      'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
  })
  .annotate({ identifier: 'FixedChargeModelEnum' })

export type FixedChargeModelEnum = Schema.Schema.Type<typeof FixedChargeModelEnumSchema>

export const FixedChargeInputSchema = (() => {
  const M0 = FixedChargeOverridableInputSchema
  const M1 = Schema.Struct({
    add_on_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    add_on_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
        jsonSchemaExamples: ['setup_fee'],
      }),
    ),
    code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique code identifying the fixed charge within the plan.',
        jsonSchemaExamples: ['setup_fee_charge'],
      }),
    ),
    charge_model: Schema.optionalKey(FixedChargeModelEnumSchema),
    pay_in_advance: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
        jsonSchemaExamples: [true],
      }),
    ),
    prorated: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
        jsonSchemaExamples: [false],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'FixedChargeInput' })

export type FixedChargeInput = Schema.Schema.Type<typeof FixedChargeInputSchema>

export const FixedChargeCreateInputSchema = Schema.Struct({
  fixed_charge: (() => {
    const M0 = FixedChargeInputSchema
    const M1 = Schema.Unknown
    const M2 = Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          jsonSchemaExamples: [true],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'FixedChargeCreateInput' })

export type FixedChargeCreateInput = Schema.Schema.Type<typeof FixedChargeCreateInputSchema>

export const FixedChargeSchema = Schema.Struct({ fixed_charge: FixedChargeObjectSchema }).annotate({
  identifier: 'FixedCharge',
})

export type FixedCharge = Schema.Schema.Type<typeof FixedChargeSchema>

export const FixedChargeUpdateInputSchema = Schema.Struct({
  fixed_charge: (() => {
    const M0 = FixedChargeInputSchema
    const M1 = Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          jsonSchemaExamples: [true],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'FixedChargeUpdateInput' })

export type FixedChargeUpdateInput = Schema.Schema.Type<typeof FixedChargeUpdateInputSchema>

export const FixedChargeDeleteInputSchema = Schema.Struct({
  fixed_charge: Schema.optionalKey(
    Schema.Struct({
      cascade_updates: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'FixedChargeDeleteInput' })

export type FixedChargeDeleteInput = Schema.Schema.Type<typeof FixedChargeDeleteInputSchema>

export const QuoteBaseObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the quote, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  number: Schema.String.annotate({
    description: 'The unique number assigned to the quote by Lago.',
    jsonSchemaExamples: ['QT-2026-0001'],
  }),
  order_type: QuoteOrderTypeEnumSchema,
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the customer the quote is addressed to, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_subscription_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the quote was created.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the quote was last updated.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'QuoteBaseObject' })

export type QuoteBaseObject = Schema.Schema.Type<typeof QuoteBaseObjectSchema>

export const QuoteVersionStatusEnumSchema = Schema.Literals(['draft', 'approved', 'voided'])
  .annotate({
    description:
      'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
    jsonSchemaExamples: ['draft'],
  })
  .annotate({ identifier: 'QuoteVersionStatusEnum' })

export type QuoteVersionStatusEnum = Schema.Schema.Type<typeof QuoteVersionStatusEnumSchema>

export const QuoteVersionVoidReasonEnumSchema = Schema.NullOr(
  Schema.Literals(['manual', 'superseded', 'cascade_of_expired', 'cascade_of_voided']),
)
  .annotate({
    description:
      'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
    jsonSchemaExamples: ['manual'],
  })
  .annotate({ identifier: 'QuoteVersionVoidReasonEnum' })

export type QuoteVersionVoidReasonEnum = Schema.Schema.Type<typeof QuoteVersionVoidReasonEnumSchema>

export const QuoteVersionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the quote version, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_quote_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the quote the version belongs to, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  version: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
    jsonSchemaExamples: [1],
  }),
  status: QuoteVersionStatusEnumSchema,
  currency: CurrencyOrNullSchema.annotate({
    description: 'The currency the version is quoted in.',
  }),
  billing_entity_code: Schema.NullOr(Schema.String).annotate({
    description:
      "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
    jsonSchemaExamples: ['acme_corp'],
  }),
  void_reason: QuoteVersionVoidReasonEnumSchema,
  approved_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  voided_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the version was created.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the version was last updated.',
    jsonSchemaExamples: ['2026-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'QuoteVersionObject' })

export type QuoteVersionObject = Schema.Schema.Type<typeof QuoteVersionObjectSchema>

export const QuoteObjectSchema = (() => {
  const M0 = QuoteBaseObjectSchema
  const M1 = Schema.Struct({
    current_version: Schema.Union([QuoteVersionObjectSchema, Schema.Null]).annotate({
      description:
        'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'QuoteObject' })

export type QuoteObject = Schema.Schema.Type<typeof QuoteObjectSchema>

export const QuotesPaginatedSchema = Schema.Struct({
  quotes: Schema.Array(QuoteObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'QuotesPaginated' })

export type QuotesPaginated = Schema.Schema.Type<typeof QuotesPaginatedSchema>

export const QuoteOwnerObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the user owning the quote, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  email: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ).annotate({
    description: 'The email address of the user owning the quote.',
    jsonSchemaExamples: ['sales@getlago.com'],
  }),
}).annotate({ identifier: 'QuoteOwnerObject' })

export type QuoteOwnerObject = Schema.Schema.Type<typeof QuoteOwnerObjectSchema>

export const QuoteObjectExtendedSchema = (() => {
  const M0 = QuoteObjectSchema
  const M1 = Schema.Struct({
    owners: Schema.Array(QuoteOwnerObjectSchema).annotate({
      description: 'The users of the organization responsible for the quote.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'QuoteObjectExtended' })

export type QuoteObjectExtended = Schema.Schema.Type<typeof QuoteObjectExtendedSchema>

export const QuoteSchema = Schema.Struct({ quote: QuoteObjectExtendedSchema }).annotate({
  identifier: 'Quote',
})

export type Quote = Schema.Schema.Type<typeof QuoteSchema>

export const QuoteVersionsPaginatedSchema = Schema.Struct({
  quote_versions: Schema.Array(QuoteVersionObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'QuoteVersionsPaginated' })

export type QuoteVersionsPaginated = Schema.Schema.Type<typeof QuoteVersionsPaginatedSchema>

export const QuoteVersionObjectExtendedSchema = (() => {
  const M0 = QuoteVersionObjectSchema
  const M1 = Schema.Struct({
    content: Schema.NullOr(Schema.String).annotate({
      description:
        'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
      jsonSchemaExamples: ['<h1>Quote QT-2026-0001</h1><p>Prepared for Acme Corp.</p>'],
    }),
    billing_items: QuoteBillingItemsSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'QuoteVersionObjectExtended' })

export type QuoteVersionObjectExtended = Schema.Schema.Type<typeof QuoteVersionObjectExtendedSchema>

export const QuoteVersionSchema = Schema.Struct({
  quote_version: QuoteVersionObjectExtendedSchema,
}).annotate({ identifier: 'QuoteVersion' })

export type QuoteVersion = Schema.Schema.Type<typeof QuoteVersionSchema>

export const QuoteVersionApproveInputSchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
      jsonSchemaExamples: ['2026-06-30T23:59:59Z'],
    }),
  ),
})
  .annotate({ description: 'Parameters available when approving a quote version.' })
  .annotate({ identifier: 'QuoteVersionApproveInput' })

export type QuoteVersionApproveInput = Schema.Schema.Type<typeof QuoteVersionApproveInputSchema>

export const PlanOverridesObjectSchema = Schema.Struct({
  amount_cents: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      jsonSchemaExamples: [10000],
    }),
  ),
  amount_currency: Schema.optionalKey(
    CurrencySchema.annotate({
      description:
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      jsonSchemaExamples: ['USD'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description on the plan.',
      jsonSchemaExamples: ['Plan for early stage startups.'],
    }),
  ),
  invoice_display_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      jsonSchemaExamples: ['Startup plan'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the plan.',
      jsonSchemaExamples: ['Startup'],
    }),
  ),
  tax_codes: Schema.optionalKey(TaxCodesSchema),
  trial_period: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The duration in days during which the base cost of the plan is offered for free.',
      jsonSchemaExamples: [5],
    }),
  ),
  minimum_commitment: Schema.optionalKey(MinimumCommitmentInputSchema),
  charges: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the charge created by Lago.',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        billable_metric_id: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier of the billable metric created by Lago.',
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        code: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unique code identifying the charge within the plan.',
            jsonSchemaExamples: ['api_requests_charge'],
          }),
        ),
        charge_model: Schema.optionalKey(ChargeModelEnumSchema),
        invoice_display_name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            jsonSchemaExamples: ['Setup'],
          }),
        ),
        min_amount_cents: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
            jsonSchemaExamples: [0],
          }),
        ),
        properties: Schema.optionalKey(
          ChargeObjectPropertiesSchema.annotate({
            description: 'List of all thresholds utilized for calculating the charge.',
          }),
        ),
        filters: Schema.optionalKey(
          Schema.Array(ChargeFilterInputSchema).annotate({
            description:
              'List of filters used to apply differentiated pricing based on additional event properties.',
          }),
        ),
        tax_codes: Schema.optionalKey(TaxCodesSchema),
        applied_pricing_unit: Schema.optionalKey(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The code of the pricing unit.',
                jsonSchemaExamples: ['credits'],
              }),
            ),
            conversion_rate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                jsonSchemaExamples: ['0.5'],
              }),
            ),
          }).annotate({
            description:
              'Updates the pricing unit conversion rate for this charge. Only applies if the charge has applied pricing unit.',
          }),
        ),
      }),
    ).annotate({ description: 'Additional usage-based charges for this plan.' }),
  ),
  fixed_charges: Schema.Array(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Unique identifier of the fixed charge created by Lago.',
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      invoice_display_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          jsonSchemaExamples: ['Setup fee'],
        }),
      ),
      units: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
        description: 'The number of units for the fixed charge. Defaults to 0 if not provided.',
        jsonSchemaExamples: [1],
      }),
      apply_units_immediately: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
          jsonSchemaExamples: [true],
        }),
      ),
      properties: Schema.optionalKey(
        FixedChargePropertiesSchema.annotate({
          description: 'List of all thresholds utilized for calculating the fixed charge.',
        }),
      ),
      tax_codes: Schema.optionalKey(
        TaxCodesSchema.annotate({ description: 'List of taxes applied to the fixed charge.' }),
      ),
    }),
  ).annotate({
    description:
      'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
  }),
  usage_thresholds: Schema.optionalKey(
    Schema.Array(UsageThresholdInputSchema).annotate({
      description:
        '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'Based plan overrides.' })
  .annotate({ identifier: 'PlanOverridesObject' })

export type PlanOverridesObject = Schema.Schema.Type<typeof PlanOverridesObjectSchema>

export const SubscriptionActivationRuleInputSchema = Schema.Struct({
  type: Schema.Literal('payment').annotate({
    description:
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
    jsonSchemaExamples: ['payment'],
  }),
  timeout_hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
      jsonSchemaExamples: [48],
    }),
  ),
}).annotate({ identifier: 'SubscriptionActivationRuleInput' })

export type SubscriptionActivationRuleInput = Schema.Schema.Type<
  typeof SubscriptionActivationRuleInputSchema
>

export const SubscriptionCreateInputSchema = Schema.Struct({
  authorization: Schema.optionalKey(
    Schema.Struct({
      amount_cents: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The amount of the authorization in cents.',
        jsonSchemaExamples: [1000],
      }),
      amount_currency: Schema.String.annotate({
        description: 'The currency of the authorization.',
        jsonSchemaExamples: ['USD'],
      }),
    }).annotate({
      description:
        "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
    }),
  ),
  subscription: Schema.Struct({
    billing_entity_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
        jsonSchemaExamples: ['default'],
      }),
    ),
    external_customer_id: Schema.String.annotate({
      description: 'The customer external unique identifier (provided by your own application)',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    plan_code: Schema.String.annotate({
      description:
        'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
      jsonSchemaExamples: ['premium'],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        jsonSchemaExamples: ['Repository A'],
      }),
    ),
    external_id: Schema.String.annotate({
      description:
        'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
      jsonSchemaExamples: ['my_sub_1234567890'],
    }),
    billing_time: Schema.optionalKey(
      Schema.Literals(['calendar', 'anniversary']).annotate({
        description:
          'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
        jsonSchemaExamples: ['anniversary'],
      }),
    ),
    ending_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        jsonSchemaExamples: ['2022-10-08T00:00:00Z'],
      }),
    ),
    subscription_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
      }),
    ),
    plan_overrides: Schema.optionalKey(
      PlanOverridesObjectSchema.annotate({
        description:
          'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
      }),
    ),
    invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description: 'Optional payment method to use for processing subscription payments.',
      }),
    ),
    consolidate_invoice: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
      jsonSchemaExamples: [true],
    }),
    purchase_order_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        jsonSchemaExamples: ['PO-123'],
      }),
    ),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
      }),
    ),
    progressive_billing_disabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
      jsonSchemaExamples: [true],
    }),
    usage_thresholds: Schema.optionalKey(
      Schema.Array(UsageThresholdInputSchema).annotate({
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
      }),
    ),
    activation_rules: Schema.optionalKey(
      Schema.Array(SubscriptionActivationRuleInputSchema).annotate({
        description:
          "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
      }),
    ),
  }),
}).annotate({ identifier: 'SubscriptionCreateInput' })

export type SubscriptionCreateInput = Schema.Schema.Type<typeof SubscriptionCreateInputSchema>

export const SubscriptionEntitlementPrivilegeObjectSchema = (() => {
  const M0 = FeaturePrivilegeObjectSchema
  const M1 = Schema.Struct({
    value: Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Value for integer type privileges',
      }),
      Schema.Boolean.annotate({ description: 'Value for boolean type privileges' }),
      Schema.String.annotate({ description: 'Value for string or select type privileges' }),
    ]).annotate({
      description:
        "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
      jsonSchemaExamples: [10],
    }),
    plan_value: Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Value for integer type privileges',
      }),
      Schema.Boolean.annotate({ description: 'Value for boolean type privileges' }),
      Schema.String.annotate({ description: 'Value for string or select type privileges' }),
      Schema.Null.annotate({ description: 'No plan value set' }),
    ]).annotate({
      description:
        "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
      jsonSchemaExamples: [10],
    }),
    override_value: Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Value for integer type privileges',
      }),
      Schema.Boolean.annotate({ description: 'Value for boolean type privileges' }),
      Schema.String.annotate({ description: 'Value for string or select type privileges' }),
      Schema.Null.annotate({ description: 'No override value set' }),
    ]).annotate({
      description:
        "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
      jsonSchemaExamples: [10],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SubscriptionEntitlementPrivilegeObject' })

export type SubscriptionEntitlementPrivilegeObject = Schema.Schema.Type<
  typeof SubscriptionEntitlementPrivilegeObjectSchema
>

export const SubscriptionEntitlementObjectSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Unique code used to identify the feature. Max 255 characters.',
    jsonSchemaExamples: ['seats'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the feature. Max 255 characters.',
    jsonSchemaExamples: ['Number of seats'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the feature. Max 600 characters.',
    jsonSchemaExamples: ['Number of users of the account'],
  }),
  privileges: Schema.Array(SubscriptionEntitlementPrivilegeObjectSchema).annotate({
    description:
      'Privileges associated with this feature. Each privilege shows the plan value and any subscription override.',
    jsonSchemaExamples: [
      [
        {
          code: 'max',
          name: 'Maximum',
          value_type: 'integer',
          config: {},
          value: 15,
          plan_value: 10,
          override_value: 15,
        },
        {
          code: 'max_admins',
          name: 'Max Admins',
          value_type: 'integer',
          config: {},
          value: 5,
          plan_value: 5,
          override_value: null,
        },
        {
          code: 'root',
          name: 'Allow root user',
          value_type: 'boolean',
          config: {},
          value: true,
          plan_value: true,
          override_value: null,
        },
        {
          code: 'provider',
          name: 'SSO Provider',
          value_type: 'select',
          value: 'okta',
          plan_value: 'google',
          override_value: 'okta',
          config: { select_options: ['google', 'okta'] },
        },
      ],
    ],
  }),
  overrides: Schema.Unknown.annotate({
    description:
      'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
    jsonSchemaExamples: [{ max: 15, provider: 'okta' }],
  }),
}).annotate({ identifier: 'SubscriptionEntitlementObject' })

export type SubscriptionEntitlementObject = Schema.Schema.Type<
  typeof SubscriptionEntitlementObjectSchema
>

export const SubscriptionObjectExtendedSchema = (() => {
  const M0 = SubscriptionObjectSchema
  const M1 = Schema.Struct({
    plan: Schema.optionalKey(PlanObjectSchema),
    applicable_usage_thresholds: Schema.optionalKey(
      Schema.Array(ApplicableUsageThresholdSchema).annotate({
        description:
          'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
      }),
    ),
    entitlements: Schema.optionalKey(
      Schema.Array(SubscriptionEntitlementObjectSchema).annotate({
        description:
          'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SubscriptionObjectExtended' })

export type SubscriptionObjectExtended = Schema.Schema.Type<typeof SubscriptionObjectExtendedSchema>

export const SubscriptionExtendedSchema = Schema.Struct({
  subscription: SubscriptionObjectExtendedSchema,
  authorization: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The identifier of the Stripe payment intent.',
        jsonSchemaExamples: ['pi_1a901a901a901a901a901a90'],
      }),
      object: Schema.String.annotate({
        description: 'The Stripe object type. Always `payment_intent`.',
        jsonSchemaExamples: ['payment_intent'],
      }),
      amount: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The authorized amount, in cents.',
        jsonSchemaExamples: [5000],
      }),
      amount_capturable: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The amount that can still be captured from the authorization, in cents.',
        jsonSchemaExamples: [5000],
      }),
      status: Schema.String.annotate({
        description:
          'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
        jsonSchemaExamples: ['requires_capture'],
      }),
    }).annotate({
      description:
        'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
    }),
  ),
}).annotate({ identifier: 'SubscriptionExtended' })

export type SubscriptionExtended = Schema.Schema.Type<typeof SubscriptionExtendedSchema>

export const SubscriptionUpdateInputSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['active', 'pending']).annotate({
      description:
        'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
      jsonSchemaExamples: ['active'],
    }),
  ),
  subscription: Schema.Struct({
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        jsonSchemaExamples: ['Repository B'],
      }),
    ),
    ending_at: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        jsonSchemaExamples: ['2022-10-08T00:00:00Z'],
      }),
    ),
    subscription_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        jsonSchemaExamples: ['2022-08-08T00:00:00Z'],
      }),
    ),
    plan_overrides: Schema.optionalKey(
      PlanOverridesObjectSchema.annotate({
        description:
          'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
      }),
    ),
    invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description: 'Optional payment method to use for processing subscription payments.',
      }),
    ),
    consolidate_invoice: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        jsonSchemaExamples: [false],
      }),
    ),
    billing_entity_code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
        jsonSchemaExamples: ['default'],
      }),
    ),
    on_termination_credit_note: Schema.optionalKey(
      Schema.Literals(['credit', 'refund', 'offset', 'skip']).annotate({
        description:
          'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
        jsonSchemaExamples: ['credit'],
      }),
    ),
    on_termination_invoice: Schema.optionalKey(
      Schema.Literals(['generate', 'skip']).annotate({
        description:
          'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
        jsonSchemaExamples: ['generate'],
      }),
    ),
    purchase_order_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        jsonSchemaExamples: ['PO-123'],
      }),
    ),
    payment_term: Schema.optionalKey(
      Schema.Union([PaymentTermObjectSchema, Schema.Null]).annotate({
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
      }),
    ),
    progressive_billing_disabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
      jsonSchemaExamples: [true],
    }),
    usage_thresholds: Schema.optionalKey(
      Schema.Array(UsageThresholdInputSchema).annotate({
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
      }),
    ),
    activation_rules: Schema.optionalKey(
      Schema.Array(SubscriptionActivationRuleInputSchema).annotate({
        description:
          'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
      }),
    ),
  }),
}).annotate({ identifier: 'SubscriptionUpdateInput' })

export type SubscriptionUpdateInput = Schema.Schema.Type<typeof SubscriptionUpdateInputSchema>

export const LifetimeUsageThresholdObjectSchema = Schema.Struct({
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The usage threshold amount in cents.',
    jsonSchemaExamples: [100],
  }),
  completion_ratio: Schema.Number.annotate({
    description: 'The completion ratio of the usage threshold.',
    jsonSchemaExamples: [0.5],
  }),
  reached_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
    jsonSchemaExamples: ['2024-01-01T00:00:00Z'],
  }),
}).annotate({ identifier: 'LifetimeUsageThresholdObject' })

export type LifetimeUsageThresholdObject = Schema.Schema.Type<
  typeof LifetimeUsageThresholdObjectSchema
>

export const LifetimeUsageObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_subscription_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.String.annotate({
    description: 'The subscription external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  external_historical_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The historical usage amount in cents for the subscription (provided by your own application).',
    jsonSchemaExamples: [100],
  }),
  invoiced_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total invoiced usage amount in cents for the subscription.',
    jsonSchemaExamples: [100],
  }),
  current_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The current usage amount in cents for the subscription on the current billing period.',
    jsonSchemaExamples: [100],
  }),
  from_datetime: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    jsonSchemaExamples: ['2024-01-01T00:00:00Z'],
  }),
  to_datetime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    jsonSchemaExamples: ['2024-12-31T23:59:59Z'],
  }),
  usage_thresholds: Schema.optionalKey(
    Schema.Array(LifetimeUsageThresholdObjectSchema).annotate({
      description:
        'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
    }),
  ),
}).annotate({ identifier: 'LifetimeUsageObject' })

export type LifetimeUsageObject = Schema.Schema.Type<typeof LifetimeUsageObjectSchema>

export const LifetimeUsageSchema = Schema.Struct({
  lifetime_usage: LifetimeUsageObjectSchema,
}).annotate({ identifier: 'LifetimeUsage' })

export type LifetimeUsage = Schema.Schema.Type<typeof LifetimeUsageSchema>

export const LifetimeUsageInputSchema = Schema.Struct({
  lifetime_usage: Schema.Struct({
    external_historical_usage_amount_cents: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The historical usage amount in cents for the subscription (provided by your own application).',
      jsonSchemaExamples: [100],
    }),
  }),
}).annotate({ identifier: 'LifetimeUsageInput' })

export type LifetimeUsageInput = Schema.Schema.Type<typeof LifetimeUsageInputSchema>

export const AlertObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the alert, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.String.annotate({
    description: 'The subscription external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  lago_wallet_id: Schema.Null.annotate({
    description:
      'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
  }),
  wallet_code: Schema.Null.annotate({
    description:
      'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
  }),
  billable_metric: Schema.Union([BillableMetricObjectSchema, Schema.Null]).annotate({
    description:
      'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
  }),
  alert_type: Schema.Literals([
    'current_usage_amount',
    'billable_metric_current_usage_amount',
    'billable_metric_current_usage_units',
    'lifetime_usage_amount',
    'billable_metric_lifetime_usage_units',
  ]).annotate({
    description: 'The type of alert.',
    jsonSchemaExamples: ['billable_metric_current_usage_amount'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the alert.',
    jsonSchemaExamples: ['storage_threshold_alert'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the alert.',
    jsonSchemaExamples: ['Storage Usage Alert'],
  }),
  direction: Schema.Literals(['increasing', 'decreasing']).annotate({
    description:
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
    jsonSchemaExamples: ['increasing'],
  }),
  previous_value: Schema.String.annotate({
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['1000.0'],
  }),
  last_processed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    jsonSchemaExamples: ['2025-05-19T10:04:21Z'],
  }),
  thresholds: Schema.Array(AlertThresholdObjectSchema).annotate({
    description: 'Array of thresholds associated with the alert.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the alert was created.',
    jsonSchemaExamples: ['2025-03-20T10:00:00Z'],
  }),
}).annotate({ identifier: 'AlertObject' })

export type AlertObject = Schema.Schema.Type<typeof AlertObjectSchema>

export const AlertsSchema = Schema.Struct({
  alerts: Schema.Array(AlertObjectSchema),
  meta: Schema.optionalKey(PaginationMetaSchema),
}).annotate({ identifier: 'Alerts' })

export type Alerts = Schema.Schema.Type<typeof AlertsSchema>

export const AlertCreateInputSchema = Schema.Struct({
  alert: (() => {
    const M0 = AlertBaseInputSchema
    const M1 = Schema.StructWithRest(
      Schema.Struct({
        alert_type: Schema.Literals([
          'current_usage_amount',
          'billable_metric_current_usage_amount',
          'billable_metric_current_usage_units',
          'lifetime_usage_amount',
          'billable_metric_lifetime_usage_units',
        ]).annotate({
          description: 'The type of alert.',
          jsonSchemaExamples: ['billable_metric_current_usage_amount'],
        }),
        code: Schema.String.annotate({
          description: 'Unique code used to identify the alert.',
          jsonSchemaExamples: ['storage_threshold_alert'],
        }),
        billable_metric_code: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
            jsonSchemaExamples: ['storage_usage'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['thresholds'].every((key) => key in input)))
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'AlertCreateInput' })

export type AlertCreateInput = Schema.Schema.Type<typeof AlertCreateInputSchema>

export const AlertBatchCreateInputSchema = Schema.Struct({
  alerts: Schema.Array(
    (() => {
      const M0 = AlertBaseInputSchema
      const M1 = Schema.StructWithRest(
        Schema.Struct({
          alert_type: Schema.Literals([
            'current_usage_amount',
            'billable_metric_current_usage_amount',
            'billable_metric_current_usage_units',
            'lifetime_usage_amount',
            'billable_metric_lifetime_usage_units',
          ]).annotate({
            description: 'The type of alert.',
            jsonSchemaExamples: ['billable_metric_current_usage_amount'],
          }),
          code: Schema.String.annotate({
            description: 'Unique code used to identify the alert.',
            jsonSchemaExamples: ['storage_threshold_alert'],
          }),
          billable_metric_code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
              jsonSchemaExamples: ['storage_usage'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['thresholds'].every((key) => key in input)))
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ).annotate({
    description:
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
  }),
}).annotate({ identifier: 'AlertBatchCreateInput' })

export type AlertBatchCreateInput = Schema.Schema.Type<typeof AlertBatchCreateInputSchema>

export const AlertSchema = Schema.Struct({ alert: AlertObjectSchema }).annotate({
  identifier: 'Alert',
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertUpdateInputSchema = Schema.Struct({
  alert: (() => {
    const M0 = AlertBaseInputSchema
    const M1 = Schema.Struct({
      billable_metric_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          jsonSchemaExamples: ['storage_usage'],
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'AlertUpdateInput' })

export type AlertUpdateInput = Schema.Schema.Type<typeof AlertUpdateInputSchema>

export const SubscriptionEntitlementsSchema = Schema.Struct({
  entitlements: Schema.Array(SubscriptionEntitlementObjectSchema),
}).annotate({ identifier: 'SubscriptionEntitlements' })

export type SubscriptionEntitlements = Schema.Schema.Type<typeof SubscriptionEntitlementsSchema>

export const SubscriptionChargeOverrideSchema = Schema.Struct({
  charge: ChargeOverridableInputSchema,
}).annotate({ identifier: 'SubscriptionChargeOverride' })

export type SubscriptionChargeOverride = Schema.Schema.Type<typeof SubscriptionChargeOverrideSchema>

export const SubscriptionFixedChargeOverrideSchema = Schema.Struct({
  fixed_charge: FixedChargeOverridableInputSchema,
}).annotate({ identifier: 'SubscriptionFixedChargeOverride' })

export type SubscriptionFixedChargeOverride = Schema.Schema.Type<
  typeof SubscriptionFixedChargeOverrideSchema
>

export const TaxesPaginatedSchema = Schema.Struct({
  taxes: Schema.Array(TaxObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'TaxesPaginated' })

export type TaxesPaginated = Schema.Schema.Type<typeof TaxesPaginatedSchema>

export const TaxBaseInputSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the tax.', jsonSchemaExamples: ['TVA'] }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique code used to identify the tax associated with the API request.',
      jsonSchemaExamples: ['french_standard_vat'],
    }),
  ),
  rate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
      Schema.Number,
    ]).annotate({
      description: 'The percentage rate of the tax. Accepts a number or a decimal string.',
      jsonSchemaExamples: ['20.0'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Internal description of the tax.',
      jsonSchemaExamples: ['French standard VAT'],
    }),
  ),
  applied_to_organization: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      jsonSchemaExamples: [true],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ identifier: 'TaxBaseInput' })

export type TaxBaseInput = Schema.Schema.Type<typeof TaxBaseInputSchema>

export const TaxCreateInputSchema = Schema.Struct({ tax: TaxBaseInputSchema }).annotate({
  identifier: 'TaxCreateInput',
})

export type TaxCreateInput = Schema.Schema.Type<typeof TaxCreateInputSchema>

export const TaxSchema = Schema.Struct({ tax: TaxObjectSchema }).annotate({ identifier: 'Tax' })

export type Tax = Schema.Schema.Type<typeof TaxSchema>

export const TaxUpdateInputSchema = Schema.Struct({ tax: TaxBaseInputSchema }).annotate({
  identifier: 'TaxUpdateInput',
})

export type TaxUpdateInput = Schema.Schema.Type<typeof TaxUpdateInputSchema>

export const UsageAttributionTypeRoleEnumSchema = Schema.Literals(['hierarchical', 'flat'])
  .annotate({
    description:
      'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
    jsonSchemaExamples: ['hierarchical'],
  })
  .annotate({ identifier: 'UsageAttributionTypeRoleEnum' })

export type UsageAttributionTypeRoleEnum = Schema.Schema.Type<
  typeof UsageAttributionTypeRoleEnumSchema
>

export const UsageAttributionTypeObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the usage attribution type, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  code: Schema.String.annotate({
    description: 'Unique code used to identify the usage attribution type within the organization.',
    jsonSchemaExamples: ['team'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'Name of the usage attribution type.',
    jsonSchemaExamples: ['Team'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'Description of the usage attribution type.',
    jsonSchemaExamples: ['Team that consumed the usage.'],
  }),
  attribution_keys: Schema.Array(Schema.String).annotate({
    description:
      'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
    jsonSchemaExamples: [['team', 'team_id']],
  }),
  role: UsageAttributionTypeRoleEnumSchema,
  lago_parent_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  parent_code: Schema.NullOr(Schema.String).annotate({
    description:
      'Code of the parent usage attribution type. It is `null` when the type has no parent.',
    jsonSchemaExamples: ['department'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Creation date of the usage attribution type, in UTC.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Date of the last update of the usage attribution type, in UTC.',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'UsageAttributionTypeObject' })

export type UsageAttributionTypeObject = Schema.Schema.Type<typeof UsageAttributionTypeObjectSchema>

export const UsageAttributionTypesPaginatedSchema = Schema.Struct({
  usage_attribution_types: Schema.Array(UsageAttributionTypeObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'UsageAttributionTypesPaginated' })

export type UsageAttributionTypesPaginated = Schema.Schema.Type<
  typeof UsageAttributionTypesPaginatedSchema
>

export const UsageAttributionTypeBaseInputSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
      jsonSchemaExamples: ['team'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Name of the usage attribution type.',
      jsonSchemaExamples: ['Team'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description of the usage attribution type.',
      jsonSchemaExamples: ['Team that consumed the usage.'],
    }),
  ),
  attribution_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(4))
      .annotate({
        description:
          'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
        jsonSchemaExamples: [['team', 'team_id']],
      }),
  ),
  role: Schema.optionalKey(
    UsageAttributionTypeRoleEnumSchema.annotate({
      description:
        'Role of the usage attribution type. A `flat` type cannot have a parent, and a type with children cannot become `flat`. Once usage is attributed to the type, the role cannot be changed.',
    }),
  ),
  parent_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
      jsonSchemaExamples: ['department'],
    }),
  ),
}).annotate({ identifier: 'UsageAttributionTypeBaseInput' })

export type UsageAttributionTypeBaseInput = Schema.Schema.Type<
  typeof UsageAttributionTypeBaseInputSchema
>

export const UsageAttributionTypeCreateInputSchema = Schema.Struct({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
}).annotate({ identifier: 'UsageAttributionTypeCreateInput' })

export type UsageAttributionTypeCreateInput = Schema.Schema.Type<
  typeof UsageAttributionTypeCreateInputSchema
>

export const UsageAttributionTypeSchema = Schema.Struct({
  usage_attribution_type: UsageAttributionTypeObjectSchema,
}).annotate({ identifier: 'UsageAttributionType' })

export type UsageAttributionType = Schema.Schema.Type<typeof UsageAttributionTypeSchema>

export const UsageAttributionTypeUpdateInputSchema = Schema.Struct({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
}).annotate({ identifier: 'UsageAttributionTypeUpdateInput' })

export type UsageAttributionTypeUpdateInput = Schema.Schema.Type<
  typeof UsageAttributionTypeUpdateInputSchema
>

export const WalletCreateInputSchema = Schema.Struct({
  wallet: (() => {
    const M0 = WalletBaseInputSchema
    const M1 = Schema.StructWithRest(
      Schema.Struct({
        external_customer_id: Schema.String.annotate({
          description: 'The customer external unique identifier (provided by your own application)',
          jsonSchemaExamples: ['hooli_1234'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['rate_amount'].every((key) => key in input)))
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'WalletCreateInput' })

export type WalletCreateInput = Schema.Schema.Type<typeof WalletCreateInputSchema>

export const WalletTransactionCreateInputSchema = Schema.Struct({
  wallet_transaction: Schema.Struct({
    wallet_id: Schema.String.check(Schema.isUUID()).annotate({
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
        jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
      }),
    ),
    paid_credits: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
        description: 'The number of paid credits.',
        jsonSchemaExamples: ['20.0'],
      }),
    ),
    granted_credits: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
        description: 'The number of free granted credits.',
        jsonSchemaExamples: ['10.0'],
      }),
    ),
    voided_credits: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/))).annotate({
        description: 'The number of voided credits.',
        jsonSchemaExamples: ['5.0'],
      }),
    ),
    voided_transaction_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
        jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    priority: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(50),
      ).annotate({
        description:
          'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        jsonSchemaExamples: [50],
      }),
    ),
    invoice_requires_successful_payment: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        jsonSchemaExamples: [false],
      }),
    ),
    ignore_paid_top_up_limits: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        jsonSchemaExamples: [false],
      }),
    ),
    purchase_order_number: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
        jsonSchemaExamples: ['PO-123'],
      }),
    ),
    invoice_custom_section: Schema.optionalKey(InvoiceCustomSectionInputSchema),
    payment_method: Schema.optionalKey(
      PaymentMethodReferenceSchema.annotate({
        description:
          'Optional payment method to use for processing the wallet transaction payment.',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.annotate({ description: 'The unique identifier for the attribute.' }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({ description: 'The value associated with the key.' }),
            ),
          }),
        ),
      ).annotate({
        description:
          'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
        jsonSchemaExamples: [
          [
            { key: 'example key', value: 'example value' },
            { key: 'another key', value: 'another value' },
          ],
        ],
      }),
    ),
  }),
}).annotate({ identifier: 'WalletTransactionCreateInput' })

export type WalletTransactionCreateInput = Schema.Schema.Type<
  typeof WalletTransactionCreateInputSchema
>

export const WalletTransactionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_wallet_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  billing_entity_code: Schema.String.annotate({
    description:
      "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
    jsonSchemaExamples: ['default'],
  }),
  lago_invoice_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_credit_note_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_voided_invoice_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  status: Schema.Literals(['pending', 'settled', 'failed']).annotate({
    description:
      'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
    jsonSchemaExamples: ['settled'],
  }),
  source: Schema.Literals(['manual', 'interval', 'threshold']).annotate({
    description:
      'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
    jsonSchemaExamples: ['manual'],
  }),
  transaction_status: Schema.Literals(['purchased', 'granted', 'voided', 'invoiced']).annotate({
    description:
      'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
    jsonSchemaExamples: ['purchased'],
  }),
  transaction_type: Schema.Literals(['inbound', 'outbound']).annotate({
    description:
      'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
    jsonSchemaExamples: ['inbound'],
  }),
  amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The amount of credits based on the rate and the currency.',
    jsonSchemaExamples: ['10.0'],
  }),
  credit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The number of credits used in the wallet transaction.',
    jsonSchemaExamples: ['100.0'],
  }),
  invoice_requires_successful_payment: Schema.Boolean.annotate({
    description:
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    jsonSchemaExamples: [false],
  }),
  metadata: Schema.Array(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({ description: 'The unique identifier for the attribute.' }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: 'The value associated with the key.' }),
      ),
    }),
  ).annotate({
    description:
      'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
    jsonSchemaExamples: [
      [
        { key: 'example key', value: 'example value' },
        { key: 'another key', value: 'another value' },
      ],
    ],
  }),
  remaining_amount_cents: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
    jsonSchemaExamples: [5000],
  }),
  remaining_credit_amount: Schema.NullOr(
    Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)),
  ).annotate({
    description:
      'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
    jsonSchemaExamples: ['5.0'],
  }),
  priority: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
    jsonSchemaExamples: [50],
  }),
  settled_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  failed_at: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description:
      'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description:
      'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
    jsonSchemaExamples: ["Tokens for models 'high-fidelity-boost'"],
  }),
  applied_invoice_custom_sections: Schema.optionalKey(
    Schema.Array(AppliedInvoiceCustomSectionObjectSchema).annotate({
      description:
        'The invoice custom sections applied to invoices generated by this wallet transaction.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema.annotate({
    description:
      'The payment method assigned to this wallet transaction for processing the payment.',
  }),
  purchase_order_number: Schema.NullOr(Schema.String).annotate({
    description:
      "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
    jsonSchemaExamples: ['PO-123'],
  }),
}).annotate({ identifier: 'WalletTransactionObject' })

export type WalletTransactionObject = Schema.Schema.Type<typeof WalletTransactionObjectSchema>

export const WalletTransactionsSchema = Schema.Struct({
  wallet_transactions: Schema.Array(WalletTransactionObjectSchema),
}).annotate({ identifier: 'WalletTransactions' })

export type WalletTransactions = Schema.Schema.Type<typeof WalletTransactionsSchema>

export const WalletTransactionSchema = Schema.Struct({
  wallet_transaction: WalletTransactionObjectSchema,
}).annotate({ identifier: 'WalletTransaction' })

export type WalletTransaction = Schema.Schema.Type<typeof WalletTransactionSchema>

export const WalletTransactionPaymentUrlSchema = Schema.Struct({
  wallet_transaction_payment_details: Schema.Struct({
    lago_customer_id: Schema.String.annotate({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_wallet_transaction_id: Schema.String.annotate({
      description:
        "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
      jsonSchemaExamples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
    }),
    external_customer_id: Schema.String.annotate({
      description: 'The customer external unique identifier (provided by your own application)',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    payment_provider: Schema.String.annotate({
      description: 'The Payment Provider name linked to the Customer.',
      jsonSchemaExamples: ['stripe'],
    }),
    payment_url: Schema.String.annotate({
      description: 'The generated Payment URL for the Wallet transaction.',
      jsonSchemaExamples: ['https://foo.bar'],
    }),
  }),
})
  .annotate({ description: 'The payment details generated for a wallet transaction.' })
  .annotate({ identifier: 'WalletTransactionPaymentUrl' })

export type WalletTransactionPaymentUrl = Schema.Schema.Type<
  typeof WalletTransactionPaymentUrlSchema
>

export const WalletTransactionConsumptionObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount consumed from the inbound wallet transaction, expressed in cents.',
    jsonSchemaExamples: [5000],
  }),
  credit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The amount consumed from the inbound wallet transaction, expressed in credits.',
    jsonSchemaExamples: ['5.0'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  wallet_transaction: WalletTransactionObjectSchema,
}).annotate({ identifier: 'WalletTransactionConsumptionObject' })

export type WalletTransactionConsumptionObject = Schema.Schema.Type<
  typeof WalletTransactionConsumptionObjectSchema
>

export const WalletTransactionConsumptionsSchema = Schema.Struct({
  wallet_transaction_consumptions: Schema.Array(WalletTransactionConsumptionObjectSchema),
}).annotate({ identifier: 'WalletTransactionConsumptions' })

export type WalletTransactionConsumptions = Schema.Schema.Type<
  typeof WalletTransactionConsumptionsSchema
>

export const WalletTransactionConsumptionsPaginatedSchema = (() => {
  const M0 = WalletTransactionConsumptionsSchema
  const M1 = Schema.Struct({ meta: PaginationMetaSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WalletTransactionConsumptionsPaginated' })

export type WalletTransactionConsumptionsPaginated = Schema.Schema.Type<
  typeof WalletTransactionConsumptionsPaginatedSchema
>

export const WalletTransactionFundingObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the wallet transaction funding within the Lago application.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount funded from the inbound wallet transaction, expressed in cents.',
    jsonSchemaExamples: [5000],
  }),
  credit_amount: Schema.String.check(Schema.isPattern(/^[0-9]+.?[0-9]*$/)).annotate({
    description: 'The amount funded from the inbound wallet transaction, expressed in credits.',
    jsonSchemaExamples: ['5.0'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  wallet_transaction: WalletTransactionObjectSchema,
}).annotate({ identifier: 'WalletTransactionFundingObject' })

export type WalletTransactionFundingObject = Schema.Schema.Type<
  typeof WalletTransactionFundingObjectSchema
>

export const WalletTransactionFundingsSchema = Schema.Struct({
  wallet_transaction_fundings: Schema.Array(WalletTransactionFundingObjectSchema),
}).annotate({ identifier: 'WalletTransactionFundings' })

export type WalletTransactionFundings = Schema.Schema.Type<typeof WalletTransactionFundingsSchema>

export const WalletTransactionFundingsPaginatedSchema = (() => {
  const M0 = WalletTransactionFundingsSchema
  const M1 = Schema.Struct({ meta: PaginationMetaSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WalletTransactionFundingsPaginated' })

export type WalletTransactionFundingsPaginated = Schema.Schema.Type<
  typeof WalletTransactionFundingsPaginatedSchema
>

export const WalletTransactionsPaginatedSchema = (() => {
  const M0 = WalletTransactionsSchema
  const M1 = Schema.Struct({ meta: PaginationMetaSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WalletTransactionsPaginated' })

export type WalletTransactionsPaginated = Schema.Schema.Type<
  typeof WalletTransactionsPaginatedSchema
>

export const WebhookPublicKeyObjectSchema = Schema.Struct({
  public_key: Schema.String.annotate({
    description:
      'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
    jsonSchemaExamples: [
      'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
    ],
  }),
}).annotate({ identifier: 'WebhookPublicKeyObject' })

export type WebhookPublicKeyObject = Schema.Schema.Type<typeof WebhookPublicKeyObjectSchema>

export const WebhookPublicKeySchema = Schema.Struct({
  webhook: WebhookPublicKeyObjectSchema,
}).annotate({ identifier: 'WebhookPublicKey' })

export type WebhookPublicKey = Schema.Schema.Type<typeof WebhookPublicKeySchema>

export const WebhookEndpointSigningKeyObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the signing key, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  secret_key: Schema.String.check(Schema.isPattern(/^whsec_/)).annotate({
    description:
      'The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.',
    jsonSchemaExamples: ['whsec_ZmFrZS1zZWNyZXQtZm9yLWRvY3VtZW50YXRpb24tb25seQ=='],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
}).annotate({ identifier: 'WebhookEndpointSigningKeyObject' })

export type WebhookEndpointSigningKeyObject = Schema.Schema.Type<
  typeof WebhookEndpointSigningKeyObjectSchema
>

export const WebhookEndpointObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  webhook_url: Schema.String.annotate({
    description: 'The URL of the webhook endpoint.',
    jsonSchemaExamples: ['https://foo.bar'],
  }),
  signature_algo: Schema.Literals(['jwt', 'hmac', 'standard_webhooks']).annotate({
    description: 'The algorithm used to sign the webhook payload.',
    jsonSchemaExamples: ['hmac'],
  }),
  name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the webhook endpoint.',
    jsonSchemaExamples: ['EC2-production'],
  }),
  event_types: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description:
      'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
    jsonSchemaExamples: [['invoice.voided', 'customer.created']],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    jsonSchemaExamples: ['2022-04-29T08:59:51Z'],
  }),
  signing_keys: Schema.optionalKey(
    Schema.Array(WebhookEndpointSigningKeyObjectSchema).annotate({
      description:
        'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
    }),
  ),
}).annotate({ identifier: 'WebhookEndpointObject' })

export type WebhookEndpointObject = Schema.Schema.Type<typeof WebhookEndpointObjectSchema>

export const WebhookEndpointsPaginatedSchema = Schema.Struct({
  webhook_endpoints: Schema.Array(WebhookEndpointObjectSchema),
  meta: PaginationMetaSchema,
}).annotate({ identifier: 'WebhookEndpointsPaginated' })

export type WebhookEndpointsPaginated = Schema.Schema.Type<typeof WebhookEndpointsPaginatedSchema>

export const WebhookEndpointCreateInputSchema = Schema.Struct({
  webhook_endpoint: Schema.Struct({
    webhook_url: Schema.String.annotate({
      description:
        'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
      jsonSchemaExamples: ['https://foo.bar'],
    }),
    signature_algo: Schema.NullOr(Schema.Literals(['jwt', 'hmac', 'standard_webhooks']))
      .pipe(Schema.withDecodingDefault(Effect.succeed('jwt')))
      .annotate({
        description:
          'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
        jsonSchemaExamples: ['hmac'],
      }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the webhook endpoint.',
        jsonSchemaExamples: ['EC2-production'],
      }),
    ),
    event_types: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        jsonSchemaExamples: [['invoice.voided', 'customer.created']],
      }),
    ),
  }),
}).annotate({ identifier: 'WebhookEndpointCreateInput' })

export type WebhookEndpointCreateInput = Schema.Schema.Type<typeof WebhookEndpointCreateInputSchema>

export const WebhookEndpointSchema = Schema.Struct({
  webhook_endpoint: WebhookEndpointObjectSchema,
}).annotate({ identifier: 'WebhookEndpoint' })

export type WebhookEndpoint = Schema.Schema.Type<typeof WebhookEndpointSchema>

export const WebhookEndpointUpdateInputSchema = Schema.Struct({
  webhook_endpoint: Schema.Struct({
    webhook_url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        jsonSchemaExamples: ['https://foo.bar'],
      }),
    ),
    signature_algo: Schema.optionalKey(
      Schema.Literals(['jwt', 'hmac', 'standard_webhooks']).annotate({
        description:
          "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
        jsonSchemaExamples: ['hmac'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the webhook endpoint.',
        jsonSchemaExamples: ['EC2-production'],
      }),
    ),
    event_types: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description:
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        jsonSchemaExamples: [['invoice.voided', 'customer.created']],
      }),
    ),
  }),
}).annotate({ identifier: 'WebhookEndpointUpdateInput' })

export type WebhookEndpointUpdateInput = Schema.Schema.Type<typeof WebhookEndpointUpdateInputSchema>

export const AlertCrossedThresholdObjectSchema = Schema.Struct({
  code: Schema.NullOr(Schema.String).annotate({
    description:
      'Code identifying the threshold inside the alert. Null when the threshold has no code.',
    jsonSchemaExamples: ['warn'],
  }),
  value: Schema.String.check(Schema.isPattern(/^-?[0-9]+(\.[0-9]+)?$/)).annotate({
    description:
      'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    jsonSchemaExamples: ['99.0'],
  }),
  recurring: Schema.Boolean.annotate({
    description:
      'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
    jsonSchemaExamples: [false],
  }),
})
  .annotate({
    description: 'A threshold line of the alert, as it was recorded when the webhook was sent.',
  })
  .annotate({ identifier: 'AlertCrossedThresholdObject' })

export type AlertCrossedThresholdObject = Schema.Schema.Type<
  typeof AlertCrossedThresholdObjectSchema
>

export const ResolvedAlertObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the resolution, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_alert_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the alert, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_subscription_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  lago_wallet_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    jsonSchemaExamples: [null],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['cust_1234567890'],
  }),
  billable_metric_code: Schema.NullOr(Schema.String).annotate({
    description:
      'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    jsonSchemaExamples: ['storage_usage'],
  }),
  alert_type: Schema.Literals([
    'current_usage_amount',
    'billable_metric_current_usage_amount',
    'billable_metric_current_usage_units',
    'lifetime_usage_amount',
    'billable_metric_lifetime_usage_units',
    'wallet_balance_amount',
    'wallet_credits_balance',
    'wallet_ongoing_balance_amount',
    'wallet_credits_ongoing_balance',
  ]).annotate({
    description: 'The type of the resolved alert.',
    jsonSchemaExamples: ['billable_metric_current_usage_amount'],
  }),
  alert_code: Schema.String.annotate({
    description: 'Unique code used to identify the alert.',
    jsonSchemaExamples: ['storage_threshold_alert'],
  }),
  alert_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the alert.',
    jsonSchemaExamples: ['Storage Usage Alert'],
  }),
  current_value: Schema.String.annotate({
    description:
      'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['700.0'],
  }),
  previous_value: Schema.String.annotate({
    description:
      'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['1200.0'],
  }),
  recovered_thresholds: Schema.Array(AlertCrossedThresholdObjectSchema).annotate({
    description:
      'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
  }),
  in_alarm_thresholds: Schema.Array(Schema.String).annotate({
    description:
      'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
    jsonSchemaExamples: [['warning']],
  }),
  fully_resolved: Schema.Boolean.annotate({
    description:
      'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
    jsonSchemaExamples: [false],
  }),
  reason: Schema.Literals(['recovered', 'threshold_updated', 'threshold_removed']).annotate({
    description:
      'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
    jsonSchemaExamples: ['recovered'],
  }),
  resolved_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when Lago resolved the alert.',
    jsonSchemaExamples: ['2025-05-19T10:04:21Z'],
  }),
}).annotate({ identifier: 'ResolvedAlertObject' })

export type ResolvedAlertObject = Schema.Schema.Type<typeof ResolvedAlertObjectSchema>

export const TriggeredAlertObjectSchema = Schema.Struct({
  lago_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the triggered alert, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_organization_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the organization, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_alert_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier of the alert, created by Lago.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_subscription_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_subscription_id: Schema.NullOr(Schema.String).annotate({
    description:
      'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    jsonSchemaExamples: ['sub_1234567890'],
  }),
  lago_wallet_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['cust_1234567890'],
  }),
  billable_metric_code: Schema.NullOr(Schema.String).annotate({
    description:
      'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    jsonSchemaExamples: ['storage_usage'],
  }),
  alert_type: Schema.Literals([
    'current_usage_amount',
    'billable_metric_current_usage_amount',
    'billable_metric_current_usage_units',
    'lifetime_usage_amount',
    'billable_metric_lifetime_usage_units',
    'wallet_balance_amount',
    'wallet_credits_balance',
    'wallet_ongoing_balance_amount',
    'wallet_credits_ongoing_balance',
  ]).annotate({
    description: 'The type of alert triggered.',
    jsonSchemaExamples: ['billable_metric_current_usage_amount'],
  }),
  alert_code: Schema.String.annotate({
    description: 'Unique code used to identify the alert triggered.',
    jsonSchemaExamples: ['storage_threshold_alert'],
  }),
  alert_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the alert triggered.',
    jsonSchemaExamples: ['Storage Usage Alert'],
  }),
  current_value: Schema.String.annotate({
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['1200.0'],
  }),
  previous_value: Schema.String.annotate({
    description:
      'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
    jsonSchemaExamples: ['900.0'],
  }),
  triggered_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time in UTC (ISO 8601) when the system triggered the alert.',
    jsonSchemaExamples: ['2025-05-19T10:04:21Z'],
  }),
  crossed_thresholds: Schema.Array(AlertCrossedThresholdObjectSchema).annotate({
    description:
      'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
  }),
}).annotate({ identifier: 'TriggeredAlertObject' })

export type TriggeredAlertObject = Schema.Schema.Type<typeof TriggeredAlertObjectSchema>

export const CustomerIntegrationErrorObjectSchema = Schema.Struct({
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  accounting_provider: Schema.Literals(['anrok', 'hubspot', 'netsuite', 'xero']).annotate({
    description:
      'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
    jsonSchemaExamples: ['netsuite'],
  }),
  accounting_provider_code: Schema.String.annotate({
    description: 'Code of the accounting provider',
    jsonSchemaExamples: ['Netsuite Prod'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]),
}).annotate({ identifier: 'CustomerIntegrationErrorObject' })

export type CustomerIntegrationErrorObject = Schema.Schema.Type<
  typeof CustomerIntegrationErrorObjectSchema
>

export const CustomerPaymentProviderErrorObjectSchema = Schema.Struct({
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  payment_provider: Schema.Literals([
    'adyen',
    'cashfree',
    'flutterwave',
    'gocardless',
    'moneyhash',
    'stripe',
  ]).annotate({
    description: 'The type of payment provider the customer is attached to.',
    jsonSchemaExamples: ['stripe'],
  }),
  payment_provider_code: Schema.NullOr(Schema.String).annotate({
    description:
      'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
    jsonSchemaExamples: ['stripe-eu-1'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]).annotate({
    description:
      'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
  }),
}).annotate({ identifier: 'CustomerPaymentProviderErrorObject' })

export type CustomerPaymentProviderErrorObject = Schema.Schema.Type<
  typeof CustomerPaymentProviderErrorObjectSchema
>

export const CustomerTaxProviderErrorObjectSchema = Schema.Struct({
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  tax_provider: Schema.Literals(['anrok', 'avalara']).annotate({
    description: 'The type of tax provider',
    jsonSchemaExamples: ['anrok'],
  }),
  tax_provider_code: Schema.String.annotate({
    description: 'Code of the tax provider',
    jsonSchemaExamples: ['Anrok Prod'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]),
}).annotate({ identifier: 'CustomerTaxProviderErrorObject' })

export type CustomerTaxProviderErrorObject = Schema.Schema.Type<
  typeof CustomerTaxProviderErrorObjectSchema
>

export const CustomerViesCheckObjectSchema = (() => {
  const M0 = CustomerBaseObjectSchema
  const M1 = Schema.Struct({
    vies_check: Schema.optionalKey(
      Schema.Struct({
        valid: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
            jsonSchemaExamples: [true],
          }),
        ),
        valid_format: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
            jsonSchemaExamples: [true],
          }),
        ),
        error: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Message returned when the VIES service could not be reached. Sent only in that case.',
            jsonSchemaExamples: ['The VIES web service returned the error: rate limit exceeded'],
          }),
        ),
      }).annotate({
        description:
          'Result of the VIES lookup. When VIES answers with a match, the object also carries the details returned by VIES, such as the country code and the VAT number.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CustomerViesCheckObject' })

export type CustomerViesCheckObject = Schema.Schema.Type<typeof CustomerViesCheckObjectSchema>

export const CreditNotePaymentProviderRefundErrorSchema = Schema.Struct({
  lago_credit_note_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  provider_customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the customer within the payment provider',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  ),
  payment_provider: Schema.Literals(['adyen', 'cashfree', 'gocardless', 'stripe']).annotate({
    description: 'The type of payment provider code',
    jsonSchemaExamples: ['stripe'],
  }),
  payment_provider_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of the payment provider',
      jsonSchemaExamples: ['Stripe Prod'],
    }),
  ),
  provider_error: Schema.optionalKey(Schema.Union([Schema.String, Schema.Unknown])),
}).annotate({ identifier: 'CreditNotePaymentProviderRefundError' })

export type CreditNotePaymentProviderRefundError = Schema.Schema.Type<
  typeof CreditNotePaymentProviderRefundErrorSchema
>

export const OverdueBalancePerCurrencyObjectSchema = Schema.Struct({
  amount_cents: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The amount of the overdue balance for this currency, expressed in cents.',
    jsonSchemaExamples: [120],
  }),
  currency: CurrencySchema.annotate({
    description: 'The currency of the overdue balance.',
    jsonSchemaExamples: ['EUR'],
  }),
}).annotate({ identifier: 'OverdueBalancePerCurrencyObject' })

export type OverdueBalancePerCurrencyObject = Schema.Schema.Type<
  typeof OverdueBalancePerCurrencyObjectSchema
>

export const DunningCampaignFinishedObjectSchema = Schema.Struct({
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application).',
    jsonSchemaExamples: ['cus_0987654321'],
  }),
  dunning_campaign_code: Schema.String.annotate({
    description: 'Unique code used to identify the dunning campaign that finished.',
    jsonSchemaExamples: ['dun_code_1234'],
  }),
  overdue_balance_cents: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
    jsonSchemaExamples: [120],
  }),
  overdue_balance_currency: CurrencySchema.annotate({
    description: 'The currency of the customer, which is the currency of `overdue_balance_cents`.',
    jsonSchemaExamples: ['EUR'],
  }),
  overdue_balances: Schema.Array(OverdueBalancePerCurrencyObjectSchema).annotate({
    description: 'Overdue balance broken down per currency.',
  }),
}).annotate({ identifier: 'DunningCampaignFinishedObject' })

export type DunningCampaignFinishedObject = Schema.Schema.Type<
  typeof DunningCampaignFinishedObjectSchema
>

export const EventErrorsObjectSchema = Schema.Struct({
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code. It will always be 422',
    jsonSchemaExamples: [422],
  }),
  error: Schema.String.annotate({
    description: 'HTTP error description. It will always be "Unprocessable entity"',
    jsonSchemaExamples: ['Unprocessable entity'],
  }),
  message: Schema.String.annotate({
    description:
      'The validation errors that were detected on the event, serialized as a JSON string.',
    jsonSchemaExamples: ['{"target_wallet_code":["target_wallet_code_not_found"]}'],
  }),
  event: EventObjectSchema,
}).annotate({ identifier: 'EventErrorsObject' })

export type EventErrorsObject = Schema.Schema.Type<typeof EventErrorsObjectSchema>

export const EventsErrorsObjectSchema = Schema.Struct({
  invalid_code: Schema.Array(Schema.String).annotate({
    description: 'List of event transaction_id with an invalid code',
    jsonSchemaExamples: [['transaction_1234567890']],
  }),
  missing_aggregation_property: Schema.Array(Schema.String).annotate({
    description: 'List of event transaction_id with a missing aggregation property',
    jsonSchemaExamples: [['transaction_1234567890']],
  }),
  invalid_filter_values: Schema.Array(Schema.String).annotate({
    description: 'List of event transaction_id with invalid filter values',
    jsonSchemaExamples: [['transaction_1234567890']],
  }),
  missing_group_key: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description:
      '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
    jsonSchemaExamples: [null],
    jsonSchemaDeprecated: true,
  }),
}).annotate({ identifier: 'EventsErrorsObject' })

export type EventsErrorsObject = Schema.Schema.Type<typeof EventsErrorsObjectSchema>

export const FeeTaxProviderErrorObjectSchema = Schema.Struct({
  tax_provider_code: Schema.String.annotate({
    description: 'Code of the tax provider connection that returned the error.',
    jsonSchemaExamples: ['Anrok Prod'],
  }),
  lago_charge_id: Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
    description: 'Unique identifier assigned to the charge that the fee belongs to',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  event_transaction_id: Schema.NullOr(Schema.String).annotate({
    description:
      'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
    jsonSchemaExamples: ['transaction_1234567890'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]),
}).annotate({ identifier: 'FeeTaxProviderErrorObject' })

export type FeeTaxProviderErrorObject = Schema.Schema.Type<typeof FeeTaxProviderErrorObjectSchema>

export const InvoicePaymentDisputeLostObjectSchema = Schema.Struct({
  invoice: InvoiceObjectSchema.annotate({
    description: 'The invoice whose payment dispute was lost.',
  }),
  provider_error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
      jsonSchemaExamples: ['fraudulent'],
    }),
  ),
}).annotate({ identifier: 'InvoicePaymentDisputeLostObject' })

export type InvoicePaymentDisputeLostObject = Schema.Schema.Type<
  typeof InvoicePaymentDisputeLostObjectSchema
>

export const InvoicePaymentFailureObjectSchema = Schema.Struct({
  lago_invoice_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  provider_customer_id: Schema.NullOr(Schema.String).annotate({
    description:
      'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  payment_provider: Schema.NullOr(
    Schema.Literals(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe']),
  ).annotate({
    description:
      'The payment provider of the customer. It is `null` when the customer has no payment provider.',
    jsonSchemaExamples: ['stripe'],
  }),
  payment_provider_code: Schema.NullOr(Schema.String).annotate({
    description:
      'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
    jsonSchemaExamples: ['stripe-eu-1'],
  }),
  provider_error: Schema.Union([
    Schema.Null,
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The error message returned by the payment provider.',
          jsonSchemaExamples: ['Your card was declined.'],
        }),
      ),
      error_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The error code returned by the payment provider.',
          jsonSchemaExamples: ['card_declined'],
        }),
      ),
    }),
  ]).annotate({
    description:
      'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
  }),
  error_details: Schema.NullOr(Schema.Unknown).annotate({
    description:
      'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
    jsonSchemaExamples: [{ code: 'customer_must_have_payment_provider' }],
  }),
}).annotate({ identifier: 'InvoicePaymentFailureObject' })

export type InvoicePaymentFailureObject = Schema.Schema.Type<
  typeof InvoicePaymentFailureObjectSchema
>

export const IntegrationProviderErrorObjectSchema = Schema.Struct({
  lago_integration_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  provider: Schema.String.annotate({
    description: 'The type of integration provider',
    jsonSchemaExamples: ['netsuite'],
  }),
  provider_code: Schema.String.annotate({
    description: 'Unique code used to identify an integration connection.',
    jsonSchemaExamples: ['netsuite-eu-1'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]),
}).annotate({ identifier: 'IntegrationProviderErrorObject' })

export type IntegrationProviderErrorObject = Schema.Schema.Type<
  typeof IntegrationProviderErrorObjectSchema
>

export const PaymentProviderErrorObjectSchema = Schema.Struct({
  lago_payment_provider_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  payment_provider_name: Schema.String.annotate({
    description: 'The name of the payment provider connection.',
    jsonSchemaExamples: ['Stripe Prod'],
  }),
  payment_provider_code: Schema.String.annotate({
    description: 'Code of the payment provider connection.',
    jsonSchemaExamples: ['stripe'],
  }),
  source: Schema.Literal('stripe').annotate({
    description: 'The payment provider that raised the error.',
    jsonSchemaExamples: ['stripe'],
  }),
  action: Schema.Literal('payment_provider.register_webhook').annotate({
    description: 'The action that was being performed when the error occurred.',
    jsonSchemaExamples: ['payment_provider.register_webhook'],
  }),
  provider_error: Schema.Union([Schema.String, Schema.Unknown]).annotate({
    description:
      'The error returned by the payment provider. It carries a `message` and a `code` key.',
  }),
}).annotate({ identifier: 'PaymentProviderErrorObject' })

export type PaymentProviderErrorObject = Schema.Schema.Type<typeof PaymentProviderErrorObjectSchema>

export const PaymentRequestPaymentFailureObjectSchema = Schema.Struct({
  lago_payment_request_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_invoice_ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
    description:
      'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
    jsonSchemaExamples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  provider_customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the customer within the payment provider',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  ),
  payment_provider: Schema.Literals([
    'adyen',
    'cashfree',
    'gocardless',
    'moneyhash',
    'stripe',
  ]).annotate({ description: 'The type of payment provider', jsonSchemaExamples: ['stripe'] }),
  payment_provider_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of the payment provider',
      jsonSchemaExamples: ['Stripe Prod'],
    }),
  ),
  provider_error: Schema.optionalKey(Schema.Union([Schema.String, Schema.Unknown])),
}).annotate({ identifier: 'PaymentRequestPaymentFailureObject' })

export type PaymentRequestPaymentFailureObject = Schema.Schema.Type<
  typeof PaymentRequestPaymentFailureObjectSchema
>

export const QuoteWithVersionObjectSchema = (() => {
  const M0 = QuoteBaseObjectSchema
  const M1 = Schema.Struct({
    version: QuoteVersionObjectSchema.annotate({
      description:
        'The version of the quote the event happened to. It is not necessarily the current version of the quote, as a `quote.voided` event triggered by a clone names the version that was voided while the quote already carries its replacement. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'QuoteWithVersionObject' })

export type QuoteWithVersionObject = Schema.Schema.Type<typeof QuoteWithVersionObjectSchema>

export const SubscriptionWithCustomerObjectSchema = (() => {
  const M0 = SubscriptionObjectSchema
  const M1 = Schema.Struct({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    entitlements: Schema.optionalKey(
      Schema.Array(SubscriptionEntitlementObjectSchema).annotate({
        description:
          'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SubscriptionWithCustomerObject' })

export type SubscriptionWithCustomerObject = Schema.Schema.Type<
  typeof SubscriptionWithCustomerObjectSchema
>

export const SubscriptionWithThresholdObjectSchema = (() => {
  const M0 = SubscriptionObjectSchema
  const M1 = Schema.Struct({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    usage_threshold: UsageThresholdObjectSchema,
    applicable_usage_thresholds: Schema.Array(ApplicableUsageThresholdSchema).annotate({
      description: 'List of usage thresholds applicable to this subscription.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SubscriptionWithThresholdObject' })

export type SubscriptionWithThresholdObject = Schema.Schema.Type<
  typeof SubscriptionWithThresholdObjectSchema
>

export const WalletTransactionObjectExtendedSchema = (() => {
  const M0 = WalletTransactionObjectSchema
  const M1 = Schema.Struct({ wallet: WalletObjectSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'WalletTransactionObjectExtended' })

export type WalletTransactionObjectExtended = Schema.Schema.Type<
  typeof WalletTransactionObjectExtendedSchema
>

export const WalletTransactionPaymentFailureObjectSchema = Schema.Struct({
  lago_wallet_transaction_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  lago_customer_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
  }),
  external_customer_id: Schema.String.annotate({
    description: 'The customer external unique identifier (provided by your own application)',
    jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
  }),
  provider_customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier of the customer within the payment provider',
      jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  ),
  payment_provider: Schema.Literals([
    'adyen',
    'cashfree',
    'gocardless',
    'moneyhash',
    'stripe',
  ]).annotate({ description: 'The type of payment provider', jsonSchemaExamples: ['stripe'] }),
  payment_provider_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of the payment provider',
      jsonSchemaExamples: ['Stripe Prod'],
    }),
  ),
  provider_error: Schema.optionalKey(Schema.Union([Schema.String, Schema.Unknown])),
}).annotate({ identifier: 'WalletTransactionPaymentFailureObject' })

export type WalletTransactionPaymentFailureObject = Schema.Schema.Type<
  typeof WalletTransactionPaymentFailureObjectSchema
>

export const SubscriptionSchema = Schema.Struct({
  subscription: SubscriptionObjectSchema,
}).annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionEntitlementSchema = Schema.Struct({
  entitlement: SubscriptionEntitlementObjectSchema,
}).annotate({ identifier: 'SubscriptionEntitlement' })

export type SubscriptionEntitlement = Schema.Schema.Type<typeof SubscriptionEntitlementSchema>

export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const PerPageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [20] }),
  ),
)
export const ExternalCustomerIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
)
export const ExternalSubscriptionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
)
export const BillingEntityCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] })),
)
export const MonthsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt())
      .annotate({ jsonSchemaExamples: [12] }),
  ),
)
export const PurchaseOrderNumberParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] })),
)
export const ExternalCustomerIdPathParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
)
export const CurrencyParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
)
export const PaymentStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['pending', 'failed', 'succeeded']).annotate({
      jsonSchemaExamples: ['pending'],
    }),
  ),
)
export const WalletCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] })),
)
export const LagoInvoiceIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const LagoOrderFormIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const LagoOrderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const PlanCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['startup'] })),
)
export const ChargeCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
  ),
)
export const ChargeFilterIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const FixedChargeCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] })),
)
export const LagoQuoteIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const LagoQuoteVersionIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const SubscriptionStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
      .annotate({ jsonSchemaExamples: ['active'] }),
  ),
)
export const SubscriptionExternalIdPathParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] })),
)
export const WebhookSignatureParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='],
    }),
  ),
)
export const WebhookSignatureAlgorithmParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['jwt', 'hmac']).annotate({ jsonSchemaExamples: ['hmac'] }),
  ),
)
export const WebhookUniqueKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const StandardWebhooksIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  ),
)
export const StandardWebhooksTimestampParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      jsonSchemaExamples: ['1651222791'],
    }),
  ),
)
export const StandardWebhooksSignatureParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^v1,/)).annotate({
      jsonSchemaExamples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='],
    }),
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const UnauthorizedResponse = {
  description: 'Unauthorized error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorUnauthorizedSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorForbiddenSchema)) },
  },
}
export const BadRequestResponse = {
  description: 'Bad Request error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorBadRequestSchema)) },
  },
}
export const UnprocessableEntityResponse = {
  description: 'Unprocessable entity error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ApiErrorUnprocessableEntitySchema)),
    },
  },
}
export const NotFoundResponse = {
  description: 'Not Found error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorNotFoundSchema)) },
  },
}
export const NotAllowedResponse = {
  description: 'Not Allowed error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiErrorNotAllowedSchema)) },
  },
}
