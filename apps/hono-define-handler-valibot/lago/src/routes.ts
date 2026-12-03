import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CurrencySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['USD'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const PaymentTermObjectSchema = v.pipe(
  v.object({
    term_type: v.pipe(
      v.picklist([
        'due_on_receipt',
        'net',
        'end_of_month',
        'net_end_of_month',
        'days_end_of_month',
        'day_of_month',
      ]),
      v.description(
        'The type of payment term. It decides which other fields are accepted and returned.',
      ),
      v.metadata({ examples: ['net'] }),
    ),
    days: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365)),
        v.description(
          'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    day_of_month: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31)),
        v.description(
          'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
        ),
        v.metadata({ examples: [15] }),
      ),
    ),
    month_offset: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(12)), 1),
      v.description(
        'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.description(
    'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
  ),
)

export type PaymentTermObject = v.InferOutput<typeof PaymentTermObjectSchema>

export const CountryOrNullSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.metadata({ examples: ['US'] }),
)

export type CountryOrNull = v.InferOutput<typeof CountryOrNullSchema>

export const TimezoneSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['America/Los_Angeles'] }),
)

export type Timezone = v.InferOutput<typeof TimezoneSchema>

export const BillingEntityObjectSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('A unique identifier for the billing entity in the Lago application'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description('The unique code of the billing entity'),
      v.metadata({ examples: ['acme_corp'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the billing entity'),
      v.metadata({ examples: ['Acme Corp'] }),
    ),
    default_currency: v.pipe(
      CurrencySchema,
      v.description('The default currency of the billing entity'),
      v.metadata({ examples: ['USD'] }),
    ),
    document_locale: v.pipe(
      v.string(),
      v.description(
        'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
      ),
      v.metadata({ examples: ['en'] }),
    ),
    document_numbering: v.pipe(
      v.picklist(['per_customer', 'per_billing_entity']),
      v.description(
        'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
      ),
      v.metadata({ examples: ['per_customer'] }),
    ),
    document_number_prefix: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
      ),
      v.metadata({ examples: ['ABC-123'] }),
    ),
    finalize_zero_amount_invoice: v.pipe(
      v.boolean(),
      v.description('Whether to finalize invoices with zero amount for this billing entity'),
      v.metadata({ examples: [true] }),
    ),
    invoice_footer: v.pipe(
      v.nullable(v.string()),
      v.description('The footer text to be displayed on invoices for this billing entity'),
      v.metadata({ examples: ['Thank you for your business'] }),
    ),
    invoice_grace_period: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The grace period (in days) for invoice finalization'),
      v.metadata({ examples: [0] }),
    ),
    subscription_invoice_issuing_date_anchor: v.pipe(
      v.optional(v.picklist(['current_period_end', 'next_period_start']), 'next_period_start'),
      v.description(
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      ),
    ),
    subscription_invoice_issuing_date_adjustment: v.pipe(
      v.optional(
        v.picklist(['align_with_finalization_date', 'keep_anchor']),
        'align_with_finalization_date',
      ),
      v.description(
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      ),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description(
        "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
      ),
      v.metadata({ examples: [false] }),
    ),
    payment_term: v.pipe(
      v.union([PaymentTermObjectSchema, v.null()]),
      v.description(
        'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
      ),
    ),
    net_payment_term: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
      ),
      v.metadata({ examples: [0], deprecated: true }),
    ),
    address_line1: v.pipe(
      v.nullable(v.string()),
      v.description('The first line of the billing address'),
      v.metadata({ examples: ['5230 Penfield Ave'] }),
    ),
    address_line2: v.pipe(
      v.nullable(v.string()),
      v.description('The second line of the billing address'),
      v.metadata({ examples: ['Suite 100'] }),
    ),
    phone: v.pipe(
      v.nullable(v.string()),
      v.description('The phone number of the billing entity'),
      v.metadata({ examples: ['1-171-883-3711 x245'] }),
    ),
    city: v.pipe(
      v.nullable(v.string()),
      v.description('The city of the billing address'),
      v.metadata({ examples: ['Woodland Hills'] }),
    ),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('The state of the billing address'),
      v.metadata({ examples: ['CA'] }),
    ),
    country: v.pipe(CountryOrNullSchema, v.description('The country code of the billing address')),
    zipcode: v.pipe(
      v.nullable(v.string()),
      v.description('The zipcode of the billing address'),
      v.metadata({ examples: ['91364'] }),
    ),
    email: v.pipe(
      v.nullable(v.pipe(v.string(), v.email())),
      v.description('The email address of the billing entity'),
      v.metadata({ examples: ['billing@acme.com'] }),
    ),
    legal_name: v.pipe(
      v.nullable(v.string()),
      v.description('The legal name of the billing entity'),
      v.metadata({ examples: ['Acme Corporation'] }),
    ),
    legal_number: v.pipe(
      v.nullable(v.string()),
      v.description('The legal registration number of the billing entity'),
      v.metadata({ examples: ['US123456789'] }),
    ),
    tax_identification_number: v.pipe(
      v.nullable(v.string()),
      v.description('The tax identification number of the billing entity'),
      v.metadata({ examples: ['EU123456789'] }),
    ),
    timezone: v.pipe(
      TimezoneSchema,
      v.description('The timezone of the billing entity'),
      v.metadata({ examples: ['UTC'] }),
    ),
    email_settings: v.pipe(
      v.array(v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'])),
      v.description('The email notification settings for this billing entity'),
    ),
    eu_tax_management: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
      ),
      v.metadata({ examples: [false] }),
    ),
    einvoicing: v.pipe(
      v.boolean(),
      v.description(
        'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    logo_url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description("The URL of the billing entity's logo"),
      v.metadata({ examples: ['https://getlago.com/logo.png'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the billing entity was created'),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the billing entity was last updated'),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  }),
  v.description('Billing entity object'),
)

export type BillingEntityObject = v.InferOutput<typeof BillingEntityObjectSchema>

export const ApiErrorUnauthorizedSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [401] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
})

export type ApiErrorUnauthorized = v.InferOutput<typeof ApiErrorUnauthorizedSchema>

export const ApiErrorForbiddenSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [403] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
  code: v.pipe(v.string(), v.metadata({ examples: ['feature_unavailable'] })),
})

export type ApiErrorForbidden = v.InferOutput<typeof ApiErrorForbiddenSchema>

export const BillingEntityCreateInputSchema = v.pipe(
  v.object({
    billing_entity: v.object({
      code: v.pipe(
        v.string(),
        v.description('The unique code of the billing entity'),
        v.metadata({ examples: ['acme_corp'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the billing entity'),
        v.metadata({ examples: ['Acme Corp'] }),
      ),
      default_currency: v.optional(
        v.pipe(
          CurrencySchema,
          v.description('The default currency of the billing entity'),
          v.metadata({ examples: ['USD'] }),
        ),
      ),
      document_numbering: v.optional(
        v.pipe(
          v.picklist(['per_customer', 'per_billing_entity']),
          v.description(
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
          ),
        ),
      ),
      document_number_prefix: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10))),
          v.description(
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
          ),
          v.metadata({ examples: ['ABC-123'] }),
        ),
      ),
      finalize_zero_amount_invoice: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to finalize invoices with zero amount for this billing entity'),
          v.metadata({ examples: [true] }),
        ),
      ),
      billing_configuration: v.optional(
        v.object({
          invoice_footer: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(600)),
              v.description(
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              ),
              v.metadata({ examples: ['Thank you for your business'] }),
            ),
          ),
          document_locale: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              ),
              v.metadata({ examples: ['en'] }),
            ),
          ),
          invoice_grace_period: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              ),
              v.metadata({ examples: [0] }),
            ),
          ),
          subscription_invoice_issuing_date_anchor: v.pipe(
            v.optional(
              v.picklist(['current_period_end', 'next_period_start']),
              'next_period_start',
            ),
            v.description(
              "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
            ),
          ),
          subscription_invoice_issuing_date_adjustment: v.pipe(
            v.optional(
              v.picklist(['align_with_finalization_date', 'keep_anchor']),
              'align_with_finalization_date',
            ),
            v.description(
              'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
            ),
          ),
        }),
      ),
      payment_term: v.optional(
        v.pipe(
          v.union([PaymentTermObjectSchema, v.null()]),
          v.description(
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
          ),
        ),
      ),
      net_payment_term: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365))),
          v.description(
            '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
          ),
          v.metadata({ examples: [0], deprecated: true }),
        ),
      ),
      address_line1: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The first line of the billing address'),
          v.metadata({ examples: ['5230 Penfield Ave'] }),
        ),
      ),
      address_line2: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The second line of the billing address'),
          v.metadata({ examples: ['Suite 100'] }),
        ),
      ),
      phone: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The phone number of the billing entity'),
          v.metadata({ examples: ['1-171-883-3711 x245'] }),
        ),
      ),
      city: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The city of the billing address'),
          v.metadata({ examples: ['Woodland Hills'] }),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The state of the billing address'),
          v.metadata({ examples: ['CA'] }),
        ),
      ),
      country: v.optional(
        v.pipe(CountryOrNullSchema, v.description('The country code of the billing address')),
      ),
      zipcode: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The zipcode of the billing address'),
          v.metadata({ examples: ['91364'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('The email address of the billing entity'),
          v.metadata({ examples: ['billing@acme.com'] }),
        ),
      ),
      legal_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The legal name of the billing entity'),
          v.metadata({ examples: ['Acme Corporation'] }),
        ),
      ),
      legal_number: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The legal registration number of the billing entity'),
          v.metadata({ examples: ['US123456789'] }),
        ),
      ),
      tax_identification_number: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The tax identification number of the billing entity'),
          v.metadata({ examples: ['EU123456789'] }),
        ),
      ),
      timezone: v.optional(
        v.pipe(
          TimezoneSchema,
          v.description(
            'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
          ),
          v.metadata({ examples: ['UTC'] }),
        ),
      ),
      email_settings: v.optional(
        v.pipe(
          v.array(
            v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
          ),
          v.description(
            'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          ),
        ),
      ),
      eu_tax_management: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      einvoicing: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      logo: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
          ),
          v.metadata({ examples: ['data:image/png;base64,...'] }),
        ),
      ),
    }),
  }),
  v.description('Billing entity create input'),
)

export type BillingEntityCreateInput = v.InferOutput<typeof BillingEntityCreateInputSchema>

export const ApiErrorBadRequestSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [400] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Bad request'] })),
})

export type ApiErrorBadRequest = v.InferOutput<typeof ApiErrorBadRequestSchema>

export const ApiErrorUnprocessableEntitySchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [422] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Unprocessable entity'] })),
  code: v.pipe(v.string(), v.metadata({ examples: ['validation_errors'] })),
  error_details: v.object({}),
})

export type ApiErrorUnprocessableEntity = v.InferOutput<typeof ApiErrorUnprocessableEntitySchema>

export const TaxObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the tax, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(v.string(), v.description('Name of the tax.'), v.metadata({ examples: ['TVA'] })),
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the tax associated with the API request.'),
    v.metadata({ examples: ['french_standard_vat'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Internal description of the tax.'),
    v.metadata({ examples: ['French standard VAT'] }),
  ),
  rate: v.pipe(
    v.number(),
    v.description('The percentage rate of the tax.'),
    v.metadata({ examples: [20] }),
  ),
  applied_to_organization: v.pipe(
    v.boolean(),
    v.description(
      "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
    ),
    v.metadata({ examples: [true], deprecated: true }),
  ),
  applied_to_billing_entities_codes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
      ),
      v.metadata({ examples: [['acme_corp', 'foo_bar']] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date of the tax.'),
    v.metadata({ examples: ['2023-07-06T14:35:58Z'] }),
  ),
})

export type TaxObject = v.InferOutput<typeof TaxObjectSchema>

export const InvoiceCustomSectionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the invoice custom section.'),
    v.metadata({ examples: ['EU Bank Details'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code identifying the invoice custom section for the API request.'),
    v.metadata({ examples: ['eu_bank_details'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Internal description of the invoice custom section.'),
      v.metadata({ examples: ['This section contains the bank details for EU customers.'] }),
    ),
  ),
  details: v.optional(
    v.pipe(
      v.string(),
      v.description('The value shown on the invoice PDF.'),
      v.metadata({ examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'] }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the invoice custom section displayed on the invoice.'),
      v.metadata({ examples: ['Bank Details:'] }),
    ),
  ),
  applied_to_organization: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      ),
      v.metadata({ examples: [true], deprecated: true }),
    ),
  ),
  organization_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier for the organization associated with the invoice custom section.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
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
      v.description('Creation date of the tax.'),
      v.metadata({ examples: ['2023-07-06T14:35:58Z'] }),
    ),
  ),
})

export type InvoiceCustomSectionObject = v.InferOutput<typeof InvoiceCustomSectionObjectSchema>

export const BillingEntityObjectExtendedSchema = v.intersect([
  BillingEntityObjectSchema,
  v.partial(
    v.object({
      taxes: v.array(TaxObjectSchema),
      selected_invoice_custom_sections: v.array(InvoiceCustomSectionObjectSchema),
    }),
  ),
])

export type BillingEntityObjectExtended = v.InferOutput<typeof BillingEntityObjectExtendedSchema>

export const ApiErrorNotFoundSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [404] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Not Found'] })),
  code: v.pipe(v.string(), v.metadata({ examples: ['object_not_found'] })),
})

export type ApiErrorNotFound = v.InferOutput<typeof ApiErrorNotFoundSchema>

export const TaxCodesSchema = v.pipe(
  v.array(v.string()),
  v.description('List of unique code used to identify the taxes.'),
  v.metadata({ examples: [['french_standard_vat']] }),
)

export type TaxCodes = v.InferOutput<typeof TaxCodesSchema>

export const BillingEntityUpdateInputSchema = v.pipe(
  v.object({
    billing_entity: v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the billing entity'),
          v.metadata({ examples: ['Acme Corp'] }),
        ),
        default_currency: v.pipe(
          CurrencySchema,
          v.description('The default currency of the billing entity'),
          v.metadata({ examples: ['USD'] }),
        ),
        document_numbering: v.pipe(
          v.picklist(['per_customer', 'per_billing_entity']),
          v.description(
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
          ),
        ),
        document_number_prefix: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description(
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
          ),
          v.metadata({ examples: ['ABC-123'] }),
        ),
        finalize_zero_amount_invoice: v.pipe(
          v.boolean(),
          v.description('Whether to finalize invoices with zero amount for this billing entity'),
          v.metadata({ examples: [true] }),
        ),
        billing_configuration: v.object({
          invoice_footer: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(600)),
              v.description(
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              ),
              v.metadata({ examples: ['Thank you for your business'] }),
            ),
          ),
          document_locale: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              ),
              v.metadata({ examples: ['en'] }),
            ),
          ),
          invoice_grace_period: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              ),
              v.metadata({ examples: [0] }),
            ),
          ),
          subscription_invoice_issuing_date_anchor: v.pipe(
            v.optional(
              v.picklist(['current_period_end', 'next_period_start']),
              'next_period_start',
            ),
            v.description(
              "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
            ),
          ),
          subscription_invoice_issuing_date_adjustment: v.pipe(
            v.optional(
              v.picklist(['align_with_finalization_date', 'keep_anchor']),
              'align_with_finalization_date',
            ),
            v.description(
              'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
            ),
          ),
        }),
        payment_term: v.pipe(
          v.union([PaymentTermObjectSchema, v.null()]),
          v.description(
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
          ),
        ),
        net_payment_term: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365))),
          v.description(
            "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
          ),
          v.metadata({ examples: [0], deprecated: true }),
        ),
        address_line1: v.pipe(
          v.nullable(v.string()),
          v.description('The first line of the billing address'),
          v.metadata({ examples: ['5230 Penfield Ave'] }),
        ),
        address_line2: v.pipe(
          v.nullable(v.string()),
          v.description('The second line of the billing address'),
          v.metadata({ examples: ['Suite 100'] }),
        ),
        phone: v.pipe(
          v.nullable(v.string()),
          v.description('The phone number of the billing entity'),
          v.metadata({ examples: ['1-171-883-3711 x245'] }),
        ),
        city: v.pipe(
          v.nullable(v.string()),
          v.description('The city of the billing address'),
          v.metadata({ examples: ['Woodland Hills'] }),
        ),
        state: v.pipe(
          v.nullable(v.string()),
          v.description('The state of the billing address'),
          v.metadata({ examples: ['CA'] }),
        ),
        country: v.pipe(
          CountryOrNullSchema,
          v.description('The country code of the billing address'),
        ),
        zipcode: v.pipe(
          v.nullable(v.string()),
          v.description('The zipcode of the billing address'),
          v.metadata({ examples: ['91364'] }),
        ),
        email: v.pipe(
          v.nullable(v.pipe(v.string(), v.email())),
          v.description('The email address of the billing entity'),
          v.metadata({ examples: ['billing@acme.com'] }),
        ),
        legal_name: v.pipe(
          v.nullable(v.string()),
          v.description('The legal name of the billing entity'),
          v.metadata({ examples: ['Acme Corporation'] }),
        ),
        legal_number: v.pipe(
          v.nullable(v.string()),
          v.description('The legal registration number of the billing entity'),
          v.metadata({ examples: ['US123456789'] }),
        ),
        tax_identification_number: v.pipe(
          v.nullable(v.string()),
          v.description('The tax identification number of the billing entity'),
          v.metadata({ examples: ['EU123456789'] }),
        ),
        timezone: v.pipe(
          TimezoneSchema,
          v.description(
            'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
          ),
          v.metadata({ examples: ['UTC'] }),
        ),
        tax_codes: v.pipe(
          TaxCodesSchema,
          v.description(
            'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
          ),
        ),
        email_settings: v.pipe(
          v.array(
            v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
          ),
          v.description(
            'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          ),
        ),
        eu_tax_management: v.pipe(
          v.boolean(),
          v.description(
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          ),
          v.metadata({ examples: [false] }),
        ),
        einvoicing: v.pipe(
          v.boolean(),
          v.description(
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          ),
          v.metadata({ examples: [false] }),
        ),
        logo: v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description(
            'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
          ),
          v.metadata({ examples: ['data:image/png;base64,...'] }),
        ),
        invoice_custom_section_codes: v.pipe(
          v.array(v.string()),
          v.description(
            'The codes of the invoice custom section that should be associated with this billing entity',
          ),
          v.metadata({ examples: [['custom_section_1', 'custom_section_2']] }),
        ),
      }),
    ),
  }),
  v.description('Billing entity update input'),
)

export type BillingEntityUpdateInput = v.InferOutput<typeof BillingEntityUpdateInputSchema>

export const ActivityLogObjectSchema = v.object({
  activity_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  user_email: v.pipe(
    v.nullable(v.pipe(v.string(), v.email())),
    v.description(
      'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
    ),
    v.metadata({ examples: ['dinesh@piedpiper.example'] }),
  ),
  activity_type: v.pipe(
    v.string(),
    v.description('The action that was performed on the resource.'),
    v.metadata({ examples: ['billable_metric.created'] }),
  ),
  activity_source: v.pipe(
    v.picklist(['api', 'front', 'system']),
    v.description('The source that triggered the action.'),
    v.metadata({ examples: ['api'] }),
  ),
  activity_object: v.pipe(
    v.object({}),
    v.description(
      'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
    ),
    v.metadata({
      examples: [
        {
          lago_id: 'dad68bc7-c01a-4ad8-a87b-13e78693a5bc',
          plan_id: 'b9155544-e261-4e92-b54e-f65d7609294c',
        },
      ],
    }),
  ),
  activity_object_changes: v.pipe(
    v.object({}),
    v.description(
      'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
    ),
    v.metadata({ examples: [{ plan_id: '[null,"b9155544-e261-4e92-b54e-f65d7609294c"]' }] }),
  ),
  external_customer_id: v.pipe(
    v.nullable(v.string()),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  external_subscription_id: v.pipe(
    v.nullable(v.string()),
    v.description('Unique identifier assigned to the subscription in your application.'),
    v.metadata({ examples: ['external_id'] }),
  ),
  resource_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the resource the action was applied to.'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  resource_type: v.pipe(
    v.string(),
    v.description('The type of the resource the action was applied to.'),
    v.metadata({ examples: ['BillableMetric'] }),
  ),
  logged_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2025-03-31T12:31:44Z'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
})

export type ActivityLogObject = v.InferOutput<typeof ActivityLogObjectSchema>

export const PaginationMetaSchema = v.object({
  current_page: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current page.'),
    v.metadata({ examples: [2] }),
  ),
  next_page: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Next page.'),
      v.metadata({ examples: [3] }),
    ),
  ),
  prev_page: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Previous page.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  total_pages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages.'),
    v.metadata({ examples: [4] }),
  ),
  total_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of records.'),
    v.metadata({ examples: [70] }),
  ),
})

export type PaginationMeta = v.InferOutput<typeof PaginationMetaSchema>

export const ActivityLogsPaginatedSchema = v.object({
  activity_logs: v.array(ActivityLogObjectSchema),
  meta: PaginationMetaSchema,
})

export type ActivityLogsPaginated = v.InferOutput<typeof ActivityLogsPaginatedSchema>

export const ActivityLogSchema = v.object({ activity_log: ActivityLogObjectSchema })

export type ActivityLog = v.InferOutput<typeof ActivityLogSchema>

export const AddOnObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the add-on, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the add-on.'),
    v.metadata({ examples: ['Setup Fee'] }),
  ),
  invoice_display_name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
    ),
    v.metadata({ examples: ['Setup Fee (SF1)'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the add-on.'),
    v.metadata({ examples: ['setup_fee'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
    ),
    v.metadata({ examples: [50000] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the add-on.'),
    v.metadata({ examples: ['USD'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('The description of the add-on.'),
    v.metadata({ examples: ['Implementation fee for new customers.'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  taxes: v.pipe(v.array(TaxObjectSchema), v.description('All taxes applied to the add-on.')),
})

export type AddOnObject = v.InferOutput<typeof AddOnObjectSchema>

export const AddOnsPaginatedSchema = v.object({
  add_ons: v.array(AddOnObjectSchema),
  meta: PaginationMetaSchema,
})

export type AddOnsPaginated = v.InferOutput<typeof AddOnsPaginatedSchema>

export const AddOnBaseInputSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the add-on.'),
      v.metadata({ examples: ['Setup Fee'] }),
    ),
    invoice_display_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      ),
      v.metadata({ examples: ['Setup Fee (SF1)'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description('Unique code used to identify the add-on.'),
      v.metadata({ examples: ['setup_fee'] }),
    ),
    amount_cents: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description(
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
      ),
      v.metadata({ examples: [50000] }),
    ),
    amount_currency: v.pipe(
      CurrencySchema,
      v.description('The currency of the add-on.'),
      v.metadata({ examples: ['USD'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('The description of the add-on.'),
      v.metadata({ examples: ['Implementation fee for new customers.'] }),
    ),
    tax_codes: TaxCodesSchema,
  }),
)

export type AddOnBaseInput = v.InferOutput<typeof AddOnBaseInputSchema>

export const AddOnCreateInputSchema = v.object({ add_on: AddOnBaseInputSchema })

export type AddOnCreateInput = v.InferOutput<typeof AddOnCreateInputSchema>

export const AddOnSchema = v.object({ add_on: AddOnObjectSchema })

export type AddOn = v.InferOutput<typeof AddOnSchema>

export const AddOnUpdateInputSchema = v.object({ add_on: AddOnBaseInputSchema })

export type AddOnUpdateInput = v.InferOutput<typeof AddOnUpdateInputSchema>

export const ApiLogObjectSchema = v.object({
  api_version: v.pipe(
    v.string(),
    v.description('Lago API version used in the request.'),
    v.metadata({ examples: ['v1'] }),
  ),
  client: v.pipe(
    v.string(),
    v.description('The client that made the request, as reported by its user agent.'),
    v.metadata({ examples: ['Lago Ruby v1.26.0'] }),
  ),
  http_method: v.pipe(
    v.picklist(['post', 'put', 'patch', 'delete']),
    v.description(
      'The HTTP method of the request. Requests made with the GET method are not logged.',
    ),
    v.metadata({ examples: ['post'] }),
  ),
  http_status: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The HTTP status Lago returned for the request.'),
    v.metadata({ examples: [200] }),
  ),
  logged_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2025-03-31T12:31:44Z'] }),
  ),
  request_body: v.pipe(
    v.any(),
    v.description(
      'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    ),
    v.metadata({ examples: [{ billable_metric: '{"name":"Storage","code":"storage"}' }] }),
  ),
  request_origin: v.pipe(
    v.string(),
    v.description('The base URL the request was sent to.'),
    v.metadata({ examples: ['https://api.getlago.com'] }),
  ),
  request_path: v.pipe(
    v.string(),
    v.description('The path of the request.'),
    v.metadata({ examples: ['/api/v1/billable_metrics'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  request_id: v.pipe(
    v.string(),
    v.description(
      'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  request_response: v.pipe(
    v.any(),
    v.description(
      'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    ),
    v.metadata({
      examples: [{ billable_metric: '{"lago_id":"b9155544-e261-4e92-b54e-f65d7609294c"}' }],
    }),
  ),
})

export type ApiLogObject = v.InferOutput<typeof ApiLogObjectSchema>

export const ApiLogsPaginatedSchema = v.object({
  api_logs: v.array(ApiLogObjectSchema),
  meta: PaginationMetaSchema,
})

export type ApiLogsPaginated = v.InferOutput<typeof ApiLogsPaginatedSchema>

export const ApiLogSchema = v.object({ api_log: ApiLogObjectSchema })

export type ApiLog = v.InferOutput<typeof ApiLogSchema>

export const GrossRevenueObjectSchema = v.object({
  month: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The month the revenue is reported for, returned as the first instant of that month in UTC.',
    ),
    v.metadata({ examples: ['2023-11-01T00:00:00.000Z'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total amount of revenue for a period, expressed in cents.'),
    v.metadata({ examples: [50000] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of revenue analytics. Format must be ISO 4217.'),
    v.metadata({ examples: ['USD'] }),
  ),
  invoices_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
    ),
    v.metadata({ examples: [10] }),
  ),
  billing_entity_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
})

export type GrossRevenueObject = v.InferOutput<typeof GrossRevenueObjectSchema>

export const GrossRevenuesSchema = v.object({ gross_revenues: v.array(GrossRevenueObjectSchema) })

export type GrossRevenues = v.InferOutput<typeof GrossRevenuesSchema>

export const InvoiceCollectionObjectSchema = v.object({
  month: v.pipe(
    v.string(),
    v.description('Identifies the month of the invoice issuing date.'),
    v.metadata({ examples: ['2023-11-01T00:00:00.000Z'] }),
  ),
  payment_status: v.pipe(
    v.nullable(v.picklist(['pending', 'succeeded', 'failed'])),
    v.description(
      'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
    ),
    v.metadata({ examples: ['succeeded'] }),
  ),
  invoices_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The number of finalized invoices issued during the month with this payment status.',
    ),
    v.metadata({ examples: [10] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total amount of the finalized invoices counted in this row, expressed in cents.',
    ),
    v.metadata({ examples: [50000] }),
  ),
  currency: v.pipe(
    v.union([CurrencySchema, v.null()]),
    v.description(
      'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
    ),
    v.metadata({ examples: ['USD'] }),
  ),
})

export type InvoiceCollectionObject = v.InferOutput<typeof InvoiceCollectionObjectSchema>

export const InvoiceCollectionsSchema = v.object({
  invoice_collections: v.array(InvoiceCollectionObjectSchema),
})

export type InvoiceCollections = v.InferOutput<typeof InvoiceCollectionsSchema>

export const InvoicedUsageObjectSchema = v.object({
  month: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
    ),
    v.metadata({ examples: ['2023-11-01T00:00:00.000Z'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('The code of the billable metric the usage fees were charged for.'),
    v.metadata({ examples: ['code1'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
    ),
    v.metadata({ examples: [50000] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of revenue analytics. Format must be ISO 4217.'),
    v.metadata({ examples: ['USD'] }),
  ),
})

export type InvoicedUsageObject = v.InferOutput<typeof InvoicedUsageObjectSchema>

export const InvoicedUsagesSchema = v.object({
  invoiced_usages: v.array(InvoicedUsageObjectSchema),
})

export type InvoicedUsages = v.InferOutput<typeof InvoicedUsagesSchema>

export const MrrObjectSchema = v.object({
  month: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The month the MRR is reported for, returned as the first instant of that month in UTC.',
    ),
    v.metadata({ examples: ['2023-11-01T00:00:00.000Z'] }),
  ),
  amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
    ),
    v.metadata({ examples: [50000] }),
  ),
  currency: v.pipe(
    v.union([CurrencySchema, v.null()]),
    v.description(
      'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
    ),
    v.metadata({ examples: ['USD'] }),
  ),
})

export type MrrObject = v.InferOutput<typeof MrrObjectSchema>

export const MrrsSchema = v.object({ mrrs: v.array(MrrObjectSchema) })

export type Mrrs = v.InferOutput<typeof MrrsSchema>

export const OverdueBalanceObjectSchema = v.object({
  month: v.pipe(
    v.string(),
    v.description('Identifies the month of the payment due date of the overdue invoices.'),
    v.metadata({ examples: ['2023-11-01T00:00:00.000Z'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
    ),
    v.metadata({ examples: [50000] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the overdue invoices. Format must be ISO 4217.'),
    v.metadata({ examples: ['USD'] }),
  ),
  lago_invoice_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
    ),
    v.metadata({ examples: [['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba']] }),
  ),
  billing_entity_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
})

export type OverdueBalanceObject = v.InferOutput<typeof OverdueBalanceObjectSchema>

export const OverdueBalancesSchema = v.object({
  overdue_balances: v.array(OverdueBalanceObjectSchema),
})

export type OverdueBalances = v.InferOutput<typeof OverdueBalancesSchema>

export const CountrySchema = v.pipe(
  v.picklist([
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
  v.metadata({ examples: ['US'] }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const UsageObjectSchema = v.object({
  organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The unique identifier of the organization for which the usage analytics is calculated.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  start_of_period_dt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The start date of the period for which the usage analytics is calculated.'),
    v.metadata({ examples: ['2023-11-01'] }),
  ),
  end_of_period_dt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The end date of the period for which the usage analytics is calculated.'),
    v.metadata({ examples: ['2023-11-30'] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of usage analytics. Format must be ISO 4217.'),
    v.metadata({ examples: ['USD'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total amount for usages for a period, expressed in cents.'),
    v.metadata({ examples: [50000] }),
  ),
  billable_metric_code: v.pipe(
    v.string(),
    v.description('The code of the usage-based billable metrics.'),
    v.metadata({ examples: ['code1'] }),
  ),
  units: v.pipe(
    v.number(),
    v.description('The total number of units for the usage-based billable metrics.'),
    v.metadata({ examples: [1] }),
  ),
  is_billable_metric_deleted: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
    ),
    v.metadata({ examples: [false] }),
  ),
})

export type UsageObject = v.InferOutput<typeof UsageObjectSchema>

export const UsagesSchema = v.object({ usages: v.array(UsageObjectSchema) })

export type Usages = v.InferOutput<typeof UsagesSchema>

export const CurrencyOrNullSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.metadata({ examples: ['USD'] }),
)

export type CurrencyOrNull = v.InferOutput<typeof CurrencyOrNullSchema>

export const AppliedCouponObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the applied coupon, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_coupon_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the coupon, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  coupon_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the coupon.'),
    v.metadata({ examples: ['startup_deal'] }),
  ),
  coupon_name: v.pipe(
    v.string(),
    v.description('The name of the coupon.'),
    v.metadata({ examples: ['Startup Deal'] }),
  ),
  coupon_description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the parent coupon.'),
      v.metadata({ examples: ['I am a coupon description'] }),
    ),
  ),
  coupon_status: v.pipe(
    v.picklist(['active', 'terminated']),
    v.description('The status of the parent coupon. Can be either `active` or `terminated`.'),
    v.metadata({ examples: ['active'] }),
  ),
  coupon_deleted_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the customer, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  status: v.pipe(
    v.picklist(['active', 'terminated']),
    v.description('The status of the coupon. Can be either `active` or `terminated`.'),
    v.metadata({ examples: ['active'] }),
  ),
  amount_cents: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
      ),
      v.metadata({ examples: [2000] }),
    ),
  ),
  amount_cents_remaining: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
      ),
      v.metadata({ examples: [50] }),
    ),
  ),
  amount_currency: v.optional(
    v.pipe(
      CurrencyOrNullSchema,
      v.description(
        'The currency of the coupon amount. It is set for a coupon with the `fixed_amount` type.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
  ),
  percentage_rate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
      v.description(
        'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  frequency: v.pipe(
    v.picklist(['once', 'recurring', 'forever']),
    v.description(
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    ),
    v.metadata({ examples: ['recurring'] }),
  ),
  frequency_duration: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  frequency_duration_remaining: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  expiration_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  terminated_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  ),
})

export type AppliedCouponObject = v.InferOutput<typeof AppliedCouponObjectSchema>

export const CreditObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount of credit associated with the invoice, expressed in cents.'),
    v.metadata({ examples: [1200] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the credit.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  before_taxes: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
    ),
    v.metadata({ examples: [false] }),
  ),
  item: v.pipe(
    v.object({
      lago_item_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier assigned to the credit item within the Lago application.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      type: v.pipe(
        v.picklist(['coupon', 'credit_note', 'invoice']),
        v.description(
          'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
        ),
        v.metadata({ examples: ['coupon'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description(
          "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
        ),
        v.metadata({ examples: ['startup_deal'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
        ),
        v.metadata({ examples: ['Startup Deal'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
        ),
        v.metadata({ examples: ['I am a coupon description'] }),
      ),
    }),
    v.description('The item attached to the credit.'),
  ),
  invoice: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    payment_status: v.pipe(
      v.picklist(['pending', 'succeeded', 'failed']),
      v.metadata({ examples: ['succeeded'] }),
    ),
  }),
})

export type CreditObject = v.InferOutput<typeof CreditObjectSchema>

export const AppliedCouponObjectExtendedSchema = v.intersect([
  AppliedCouponObjectSchema,
  v.object({ credits: v.array(CreditObjectSchema) }),
])

export type AppliedCouponObjectExtended = v.InferOutput<typeof AppliedCouponObjectExtendedSchema>

export const AppliedCouponsPaginatedSchema = v.object({
  applied_coupons: v.array(AppliedCouponObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type AppliedCouponsPaginated = v.InferOutput<typeof AppliedCouponsPaginatedSchema>

export const AppliedCouponInputSchema = v.object({
  applied_coupon: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.description('The customer external unique identifier (provided by your own application)'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    coupon_code: v.pipe(
      v.string(),
      v.description('Unique code used to identify the coupon.'),
      v.metadata({ examples: ['startup_deal'] }),
    ),
    frequency: v.optional(
      v.pipe(
        v.nullable(v.picklist(['once', 'recurring', 'forever'])),
        v.description(
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
        ),
        v.metadata({ examples: ['recurring'] }),
      ),
    ),
    frequency_duration: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    amount_cents: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
        ),
        v.metadata({ examples: [2000] }),
      ),
    ),
    amount_currency: v.optional(
      v.pipe(
        CurrencyOrNullSchema,
        v.description(
          'The currency of the coupon amount. If it is not set, the currency of the coupon is used.',
        ),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    percentage_rate: v.optional(
      v.pipe(
        v.nullable(v.union([v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)), v.number()])),
        v.description(
          'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
})

export type AppliedCouponInput = v.InferOutput<typeof AppliedCouponInputSchema>

export const AppliedCouponSchema = v.object({ applied_coupon: AppliedCouponObjectSchema })

export type AppliedCoupon = v.InferOutput<typeof AppliedCouponSchema>

export const ApiErrorNotAllowedSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [405] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Method Not Allowed'] })),
  code: v.pipe(v.string(), v.metadata({ examples: ['not_allowed'] })),
})

export type ApiErrorNotAllowed = v.InferOutput<typeof ApiErrorNotAllowedSchema>

export const BillableMetricFilterObjectSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('Filter key to add to the event properties payload'),
      v.metadata({ examples: ['region'] }),
    ),
    values: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['us-east-1'] }))),
      v.description('List of possible filter values'),
    ),
  }),
  v.description(
    'Values used to apply differentiated pricing based on additional event properties.',
  ),
)

export type BillableMetricFilterObject = v.InferOutput<typeof BillableMetricFilterObjectSchema>

export const BillableMetricObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the billable metric created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the billable metric.'),
    v.metadata({ examples: ['Storage'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
    ),
    v.metadata({ examples: ['storage'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Internal description of the billable metric.'),
    v.metadata({ examples: ['GB of storage used in my application'] }),
  ),
  recurring: v.pipe(
    v.boolean(),
    v.description(
      'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
    ),
    v.metadata({ examples: [false] }),
  ),
  rounding_function: v.pipe(
    v.nullable(v.picklist(['ceil', 'floor', 'round'])),
    v.description(
      'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
    ),
    v.metadata({ examples: ['round'] }),
  ),
  rounding_precision: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
    ),
    v.metadata({ examples: [2] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date of the billable metric.'),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  expression: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
    ),
    v.metadata({
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
  ),
  field_name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
    ),
    v.metadata({ examples: ['gb'] }),
  ),
  aggregation_type: v.pipe(
    v.picklist([
      'count_agg',
      'sum_agg',
      'max_agg',
      'unique_count_agg',
      'weighted_sum_agg',
      'latest_agg',
    ]),
    v.description('Aggregation method used to compute usage for this billable metric.'),
    v.metadata({ examples: ['sum_agg'] }),
  ),
  weighted_interval: v.pipe(
    v.nullable(v.literal('seconds')),
    v.description(
      'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
    ),
    v.metadata({ examples: ['seconds'] }),
  ),
  filters: v.array(BillableMetricFilterObjectSchema),
})

export type BillableMetricObject = v.InferOutput<typeof BillableMetricObjectSchema>

export const BillableMetricsPaginatedSchema = v.object({
  billable_metrics: v.array(BillableMetricObjectSchema),
  meta: PaginationMetaSchema,
})

export type BillableMetricsPaginated = v.InferOutput<typeof BillableMetricsPaginatedSchema>

export const BillableMetricFilterInputSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('Filter key to add to the event properties payload'),
      v.metadata({ examples: ['region'] }),
    ),
    values: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['us-east-1'] }))),
      v.description('List of possible filter values. It must hold at least one value.'),
    ),
  }),
  v.description(
    'Values used to apply differentiated pricing based on additional event properties.',
  ),
)

export type BillableMetricFilterInput = v.InferOutput<typeof BillableMetricFilterInputSchema>

export const BillableMetricBaseInputSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the billable metric.'),
      v.metadata({ examples: ['Storage'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
      ),
      v.metadata({ examples: ['storage'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Internal description of the billable metric.'),
      v.metadata({ examples: ['GB of storage used in my application'] }),
    ),
    recurring: v.pipe(
      v.boolean(),
      v.description(
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    expression: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      ),
      v.metadata({
        examples: [
          'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
        ],
      }),
    ),
    rounding_function: v.pipe(
      v.nullable(v.picklist(['ceil', 'floor', 'round'])),
      v.description(
        'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
      ),
      v.metadata({ examples: ['round'] }),
    ),
    rounding_precision: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
      ),
      v.metadata({ examples: [2] }),
    ),
    field_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
      ),
      v.metadata({ examples: ['gb'] }),
    ),
    aggregation_type: v.pipe(
      v.picklist([
        'count_agg',
        'sum_agg',
        'max_agg',
        'unique_count_agg',
        'weighted_sum_agg',
        'latest_agg',
      ]),
      v.description('Aggregation method used to compute usage for this billable metric.'),
      v.metadata({ examples: ['sum_agg'] }),
    ),
    weighted_interval: v.pipe(
      v.nullable(v.literal('seconds')),
      v.description(
        'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
      ),
      v.metadata({ examples: ['seconds'] }),
    ),
    filters: v.pipe(
      v.array(BillableMetricFilterInputSchema),
      v.description(
        'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
      ),
    ),
  }),
)

export type BillableMetricBaseInput = v.InferOutput<typeof BillableMetricBaseInputSchema>

export const BillableMetricCreateInputSchema = v.object({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricCreateInput = v.InferOutput<typeof BillableMetricCreateInputSchema>

export const BillableMetricSchema = v.object({ billable_metric: BillableMetricObjectSchema })

export type BillableMetric = v.InferOutput<typeof BillableMetricSchema>

export const BillableMetricEvaluateExpressionInputSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
    ),
    v.metadata({
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
  ),
  event: v.partial(
    v.object({
      code: v.pipe(
        v.string(),
        v.description('The code that identifies a targeted billable metric.'),
        v.metadata({ examples: ['storage'] }),
      ),
      timestamp: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
        ),
        v.metadata({ examples: ['1651240791'] }),
      ),
      properties: v.pipe(
        v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer()), v.number()])),
        v.description(
          'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
        ),
        v.metadata({ examples: [{ gb: 10 }] }),
      ),
    }),
  ),
})

export type BillableMetricEvaluateExpressionInput = v.InferOutput<
  typeof BillableMetricEvaluateExpressionInputSchema
>

export const BillableMetricEvaluateExpressionResultSchema = v.object({
  expression_result: v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'Result of evaluating the expression. A numeric result is returned as a decimal string.',
      ),
      v.metadata({ examples: ['2.0'] }),
    ),
  }),
})

export type BillableMetricEvaluateExpressionResult = v.InferOutput<
  typeof BillableMetricEvaluateExpressionResultSchema
>

export const BillableMetricUpdateInputSchema = v.object({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricUpdateInput = v.InferOutput<typeof BillableMetricUpdateInputSchema>

export const FeaturePrivilegeObjectSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('Unique code for the privilege.'),
    v.metadata({ examples: ['max'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Display name for the privilege.'),
    v.metadata({ examples: ['Maximum'] }),
  ),
  value_type: v.pipe(
    v.picklist(['integer', 'boolean', 'string', 'select']),
    v.description('Data type of the privilege value. It defaults to `string`.'),
    v.metadata({ examples: ['integer'] }),
  ),
  config: v.pipe(
    v.partial(
      v.object({
        select_options: v.pipe(
          v.array(v.string()),
          v.description(
            'The values the privilege accepts. It is only sent when the value type is `select`.',
          ),
          v.metadata({ examples: [['google', 'okta']] }),
        ),
      }),
    ),
    v.description(
      'Extra configuration of the privilege. It is empty unless the value type is `select`.',
    ),
  ),
})

export type FeaturePrivilegeObject = v.InferOutput<typeof FeaturePrivilegeObjectSchema>

export const FeatureObjectSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the feature. Max 255 characters.'),
    v.metadata({ examples: ['seats'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Name of the feature. Max 255 characters.'),
    v.metadata({ examples: ['Number of seats'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Description of the feature. Max 600 characters.'),
    v.metadata({ examples: ['Number of users of the account'] }),
  ),
  privileges: v.pipe(
    v.array(FeaturePrivilegeObjectSchema),
    v.description('Privileges associated with this feature. Can be empty.'),
    v.metadata({
      examples: [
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
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date of the feature.'),
    v.metadata({ examples: ['2025-07-17T12:34:35Z'] }),
  ),
})

export type FeatureObject = v.InferOutput<typeof FeatureObjectSchema>

export const FeaturesPaginatedSchema = v.object({
  features: v.array(FeatureObjectSchema),
  meta: PaginationMetaSchema,
})

export type FeaturesPaginated = v.InferOutput<typeof FeaturesPaginatedSchema>

export const FeatureBaseInputSchema = v.partial(
  v.object({
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Name of the feature. Max 255 characters.'),
      v.metadata({ examples: ['Number of seats'] }),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(600))),
      v.description('Internal description of the feature. Max 600 characters.'),
      v.metadata({ examples: ['Number of users of the account'] }),
    ),
    privileges: v.pipe(
      v.array(
        v.object({
          code: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Unique code for the privilege. Max 255 characters.'),
            v.metadata({ examples: ['max'] }),
          ),
          name: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
              v.description('Display name for the privilege. Max 255 characters.'),
              v.metadata({ examples: ['Maximum'] }),
            ),
          ),
          value_type: v.optional(
            v.pipe(
              v.picklist(['integer', 'boolean', 'string', 'select']),
              v.description(
                'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
              ),
              v.metadata({ examples: ['integer'] }),
            ),
          ),
          config: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  select_options: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
                    ),
                    v.metadata({ examples: [['google', 'okta']] }),
                  ),
                }),
              ),
              v.description(
                'Extra configuration of the privilege. It must be left out unless the value type is `select`.',
              ),
            ),
          ),
        }),
      ),
      v.description(
        'Privileges associated with this feature. Can be empty. Each privilege code must appear only once in the list.',
      ),
      v.metadata({
        examples: [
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
  }),
)

export type FeatureBaseInput = v.InferOutput<typeof FeatureBaseInputSchema>

export const FeatureCreateInputSchema = v.object({
  feature: v.intersect([
    FeatureBaseInputSchema,
    v.object({
      code: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Unique code used to identify the feature. Max 255 characters.'),
        v.metadata({ examples: ['seats'] }),
      ),
    }),
  ]),
})

export type FeatureCreateInput = v.InferOutput<typeof FeatureCreateInputSchema>

export const FeatureSchema = v.object({ feature: FeatureObjectSchema })

export type Feature = v.InferOutput<typeof FeatureSchema>

export const FeatureUpdateInputSchema = v.object({ feature: FeatureBaseInputSchema })

export type FeatureUpdateInput = v.InferOutput<typeof FeatureUpdateInputSchema>

export const CouponObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the coupon, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the coupon.'),
    v.metadata({ examples: ['Startup Deal'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the coupon.'),
    v.metadata({ examples: ['startup_deal'] }),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Description of the coupon.'),
      v.metadata({ examples: ['I am a coupon description'] }),
    ),
  ),
  coupon_type: v.pipe(
    v.picklist(['fixed_amount', 'percentage']),
    v.description(
      'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
    ),
    v.metadata({ examples: ['fixed_amount'] }),
  ),
  amount_cents: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      ),
      v.metadata({ examples: [5000] }),
    ),
  ),
  amount_currency: v.optional(
    v.pipe(
      CurrencyOrNullSchema,
      v.description(
        'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
  ),
  reusable: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
    ),
    v.metadata({ examples: [true] }),
  ),
  limited_plans: v.pipe(
    v.boolean(),
    v.description(
      'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
    ),
    v.metadata({ examples: [true] }),
  ),
  plan_codes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
      ),
      v.metadata({ examples: [['startup_plan']] }),
    ),
  ),
  limited_billable_metrics: v.pipe(
    v.boolean(),
    v.description(
      'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
    ),
    v.metadata({ examples: [false] }),
  ),
  billable_metric_codes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
      ),
      v.metadata({ examples: [[]] }),
    ),
  ),
  percentage_rate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
      v.description(
        'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  frequency: v.pipe(
    v.picklist(['once', 'recurring', 'forever']),
    v.description(
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    ),
    v.metadata({ examples: ['recurring'] }),
  ),
  frequency_duration: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      ),
      v.metadata({ examples: [6] }),
    ),
  ),
  expiration: v.pipe(
    v.picklist(['no_expiration', 'time_limit']),
    v.description(
      'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
    ),
    v.metadata({ examples: ['time_limit'] }),
  ),
  expiration_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      ),
      v.metadata({ examples: ['2022-08-08T23:59:59Z'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  terminated_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
      ),
      v.metadata({ examples: ['2022-08-08T23:59:59Z'] }),
    ),
  ),
})

export type CouponObject = v.InferOutput<typeof CouponObjectSchema>

export const CouponsPaginatedSchema = v.object({
  coupons: v.array(CouponObjectSchema),
  meta: PaginationMetaSchema,
})

export type CouponsPaginated = v.InferOutput<typeof CouponsPaginatedSchema>

export const CouponBaseInputSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the coupon.'),
      v.metadata({ examples: ['Startup Deal'] }),
    ),
    code: v.pipe(
      v.string(),
      v.description('Unique code used to identify the coupon.'),
      v.metadata({ examples: ['startup_deal'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Description of the coupon.'),
      v.metadata({ examples: ['I am a coupon description'] }),
    ),
    coupon_type: v.pipe(
      v.picklist(['fixed_amount', 'percentage']),
      v.description(
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      ),
      v.metadata({ examples: ['fixed_amount'] }),
    ),
    amount_cents: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      ),
      v.metadata({ examples: [5000] }),
    ),
    amount_currency: v.pipe(
      CurrencyOrNullSchema,
      v.description(
        'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    reusable: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
      ),
      v.metadata({ examples: [false] }),
    ),
    percentage_rate: v.pipe(
      v.nullable(v.union([v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)), v.number()])),
      v.description(
        'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
      ),
      v.metadata({ examples: [null] }),
    ),
    frequency: v.pipe(
      v.picklist(['once', 'recurring', 'forever']),
      v.description(
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      ),
      v.metadata({ examples: ['recurring'] }),
    ),
    frequency_duration: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      ),
      v.metadata({ examples: [6] }),
    ),
    expiration: v.pipe(
      v.picklist(['no_expiration', 'time_limit']),
      v.description(
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      ),
      v.metadata({ examples: ['time_limit'] }),
    ),
    expiration_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      ),
      v.metadata({ examples: ['2022-08-08T23:59:59Z'] }),
    ),
    applies_to: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            plan_codes: v.pipe(
              v.nullable(v.array(v.string())),
              v.description(
                "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
              ),
              v.metadata({ examples: [['startup_plan']] }),
            ),
            billable_metric_codes: v.pipe(
              v.nullable(v.array(v.string())),
              v.description(
                "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
              ),
              v.metadata({ examples: [[]] }),
            ),
          }),
        ),
      ),
      v.description('Set coupon limitations to plans or specific metrics.'),
    ),
  }),
)

export type CouponBaseInput = v.InferOutput<typeof CouponBaseInputSchema>

export const CouponCreateInputSchema = v.object({ coupon: CouponBaseInputSchema })

export type CouponCreateInput = v.InferOutput<typeof CouponCreateInputSchema>

export const CouponSchema = v.object({ coupon: CouponObjectSchema })

export type Coupon = v.InferOutput<typeof CouponSchema>

export const CouponUpdateInputSchema = v.object({ coupon: CouponBaseInputSchema })

export type CouponUpdateInput = v.InferOutput<typeof CouponUpdateInputSchema>

export const FeeAmountDetailsSchema = v.partial(
  v.object({
    plan_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      ),
      v.metadata({ examples: [10000] }),
    ),
    graduated_ranges: v.pipe(
      v.array(
        v.object({
          units: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description('Total units received in Lago.'),
            v.metadata({ examples: ['10.0'] }),
          ),
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_unit_amount: v.pipe(
            v.string(),
            v.description('Flat unit amount within a specified tier.'),
            v.metadata({ examples: ['1.0'] }),
          ),
          per_unit_amount: v.pipe(
            v.string(),
            v.description('Amount per unit within a specified tier.'),
            v.metadata({ examples: ['1.0'] }),
          ),
          per_unit_total_amount: v.pipe(
            v.string(),
            v.description('Total amount of received units to be charged within a specified tier.'),
            v.metadata({ examples: ['10.0'] }),
          ),
          total_with_flat_amount: v.pipe(
            v.string(),
            v.description(
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            ),
            v.metadata({ examples: ['11.0'] }),
          ),
        }),
      ),
      v.description('Graduated ranges, used for a `graduated` charge model.'),
    ),
    graduated_percentage_ranges: v.pipe(
      v.array(
        v.object({
          units: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description('Total units received in Lago.'),
            v.metadata({ examples: ['10.0'] }),
          ),
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_unit_amount: v.pipe(
            v.string(),
            v.description('Flat unit amount within a specified tier.'),
            v.metadata({ examples: ['1.0'] }),
          ),
          rate: v.pipe(
            v.string(),
            v.description('Percentage rate applied within a specified tier.'),
            v.metadata({ examples: ['1.0'] }),
          ),
          per_unit_total_amount: v.pipe(
            v.string(),
            v.description('Total amount of received units to be charged within a specified tier.'),
            v.metadata({ examples: ['10.0'] }),
          ),
          total_with_flat_amount: v.pipe(
            v.string(),
            v.description(
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            ),
            v.metadata({ examples: ['11.0'] }),
          ),
        }),
      ),
      v.description('Graduated percentage ranges, used for a `graduated_percentage` charge model.'),
    ),
    free_units: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
      ),
      v.metadata({ examples: ['10.0'] }),
    ),
    paid_units: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
      ),
      v.metadata({ examples: ['40.0'] }),
    ),
    per_package_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The quantity of units included, defined for Package or Percentage charge model.',
      ),
      v.metadata({ examples: [1000] }),
    ),
    per_package_unit_amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
      ),
      v.metadata({ examples: ['0.5'] }),
    ),
    per_unit_total_amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'Total amount of received units to be charged for the Volume or Percentage charge model.',
      ),
      v.metadata({ examples: ['10.0'] }),
    ),
    units: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description('The total units received in Lago for the Percentage charge model.'),
      v.metadata({ examples: ['20.0'] }),
    ),
    free_events: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of free events allowed for the Percentage charge model.'),
      v.metadata({ examples: [10] }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('Percentage rate applied for the Percentage charge model.'),
      v.metadata({ examples: ['1.0'] }),
    ),
    paid_events: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of paid events for the Percentage charge model.'),
      v.metadata({ examples: [20] }),
    ),
    fixed_fee_unit_amount: v.pipe(
      v.string(),
      v.description(
        'Fixed fee unit price per received paid_event for the Percentage charge model.',
      ),
      v.metadata({ examples: ['1.0'] }),
    ),
    fixed_fee_total_amount: v.pipe(
      v.string(),
      v.description(
        'Total amount to charge for received paid_events for the Percentage charge model.',
      ),
      v.metadata({ examples: ['20.0'] }),
    ),
    min_max_adjustment_total_amount: v.pipe(
      v.string(),
      v.description(
        'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
      ),
      v.metadata({ examples: ['20.0'] }),
    ),
    per_unit_amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The flat amount for a whole tier, excluding tax, for a `volume` charge model.',
      ),
      v.metadata({ examples: ['0.5'] }),
    ),
    flat_unit_amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The unit price, excluding tax, for a specific tier of a `volume` charge model.',
      ),
      v.metadata({ examples: ['10.0'] }),
    ),
  }),
)

export type FeeAmountDetails = v.InferOutput<typeof FeeAmountDetailsSchema>

export const BaseAppliedTaxSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the applied tax, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_tax_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('Unique identifier of the tax, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  tax_name: v.pipe(
    v.string(),
    v.description('Name of the tax.'),
    v.metadata({ examples: ['TVA'] }),
  ),
  tax_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the tax associated with the API request.'),
    v.metadata({ examples: ['french_standard_vat'] }),
  ),
  tax_rate: v.pipe(
    v.number(),
    v.description('The percentage rate of the tax'),
    v.metadata({ examples: [20] }),
  ),
  tax_description: v.pipe(
    v.nullable(v.string()),
    v.description('Internal description of the tax'),
    v.metadata({ examples: ['French standard VAT'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Amount of the tax'),
    v.metadata({ examples: [2000] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('Currency of the tax'),
    v.metadata({ examples: ['USD'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
})

export type BaseAppliedTax = v.InferOutput<typeof BaseAppliedTaxSchema>

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type FeeAppliedTaxObject = v.InferOutput<typeof FeeAppliedTaxObjectSchema>

export const PricingUnitDetailsObjectSchema = v.object({
  lago_pricing_unit_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the pricing unit, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  pricing_unit_code: v.pipe(
    v.string(),
    v.description('The code of the pricing unit.'),
    v.metadata({ examples: ['credits'] }),
  ),
  short_name: v.pipe(
    v.string(),
    v.description(
      'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
    ),
    v.metadata({ examples: ['CR'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount in cents in the pricing unit.'),
    v.metadata({ examples: [200] }),
  ),
  precise_amount_cents: v.pipe(
    v.string(),
    v.description('The precise amount in cents in the pricing unit.'),
    v.metadata({ examples: ['200.0'] }),
  ),
  unit_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The unit amount in cents in the pricing unit.'),
    v.metadata({ examples: [100] }),
  ),
  precise_unit_amount: v.pipe(
    v.string(),
    v.description('The precise unit amount in the pricing unit.'),
    v.metadata({ examples: ['100.0'] }),
  ),
  conversion_rate: v.pipe(
    v.string(),
    v.description("The conversion rate from pricing units to the plan's currency."),
    v.metadata({ examples: ['0.5'] }),
  ),
})

export type PricingUnitDetailsObject = v.InferOutput<typeof PricingUnitDetailsObjectSchema>

export const PresentationBreakdownsObjectSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        presentation_by: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Key value list of event properties used for presentation grouping.'),
        ),
        units: v.pipe(
          v.string(),
          v.description('The number of units consumed for a specific presentation group.'),
          v.metadata({ examples: ['9.0'] }),
        ),
      }),
    ),
  ),
  v.description(
    'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  ),
)

export type PresentationBreakdownsObject = v.InferOutput<typeof PresentationBreakdownsObjectSchema>

export const FeeObjectSchema = v.object({
  lago_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_charge_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier assigned to the charge that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_charge_filter_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier assigned to the charge filter that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_fixed_charge_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier assigned to the fixed charge that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_invoice_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier assigned to the invoice that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_true_up_fee_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_true_up_parent_fee_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_original_fee_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_subscription_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_customer_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  external_customer_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['external_id'] }),
    ),
  ),
  external_subscription_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['external_id'] }),
    ),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The cost of this specific fee, excluding any applicable taxes.'),
    v.metadata({ examples: [100] }),
  ),
  precise_amount: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The cost of this specific fee, excluding any applicable taxes, with precision.',
      ),
      v.metadata({ examples: ['1.0001'] }),
    ),
  ),
  precise_total_amount: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The cost of this specific fee, including any applicable taxes, with precision.',
      ),
      v.metadata({ examples: ['1.0212'] }),
    ),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description(
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The cost of the tax associated with this specific fee.'),
    v.metadata({ examples: [20] }),
  ),
  taxes_precise_amount: v.optional(
    v.pipe(
      v.string(),
      v.description('The cost of the tax associated with this specific fee, with precision.'),
      v.metadata({ examples: ['0.20123'] }),
    ),
  ),
  taxes_rate: v.pipe(
    v.number(),
    v.description('The tax rate associated with this specific fee.'),
    v.metadata({ examples: [20] }),
  ),
  units: v.pipe(
    v.string(),
    v.description(
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
    ),
    v.metadata({ examples: ['0.32'] }),
  ),
  precise_unit_amount: v.pipe(
    v.string(),
    v.description('The unit amount of the fee per unit, with precision.'),
    v.metadata({ examples: ['312.5'] }),
  ),
  total_aggregated_units: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
    ),
    v.metadata({ examples: ['0.32'] }),
  ),
  total_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The cost of this specific fee, including any applicable taxes.'),
    v.metadata({ examples: [120] }),
  ),
  total_amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of this specific fee, including any applicable taxes.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  events_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      ),
      v.metadata({ examples: [23] }),
    ),
  ),
  pay_in_advance: v.pipe(
    v.boolean(),
    v.description(
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
    ),
    v.metadata({ examples: [true] }),
  ),
  invoiceable: v.pipe(
    v.boolean(),
    v.description(
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
    ),
    v.metadata({ examples: [true] }),
  ),
  from_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  ),
  to_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
      ),
      v.metadata({ examples: ['2022-05-29T08:59:51Z'] }),
    ),
  ),
  payment_status: v.pipe(
    v.picklist(['pending', 'succeeded', 'failed', 'refunded']),
    v.description(
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
    ),
    v.metadata({ examples: ['pending'] }),
  ),
  created_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
      ),
      v.metadata({ examples: ['2022-08-24T14:58:59Z'] }),
    ),
  ),
  succeeded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
      ),
      v.metadata({ examples: ['2022-08-24T14:58:59Z'] }),
    ),
  ),
  failed_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
      ),
      v.metadata({ examples: ['2022-08-24T14:58:59Z'] }),
    ),
  ),
  refunded_at: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
      ),
      v.metadata({ examples: ['2022-08-24T14:58:59Z'] }),
    ),
  ),
  event_transaction_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      ),
      v.metadata({ examples: ['transaction_1234567890'] }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description of the fee.'),
      v.metadata({ examples: ['Fee description'] }),
    ),
  ),
  precise_coupons_amount_cents: v.optional(
    v.pipe(
      v.string(),
      v.description('The coupon amount applied to the fee, with precision.'),
      v.metadata({ examples: ['0.0'] }),
    ),
  ),
  sub_total_excluding_taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The sub total of the fee excluding taxes, in cents.'),
    v.metadata({ examples: [100] }),
  ),
  sub_total_excluding_taxes_precise_amount_cents: v.pipe(
    v.string(),
    v.description('The sub total of the fee excluding taxes, with precision.'),
    v.metadata({ examples: ['100.0'] }),
  ),
  amount_details: v.optional(
    v.pipe(
      FeeAmountDetailsSchema,
      v.description('List of all unit amount details for calculating the fee.'),
    ),
  ),
  self_billed: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  item: v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment']),
        v.description(
          'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
        ),
        v.metadata({ examples: ['subscription'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
        ),
        v.metadata({ examples: ['startup'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
        ),
        v.metadata({ examples: ['Startup'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
        ),
        v.metadata({ examples: ['Startup'] }),
      ),
      invoice_display_name: v.pipe(
        v.string(),
        v.description(
          "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
        ),
        v.metadata({ examples: ['Setup Fee (SF1)'] }),
      ),
      filter_invoice_display_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
        ),
        v.metadata({ examples: ['AWS eu-east-1'] }),
      ),
      filters: v.pipe(
        v.nullable(v.record(v.string(), v.array(v.string()))),
        v.description('Key value list of event properties'),
      ),
      lago_item_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      item_type: v.pipe(
        v.picklist(['AddOn', 'BillableMetric', 'Subscription', 'WalletTransaction']),
        v.description(
          'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
        ),
        v.metadata({ examples: ['Subscription'] }),
      ),
      grouped_by: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Key value list of event properties aggregated by the charge model'),
      ),
    }),
    v.description('Item attached to the fee'),
  ),
  applied_taxes: v.optional(
    v.pipe(v.array(FeeAppliedTaxObjectSchema), v.description('List of fee applied taxes')),
  ),
  pricing_unit_details: v.optional(
    v.pipe(
      v.union([PricingUnitDetailsObjectSchema, v.null()]),
      v.description(
        'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
      ),
    ),
  ),
  presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
})

export type FeeObject = v.InferOutput<typeof FeeObjectSchema>

export const CreditNoteItemObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description("The credit note's item unique identifier, created by Lago."),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("The credit note's item amount, expressed in cents."),
    v.metadata({ examples: [100] }),
  ),
  precise_amount_cents: v.pipe(
    v.string(),
    v.description("The credit note's item amount, expressed in cents, with precision."),
    v.metadata({ examples: ['100.0001'] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description("The credit note's item currency."),
    v.metadata({ examples: ['EUR'] }),
  ),
  fee: v.pipe(FeeObjectSchema, v.description('The fee object related to the credit note item.')),
})

export type CreditNoteItemObject = v.InferOutput<typeof CreditNoteItemObjectSchema>

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type CreditNoteAppliedTaxObject = v.InferOutput<typeof CreditNoteAppliedTaxObjectSchema>

export const TimezoneOrNullSchema = v.pipe(
  v.nullable(
    v.picklist([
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
  ),
  v.metadata({ examples: ['America/Los_Angeles'] }),
)

export type TimezoneOrNull = v.InferOutput<typeof TimezoneOrNullSchema>

export const CustomerBillingConfigurationSchema = v.pipe(
  v.object({
    invoice_grace_period: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    subscription_invoice_issuing_date_anchor: v.pipe(
      v.optional(v.nullable(v.picklist(['current_period_end', 'next_period_start'])), null),
      v.description(
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      ),
      v.metadata({ examples: ['next_period_start'] }),
    ),
    subscription_invoice_issuing_date_adjustment: v.pipe(
      v.optional(v.nullable(v.picklist(['align_with_finalization_date', 'keep_anchor'])), null),
      v.description(
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      ),
      v.metadata({ examples: ['keep_anchor'] }),
    ),
    payment_provider: v.optional(
      v.pipe(
        v.nullable(
          v.picklist(['stripe', 'adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash']),
        ),
        v.description(
          'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
        ),
        v.metadata({ examples: ['stripe'] }),
      ),
    ),
    payment_provider_code: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Unique code used to identify a payment provider connection.'),
        v.metadata({ examples: ['stripe-eu-1'] }),
      ),
    ),
    document_locale: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
        ),
        v.metadata({ examples: ['fr'] }),
      ),
    ),
    provider_payment_methods: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Specifies the available payment methods that can be used for this customer when `payment_provider` is set to `stripe`. The `provider_payment_methods` field is an array that allows multiple payment options to be defined. If this field is not explicitly set, the payment methods will be set to `card`. For now, possible values are `card`, `sepa_debit`, `us_bank_account`, `bacs_debit`, `boleto`, `link`, `crypto` and `customer_balance`. Note that when `link` is selected, `card` should also be provided in the array. When `customer_balance` is selected, no other payment can be selected.',
        ),
        v.metadata({
          examples: [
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
    ),
  }),
  v.description(
    'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
  ),
)

export type CustomerBillingConfiguration = v.InferOutput<typeof CustomerBillingConfigurationSchema>

export const CustomerBillingConfigurationObjectSchema = v.intersect([
  CustomerBillingConfigurationSchema,
  v.pipe(
    v.pipe(
      v.looseObject({
        provider_customer_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
            ),
            v.metadata({ examples: ['cus_12345'] }),
          ),
        ),
      }),
      v.check((input) =>
        [
          'invoice_grace_period',
          'subscription_invoice_issuing_date_anchor',
          'subscription_invoice_issuing_date_adjustment',
          'payment_provider',
          'payment_provider_code',
          'document_locale',
        ].every((key) => key in input),
      ),
    ),
    v.description(
      'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
    ),
  ),
])

export type CustomerBillingConfigurationObject = v.InferOutput<
  typeof CustomerBillingConfigurationObjectSchema
>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      address_line1: v.pipe(
        v.nullable(v.string()),
        v.description('The first line of the shipping address'),
        v.metadata({ examples: ['5230 Penfield Ave'] }),
      ),
      address_line2: v.pipe(
        v.nullable(v.string()),
        v.description('The second line of the shipping address'),
        v.metadata({ examples: [null] }),
      ),
      city: v.pipe(
        v.nullable(v.string()),
        v.description("The city of the customer's shipping address"),
        v.metadata({ examples: ['Woodland Hills'] }),
      ),
      country: v.pipe(
        CountryOrNullSchema,
        v.description(
          "Country code of the customer's shipping address. Format must be ISO 3166 (alpha-2)",
        ),
        v.metadata({ examples: ['US'] }),
      ),
      state: v.pipe(
        v.nullable(v.string()),
        v.description("The state of the customer's shipping address"),
        v.metadata({ examples: ['CA'] }),
      ),
      zipcode: v.pipe(
        v.nullable(v.string()),
        v.description("The zipcode of the customer's shipping address"),
        v.metadata({ examples: ['91364'] }),
      ),
    }),
  ),
  v.description('The shipping address of the customer.'),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CustomerMetadataSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description('The metadata object key'),
      v.metadata({ examples: ['Purchase Order'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The metadata object value'),
      v.metadata({ examples: ['123456789'] }),
    ),
    display_in_invoice: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
      ),
      v.metadata({ examples: [true] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  }),
  v.description(
    'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
  ),
)

export type CustomerMetadata = v.InferOutput<typeof CustomerMetadataSchema>

export const CustomerBaseObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  sequential_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
    ),
    v.metadata({ examples: [1] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
    ),
    v.metadata({ examples: ['LAG-1234-001'] }),
  ),
  external_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  billing_entity_code: v.pipe(
    v.string(),
    v.description('The unique code of the billing entity associated with the customer.'),
    v.metadata({ examples: ['acme_corp'] }),
  ),
  address_line1: v.pipe(
    v.nullable(v.string()),
    v.description('The first line of the billing address'),
    v.metadata({ examples: ['5230 Penfield Ave'] }),
  ),
  address_line2: v.pipe(
    v.nullable(v.string()),
    v.description('The second line of the billing address'),
    v.metadata({ examples: [null] }),
  ),
  applicable_timezone: v.pipe(
    TimezoneSchema,
    v.description(
      "The customer's applicable timezone, used for billing purposes in their local time.",
    ),
  ),
  city: v.pipe(
    v.nullable(v.string()),
    v.description("The city of the customer's billing address"),
    v.metadata({ examples: ['Woodland Hills'] }),
  ),
  country: v.pipe(
    CountryOrNullSchema,
    v.description(
      "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
    ),
    v.metadata({ examples: ['US'] }),
  ),
  currency: v.pipe(
    CurrencyOrNullSchema,
    v.description('Currency of the customer. Format must be ISO 4217'),
    v.metadata({ examples: ['USD'] }),
  ),
  email: v.pipe(
    v.nullable(v.pipe(v.string(), v.email())),
    v.description('The email of the customer'),
    v.metadata({ examples: ['dinesh@piedpiper.example'] }),
  ),
  legal_name: v.pipe(
    v.nullable(v.string()),
    v.description('The legal company name of the customer'),
    v.metadata({ examples: ['Coleman-Blair'] }),
  ),
  legal_number: v.pipe(
    v.nullable(v.string()),
    v.description('The legal company number of the customer'),
    v.metadata({ examples: ['49-008-2965'] }),
  ),
  logo_url: v.pipe(
    v.nullable(v.string()),
    v.description('The logo URL of the customer'),
    v.metadata({ examples: ['http://hooli.com/logo.png'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The full name of the customer'),
    v.metadata({ examples: ['Gavin Belson'] }),
  ),
  firstname: v.pipe(
    v.nullable(v.string()),
    v.description('First name of the customer'),
    v.metadata({ examples: ['Gavin'] }),
  ),
  lastname: v.pipe(
    v.nullable(v.string()),
    v.description('Last name of the customer'),
    v.metadata({ examples: ['Belson'] }),
  ),
  account_type: v.pipe(
    v.picklist(['customer', 'partner']),
    v.description(
      'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
    ),
    v.metadata({ examples: ['customer'] }),
  ),
  customer_type: v.pipe(
    v.nullable(v.picklist(['company', 'individual'])),
    v.description(
      'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
    ),
    v.metadata({ examples: ['company'] }),
  ),
  phone: v.pipe(
    v.nullable(v.string()),
    v.description('The phone number of the customer'),
    v.metadata({ examples: ['1-171-883-3711 x245'] }),
  ),
  state: v.pipe(
    v.nullable(v.string()),
    v.description("The state of the customer's billing address"),
    v.metadata({ examples: ['CA'] }),
  ),
  tax_identification_number: v.pipe(
    v.nullable(v.string()),
    v.description('The tax identification number of the customer'),
    v.metadata({ examples: ['EU123456789'] }),
  ),
  timezone: v.pipe(
    TimezoneOrNullSchema,
    v.description(
      "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
    ),
  ),
  url: v.pipe(
    v.nullable(v.string()),
    v.description('The custom website URL of the customer'),
    v.metadata({ examples: ['http://hooli.com'] }),
  ),
  zipcode: v.pipe(
    v.nullable(v.string()),
    v.description("The zipcode of the customer's billing address"),
    v.metadata({ examples: ['91364'] }),
  ),
  payment_term: v.pipe(
    v.union([PaymentTermObjectSchema, v.null()]),
    v.description(
      'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
    ),
  ),
  net_payment_term: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
    ),
    v.metadata({ examples: [30], deprecated: true }),
  ),
  external_salesforce_id: v.pipe(
    v.nullable(v.string()),
    v.description('The customer ID within the Salesforce system'),
    v.metadata({ examples: ['0015p00001JQx1QAAT'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  finalize_zero_amount_invoice: v.pipe(
    v.picklist(['inherit', 'skip', 'finalize']),
    v.description(
      'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
    ),
    v.metadata({ examples: ['inherit'] }),
  ),
  skip_invoice_custom_sections: v.pipe(
    v.boolean(),
    v.description(
      'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
    ),
    v.metadata({ examples: [false] }),
  ),
  billing_configuration: CustomerBillingConfigurationObjectSchema,
  shipping_address: AddressSchema,
  metadata: v.array(CustomerMetadataSchema),
})

export type CustomerBaseObject = v.InferOutput<typeof CustomerBaseObjectSchema>

export const IntegrationCustomerSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the integration customer object in the Lago application.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    type: v.pipe(
      v.picklist(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce']),
      v.description(
        'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
      ),
      v.metadata({ examples: ['netsuite'] }),
    ),
    integration_code: v.pipe(
      v.string(),
      v.description('Unique code used to identify an integration connection.'),
      v.metadata({ examples: ['netsuite-eu-1'] }),
    ),
    code: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
      ),
      v.metadata({ examples: ['netsuite-eu-1'] }),
    ),
    is_default: v.pipe(
      v.boolean(),
      v.description(
        'Whether this integration customer is the default one of its category for the customer.',
      ),
      v.metadata({ examples: [true] }),
    ),
    category: v.pipe(
      v.nullable(v.picklist(['payment', 'tax', 'accounting', 'crm'])),
      v.description(
        'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
      ),
      v.metadata({ examples: ['accounting'] }),
    ),
    external_customer_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
      ),
      v.metadata({ examples: ['cus_12345'] }),
    ),
    sync_with_provider: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    subsidiary_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This optional field is needed only when working with `netsuite` connection.',
        ),
        v.metadata({ examples: ['2'] }),
      ),
    ),
    targeted_object: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'This optional field is present only when working with `hubspot` connection.',
        ),
        v.metadata({ examples: ['contacts'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'This optional field is present only when working with `hubspot` connection.',
        ),
        v.metadata({ examples: ['dinesh@piedpiper.example'] }),
      ),
    ),
  }),
  v.description(
    'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
  ),
)

export type IntegrationCustomer = v.InferOutput<typeof IntegrationCustomerSchema>

export const CustomerObjectSchema = v.intersect([
  CustomerBaseObjectSchema,
  v.partial(v.object({ integration_customers: v.array(IntegrationCustomerSchema) })),
])

export type CustomerObject = v.InferOutput<typeof CustomerObjectSchema>

export const MetadataObjectSchema = v.pipe(
  v.nullable(v.record(v.string(), v.nullable(v.string()))),
  v.description(
    'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
  ),
  v.metadata({ examples: [{ external_id: 'ext-123', synced_at: '2024-01-15', source: null }] }),
)

export type MetadataObject = v.InferOutput<typeof MetadataObjectSchema>

export const CreditNoteErrorDetailsObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The credit note error details unique identifier, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  error_code: v.pipe(
    v.picklist(['not_provided', 'tax_error', 'tax_voiding_error', 'invoice_generation_error']),
    v.description('The type of the error.'),
    v.metadata({ examples: ['tax_error'] }),
  ),
  details: v.pipe(v.object({}), v.description('The details of the error.')),
})

export type CreditNoteErrorDetailsObject = v.InferOutput<typeof CreditNoteErrorDetailsObjectSchema>

export const CreditNoteObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The credit note unique identifier, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  billing_entity_code: v.pipe(
    v.string(),
    v.description('The unique code of the billing entity associated with the credit note.'),
    v.metadata({ examples: ['acme_corp'] }),
  ),
  sequential_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
    ),
    v.metadata({ examples: [2] }),
  ),
  number: v.pipe(
    v.string(),
    v.description('The credit note unique number.'),
    v.metadata({ examples: ['LAG-1234-CN2'] }),
  ),
  lago_invoice_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier assigned to the invoice that the credit note belongs to'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  invoice_number: v.pipe(
    v.string(),
    v.description('The invoice unique number, related to the credit note.'),
    v.metadata({ examples: ['LAG-1234'] }),
  ),
  purchase_order_number: v.pipe(
    v.nullable(v.string()),
    v.description('The purchase order number of the invoice the credit note belongs to.'),
    v.metadata({ examples: ['PO-123'] }),
  ),
  issuing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description(
      'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
    ),
    v.metadata({ examples: ['2022-12-06'] }),
  ),
  credit_status: v.pipe(
    v.nullable(v.picklist(['available', 'consumed', 'voided'])),
    v.description(
      'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
    ),
    v.metadata({ examples: ['available'] }),
  ),
  refund_status: v.pipe(
    v.nullable(v.picklist(['pending', 'succeeded', 'failed'])),
    v.description(
      'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
    ),
    v.metadata({ examples: ['pending'] }),
  ),
  reason: v.pipe(
    v.picklist([
      'duplicated_charge',
      'product_unsatisfactory',
      'order_change',
      'order_cancellation',
      'fraudulent_charge',
      'other',
    ]),
    v.description(
      'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
    ),
    v.metadata({ examples: ['other'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('The description of the credit note.'),
    v.metadata({ examples: ['Free text'] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the credit note.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  total_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total amount of the credit note, expressed in cents.'),
    v.metadata({ examples: [120] }),
  ),
  precise_total_amount_cents: v.pipe(
    v.string(),
    v.description('The total amount of the credit note, expressed in cents, with precision.'),
    v.metadata({ examples: ['120.0001'] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The tax amount of the credit note, expressed in cents.'),
    v.metadata({ examples: [20] }),
  ),
  precise_taxes_amount_cents: v.pipe(
    v.string(),
    v.description('The tax amount of the credit note, expressed in cents, with precision.'),
    v.metadata({ examples: ['20.0001'] }),
  ),
  taxes_rate: v.pipe(
    v.number(),
    v.description('The tax rate associated with this specific credit note.'),
    v.metadata({ examples: [20] }),
  ),
  sub_total_excluding_taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
    ),
    v.metadata({ examples: [100] }),
  ),
  balance_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The remaining credit note amount, expressed in cents.'),
    v.metadata({ examples: [100] }),
  ),
  credit_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The credited amount of the credit note, expressed in cents.'),
    v.metadata({ examples: [100] }),
  ),
  refund_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The refunded amount of the credit note, expressed in cents.'),
    v.metadata({ examples: [0] }),
  ),
  offset_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
    ),
    v.metadata({ examples: [0] }),
  ),
  coupons_adjustment_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The pro-rated amount of the coupons applied to the source invoice.'),
    v.metadata({ examples: [20] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  file_url: v.pipe(
    v.nullable(v.string()),
    v.description('The PDF file of the credit note. It is `null` while no PDF has been generated.'),
    v.metadata({ examples: ['https://getlago.com/credit_note/file'] }),
  ),
  xml_url: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
    ),
    v.metadata({ examples: ['https://getlago.com/credit_note/xml'] }),
  ),
  items: v.optional(
    v.pipe(v.array(CreditNoteItemObjectSchema), v.description("Array of credit note's items.")),
  ),
  applied_taxes: v.optional(v.array(CreditNoteAppliedTaxObjectSchema)),
  self_billed: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
    ),
    v.metadata({ examples: [false] }),
  ),
  customer: v.optional(CustomerObjectSchema),
  metadata: v.optional(MetadataObjectSchema),
  error_details: v.optional(
    v.pipe(
      v.array(CreditNoteErrorDetailsObjectSchema),
      v.description(
        'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
      ),
    ),
  ),
})

export type CreditNoteObject = v.InferOutput<typeof CreditNoteObjectSchema>

export const CreditNotesPaginatedSchema = v.object({
  credit_notes: v.array(CreditNoteObjectSchema),
  meta: PaginationMetaSchema,
})

export type CreditNotesPaginated = v.InferOutput<typeof CreditNotesPaginatedSchema>

export const MetadataInputSchema = v.pipe(
  v.record(v.string(), v.nullable(v.string())),
  v.description(
    'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
  ),
  v.metadata({ examples: [{ external_id: 'ext-123', synced_at: '2024-01-15' }] }),
)

export type MetadataInput = v.InferOutput<typeof MetadataInputSchema>

export const CreditNoteCreateInputSchema = v.object({
  credit_note: v.object({
    invoice_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The invoice unique identifier, created by Lago.'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    reason: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
            'duplicated_charge',
            'product_unsatisfactory',
            'order_change',
            'order_cancellation',
            'fraudulent_charge',
            'other',
          ]),
        ),
        v.description(
          'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
        ),
        v.metadata({ examples: ['duplicated_charge'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the credit note.'),
        v.metadata({ examples: ['description'] }),
      ),
    ),
    credit_amount_cents: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    refund_amount_cents: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        ),
        v.metadata({ examples: [500] }),
      ),
    ),
    offset_amount_cents: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        ),
        v.metadata({ examples: [200] }),
      ),
    ),
    items: v.pipe(
      v.array(
        v.object({
          fee_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The fee unique identifier, created by Lago.'),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'This is the amount of the credit note item excluding taxes, expressed in cents.',
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
      ),
      v.description("The list of credit note's items."),
      v.metadata({
        examples: [
          [
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 100 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 500 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a92', amount_cents: 200 },
          ],
        ],
      }),
    ),
    metadata: v.optional(MetadataInputSchema),
  }),
})

export type CreditNoteCreateInput = v.InferOutput<typeof CreditNoteCreateInputSchema>

export const CreditNoteExtendedObjectSchema = v.intersect([
  CreditNoteObjectSchema,
  v.partial(v.object({ customer: CustomerObjectSchema })),
])

export type CreditNoteExtendedObject = v.InferOutput<typeof CreditNoteExtendedObjectSchema>

export const CreditNoteExtendedSchema = v.object({ credit_note: CreditNoteExtendedObjectSchema })

export type CreditNoteExtended = v.InferOutput<typeof CreditNoteExtendedSchema>

export const CreditNoteUpdateInputSchema = v.object({
  credit_note: v.partial(
    v.object({
      refund_status: v.pipe(
        v.picklist(['pending', 'succeeded', 'failed']),
        v.description(
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        ),
        v.metadata({ examples: ['succeeded'] }),
      ),
      metadata: v.pipe(
        MetadataInputSchema,
        v.description(
          'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
        ),
      ),
    }),
  ),
})

export type CreditNoteUpdateInput = v.InferOutput<typeof CreditNoteUpdateInputSchema>

export const CreditNoteSchema = v.object({ credit_note: CreditNoteObjectSchema })

export type CreditNote = v.InferOutput<typeof CreditNoteSchema>

export const CreditNoteEstimateInputSchema = v.object({
  credit_note: v.object({
    invoice_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The invoice unique identifier, created by Lago.'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    items: v.pipe(
      v.array(
        v.object({
          fee_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The fee unique identifier, created by Lago.'),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of the credit note item, expressed in cents.'),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
      v.description("The list of credit note's items."),
      v.metadata({
        examples: [
          [
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 10 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 5 },
          ],
        ],
      }),
    ),
  }),
})

export type CreditNoteEstimateInput = v.InferOutput<typeof CreditNoteEstimateInputSchema>

export const CreditNoteEstimatedSchema = v.object({
  estimated_credit_note: v.object({
    lago_invoice_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier assigned to the invoice that the credit note belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    invoice_number: v.pipe(
      v.string(),
      v.description('The invoice unique number, related to the credit note.'),
      v.metadata({ examples: ['LAG-1234'] }),
    ),
    currency: v.pipe(
      CurrencySchema,
      v.description('The currency of the credit note.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    taxes_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The tax amount of the credit note, expressed in cents.'),
      v.metadata({ examples: [20] }),
    ),
    precise_taxes_amount_cents: v.pipe(
      v.string(),
      v.description(
        'The precise tax amount of the credit note, expressed in cents with decimal precision.',
      ),
      v.metadata({ examples: ['20.1'] }),
    ),
    taxes_rate: v.pipe(
      v.number(),
      v.description('The tax rate associated with this specific credit note.'),
      v.metadata({ examples: [20] }),
    ),
    sub_total_excluding_taxes_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
      ),
      v.metadata({ examples: [100] }),
    ),
    max_creditable_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
      ),
      v.metadata({ examples: [100] }),
    ),
    max_refundable_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
      ),
      v.metadata({ examples: [0] }),
    ),
    max_offsettable_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
      ),
      v.metadata({ examples: [0] }),
    ),
    coupons_adjustment_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The pro-rated amount of the coupons applied to the source invoice.'),
      v.metadata({ examples: [20] }),
    ),
    precise_coupons_adjustment_amount_cents: v.pipe(
      v.string(),
      v.description(
        'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
      ),
      v.metadata({ examples: ['20.1'] }),
    ),
    items: v.pipe(
      v.array(
        v.object({
          amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("The credit note's item amount, expressed in cents."),
            v.metadata({ examples: [100] }),
          ),
          lago_fee_id: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
        }),
      ),
      v.description("Array of credit note's items."),
    ),
    applied_taxes: v.array(
      v.partial(
        v.object({
          lago_tax_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Unique identifier of the tax, created by Lago.'),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          tax_name: v.pipe(
            v.string(),
            v.description('Name of the tax.'),
            v.metadata({ examples: ['TVA'] }),
          ),
          tax_code: v.pipe(
            v.string(),
            v.description('Unique code used to identify the tax associated with the API request.'),
            v.metadata({ examples: ['french_standard_vat'] }),
          ),
          tax_rate: v.pipe(
            v.number(),
            v.description('The percentage rate of the tax'),
            v.metadata({ examples: [20] }),
          ),
          tax_description: v.pipe(
            v.string(),
            v.description('Internal description of the tax'),
            v.metadata({ examples: ['French standard VAT'] }),
          ),
          base_amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [100] }),
          ),
          amount_cents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount of the tax'),
            v.metadata({ examples: [2000] }),
          ),
          amount_currency: v.pipe(
            CurrencySchema,
            v.description('Currency of the tax'),
            v.metadata({ examples: ['USD'] }),
          ),
        }),
      ),
    ),
  }),
})

export type CreditNoteEstimated = v.InferOutput<typeof CreditNoteEstimatedSchema>

export const CreditNoteMetadataRequestSchema = v.partial(
  v.object({ metadata: MetadataInputSchema }),
)

export type CreditNoteMetadataRequest = v.InferOutput<typeof CreditNoteMetadataRequestSchema>

export const CreditNoteMetadataResponseSchema = v.object({ metadata: MetadataObjectSchema })

export type CreditNoteMetadataResponse = v.InferOutput<typeof CreditNoteMetadataResponseSchema>

export const ErrorDetailObjectSchema = v.object({
  lago_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  error_code: v.pipe(
    v.string(),
    v.description(
      'Code that specifies part of the application / connection, where the error originally happened',
    ),
    v.metadata({ examples: ['tax_error'] }),
  ),
  details: v.pipe(
    v.record(v.string(), v.string()),
    v.description(
      'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
    ),
    v.metadata({ examples: [{ tax_error: 'taxDateTooFarInFuture' }] }),
  ),
})

export type ErrorDetailObject = v.InferOutput<typeof ErrorDetailObjectSchema>

export const CustomerObjectExtendedSchema = v.intersect([
  CustomerObjectSchema,
  v.partial(
    v.object({
      metadata: v.array(CustomerMetadataSchema),
      taxes: v.pipe(v.array(TaxObjectSchema), v.description('List of customer taxes')),
      applicable_invoice_custom_sections: v.pipe(
        v.array(InvoiceCustomSectionObjectSchema),
        v.description("The customer's invoice custom sections used for generating invoices."),
      ),
      error_details: v.pipe(
        v.array(ErrorDetailObjectSchema),
        v.description(
          'List of errors with details that might have been raised while processing background actions for the customer',
        ),
      ),
    }),
  ),
])

export type CustomerObjectExtended = v.InferOutput<typeof CustomerObjectExtendedSchema>

export const CustomersPaginatedSchema = v.object({
  customers: v.array(CustomerObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type CustomersPaginated = v.InferOutput<typeof CustomersPaginatedSchema>

export const CustomerBillingConfigurationInputSchema = v.intersect([
  CustomerBillingConfigurationSchema,
  v.pipe(
    v.partial(
      v.object({
        provider_customer_id: v.pipe(
          v.string(),
          v.description(
            "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
          ),
          v.metadata({ examples: ['cus_12345'] }),
        ),
        sync: v.pipe(
          v.boolean(),
          v.description(
            'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
          ),
          v.metadata({ examples: [true] }),
        ),
        sync_with_provider: v.pipe(
          v.boolean(),
          v.description(
            "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
    ),
  ),
])

export type CustomerBillingConfigurationInput = v.InferOutput<
  typeof CustomerBillingConfigurationInputSchema
>

export const CustomerCreateInputSchema = v.object({
  customer: v.object({
    external_id: v.pipe(
      v.string(),
      v.description('The customer external unique identifier (provided by your own application)'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    billing_entity_code: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
        ),
        v.metadata({ examples: ['acme_corp'] }),
      ),
    ),
    address_line1: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        v.description('The first line of the billing address (500 characters max).'),
        v.metadata({ examples: ['5230 Penfield Ave'] }),
      ),
    ),
    address_line2: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        v.description('The second line of the billing address (500 characters max).'),
        v.metadata({ examples: [''] }),
      ),
    ),
    city: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description("The city of the customer's billing address (255 characters max)."),
        v.metadata({ examples: ['Woodland Hills'] }),
      ),
    ),
    country: v.optional(
      v.pipe(
        CountryOrNullSchema,
        v.description(
          "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
        ),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        CurrencyOrNullSchema,
        v.description('Currency of the customer. Format must be ISO 4217'),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('The email of the customer'),
        v.metadata({ examples: ['dinesh@piedpiper.example'] }),
      ),
    ),
    legal_name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The legal company name of the customer (255 characters max).'),
        v.metadata({ examples: ['Coleman-Blair'] }),
      ),
    ),
    legal_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The legal company number of the customer'),
        v.metadata({ examples: ['49-008-2965'] }),
      ),
    ),
    logo_url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The logo URL of the customer'),
        v.metadata({ examples: ['http://hooli.com/logo.png'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The full name of the customer (255 characters max).'),
        v.metadata({ examples: ['Gavin Belson'] }),
      ),
    ),
    firstname: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('First name of the customer (255 characters max).'),
        v.metadata({ examples: ['Gavin'] }),
      ),
    ),
    lastname: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Last name of the customer (255 characters max).'),
        v.metadata({ examples: ['Belson'] }),
      ),
    ),
    account_type: v.optional(
      v.pipe(
        v.picklist(['customer', 'partner']),
        v.description(
          'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
        ),
        v.metadata({ examples: ['customer'] }),
      ),
    ),
    customer_type: v.optional(
      v.pipe(
        v.nullable(v.picklist(['company', 'individual'])),
        v.description(
          'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
        ),
        v.metadata({ examples: ['company'] }),
      ),
    ),
    phone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The phone number of the customer'),
        v.metadata({ examples: ['1-171-883-3711 x245'] }),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description("The state of the customer's billing address (255 characters max)."),
        v.metadata({ examples: ['CA'] }),
      ),
    ),
    tax_codes: v.optional(TaxCodesSchema),
    tax_identification_number: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('The tax identification number of the customer (255 characters max).'),
        v.metadata({ examples: ['EU123456789'] }),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        TimezoneOrNullSchema,
        v.description(
          "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone. This is a premium feature, the value is ignored without a premium license.",
        ),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The custom website URL of the customer'),
        v.metadata({ examples: ['http://hooli.com'] }),
      ),
    ),
    zipcode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description("The zipcode of the customer's billing address (255 characters max)."),
        v.metadata({ examples: ['91364'] }),
      ),
    ),
    payment_term: v.optional(
      v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
        ),
      ),
    ),
    net_payment_term: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365))),
        v.description(
          "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
        ),
        v.metadata({ examples: [30], deprecated: true }),
      ),
    ),
    external_salesforce_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The customer ID within the Salesforce system'),
        v.metadata({ examples: ['0015p00001JQx1QAAT'] }),
      ),
    ),
    finalize_zero_amount_invoice: v.optional(
      v.pipe(
        v.picklist(['inherit', 'skip', 'finalize']),
        v.description(
          'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
        ),
        v.metadata({ examples: ['inherit'] }),
      ),
    ),
    billing_configuration: v.optional(CustomerBillingConfigurationInputSchema),
    shipping_address: v.optional(
      v.pipe(
        v.intersect([
          AddressSchema,
          v.partial(
            v.object({
              address_line1: v.any(),
              address_line2: v.any(),
              city: v.any(),
              state: v.any(),
              zipcode: v.any(),
            }),
          ),
        ]),
        v.description(
          'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
        ),
      ),
    ),
    integration_customers: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description(
                  'A unique identifier for the integration customer object in the Lago application.',
                ),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
              integration_type: v.pipe(
                v.picklist(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce']),
                v.description(
                  'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
                ),
                v.metadata({ examples: ['netsuite'] }),
              ),
              integration_code: v.pipe(
                v.string(),
                v.description('Unique code used to identify an integration connection.'),
                v.metadata({ examples: ['netsuite-eu-1'] }),
              ),
              code: v.pipe(
                v.string(),
                v.description(
                  'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
                ),
                v.metadata({ examples: ['netsuite-eu-1'] }),
              ),
              external_customer_id: v.pipe(
                v.string(),
                v.description(
                  "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
                ),
                v.metadata({ examples: ['cus_12345'] }),
              ),
              sync_with_provider: v.pipe(
                v.boolean(),
                v.description(
                  "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
                ),
                v.metadata({ examples: [true] }),
              ),
              subsidiary_id: v.pipe(
                v.string(),
                v.description(
                  'This optional field is needed only when working with `netsuite` connection.',
                ),
                v.metadata({ examples: ['2'] }),
              ),
              targeted_object: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'This optional field is needed only when working with `hubspot` connection.',
                ),
                v.metadata({ examples: ['contacts'] }),
              ),
            }),
          ),
        ),
        v.description(
          'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'Identifier for the metadata object, only required when updating a key-value pair',
                  ),
                  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                ),
              ),
              key: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(20)),
                v.description(
                  'The metadata object key (20 characters max). It must be unique for the customer.',
                ),
                v.metadata({ examples: ['Purchase Order'] }),
              ),
              value: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description('The metadata object value (100 characters max).'),
                v.metadata({ examples: ['123456789'] }),
              ),
              display_in_invoice: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              ),
            }),
          ),
          v.maxLength(5),
        ),
        v.description(
          'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format. A customer can hold up to 5 key-value pairs.',
        ),
      ),
    ),
    skip_invoice_custom_sections: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    invoice_custom_section_codes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of unique codes identifying the invoice custom sections.'),
        v.metadata({ examples: [['eu_bank_details']] }),
      ),
    ),
  }),
})

export type CustomerCreateInput = v.InferOutput<typeof CustomerCreateInputSchema>

export const CustomerSchema = v.object({ customer: CustomerObjectExtendedSchema })

export type Customer = v.InferOutput<typeof CustomerSchema>

export const InvoiceBaseObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  billing_entity_code: v.pipe(
    v.string(),
    v.description('The unique code of the billing entity the invoice was issued from.'),
    v.metadata({ examples: ['acme_corp'] }),
  ),
  sequential_id: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
    ),
    v.metadata({ examples: [2] }),
  ),
  number: v.pipe(
    v.string(),
    v.description(
      'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
    ),
    v.metadata({ examples: ['LAG-1234-001-002'] }),
  ),
  purchase_order_number: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
    ),
    v.metadata({ examples: ['PO-123'] }),
  ),
  issuing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description(
      'The date when the invoice was issued. It is provided in the ISO 8601 date format.',
    ),
    v.metadata({ examples: ['2022-04-30'] }),
  ),
  payment_dispute_lost_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  payment_due_date: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    v.description('The payment due date for the invoice, specified in the ISO 8601 date format.'),
    v.metadata({ examples: ['2022-04-30'] }),
  ),
  payment_overdue: v.pipe(
    v.boolean(),
    v.description('Specifies if the payment is considered as overdue.'),
    v.metadata({ examples: [true] }),
  ),
  payment_term: v.pipe(
    v.union([PaymentTermObjectSchema, v.null()]),
    v.description(
      'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
    ),
  ),
  net_payment_term: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
    ),
    v.metadata({ examples: [30], deprecated: true }),
  ),
  invoice_type: v.pipe(
    v.picklist([
      'subscription',
      'add_on',
      'credit',
      'one_off',
      'advance_charges',
      'progressive_billing',
    ]),
    v.description(
      'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
    ),
    v.metadata({ examples: ['subscription'] }),
  ),
  status: v.pipe(
    v.picklist(['draft', 'finalized', 'voided', 'failed', 'pending', 'deleted']),
    v.description(
      "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
    ),
    v.metadata({ examples: ['finalized'] }),
  ),
  payment_status: v.pipe(
    v.picklist(['pending', 'succeeded', 'failed']),
    v.description(
      'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
    ),
    v.metadata({ examples: ['succeeded'] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the invoice issued.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  fees_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
    ),
    v.metadata({ examples: [100] }),
  ),
  coupons_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
    ),
    v.metadata({ examples: [10] }),
  ),
  credit_notes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
    ),
    v.metadata({ examples: [10] }),
  ),
  sub_total_excluding_taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
    ),
    v.metadata({ examples: [100] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The sum of tax amount associated with the invoice, expressed in cents.'),
    v.metadata({ examples: [20] }),
  ),
  sub_total_including_taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
    ),
    v.metadata({ examples: [120] }),
  ),
  prepaid_credit_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
    ),
    v.metadata({ examples: [0] }),
  ),
  prepaid_granted_credit_amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    ),
    v.metadata({ examples: [0] }),
  ),
  prepaid_purchased_credit_amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    ),
    v.metadata({ examples: [0] }),
  ),
  progressive_billing_credit_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
    ),
    v.metadata({ examples: [0] }),
  ),
  progressive_billing_trigger: v.pipe(
    v.nullable(v.picklist(['usage_threshold', 'wallet_expiration'])),
    v.description(
      'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
    ),
    v.metadata({ examples: ['usage_threshold'] }),
  ),
  total_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
    ),
    v.metadata({ examples: [100] }),
  ),
  total_paid_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount already paid on the invoice, expressed in cents.'),
    v.metadata({ examples: [40] }),
  ),
  total_offsetted_credit_note_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount of the invoice settled by finalized credit notes, expressed in cents.',
    ),
    v.metadata({ examples: [10] }),
  ),
  total_due_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
    ),
    v.metadata({ examples: [50] }),
  ),
  version_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
    ),
    v.metadata({ examples: [3] }),
  ),
  self_billed: v.pipe(
    v.boolean(),
    v.description(
      'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
    ),
    v.metadata({ examples: [false] }),
  ),
  file_url: v.pipe(
    v.nullable(v.pipe(v.string(), v.url())),
    v.description(
      'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
    ),
    v.metadata({ examples: ['https://getlago.com/invoice/file'] }),
  ),
  xml_url: v.pipe(
    v.nullable(v.pipe(v.string(), v.url())),
    v.description(
      'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
    ),
    v.metadata({ examples: ['https://getlago.com/invoice/xml'] }),
  ),
  web_url: v.pipe(
    v.nullable(v.pipe(v.string(), v.url())),
    v.description(
      'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
    ),
    v.metadata({
      examples: [
        'https://app.getlago.com/acme/customer/1a901a90-1a90-1a90-1a90-1a901a901a90/invoice/2b012b01-2b01-2b01-2b01-2b012b012b01/overview',
      ],
    }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  voided_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
})

export type InvoiceBaseObject = v.InferOutput<typeof InvoiceBaseObjectSchema>

export const InvoiceMetadataObjectSchema = v.partial(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier assigned to the invoice metadata within the Lago application.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    key: v.pipe(
      v.string(),
      v.description("Represents the key of the metadata's key-value pair."),
      v.metadata({ examples: ['digital_ref_id'] }),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(140)),
      v.description("Represents the value of the metadata's key-value pair (140 characters max)."),
      v.metadata({ examples: ['INV-0123456-98765'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  }),
)

export type InvoiceMetadataObject = v.InferOutput<typeof InvoiceMetadataObjectSchema>

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type InvoiceAppliedTaxObject = v.InferOutput<typeof InvoiceAppliedTaxObjectSchema>

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the applied invoice custom section in the Lago application.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_invoice_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the invoice this custom section is applied to.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code identifying the invoice custom section.'),
    v.metadata({ examples: ['eu_bank_details'] }),
  ),
  details: v.pipe(
    v.string(),
    v.description('The value shown on the invoice PDF.'),
    v.metadata({ examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'] }),
  ),
  display_name: v.pipe(
    v.string(),
    v.description('The name of the invoice custom section displayed on the invoice.'),
    v.metadata({ examples: ['Bank Details:'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2023-07-06T14:35:58Z'] }),
  ),
})

export type InvoiceAppliedInvoiceCustomSectionObject = v.InferOutput<
  typeof InvoiceAppliedInvoiceCustomSectionObjectSchema
>

export const UsageThresholdObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the usage threshold created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  threshold_display_name: v.pipe(
    v.nullable(v.string()),
    v.description('The display name of the usage threshold.'),
    v.metadata({ examples: ['Threshold 1'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount to reach to trigger a `progressive_billing` invoice.'),
    v.metadata({ examples: [10000] }),
  ),
  recurring: v.pipe(
    v.boolean(),
    v.description(
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    ),
    v.metadata({ examples: [true] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2023-06-27T19:43:42Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2023-06-27T19:43:42Z'] }),
  ),
})

export type UsageThresholdObject = v.InferOutput<typeof UsageThresholdObjectSchema>

export const AppliedUsageThresholdObjectSchema = v.object({
  lifetime_usage_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
    ),
    v.metadata({ examples: [2000] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2025-03-31T12:31:44Z'] }),
  ),
  usage_threshold: UsageThresholdObjectSchema,
})

export type AppliedUsageThresholdObject = v.InferOutput<typeof AppliedUsageThresholdObjectSchema>

export const InvoiceObjectSchema = v.intersect([
  InvoiceBaseObjectSchema,
  v.partial(
    v.object({
      customer: v.pipe(
        CustomerObjectSchema,
        v.description(
          'The customer on which the invoice applies. It refers to the customer account or entity associated with the invoice.',
        ),
      ),
      metadata: v.array(InvoiceMetadataObjectSchema),
      applied_taxes: v.array(InvoiceAppliedTaxObjectSchema),
      applied_invoice_custom_sections: v.pipe(
        v.array(InvoiceAppliedInvoiceCustomSectionObjectSchema),
        v.description('The invoice custom sections applied to this invoice for PDF generation.'),
      ),
      applied_usage_thresholds: v.array(AppliedUsageThresholdObjectSchema),
    }),
  ),
])

export type InvoiceObject = v.InferOutput<typeof InvoiceObjectSchema>

export const InvoicesPaginatedSchema = v.object({
  invoices: v.array(InvoiceObjectSchema),
  meta: PaginationMetaSchema,
})

export type InvoicesPaginated = v.InferOutput<typeof InvoicesPaginatedSchema>

export const PaymentMethodObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the payment method, created by Lago.'),
    v.metadata({ examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'] }),
  ),
  is_default: v.pipe(
    v.boolean(),
    v.description('Indicates whether this payment method is the default one for the customer.'),
    v.metadata({ examples: [true] }),
  ),
  payment_provider_code: v.pipe(
    v.nullable(v.string()),
    v.description('Code of the payment provider associated with this payment method.'),
    v.metadata({ examples: ['stripe_prod'] }),
  ),
  payment_provider_name: v.pipe(
    v.nullable(v.string()),
    v.description('Human-readable name of the payment provider.'),
    v.metadata({ examples: ['Stripe'] }),
  ),
  payment_provider_type: v.pipe(
    v.nullable(
      v.picklist(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash']),
    ),
    v.description(
      'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
    ),
    v.metadata({ examples: ['stripe'] }),
  ),
  provider_method_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the payment method within the payment provider.'),
    v.metadata({ examples: ['pm_1N8ZQX2eZvKYlo2CkL9Y8XYZ'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description("Timestamp when the payment method was created in Lago's database."),
    v.metadata({ examples: ['2025-01-21T00:10:29Z'] }),
  ),
})

export type PaymentMethodObject = v.InferOutput<typeof PaymentMethodObjectSchema>

export const PaymentObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the payment, created by Lago.'),
    v.metadata({ examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the customer, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  invoice_ids: v.pipe(
    v.array(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'] }),
      ),
    ),
    v.description('List of invoice IDs associated with the payment.'),
  ),
  invoice_numbers: v.pipe(
    v.array(v.pipe(v.string(), v.metadata({ examples: ['HOO-202D-005-001'] }))),
    v.description('List of invoice numbers associated with the payment.'),
  ),
  lago_payable_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier of the paid resource, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  payable_type: v.pipe(
    v.picklist(['Invoice', 'PaymentRequest']),
    v.description('The type of the paid resource, associated with the `lago_payable_id`.'),
    v.metadata({ examples: ['Invoice'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount of the payment in cents.'),
    v.metadata({ examples: [1099] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the payment amount.'),
    v.metadata({ examples: ['USD'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
    ),
    v.metadata({ examples: ['Completed'] }),
  ),
  payment_status: v.pipe(
    v.nullable(v.picklist(['succeeded', 'failed', 'pending', 'processing'])),
    v.description(
      'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
    ),
    v.metadata({ examples: ['succeeded'] }),
  ),
  type: v.pipe(
    v.picklist(['manual', 'provider']),
    v.description('The type of payment.'),
    v.metadata({ examples: ['manual'] }),
  ),
  reference: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
    ),
    v.metadata({ examples: ['ref1'] }),
  ),
  payment_provider_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
    ),
    v.metadata({ examples: ['stripe_prod'] }),
  ),
  payment_provider_type: v.pipe(
    v.nullable(
      v.picklist(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash']),
    ),
    v.description(
      'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
    ),
    v.metadata({ examples: ['stripe'] }),
  ),
  external_payment_id: v.pipe(
    v.nullable(v.string()),
    v.description('**Deprecated.** Use `provider_payment_id` instead. It holds the same value.'),
    v.metadata({ examples: ['pi_5eb0285741bc6ba'], deprecated: true }),
  ),
  provider_payment_id: v.pipe(
    v.nullable(v.string()),
    v.description('Unique identifier of the payment within the payment provider (if applicable).'),
    v.metadata({ examples: ['pi_5eb0285741bc6ba'] }),
  ),
  provider_customer_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
    ),
    v.metadata({ examples: ['cus_5eb0285bcf941bc6ba'] }),
  ),
  next_action: v.pipe(
    v.any(),
    v.description(
      'The next action to be taken by the customer to complete the payment. Should usually be empty, except when receiving the `payment.requires_action` webhook.',
    ),
    v.metadata({
      examples: [
        {
          type: 'redirect_to_url',
          redirect_to_url: {
            url: 'https://hooks.stripe.com/3d_secure_2/hosted?merchant=acct_AAA&payment_intent=pi_BBB&payment_intent_client_secret=pi_BBB&publishable_key=pk_test_CCC',
            return_url: 'https://app.example.com',
          },
        },
      ],
    }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
    ),
    v.metadata({ examples: ['2025-01-21T00:10:29Z'] }),
  ),
  payment_method: v.optional(
    v.pipe(
      PaymentMethodObjectSchema,
      v.description(
        'The payment method used for the payment. It is only sent on the `payment.succeeded` webhook, and only when a payment method is attached to the payment.',
      ),
    ),
  ),
})

export type PaymentObject = v.InferOutput<typeof PaymentObjectSchema>

export const PaymentsPaginatedSchema = v.object({
  payments: v.array(PaymentObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentsPaginated = v.InferOutput<typeof PaymentsPaginatedSchema>

export const PaymentRequestObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the payment request, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  email: v.pipe(
    v.nullable(v.pipe(v.string(), v.email())),
    v.description(
      "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
    ),
    v.metadata({ examples: ['dinesh@piedpiper.example'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
    ),
    v.metadata({ examples: [100] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the payment request.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  payment_status: v.pipe(
    v.picklist(['pending', 'succeeded', 'failed']),
    v.description(
      'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
    ),
    v.metadata({ examples: ['succeeded'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  customer: v.pipe(
    CustomerBaseObjectSchema,
    v.description(
      'The customer on which the payment request applies. It refers to the customer account or entity associated with the payment request.',
    ),
  ),
  invoices: v.pipe(
    v.array(InvoiceBaseObjectSchema),
    v.description('The overdue invoices the payment request collects the payment for.'),
  ),
})

export type PaymentRequestObject = v.InferOutput<typeof PaymentRequestObjectSchema>

export const PaymentRequestsPaginatedSchema = v.object({
  payment_requests: v.array(PaymentRequestObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentRequestsPaginated = v.InferOutput<typeof PaymentRequestsPaginatedSchema>

export const AppliedInvoiceCustomSectionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the applied invoice custom section in the Lago application.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2023-07-06T14:35:58Z'] }),
  ),
  invoice_custom_section_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'], deprecated: true }),
    ),
  ),
  invoice_custom_section: InvoiceCustomSectionObjectSchema,
})

export type AppliedInvoiceCustomSectionObject = v.InferOutput<
  typeof AppliedInvoiceCustomSectionObjectSchema
>

export const PaymentMethodReferenceSchema = v.pipe(
  v.partial(
    v.object({
      payment_method_type: v.pipe(
        v.picklist(['provider', 'manual']),
        v.description('The type of payment method to use.'),
        v.metadata({ examples: ['provider'] }),
      ),
      payment_method_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The unique identifier of the payment method (required when using a specific provider payment method).',
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  ),
  v.description('Reference to a specific payment method for processing the payment.'),
)

export type PaymentMethodReference = v.InferOutput<typeof PaymentMethodReferenceSchema>

export const SubscriptionActivationRuleObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  type: v.pipe(
    v.literal('payment'),
    v.description(
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
    ),
    v.metadata({ examples: ['payment'] }),
  ),
  timeout_hours: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
    ),
    v.metadata({ examples: [48] }),
  ),
  status: v.pipe(
    v.picklist([
      'inactive',
      'pending',
      'satisfied',
      'declined',
      'failed',
      'expired',
      'not_applicable',
    ]),
    v.description(
      'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
    ),
    v.metadata({ examples: ['pending'] }),
  ),
  expires_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
    ),
    v.metadata({ examples: ['2022-08-10T00:00:00Z'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
})

export type SubscriptionActivationRuleObject = v.InferOutput<
  typeof SubscriptionActivationRuleObjectSchema
>

export const SubscriptionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_id: v.pipe(
    v.string(),
    v.description(
      'The subscription external unique identifier (provided by your own application).',
    ),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  billing_entity_code: v.optional(
    v.pipe(
      v.string(),
      v.description('The code of the billing entity associated with the subscription.'),
      v.metadata({ examples: ['default'] }),
    ),
  ),
  billing_time: v.pipe(
    v.picklist(['calendar', 'anniversary']),
    v.description(
      'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
    ),
    v.metadata({ examples: ['anniversary'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description(
      "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
    ),
    v.metadata({ examples: ['Repository A'] }),
  ),
  plan_code: v.pipe(
    v.string(),
    v.description(
      'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
    ),
    v.metadata({ examples: ['premium'] }),
  ),
  plan_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
    ),
    v.metadata({ examples: [10000] }),
  ),
  plan_amount_currency: v.pipe(
    CurrencySchema,
    v.description(
      "The currency of the related plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    ),
    v.metadata({ examples: ['USD'] }),
  ),
  status: v.pipe(
    v.picklist(['active', 'canceled', 'incomplete', 'pending', 'terminated']),
    v.description(
      'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
    ),
    v.metadata({ examples: ['active'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  canceled_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  started_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  ending_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-10-08T00:00:00Z'] }),
  ),
  subscription_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  terminated_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  previous_plan_code: v.pipe(
    v.nullable(v.string()),
    v.description('The code identifying the previous plan associated with this subscription.'),
    v.metadata({ examples: [null] }),
  ),
  next_plan_code: v.pipe(
    v.nullable(v.string()),
    v.description('The code identifying the next plan in the case of a downgrade.'),
    v.metadata({ examples: [null] }),
  ),
  downgrade_plan_date: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    v.description(
      'The date when the plan will be downgraded, represented in ISO 8601 date format.',
    ),
    v.metadata({ examples: ['2022-04-30'] }),
  ),
  trial_ended_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date when the free trial is ended, represented in ISO 8601 date format.'),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  current_billing_period_started_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time when the current billing period started, represented in ISO 8601 date format.',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  current_billing_period_ending_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time when the current billing period ends, represented in ISO 8601 date format.',
    ),
    v.metadata({ examples: ['2022-09-08T00:00:00Z'] }),
  ),
  on_termination_credit_note: v.pipe(
    v.nullable(v.picklist(['credit', 'refund', 'offset', 'skip'])),
    v.description(
      'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
    ),
    v.metadata({ examples: ['credit'] }),
  ),
  on_termination_invoice: v.pipe(
    v.optional(v.picklist(['generate', 'skip']), 'generate'),
    v.description(
      'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
    ),
    v.metadata({ examples: ['generate'] }),
  ),
  applied_invoice_custom_sections: v.optional(
    v.pipe(
      v.array(AppliedInvoiceCustomSectionObjectSchema),
      v.description(
        'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
      ),
    ),
  ),
  payment_method: v.pipe(
    PaymentMethodReferenceSchema,
    v.description('The payment method assigned to this subscription for processing payments.'),
  ),
  consolidate_invoice: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
    ),
    v.metadata({ examples: [true] }),
  ),
  progressive_billing_disabled: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
    ),
    v.metadata({ examples: [false] }),
  ),
  cancellation_reason: v.pipe(
    v.nullable(v.picklist(['payment_failed', 'timeout', 'manual'])),
    v.description(
      'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
    ),
    v.metadata({ examples: ['payment_failed'] }),
  ),
  activated_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
    ),
    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
  ),
  activation_rules: v.pipe(
    v.array(SubscriptionActivationRuleObjectSchema),
    v.description(
      'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
    ),
  ),
  purchase_order_number: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
    ),
    v.metadata({ examples: ['PO-123'] }),
  ),
  payment_term: v.pipe(
    v.union([PaymentTermObjectSchema, v.null()]),
    v.description(
      'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
    ),
  ),
})

export type SubscriptionObject = v.InferOutput<typeof SubscriptionObjectSchema>

export const SubscriptionsPaginatedSchema = v.object({
  subscriptions: v.array(SubscriptionObjectSchema),
  meta: PaginationMetaSchema,
})

export type SubscriptionsPaginated = v.InferOutput<typeof SubscriptionsPaginatedSchema>

export const WalletFeeTypeEnumSchema = v.pipe(
  v.picklist(['charge', 'subscription', 'commitment', 'fixed_charge', 'credit']),
  v.description(
    'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
  ),
)

export type WalletFeeTypeEnum = v.InferOutput<typeof WalletFeeTypeEnumSchema>

export const WalletRecurringTransactionRuleSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    trigger: v.pipe(
      v.picklist(['interval', 'threshold']),
      v.description('The trigger. Possible values are `interval` or `threshold`.'),
      v.metadata({ examples: ['interval'] }),
    ),
    method: v.pipe(
      v.picklist(['fixed', 'target']),
      v.description(
        'The method used for recurring top-up. Possible values are `fixed` or `target`.',
      ),
      v.metadata({ examples: ['target'] }),
    ),
    interval: v.pipe(
      v.nullable(v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])),
      v.description(
        'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
      ),
      v.metadata({ examples: ['monthly'] }),
    ),
    status: v.pipe(
      v.picklist(['active', 'terminated']),
      v.description(
        'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    threshold_credits: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
      ),
      v.metadata({ examples: ['20.0'] }),
    ),
    paid_credits: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description('The number of paid credits. Required only if there is no granted credits.'),
      v.metadata({ examples: ['20.0'] }),
    ),
    granted_credits: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The number of free granted credits. Required only if there is no paid credits.',
      ),
      v.metadata({ examples: ['10.0'] }),
    ),
    grants_target_top_up: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
      ),
      v.metadata({ examples: [false] }),
    ),
    started_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      ),
      v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
    ),
    target_ongoing_balance: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
      v.description(
        'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
      ),
      v.metadata({ examples: ['200.0'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
    expiration_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      ),
      v.metadata({ examples: ['2023-09-30T23:59:59Z'] }),
    ),
    invoice_requires_successful_payment: v.pipe(
      v.boolean(),
      v.description(
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      ),
      v.metadata({ examples: [false] }),
    ),
    transaction_metadata: v.pipe(
      v.array(
        v.partial(
          v.object({
            key: v.pipe(v.string(), v.description('The unique identifier for the attribute.')),
            value: v.pipe(v.string(), v.description('The value associated with the key.')),
          }),
        ),
      ),
      v.description(
        'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
      ),
      v.metadata({
        examples: [
          [
            { key: 'example_key', value: 'example_value' },
            { key: 'another_key', value: 'another_value' },
          ],
        ],
      }),
    ),
    transaction_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
      ),
      v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
    ),
    ignore_paid_top_up_limits: v.pipe(
      v.boolean(),
      v.description(
        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
      ),
      v.metadata({ examples: [false] }),
    ),
    applied_invoice_custom_sections: v.pipe(
      v.array(AppliedInvoiceCustomSectionObjectSchema),
      v.description(
        'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
      ),
    ),
    payment_method: v.pipe(
      PaymentMethodReferenceSchema,
      v.description(
        'The payment method assigned to this recurring transaction rule for processing top-up payments.',
      ),
    ),
    purchase_order_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
      ),
      v.metadata({ examples: ['PO-123'] }),
    ),
  }),
  v.description('Object that represents rule for wallet recurring transactions.'),
)

export type WalletRecurringTransactionRule = v.InferOutput<
  typeof WalletRecurringTransactionRuleSchema
>

export const WalletObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['hooli_1234'] }),
  ),
  billing_entity_code: v.pipe(
    v.string(),
    v.description('The code of the billing entity associated with the wallet.'),
    v.metadata({ examples: ['default'] }),
  ),
  status: v.pipe(
    v.picklist(['active', 'terminated']),
    v.description('The status of the wallet. Possible values are `active` or `terminated`.'),
    v.metadata({ examples: ['active'] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the wallet.'),
    v.metadata({ examples: ['USD'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the wallet.'),
    v.metadata({ examples: ['Prepaid'] }),
  ),
  code: v.pipe(
    v.nullable(v.string()),
    v.description('The code of the wallet.'),
    v.metadata({ examples: ['prepaid'] }),
  ),
  priority: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
    v.description(
      'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
    ),
    v.metadata({ examples: [50] }),
  ),
  rate_amount: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
    ),
    v.metadata({ examples: ['1.5'] }),
  ),
  credits_balance: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
    ),
    v.metadata({ examples: ['28.0'] }),
  ),
  balance_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
    ),
    v.metadata({ examples: [1000] }),
  ),
  consumed_credits: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The number of consumed credits.'),
    v.metadata({ examples: ['2.0'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  expiration_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: [null] }),
  ),
  last_balance_sync_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  last_consumed_credit_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  terminated_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  invoice_requires_successful_payment: v.pipe(
    v.boolean(),
    v.description(
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    ),
    v.metadata({ examples: [false] }),
  ),
  invoice_usage_on_expiration: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  applies_to: v.optional(
    v.pipe(
      v.partial(
        v.object({
          fee_types: v.pipe(
            v.array(WalletFeeTypeEnumSchema),
            v.description(
              "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
            ),
            v.metadata({ examples: [['charge']] }),
          ),
          billable_metric_codes: v.pipe(
            v.array(v.string()),
            v.description(
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            ),
            v.metadata({ examples: [['bm1']] }),
          ),
        }),
      ),
      v.description(
        'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      ),
    ),
  ),
  recurring_transaction_rules: v.optional(
    v.pipe(
      v.array(WalletRecurringTransactionRuleSchema),
      v.description(
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
      ),
    ),
  ),
  ongoing_balance_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
    ),
    v.metadata({ examples: [800] }),
  ),
  ongoing_usage_balance_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
    ),
    v.metadata({ examples: [200] }),
  ),
  credits_ongoing_balance: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
    ),
    v.metadata({ examples: ['8.0'] }),
  ),
  credits_ongoing_usage_balance: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
    ),
    v.metadata({ examples: ['2.0'] }),
  ),
  paid_top_up_min_amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The minimum amount, in cents, of a single paid top-up transaction.'),
    v.metadata({ examples: [100] }),
  ),
  paid_top_up_max_amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The maximum amount, in cents, of a single paid top-up transaction.'),
    v.metadata({ examples: [1000] }),
  ),
  applied_invoice_custom_sections: v.optional(
    v.pipe(
      v.array(AppliedInvoiceCustomSectionObjectSchema),
      v.description('The invoice custom sections applied to invoices generated by this wallet.'),
    ),
  ),
  payment_method: v.pipe(
    PaymentMethodReferenceSchema,
    v.description('The payment method assigned to this wallet for processing top-up payments.'),
  ),
  purchase_order_number: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
    ),
    v.metadata({ examples: ['PO-123'] }),
  ),
  payment_term: v.pipe(
    v.union([PaymentTermObjectSchema, v.null()]),
    v.description(
      'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
    ),
  ),
  metadata: v.optional(MetadataObjectSchema),
})

export type WalletObject = v.InferOutput<typeof WalletObjectSchema>

export const WalletsPaginatedSchema = v.object({
  wallets: v.array(WalletObjectSchema),
  meta: PaginationMetaSchema,
})

export type WalletsPaginated = v.InferOutput<typeof WalletsPaginatedSchema>

export const InvoiceCustomSectionInputSchema = v.pipe(
  v.partial(
    v.object({
      skip_invoice_custom_sections: v.pipe(
        v.boolean(),
        v.description(
          'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
        ),
        v.metadata({ examples: [false] }),
      ),
      invoice_custom_section_codes: v.pipe(
        v.array(v.string()),
        v.description(
          'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
        ),
        v.metadata({ examples: [['eu_bank_details']] }),
      ),
    }),
  ),
  v.description(
    'Configuration for invoice custom sections to apply to invoices generated by this resource.',
  ),
)

export type InvoiceCustomSectionInput = v.InferOutput<typeof InvoiceCustomSectionInputSchema>

export const WalletBaseInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the wallet.'),
        v.metadata({ examples: ['Prepaid'] }),
      ),
      code: v.pipe(
        v.nullable(v.string()),
        v.description('The code of the wallet.'),
        v.metadata({ examples: ['prepaid'] }),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        ),
        v.metadata({ examples: [50] }),
      ),
      rate_amount: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
        ),
        v.metadata({ examples: ['1.5'] }),
      ),
      currency: v.pipe(
        CurrencySchema,
        v.description(
          "The currency of the wallet. Required when the customer has no currency yet. When omitted, the wallet uses the customer's currency. When provided on a customer without a currency, it also sets the customer's currency.",
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      paid_credits: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
        v.description('The number of paid credits. Required only if there is no granted credits.'),
        v.metadata({ examples: ['20.0'] }),
      ),
      granted_credits: v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
        v.description(
          'The number of free granted credits. Required only if there is no paid credits.',
        ),
        v.metadata({ examples: ['10.0'] }),
      ),
      billing_entity_code: v.pipe(
        v.string(),
        v.description(
          "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
        ),
        v.metadata({ examples: ['default'] }),
      ),
      expiration_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        ),
        v.metadata({ examples: ['2022-07-07T23:59:59Z'] }),
      ),
      invoice_requires_successful_payment: v.pipe(
        v.boolean(),
        v.description(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        v.metadata({ examples: [false] }),
      ),
      invoice_usage_on_expiration: v.pipe(
        v.boolean(),
        v.description(
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
        ),
        v.metadata({ examples: [false] }),
      ),
      transaction_metadata: v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.description('The unique identifier for the attribute.')),
                value: v.pipe(v.string(), v.description('The corresponding value for the key.')),
              }),
            ),
          ),
        ),
        v.description(
          'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
        ),
        v.metadata({
          examples: [
            [
              { key: 'example_key', value: 'example_value' },
              { key: 'another_key', value: 'another_value' },
            ],
          ],
        }),
      ),
      transaction_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        ),
        v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
      ),
      transaction_priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        ),
        v.metadata({ examples: [50] }),
      ),
      purchase_order_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        ),
        v.metadata({ examples: ['PO-123'] }),
      ),
      payment_term: v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
        ),
      ),
      applies_to: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              fee_types: v.pipe(
                v.nullable(v.array(WalletFeeTypeEnumSchema)),
                v.description(
                  "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                ),
                v.metadata({ examples: [['charge']] }),
              ),
              billable_metric_codes: v.pipe(
                v.nullable(v.array(v.string())),
                v.description(
                  "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                ),
                v.metadata({ examples: [[]] }),
              ),
            }),
          ),
        ),
        v.description(
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
        ),
      ),
      paid_top_up_min_amount_cents: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The minimum amount, in cents, of a single paid top-up transaction.'),
        v.metadata({ examples: [100] }),
      ),
      paid_top_up_max_amount_cents: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The maximum amount, in cents, of a single paid top-up transaction.'),
        v.metadata({ examples: [1000] }),
      ),
      ignore_paid_top_up_limits_on_creation: v.pipe(
        v.nullable(v.boolean()),
        v.description('If set to true, the wallet will ignore paid top-up limits on creation.'),
        v.metadata({ examples: [false] }),
      ),
      invoice_custom_section: InvoiceCustomSectionInputSchema,
      recurring_transaction_rules: v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.object({
                paid_credits: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                    v.description('The number of paid credits used for recurring top-up.'),
                    v.metadata({ examples: ['20.0'] }),
                  ),
                ),
                granted_credits: v.optional(
                  v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                    v.description('The number of free granted credits used for recurring top-up.'),
                    v.metadata({ examples: ['10.0'] }),
                  ),
                ),
                grants_target_top_up: v.optional(
                  v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                method: v.optional(
                  v.pipe(
                    v.picklist(['fixed', 'target']),
                    v.description(
                      'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                    ),
                    v.metadata({ examples: ['target'] }),
                  ),
                ),
                trigger: v.pipe(
                  v.picklist(['interval', 'threshold']),
                  v.description('The trigger. Possible values are `interval` or `threshold`.'),
                  v.metadata({ examples: ['interval'] }),
                ),
                interval: v.optional(
                  v.pipe(
                    v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
                    v.description(
                      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
                    ),
                    v.metadata({ examples: ['monthly'] }),
                  ),
                ),
                started_at: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description(
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                    ),
                    v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
                  ),
                ),
                expiration_at: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description(
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                    ),
                    v.metadata({ examples: ['2023-09-30T23:59:59Z'] }),
                  ),
                ),
                threshold_credits: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                    v.description(
                      'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                    ),
                    v.metadata({ examples: ['20.0'] }),
                  ),
                ),
                target_ongoing_balance: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                    v.description(
                      'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                    ),
                    v.metadata({ examples: ['200.0'] }),
                  ),
                ),
                invoice_requires_successful_payment: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                transaction_metadata: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          key: v.pipe(
                            v.string(),
                            v.description('The unique identifier for the attribute.'),
                          ),
                          value: v.pipe(
                            v.string(),
                            v.description('The value associated with the key.'),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { key: 'example_key', value: 'example_value' },
                          { key: 'another_key', value: 'another_value' },
                        ],
                      ],
                    }),
                  ),
                ),
                transaction_name: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                    ),
                    v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
                  ),
                ),
                purchase_order_number: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                    ),
                    v.metadata({ examples: ['PO-123'] }),
                  ),
                ),
                ignore_paid_top_up_limits: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
                invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
                payment_method: v.optional(
                  v.pipe(
                    PaymentMethodReferenceSchema,
                    v.description(
                      'Optional payment method to use for processing recurring top-up payments.',
                    ),
                  ),
                ),
              }),
              v.description('Object that represents rule for wallet recurring transactions.'),
            ),
          ),
        ),
        v.description(
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
        ),
      ),
      payment_method: v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing wallet top-up payments.'),
      ),
      metadata: MetadataInputSchema,
    }),
  ),
  v.description(
    'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
  ),
)

export type WalletBaseInput = v.InferOutput<typeof WalletBaseInputSchema>

export const CustomerWalletCreateInputSchema = v.object({ wallet: WalletBaseInputSchema })

export type CustomerWalletCreateInput = v.InferOutput<typeof CustomerWalletCreateInputSchema>

export const WalletSchema = v.object({ wallet: WalletObjectSchema })

export type Wallet = v.InferOutput<typeof WalletSchema>

export const WalletUpdateInputSchema = v.object({
  wallet: v.partial(
    v.object({
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the wallet.'),
        v.metadata({ examples: ['new_name'] }),
      ),
      code: v.pipe(
        v.nullable(v.string()),
        v.description('The code of the wallet.'),
        v.metadata({ examples: ['prepaid'] }),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        ),
        v.metadata({ examples: [50] }),
      ),
      expiration_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
        ),
        v.metadata({ examples: ['2022-07-07T23:59:59Z'] }),
      ),
      invoice_requires_successful_payment: v.pipe(
        v.boolean(),
        v.description(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        v.metadata({ examples: [false] }),
      ),
      invoice_usage_on_expiration: v.pipe(
        v.boolean(),
        v.description(
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
        ),
        v.metadata({ examples: [false] }),
      ),
      paid_top_up_min_amount_cents: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The minimum amount, in cents, of a single paid top-up transaction.'),
        v.metadata({ examples: [100] }),
      ),
      paid_top_up_max_amount_cents: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The maximum amount, in cents, of a single paid top-up transaction.'),
        v.metadata({ examples: [1000] }),
      ),
      billing_entity_code: v.pipe(
        v.string(),
        v.description('The code of the billing entity associated with the wallet.'),
        v.metadata({ examples: ['default'] }),
      ),
      purchase_order_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        ),
        v.metadata({ examples: ['PO-123'] }),
      ),
      payment_term: v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
        ),
      ),
      invoice_custom_section: InvoiceCustomSectionInputSchema,
      recurring_transaction_rules: v.pipe(
        v.array(
          v.pipe(
            v.object({
              lago_id: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                  ),
                  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                ),
              ),
              trigger: v.pipe(
                v.picklist(['interval', 'threshold']),
                v.description('The trigger. Possible values are `interval` or `threshold`.'),
                v.metadata({ examples: ['interval'] }),
              ),
              method: v.optional(
                v.pipe(
                  v.picklist(['fixed', 'target']),
                  v.description(
                    'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                  ),
                  v.metadata({ examples: ['target'] }),
                ),
              ),
              interval: v.optional(
                v.pipe(
                  v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
                  v.description(
                    'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                  ),
                  v.metadata({ examples: ['monthly'] }),
                ),
              ),
              threshold_credits: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                  v.description(
                    'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                  ),
                  v.metadata({ examples: ['20.0'] }),
                ),
              ),
              paid_credits: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                  v.description(
                    'The number of paid credits. Required only if there is no granted credits.',
                  ),
                  v.metadata({ examples: ['20.0'] }),
                ),
              ),
              granted_credits: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
                  v.description(
                    'The number of free granted credits. Required only if there is no paid credits.',
                  ),
                  v.metadata({ examples: ['10.0'] }),
                ),
              ),
              grants_target_top_up: v.optional(
                v.pipe(
                  v.nullable(v.boolean()),
                  v.description(
                    'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              ),
              started_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                  ),
                  v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
                ),
              ),
              expiration_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                  ),
                  v.metadata({ examples: ['2023-09-30T23:59:59Z'] }),
                ),
              ),
              target_ongoing_balance: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
                  v.description(
                    'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                  ),
                  v.metadata({ examples: ['200.0'] }),
                ),
              ),
              invoice_requires_successful_payment: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              ),
              transaction_metadata: v.optional(
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.string(),
                          v.description('The unique identifier for the attribute.'),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('The value associated with the key.'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                  ),
                  v.metadata({
                    examples: [
                      [
                        { key: 'example_key', value: 'example_value' },
                        { key: 'another_key', value: 'another_value' },
                      ],
                    ],
                  }),
                ),
              ),
              transaction_name: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                  ),
                  v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
                ),
              ),
              purchase_order_number: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                  ),
                  v.metadata({ examples: ['PO-123'] }),
                ),
              ),
              ignore_paid_top_up_limits: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              ),
              invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
              payment_method: v.optional(
                v.pipe(
                  PaymentMethodReferenceSchema,
                  v.description(
                    'Optional payment method to use for processing recurring top-up payments.',
                  ),
                ),
              ),
            }),
            v.description('Object that represents rule for wallet recurring transactions.'),
          ),
        ),
        v.description(
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
        ),
      ),
      payment_method: v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing wallet top-up payments.'),
      ),
      applies_to: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              fee_types: v.pipe(
                v.nullable(v.array(WalletFeeTypeEnumSchema)),
                v.description(
                  "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                ),
                v.metadata({ examples: [['charge']] }),
              ),
              billable_metric_codes: v.pipe(
                v.nullable(v.array(v.string())),
                v.description(
                  "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                ),
                v.metadata({ examples: [[]] }),
              ),
            }),
          ),
        ),
        v.description(
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
        ),
      ),
      metadata: MetadataInputSchema,
    }),
  ),
})

export type WalletUpdateInput = v.InferOutput<typeof WalletUpdateInputSchema>

export const WalletMetadataResponseSchema = v.object({ metadata: MetadataObjectSchema })

export type WalletMetadataResponse = v.InferOutput<typeof WalletMetadataResponseSchema>

export const AlertThresholdBaseObjectSchema = v.object({
  code: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
      ),
      v.metadata({ examples: ['warn'] }),
    ),
  ),
  notify_on: v.pipe(
    v.optional(v.array(v.picklist(['triggered', 'resolved'])), ['triggered']),
    v.description(
      'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
    ),
    v.metadata({ examples: [['triggered', 'resolved']] }),
  ),
  recurring: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
    ),
    v.metadata({ examples: [false] }),
  ),
})

export type AlertThresholdBaseObject = v.InferOutput<typeof AlertThresholdBaseObjectSchema>

export const AlertThresholdObjectSchema = v.intersect([
  AlertThresholdBaseObjectSchema,
  v.pipe(
    v.looseObject({
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/)),
        v.description(
          'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        ),
        v.metadata({ examples: ['99.0'] }),
      ),
    }),
    v.check((input) => ['code', 'recurring', 'notify_on'].every((key) => key in input)),
  ),
])

export type AlertThresholdObject = v.InferOutput<typeof AlertThresholdObjectSchema>

export const WalletAlertObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the alert, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.null(),
    v.description(
      'Always null. An alert returned by the wallet endpoints is never attached to a subscription.',
    ),
  ),
  lago_wallet_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the wallet, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  wallet_code: v.pipe(
    v.string(),
    v.description('The wallet external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['wallet_code'] }),
  ),
  billable_metric: v.pipe(
    v.null(),
    v.description('Always null. A wallet alert is never based on a billable metric.'),
  ),
  alert_type: v.pipe(
    v.picklist([
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ]),
    v.description('The type of alert.'),
    v.metadata({ examples: ['wallet_balance_amount'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the alert.'),
    v.metadata({ examples: ['wallet_balance_alert'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the alert.'),
    v.metadata({ examples: ['Wallet Balance Alert'] }),
  ),
  direction: v.pipe(
    v.picklist(['increasing', 'decreasing']),
    v.description(
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
    ),
    v.metadata({ examples: ['decreasing'] }),
  ),
  previous_value: v.pipe(
    v.string(),
    v.description(
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['1000.0'] }),
  ),
  last_processed_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    ),
    v.metadata({ examples: ['2025-05-19T10:04:21Z'] }),
  ),
  thresholds: v.pipe(
    v.array(AlertThresholdObjectSchema),
    v.description('Array of thresholds associated with the alert.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the alert was created.'),
    v.metadata({ examples: ['2025-03-20T10:00:00Z'] }),
  ),
})

export type WalletAlertObject = v.InferOutput<typeof WalletAlertObjectSchema>

export const WalletAlertsSchema = v.object({
  alerts: v.array(WalletAlertObjectSchema),
  meta: v.optional(PaginationMetaSchema),
})

export type WalletAlerts = v.InferOutput<typeof WalletAlertsSchema>

export const AlertThresholdInputSchema = v.intersect([
  AlertThresholdBaseObjectSchema,
  v.object({
    value: v.pipe(
      v.union([v.number(), v.string()]),
      v.description(
        'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
      ),
      v.metadata({ examples: [99] }),
    ),
  }),
])

export type AlertThresholdInput = v.InferOutput<typeof AlertThresholdInputSchema>

export const AlertBaseInputSchema = v.partial(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('Unique code used to identify the alert.'),
      v.metadata({ examples: ['storage_threshold_alert'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the alert.'),
      v.metadata({ examples: ['Storage Usage Alert'] }),
    ),
    thresholds: v.pipe(
      v.pipe(v.array(AlertThresholdInputSchema), v.maxLength(20)),
      v.description(
        'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
      ),
    ),
  }),
)

export type AlertBaseInput = v.InferOutput<typeof AlertBaseInputSchema>

export const WalletAlertCreateInputSchema = v.object({
  alert: v.intersect([
    AlertBaseInputSchema,
    v.pipe(
      v.looseObject({
        alert_type: v.pipe(
          v.picklist([
            'wallet_balance_amount',
            'wallet_credits_balance',
            'wallet_ongoing_balance_amount',
            'wallet_credits_ongoing_balance',
          ]),
          v.description('The type of alert.'),
          v.metadata({ examples: ['wallet_balance_amount'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('Unique code used to identify the alert.'),
          v.metadata({ examples: ['wallet_balance_alert'] }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the alert.'),
            v.metadata({ examples: ['Wallet Balance Alert'] }),
          ),
        ),
      }),
      v.check((input) => ['thresholds'].every((key) => key in input)),
    ),
  ]),
})

export type WalletAlertCreateInput = v.InferOutput<typeof WalletAlertCreateInputSchema>

export const WalletAlertBatchCreateInputSchema = v.object({
  alerts: v.pipe(
    v.array(
      v.intersect([
        AlertBaseInputSchema,
        v.pipe(
          v.looseObject({
            alert_type: v.pipe(
              v.picklist([
                'wallet_balance_amount',
                'wallet_credits_balance',
                'wallet_ongoing_balance_amount',
                'wallet_credits_ongoing_balance',
              ]),
              v.description('The type of alert.'),
              v.metadata({ examples: ['wallet_balance_amount'] }),
            ),
            code: v.pipe(
              v.string(),
              v.description('Unique code used to identify the alert.'),
              v.metadata({ examples: ['wallet_balance_alert'] }),
            ),
            name: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The name of the alert.'),
                v.metadata({ examples: ['Wallet Balance Alert'] }),
              ),
            ),
          }),
          v.check((input) => ['thresholds'].every((key) => key in input)),
        ),
      ]),
    ),
    v.description(
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    ),
  ),
})

export type WalletAlertBatchCreateInput = v.InferOutput<typeof WalletAlertBatchCreateInputSchema>

export const WalletAlertSchema = v.object({ alert: WalletAlertObjectSchema })

export type WalletAlert = v.InferOutput<typeof WalletAlertSchema>

export const WalletAlertUpdateInputSchema = v.object({
  alert: v.intersect([
    AlertBaseInputSchema,
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('Unique code used to identify the alert.'),
          v.metadata({ examples: ['wallet_balance_alert'] }),
        ),
        name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the alert.'),
          v.metadata({ examples: ['Wallet Balance Alert'] }),
        ),
      }),
    ),
  ]),
})

export type WalletAlertUpdateInput = v.InferOutput<typeof WalletAlertUpdateInputSchema>

export const UsagePricingUnitDetailsObjectSchema = v.pipe(
  v.nullable(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount in cents in the pricing unit.'),
        v.metadata({ examples: [200] }),
      ),
      short_name: v.pipe(
        v.string(),
        v.description('The short name of the pricing unit.'),
        v.metadata({ examples: ['CR'] }),
      ),
      conversion_rate: v.pipe(
        v.string(),
        v.description("The conversion rate from pricing units to the plan's currency."),
        v.metadata({ examples: ['0.5'] }),
      ),
    }),
  ),
  v.description('Details about the pricing unit used for charge usage.'),
)

export type UsagePricingUnitDetailsObject = v.InferOutput<
  typeof UsagePricingUnitDetailsObjectSchema
>

export const ChargeModelEnumSchema = v.pipe(
  v.picklist([
    'dynamic',
    'graduated',
    'graduated_percentage',
    'package',
    'percentage',
    'standard',
    'volume',
  ]),
  v.description(
    'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
  ),
)

export type ChargeModelEnum = v.InferOutput<typeof ChargeModelEnumSchema>

export const CustomerChargeFiltersUsageObjectSchema = v.pipe(
  v.array(
    v.object({
      units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The number of units consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: ['0.9'] }),
      ),
      total_aggregated_units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
        ),
        v.metadata({ examples: ['1.0'] }),
      ),
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      events_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
        ),
        v.metadata({ examples: [10] }),
      ),
      invoice_display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          ),
          v.metadata({ examples: ['AWS eu-east-1'] }),
        ),
      ),
      pricing_unit_details: v.optional(UsagePricingUnitDetailsObjectSchema),
      values: v.pipe(
        v.nullable(v.record(v.string(), v.array(v.string()))),
        v.description(
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        ),
        v.metadata({ examples: [{ region: ['us-east-1'] }] }),
      ),
      presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
    }),
  ),
  v.description('Array of filter objects, representing multiple dimensions for a charge item.'),
)

export type CustomerChargeFiltersUsageObject = v.InferOutput<
  typeof CustomerChargeFiltersUsageObjectSchema
>

export const CustomerChargeGroupedUsageObjectSchema = v.pipe(
  v.array(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      events_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
        ),
        v.metadata({ examples: [10] }),
      ),
      units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The number of units consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: ['0.9'] }),
      ),
      total_aggregated_units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
        ),
        v.metadata({ examples: ['1.0'] }),
      ),
      pricing_unit_details: v.optional(UsagePricingUnitDetailsObjectSchema),
      grouped_by: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Key value list of event properties aggregated by the charge model'),
      ),
      filters: v.optional(CustomerChargeFiltersUsageObjectSchema),
      presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
    }),
  ),
  v.description(
    'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  ),
)

export type CustomerChargeGroupedUsageObject = v.InferOutput<
  typeof CustomerChargeGroupedUsageObjectSchema
>

export const CustomerChargeUsageObjectSchema = v.object({
  units: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The number of units consumed by the customer for a specific charge item.'),
    v.metadata({ examples: ['1.0'] }),
  ),
  total_aggregated_units: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
    ),
    v.metadata({ examples: ['1.0'] }),
  ),
  events_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    v.metadata({ examples: [10] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
    ),
    v.metadata({ examples: [123] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of a usage item consumed by the customer.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  pricing_unit_details: v.optional(UsagePricingUnitDetailsObjectSchema),
  charge: v.pipe(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The code of the charge, unique within the plan.'),
        v.metadata({ examples: ['storage'] }),
      ),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          ),
          v.metadata({ examples: ['Setup'] }),
        ),
      ),
    }),
    v.description('Object listing all the properties for a specific charge item.'),
  ),
  billable_metric: v.pipe(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the billable metric used for this charge.'),
        v.metadata({ examples: ['Storage'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The code of the billable metric used for this charge.'),
        v.metadata({ examples: ['storage'] }),
      ),
      aggregation_type: v.pipe(
        v.picklist([
          'count_agg',
          'sum_agg',
          'max_agg',
          'unique_count_agg',
          'weighted_sum_agg',
          'latest_agg',
        ]),
        v.description('The aggregation type of the billable metric used for this charge.'),
        v.metadata({ examples: ['sum_agg'] }),
      ),
    }),
    v.description('The related billable metric object.'),
  ),
  filters: v.optional(CustomerChargeFiltersUsageObjectSchema),
  grouped_usage: v.optional(CustomerChargeGroupedUsageObjectSchema),
  presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
})

export type CustomerChargeUsageObject = v.InferOutput<typeof CustomerChargeUsageObjectSchema>

export const CustomerUsageObjectSchema = v.object({
  from_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-07-01T00:00:00Z'] }),
  ),
  to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-07-31T23:59:59Z'] }),
  ),
  issuing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date of creation of the invoice.'),
    v.metadata({ examples: ['2022-08-01'] }),
  ),
  lago_invoice_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description("The currency of the customer's current usage."),
    v.metadata({ examples: ['EUR'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount in cents, tax excluded.'),
    v.metadata({ examples: [123] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The tax amount in cents.'),
    v.metadata({ examples: [200] }),
  ),
  total_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total amount in cents, tax included.'),
    v.metadata({ examples: [123] }),
  ),
  charges_usage: v.pipe(
    v.array(CustomerChargeUsageObjectSchema),
    v.description(
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    ),
  ),
})

export type CustomerUsageObject = v.InferOutput<typeof CustomerUsageObjectSchema>

export const CustomerUsageSchema = v.object({ customer_usage: CustomerUsageObjectSchema })

export type CustomerUsage = v.InferOutput<typeof CustomerUsageSchema>

export const ProjectedUsagePricingUnitDetailsObjectSchema = v.pipe(
  v.nullable(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount in cents in the pricing unit.'),
        v.metadata({ examples: [200] }),
      ),
      projected_amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The projected amount in cents in the pricing unit.'),
        v.metadata({ examples: [400] }),
      ),
      short_name: v.pipe(
        v.string(),
        v.description('The short name of the pricing unit.'),
        v.metadata({ examples: ['CR'] }),
      ),
      conversion_rate: v.pipe(
        v.string(),
        v.description("The conversion rate from pricing units to the plan's currency."),
        v.metadata({ examples: ['0.5'] }),
      ),
    }),
  ),
  v.description('Details about the pricing unit used for charge usage.'),
)

export type ProjectedUsagePricingUnitDetailsObject = v.InferOutput<
  typeof ProjectedUsagePricingUnitDetailsObjectSchema
>

export const CustomerProjectedChargeFiltersUsageObjectSchema = v.pipe(
  v.array(
    v.object({
      units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The number of units consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: ['0.9'] }),
      ),
      projected_units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: ['1.8'] }),
      ),
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      projected_amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
        ),
        v.metadata({ examples: [2000] }),
      ),
      events_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
        ),
        v.metadata({ examples: [10] }),
      ),
      invoice_display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          ),
          v.metadata({ examples: ['AWS eu-east-1'] }),
        ),
      ),
      pricing_unit_details: v.optional(ProjectedUsagePricingUnitDetailsObjectSchema),
      values: v.pipe(
        v.nullable(v.record(v.string(), v.array(v.string()))),
        v.description(
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        ),
        v.metadata({ examples: [{ region: ['us-east-1'] }] }),
      ),
      presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
      projected_presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
    }),
  ),
  v.description('Array of filter objects, representing multiple dimensions for a charge item.'),
)

export type CustomerProjectedChargeFiltersUsageObject = v.InferOutput<
  typeof CustomerProjectedChargeFiltersUsageObjectSchema
>

export const CustomerProjectedChargeGroupedUsageObjectSchema = v.pipe(
  v.array(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: [1000] }),
      ),
      projected_amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: [2000] }),
      ),
      events_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
        ),
        v.metadata({ examples: [10] }),
      ),
      units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The number of units consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: ['0.9'] }),
      ),
      projected_units: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
        v.description(
          'The projected number of units that can be consumed for a specific group related to a charge item.',
        ),
        v.metadata({ examples: ['1.8'] }),
      ),
      pricing_unit_details: v.optional(ProjectedUsagePricingUnitDetailsObjectSchema),
      grouped_by: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Key value list of event properties aggregated by the charge model'),
      ),
      filters: v.optional(CustomerProjectedChargeFiltersUsageObjectSchema),
      presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
      projected_presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
    }),
  ),
  v.description(
    'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  ),
)

export type CustomerProjectedChargeGroupedUsageObject = v.InferOutput<
  typeof CustomerProjectedChargeGroupedUsageObjectSchema
>

export const CustomerProjectedChargeUsageObjectSchema = v.object({
  units: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The number of units consumed by the customer for a specific charge item.'),
    v.metadata({ examples: ['1.0'] }),
  ),
  projected_units: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description(
      'The projected number of units that can be consumed by the customer for a specific charge item.',
    ),
    v.metadata({ examples: ['2.0'] }),
  ),
  events_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    v.metadata({ examples: [10] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
    ),
    v.metadata({ examples: [123] }),
  ),
  projected_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
    ),
    v.metadata({ examples: [256] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of a usage item consumed by the customer.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  pricing_unit_details: v.optional(ProjectedUsagePricingUnitDetailsObjectSchema),
  charge: v.pipe(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          ),
          v.metadata({ examples: ['Setup'] }),
        ),
      ),
    }),
    v.description('Object listing all the properties for a specific charge item.'),
  ),
  billable_metric: v.pipe(
    v.object({
      lago_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the billable metric used for this charge.'),
        v.metadata({ examples: ['Storage'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The code of the billable metric used for this charge.'),
        v.metadata({ examples: ['storage'] }),
      ),
      aggregation_type: v.pipe(
        v.picklist([
          'count_agg',
          'sum_agg',
          'max_agg',
          'unique_count_agg',
          'weighted_sum_agg',
          'latest_agg',
        ]),
        v.description('The aggregation type of the billable metric used for this charge.'),
        v.metadata({ examples: ['sum_agg'] }),
      ),
    }),
    v.description('The related billable metric object.'),
  ),
  filters: v.optional(CustomerProjectedChargeFiltersUsageObjectSchema),
  grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
  presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
  projected_presentation_breakdowns: v.optional(PresentationBreakdownsObjectSchema),
})

export type CustomerProjectedChargeUsageObject = v.InferOutput<
  typeof CustomerProjectedChargeUsageObjectSchema
>

export const CustomerProjectedUsageObjectSchema = v.object({
  from_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-07-01T00:00:00Z'] }),
  ),
  to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-07-31T23:59:59Z'] }),
  ),
  issuing_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date of creation of the invoice.'),
    v.metadata({ examples: ['2022-08-01'] }),
  ),
  lago_invoice_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description("The currency of the customer's current usage."),
    v.metadata({ examples: ['EUR'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount in cents, tax excluded.'),
    v.metadata({ examples: [123] }),
  ),
  projected_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The projected amount in cents, tax excluded.'),
    v.metadata({ examples: [256] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The tax amount in cents.'),
    v.metadata({ examples: [200] }),
  ),
  total_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total amount in cents, tax included.'),
    v.metadata({ examples: [123] }),
  ),
  charges_usage: v.pipe(
    v.array(CustomerProjectedChargeUsageObjectSchema),
    v.description(
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    ),
  ),
})

export type CustomerProjectedUsageObject = v.InferOutput<typeof CustomerProjectedUsageObjectSchema>

export const CustomerProjectedUsageSchema = v.object({
  customer_projected_usage: CustomerProjectedUsageObjectSchema,
})

export type CustomerProjectedUsage = v.InferOutput<typeof CustomerProjectedUsageSchema>

export const CustomerPastUsageSchema = v.object({
  usage_periods: v.array(CustomerUsageObjectSchema),
  meta: PaginationMetaSchema,
})

export type CustomerPastUsage = v.InferOutput<typeof CustomerPastUsageSchema>

export const AttributedUsageChargeUsageObjectSchema = v.object({
  lago_charge_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the charge, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  charge_code: v.pipe(
    v.string(),
    v.description('Code of the charge.'),
    v.metadata({ examples: ['tokens'] }),
  ),
  billable_metric_code: v.pipe(
    v.string(),
    v.description('Code of the billable metric of the charge.'),
    v.metadata({ examples: ['tokens'] }),
  ),
  lago_charge_filter_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  charge_filter_values: v.pipe(
    v.nullable(v.record(v.string(), v.array(v.string()))),
    v.description(
      'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
    ),
    v.metadata({ examples: [{ model: ['opus'] }] }),
  ),
  charge_filter_invoice_display_name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
    ),
    v.metadata({ examples: ['Opus tokens'] }),
  ),
  units: v.pipe(
    v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/)),
    v.description('Number of units consumed, sent as a decimal string.'),
    v.metadata({ examples: ['1250.5'] }),
  ),
  amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
    ),
    v.metadata({ examples: [1200] }),
  ),
  precise_amount_cents: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/))),
    v.description(
      'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
    ),
    v.metadata({ examples: ['1200.4567'] }),
  ),
  events_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of events.'),
    v.metadata({ examples: [42] }),
  ),
})

export type AttributedUsageChargeUsageObject = v.InferOutput<
  typeof AttributedUsageChargeUsageObjectSchema
>

export const AttributedUsageRowObjectSchema = v.object({
  value: v.pipe(
    v.string(),
    v.description(
      'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
    ),
    v.metadata({ examples: ['engineering'] }),
  ),
  rank: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
    ),
    v.metadata({ examples: [1] }),
  ),
  amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    ),
    v.metadata({ examples: [1200] }),
  ),
  precise_amount_cents: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/))),
    v.description(
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    ),
    v.metadata({ examples: ['1200.4567'] }),
  ),
  events_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of events.'),
    v.metadata({ examples: [42] }),
  ),
  split_charge_units: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/))),
    v.description(
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    ),
    v.metadata({ examples: ['15000.5'] }),
  ),
  charges_usage: v.pipe(
    v.array(AttributedUsageChargeUsageObjectSchema),
    v.description(
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    ),
  ),
})

export type AttributedUsageRowObject = v.InferOutput<typeof AttributedUsageRowObjectSchema>

export const AttributedUsageTotalsObjectSchema = v.object({
  amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    ),
    v.metadata({ examples: [1200] }),
  ),
  precise_amount_cents: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/))),
    v.description(
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    ),
    v.metadata({ examples: ['1200.4567'] }),
  ),
  events_count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of events.'),
    v.metadata({ examples: [42] }),
  ),
  split_charge_units: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/))),
    v.description(
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    ),
    v.metadata({ examples: ['15000.5'] }),
  ),
  charges_usage: v.pipe(
    v.array(AttributedUsageChargeUsageObjectSchema),
    v.description(
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    ),
  ),
})

export type AttributedUsageTotalsObject = v.InferOutput<typeof AttributedUsageTotalsObjectSchema>

export const AttributedUsageObjectSchema = v.object({
  lago_subscription_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the subscription, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the subscription in your application.'),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  group_by: v.pipe(
    v.string(),
    v.description('Code of the usage attribution type the usage is grouped by.'),
    v.metadata({ examples: ['team'] }),
  ),
  basis: v.pipe(
    v.picklist(['units', 'amount']),
    v.description(
      'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
    ),
    v.metadata({ examples: ['amount'] }),
  ),
  from_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Start of the period of the usage, in UTC.'),
    v.metadata({ examples: ['2022-04-01T00:00:00Z'] }),
  ),
  to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('End of the period of the usage, in UTC.'),
    v.metadata({ examples: ['2022-04-30T23:59:59Z'] }),
  ),
  currency: CurrencySchema,
  split_filters_count: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
    ),
    v.metadata({ examples: [42] }),
  ),
  rows: v.pipe(
    v.array(AttributedUsageRowObjectSchema),
    v.description('Usage of each attribution value of the page, ordered by rank.'),
  ),
  unattributed: v.pipe(
    AttributedUsageTotalsObjectSchema,
    v.description(
      'Usage of the events that carry no value for the `group_by` usage attribution type.',
    ),
  ),
  totals: v.pipe(
    AttributedUsageTotalsObjectSchema,
    v.description(
      'Usage of the whole level, attributed and unattributed, for all pages. A `search_term` does not narrow the totals.',
    ),
  ),
})

export type AttributedUsageObject = v.InferOutput<typeof AttributedUsageObjectSchema>

export const AttributedUsageSchema = v.object({
  attributed_usage: AttributedUsageObjectSchema,
  meta: PaginationMetaSchema,
})

export type AttributedUsage = v.InferOutput<typeof AttributedUsageSchema>

export const ApiErrorAttributedUsageQueryLimitSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.metadata({ examples: [422] }),
  ),
  error: v.pipe(v.string(), v.metadata({ examples: ['Unprocessable Entity'] })),
  code: v.pipe(
    v.picklist(['too_many_groups', 'query_timeout', 'memory_limit_exceeded']),
    v.description(
      'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
    ),
    v.metadata({ examples: ['too_many_groups'] }),
  ),
})

export type ApiErrorAttributedUsageQueryLimit = v.InferOutput<
  typeof ApiErrorAttributedUsageQueryLimitSchema
>

export const CustomerCheckoutUrlSchema = v.object({
  lago_customer_id: v.pipe(
    v.string(),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  payment_provider: v.pipe(
    v.string(),
    v.description('The Payment Provider name linked to the Customer.'),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code of the payment provider'),
      v.metadata({ examples: ['Stripe Prod'] }),
    ),
  ),
  checkout_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The new generated Payment Provider Checkout URL for the Customer.'),
      v.metadata({ examples: ['https://foo.bar'] }),
    ),
  ),
})

export type CustomerCheckoutUrl = v.InferOutput<typeof CustomerCheckoutUrlSchema>

export const PaymentMethodsPaginatedSchema = v.object({
  payment_methods: v.array(PaymentMethodObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentMethodsPaginated = v.InferOutput<typeof PaymentMethodsPaginatedSchema>

export const PaymentMethodSchema = v.object({ payment_method: PaymentMethodObjectSchema })

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const EventObjectSchema = v.object({
  lago_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  transaction_id: v.pipe(
    v.string(),
    v.description(
      'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
    ),
    v.metadata({ examples: ['transaction_1234567890'] }),
  ),
  lago_customer_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    ),
    v.metadata({ examples: ['storage'] }),
  ),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51.123Z'] }),
  ),
  precise_total_amount_cents: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
    ),
    v.metadata({ examples: ['1234.56'] }),
  ),
  properties: v.pipe(
    v.pipe(
      v.partial(
        v.looseObject({
          operation_type: v.pipe(
            v.nullable(v.picklist(['add', 'remove'])),
            v.description(
              'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
            ),
          ),
        }),
      ),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['operation_type'].includes(key) ||
            v.safeParse(v.union([v.string(), v.pipe(v.number(), v.integer()), v.number()]), value)
              .success,
        ),
      ),
    ),
    v.description(
      'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    ),
    v.metadata({ examples: [{ gb: 10 }] }),
  ),
  lago_subscription_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
    ),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  created_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
})

export type EventObject = v.InferOutput<typeof EventObjectSchema>

export const EventsPaginatedSchema = v.object({
  events: v.array(EventObjectSchema),
  meta: PaginationMetaSchema,
})

export type EventsPaginated = v.InferOutput<typeof EventsPaginatedSchema>

export const EventInputObjectSchema = v.object({
  transaction_id: v.pipe(
    v.string(),
    v.description(
      'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
    ),
    v.metadata({ examples: ['transaction_1234567890'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description(
      'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
    ),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    ),
    v.metadata({ examples: ['storage'] }),
  ),
  timestamp: v.optional(
    v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.string()]),
      v.description(
        'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
      ),
      v.metadata({ examples: ['1651240791.123'] }),
    ),
  ),
  precise_total_amount_cents: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
      ),
      v.metadata({ examples: ['1234.56'] }),
    ),
  ),
  properties: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.partial(
            v.looseObject({
              operation_type: v.pipe(
                v.nullable(v.picklist(['add', 'remove'])),
                v.description(
                  'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
                ),
              ),
              target_wallet_code: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
                ),
                v.metadata({ examples: ['main_wallet'] }),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['operation_type', 'target_wallet_code'].includes(key) ||
                v.safeParse(
                  v.union([v.string(), v.pipe(v.number(), v.integer()), v.number()]),
                  value,
                ).success,
            ),
          ),
        ),
      ),
      v.description(
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      ),
      v.metadata({ examples: [{ gb: 10 }] }),
    ),
  ),
})

export type EventInputObject = v.InferOutput<typeof EventInputObjectSchema>

export const EventInputSchema = v.object({ event: EventInputObjectSchema })

export type EventInput = v.InferOutput<typeof EventInputSchema>

export const EventCreatedSchema = v.object({
  event: v.intersect([
    EventObjectSchema,
    v.partial(
      v.object({
        lago_customer_id: v.pipe(
          v.null(),
          v.description(
            'The value will always be null in this response as the event processing is done asynchronously',
          ),
          v.metadata({ examples: [null] }),
        ),
        lago_subscription_id: v.pipe(
          v.null(),
          v.description(
            'The value will always be null in this response as the event processing is done asynchronously',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  ]),
})

export type EventCreated = v.InferOutput<typeof EventCreatedSchema>

export const EventBatchInputSchema = v.object({
  events: v.pipe(
    v.pipe(v.array(EventInputObjectSchema), v.minLength(1), v.maxLength(100)),
    v.description(
      'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
    ),
  ),
})

export type EventBatchInput = v.InferOutput<typeof EventBatchInputSchema>

export const EventsCreatedSchema = v.object({
  events: v.array(
    v.intersect([
      EventObjectSchema,
      v.partial(
        v.object({
          lago_customer_id: v.pipe(
            v.null(),
            v.description(
              'The value will always be null in this response as the event processing is done asynchronously',
            ),
            v.metadata({ examples: [null] }),
          ),
          lago_subscription_id: v.pipe(
            v.null(),
            v.description(
              'The value will always be null in this response as the event processing is done asynchronously',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ]),
  ),
})

export type EventsCreated = v.InferOutput<typeof EventsCreatedSchema>

export const EventEstimateFeesInputSchema = v.object({
  event: v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      ),
      v.metadata({ examples: ['storage'] }),
    ),
    external_subscription_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the subscription within your application.'),
      v.metadata({ examples: ['sub_1234567890'] }),
    ),
    precise_total_amount_cents: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
        ),
        v.metadata({ examples: ['1234.56'] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        v.partial(
          v.looseObject({
            target_wallet_code: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
              ),
              v.metadata({ examples: ['main_wallet'] }),
            ),
          }),
        ),
        v.description(
          'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required. Any property of the targeted billable metric can be sent here, in addition to the documented fields below.',
        ),
      ),
    ),
  }),
})

export type EventEstimateFeesInput = v.InferOutput<typeof EventEstimateFeesInputSchema>

export const FeesSchema = v.object({ fees: v.array(FeeObjectSchema) })

export type Fees = v.InferOutput<typeof FeesSchema>

export const EventEstimateInstantFeesInputObjectSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    ),
    v.metadata({ examples: ['storage'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description('The unique identifier of the subscription within your application.'),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  properties: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      ),
    ),
  ),
  transaction_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('This field represents a unique identifier for the event.'),
      v.metadata({ examples: ['transaction_1234567890'] }),
    ),
  ),
})

export type EventEstimateInstantFeesInputObject = v.InferOutput<
  typeof EventEstimateInstantFeesInputObjectSchema
>

export const EventEstimateInstantFeesInputSchema = v.object({
  event: EventEstimateInstantFeesInputObjectSchema,
})

export type EventEstimateInstantFeesInput = v.InferOutput<
  typeof EventEstimateInstantFeesInputSchema
>

export const FeeEstimateObjectSchema = v.object({
  lago_id: v.optional(v.null()),
  lago_charge_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier assigned to the charge that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_charge_filter_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier assigned to the charge filter that the fee belongs to'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_invoice_id: v.optional(v.null()),
  lago_true_up_fee_id: v.optional(v.null()),
  lago_true_up_parent_fee_id: v.optional(v.null()),
  lago_subscription_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  lago_customer_id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  external_customer_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['external_id'] }),
    ),
  ),
  external_subscription_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      ),
      v.metadata({ examples: ['external_id'] }),
    ),
  ),
  amount_cents: v.pipe(
    v.string(),
    v.description(
      'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
    ),
    v.metadata({ examples: ['40.0'] }),
  ),
  precise_amount: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
      ),
      v.metadata({ examples: ['0.4'] }),
    ),
  ),
  precise_total_amount: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
      ),
      v.metadata({ examples: ['0.4'] }),
    ),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description(
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  taxes_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  taxes_precise_amount: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
      ),
      v.metadata({ examples: [0] }),
    ),
  ),
  taxes_rate: v.pipe(
    v.number(),
    v.description(
      'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
    ),
    v.metadata({ examples: [0] }),
  ),
  units: v.pipe(
    v.string(),
    v.description(
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
    ),
    v.metadata({ examples: ['0.32'] }),
  ),
  description: v.optional(v.null()),
  precise_unit_amount: v.pipe(
    v.string(),
    v.description('The cost of one unit of this specific fee, in cents and with precision.'),
    v.metadata({ examples: ['0.1'] }),
  ),
  precise_coupons_amount_cents: v.optional(
    v.pipe(
      v.string(),
      v.description('The coupon amount applied to the estimated instant fee. It is always `0.0`.'),
      v.metadata({ examples: ['0.0'] }),
    ),
  ),
  total_amount_cents: v.pipe(
    v.string(),
    v.description(
      'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
    ),
    v.metadata({ examples: ['40.0'] }),
  ),
  total_amount_currency: v.pipe(
    CurrencySchema,
    v.description('The currency of this specific fee, including any applicable taxes.'),
    v.metadata({ examples: ['EUR'] }),
  ),
  events_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  pay_in_advance: v.pipe(
    v.boolean(),
    v.description(
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
    ),
    v.metadata({ examples: [true] }),
  ),
  invoiceable: v.pipe(
    v.boolean(),
    v.description(
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
    ),
    v.metadata({ examples: [true] }),
  ),
  payment_status: v.pipe(
    v.literal('pending'),
    v.description(
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
    ),
    v.metadata({ examples: ['pending'] }),
  ),
  created_at: v.optional(v.null()),
  succeeded_at: v.optional(v.null()),
  failed_at: v.optional(v.null()),
  refunded_at: v.optional(v.null()),
  event_transaction_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      ),
      v.metadata({ examples: ['transaction_1234567890'] }),
    ),
  ),
  amount_details: v.optional(v.null()),
  item: v.pipe(
    v.object({
      type: v.pipe(
        v.literal('charge'),
        v.description('The fee type. The value will be `charge`.'),
        v.metadata({ examples: ['charge'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('The code of the fee item. It will be the code of the `billable_metric`.'),
        v.metadata({ examples: ['startup'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the fee item. It will be the name of the `billable_metric`.'),
        v.metadata({ examples: ['Startup'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The description of the fee item. It will be the description of the `billable_metric`.',
          ),
          v.metadata({ examples: ['Startup description'] }),
        ),
      ),
      invoice_display_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          ),
          v.metadata({ examples: ['Setup Fee (SF1)'] }),
        ),
      ),
      filter_invoice_display_name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
          ),
          v.metadata({ examples: ['AWS eu-east-1'] }),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.nullable(v.record(v.string(), v.array(v.string()))),
          v.description('Key value list of event properties'),
        ),
      ),
      lago_item_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      item_type: v.pipe(
        v.literal('BillableMetric'),
        v.description('The type of the fee item. The value is `BillableMetric`.'),
        v.metadata({ examples: ['BillableMetric'] }),
      ),
      grouped_by: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Key value list of event properties aggregated by the charge model'),
        ),
      ),
    }),
    v.description('Item attached to the fee'),
  ),
})

export type FeeEstimateObject = v.InferOutput<typeof FeeEstimateObjectSchema>

export const FeesEstimateSchema = v.object({ fees: v.array(FeeEstimateObjectSchema) })

export type FeesEstimate = v.InferOutput<typeof FeesEstimateSchema>

export const EventBatchEstimateInstantFeesInputSchema = v.object({
  events: v.array(EventEstimateInstantFeesInputObjectSchema),
})

export type EventBatchEstimateInstantFeesInput = v.InferOutput<
  typeof EventBatchEstimateInstantFeesInputSchema
>

export const EventSchema = v.object({ event: EventObjectSchema })

export type Event = v.InferOutput<typeof EventSchema>

export const FeesPaginatedSchema = v.object({
  fees: v.array(FeeObjectSchema),
  meta: PaginationMetaSchema,
})

export type FeesPaginated = v.InferOutput<typeof FeesPaginatedSchema>

export const FeeSchema = v.object({ fee: FeeObjectSchema })

export type Fee = v.InferOutput<typeof FeeSchema>

export const FeeUpdateInputSchema = v.object({
  fee: v.object({
    payment_status: v.pipe(
      v.picklist(['pending', 'succeeded', 'failed', 'refunded']),
      v.description(
        'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
      ),
      v.metadata({ examples: ['succeeded'] }),
    ),
  }),
})

export type FeeUpdateInput = v.InferOutput<typeof FeeUpdateInputSchema>

export const InvoiceOneOffCreateInputSchema = v.object({
  invoice: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.description('Unique identifier assigned to the customer in your application.'),
      v.metadata({ examples: ['hooli_1234'] }),
    ),
    billing_entity_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
        ),
        v.metadata({ examples: ['default'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        CurrencySchema,
        v.description('The currency of the invoice.'),
        v.metadata({ examples: ['EUR'] }),
      ),
    ),
    skip_psp: v.pipe(
      v.optional(v.nullable(v.boolean()), false),
      v.description('If true, the invoice will be created but not sent to the payment provider.'),
      v.metadata({ examples: [true] }),
    ),
    purchase_order_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The purchase order number to associate with the invoice.'),
        v.metadata({ examples: ['PO-123'] }),
      ),
    ),
    payment_term: v.optional(
      v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
        ),
      ),
    ),
    fees: v.array(
      v.object({
        add_on_code: v.pipe(
          v.string(),
          v.description('The code of the add-on used as invoice item.'),
          v.metadata({ examples: ['setup_fee'] }),
        ),
        invoice_display_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            ),
            v.metadata({ examples: ['Setup Fee (SF1)'] }),
          ),
        ),
        unit_amount_cents: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
            ),
            v.metadata({ examples: [12000] }),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.nullable(v.union([v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)), v.number()])),
            v.description(
              'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
            ),
            v.metadata({ examples: ['2.5'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
            ),
            v.metadata({ examples: ['Onboarding session, June 2024'] }),
          ),
        ),
        from_datetime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            ),
            v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
          ),
        ),
        to_datetime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            ),
            v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
          ),
        ),
        tax_codes: v.optional(TaxCodesSchema),
      }),
    ),
    invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
    payment_method: v.optional(
      v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing the invoice payment.'),
      ),
    ),
  }),
})

export type InvoiceOneOffCreateInput = v.InferOutput<typeof InvoiceOneOffCreateInputSchema>

export const BillingPeriodObjectSchema = v.object({
  lago_subscription_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier assigned to the subscription, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description('Unique identifier assigned to the subscription in your application.'),
    v.metadata({ examples: ['external_id'] }),
  ),
  lago_plan_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier assigned to the plan, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  subscription_from_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  subscription_to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
    ),
    v.metadata({ examples: ['2022-05-29T08:59:51Z'] }),
  ),
  charges_from_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  charges_to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
    ),
    v.metadata({ examples: ['2022-05-29T08:59:51Z'] }),
  ),
  fixed_charges_from_datetime: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
  ),
  fixed_charges_to_datetime: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      ),
      v.metadata({ examples: ['2022-05-29T08:59:51Z'] }),
    ),
  ),
  invoicing_reason: v.pipe(
    v.picklist([
      'subscription_starting',
      'subscription_periodic',
      'subscription_terminating',
      'in_advance_charge',
      'in_advance_charge_periodic',
      'progressive_billing',
    ]),
    v.description('The reason explaining why this subscription appears on the invoice.'),
    v.metadata({ examples: ['subscription_starting'] }),
  ),
})

export type BillingPeriodObject = v.InferOutput<typeof BillingPeriodObjectSchema>

export const InvoiceObjectExtendedSchema = v.intersect([
  InvoiceObjectSchema,
  v.partial(
    v.object({
      billing_periods: v.array(BillingPeriodObjectSchema),
      credits: v.array(CreditObjectSchema),
      fees: v.array(FeeObjectSchema),
      subscriptions: v.array(SubscriptionObjectSchema),
      error_details: v.array(ErrorDetailObjectSchema),
    }),
  ),
])

export type InvoiceObjectExtended = v.InferOutput<typeof InvoiceObjectExtendedSchema>

export const InvoiceSchema = v.object({ invoice: InvoiceObjectExtendedSchema })

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceUpdateInputSchema = v.object({
  invoice: v.partial(
    v.object({
      payment_status: v.pipe(
        v.picklist(['pending', 'succeeded', 'failed']),
        v.description(
          'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
        ),
        v.metadata({ examples: ['succeeded'] }),
      ),
      metadata: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'The metadata object identifier. Only required when updating existing metadata.',
              ),
              v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
            ),
            key: v.pipe(
              v.string(),
              v.description('The key in the key-value pair of the metadata.'),
              v.metadata({ examples: ['digital_ref_id'] }),
            ),
            value: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(140)),
              v.description(
                'The value in the key-value pair of the metadata (140 characters max).',
              ),
              v.metadata({ examples: ['INV-0123456-98765'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export type InvoiceUpdateInput = v.InferOutput<typeof InvoiceUpdateInputSchema>

export const InvoicePaymentUrlSchema = v.pipe(
  v.partial(
    v.object({
      invoice_payment_details: v.partial(
        v.object({
          lago_customer_id: v.pipe(
            v.string(),
            v.description(
              "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
            ),
            v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
          ),
          lago_invoice_id: v.pipe(
            v.string(),
            v.description(
              "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
            ),
            v.metadata({ examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'] }),
          ),
          external_customer_id: v.pipe(
            v.string(),
            v.description(
              'The customer external unique identifier (provided by your own application)',
            ),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          payment_provider: v.pipe(
            v.string(),
            v.description('The Payment Provider name linked to the Customer.'),
            v.metadata({ examples: ['stripe'] }),
          ),
          payment_url: v.pipe(
            v.string(),
            v.description('The generated Payment URL for the Invoice.'),
            v.metadata({ examples: ['https://foo.bar'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
  ),
)

export type InvoicePaymentUrl = v.InferOutput<typeof InvoicePaymentUrlSchema>

export const InvoicePreviewInputSchema = v.object({
  customer: v.partial(
    v.object({
      address_line1: v.pipe(
        v.string(),
        v.description('The first line of the billing address'),
        v.metadata({ examples: ['5230 Penfield Ave'] }),
      ),
      address_line2: v.pipe(
        v.nullable(v.string()),
        v.description('The second line of the billing address'),
        v.metadata({ examples: [null] }),
      ),
      city: v.pipe(
        v.string(),
        v.description("The city of the customer's billing address"),
        v.metadata({ examples: ['Woodland Hills'] }),
      ),
      country: v.pipe(
        CountrySchema,
        v.description(
          "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
        ),
        v.metadata({ examples: ['US'] }),
      ),
      external_id: v.pipe(
        v.string(),
        v.description('Unique identifier assigned to the customer in your application.'),
        v.metadata({ examples: ['hooli_1234'] }),
      ),
      integration_customers: v.array(
        v.object({
          integration_type: v.pipe(
            v.picklist(['anrok', 'avalara', 'xero', 'hubspot', 'salesforce']),
            v.description(
              'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
            ),
            v.metadata({ examples: ['anrok'] }),
          ),
          integration_code: v.pipe(
            v.string(),
            v.description('Unique code used to identify an integration connection.'),
            v.metadata({ examples: ['anrok1'] }),
          ),
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The full name of the customer'),
        v.metadata({ examples: ['Gavin Belson'] }),
      ),
      currency: v.pipe(
        CurrencySchema,
        v.description('The currency of the invoice.'),
        v.metadata({ examples: ['EUR'] }),
      ),
      shipping_address: AddressSchema,
      state: v.pipe(
        v.string(),
        v.description("The state of the customer's billing address"),
        v.metadata({ examples: ['CA'] }),
      ),
      zipcode: v.pipe(
        v.string(),
        v.description("The zipcode of the customer's billing address."),
        v.metadata({ examples: ['91364'] }),
      ),
      tax_identification_number: v.pipe(
        v.string(),
        v.description('The tax identification number of the customer'),
        v.metadata({ examples: ['EU123456789'] }),
      ),
      timezone: v.pipe(
        TimezoneSchema,
        v.description(
          "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
        ),
      ),
    }),
  ),
  plan_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      ),
      v.metadata({ examples: ['startup'] }),
    ),
  ),
  subscription_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      ),
      v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
    ),
  ),
  billing_time: v.optional(
    v.pipe(
      v.picklist(['calendar', 'anniversary']),
      v.description(
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      ),
      v.metadata({ examples: ['anniversary'] }),
    ),
  ),
  coupons: v.optional(
    v.array(
      v.object({
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the coupon.'),
            v.metadata({ examples: ['Startup Deal'] }),
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('Unique code used to identify the coupon.'),
          v.metadata({ examples: ['startup_deal'] }),
        ),
        coupon_type: v.optional(
          v.pipe(
            v.picklist(['fixed_amount', 'percentage']),
            v.description(
              'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
            ),
            v.metadata({ examples: ['fixed_amount'] }),
          ),
        ),
        amount_cents: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
            ),
            v.metadata({ examples: [5000] }),
          ),
        ),
        amount_currency: v.optional(
          v.pipe(
            CurrencyOrNullSchema,
            v.description(
              'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
            ),
            v.metadata({ examples: ['USD'] }),
          ),
        ),
        percentage_rate: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
            v.description(
              'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            v.picklist(['once', 'recurring', 'forever']),
            v.description(
              'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
            ),
            v.metadata({ examples: ['once'] }),
          ),
        ),
        frequency_duration: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
            ),
            v.metadata({ examples: [6] }),
          ),
        ),
      }),
    ),
  ),
  subscriptions: v.optional(
    v.object({
      external_ids: v.array(
        v.pipe(
          v.string(),
          v.description("External identifiers of the customer's subscription."),
          v.metadata({ examples: ['441edbe3-9136-4688-a763-e57b6f1dca82'] }),
        ),
      ),
      plan_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
          ),
          v.metadata({ examples: ['new_code'] }),
        ),
      ),
      terminated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the subscription is terminated. It should defined in the future.',
          ),
          v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
        ),
      ),
    }),
  ),
  billing_entity_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
      ),
      v.metadata({ examples: ['acme_corp'] }),
    ),
  ),
  payment_term: v.optional(
    v.pipe(
      v.union([PaymentTermObjectSchema, v.null()]),
      v.description(
        "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
      ),
    ),
  ),
})

export type InvoicePreviewInput = v.InferOutput<typeof InvoicePreviewInputSchema>

export const InvoiceVoidInputSchema = v.pipe(
  v.partial(
    v.object({
      generate_credit_note: v.pipe(
        v.boolean(),
        v.description('Set to `true` to force voiding the invoice and generate a credit note.'),
        v.metadata({ examples: [true] }),
      ),
      refund_amount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
        ),
        v.metadata({ examples: [2000] }),
      ),
      credit_amount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
        ),
        v.metadata({ examples: [1150] }),
      ),
    }),
  ),
  v.description(
    'Parameters available when voiding an invoice that optionally generate credit notes.',
  ),
)

export type InvoiceVoidInput = v.InferOutput<typeof InvoiceVoidInputSchema>

export const OrderFormStatusEnumSchema = v.pipe(
  v.picklist(['generated', 'signed', 'expired', 'voided']),
  v.description(
    "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
  ),
  v.metadata({ examples: ['generated'] }),
)

export type OrderFormStatusEnum = v.InferOutput<typeof OrderFormStatusEnumSchema>

export const OrderFormVoidReasonEnumSchema = v.pipe(
  v.nullable(v.picklist(['manual', 'expired', 'invalid'])),
  v.description(
    'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
  ),
  v.metadata({ examples: ['manual'] }),
)

export type OrderFormVoidReasonEnum = v.InferOutput<typeof OrderFormVoidReasonEnumSchema>

export const OrderFormObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the order form, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  number: v.pipe(
    v.string(),
    v.description('The unique number assigned to the order form by Lago.'),
    v.metadata({ examples: ['OF-2026-0001'] }),
  ),
  status: OrderFormStatusEnumSchema,
  void_reason: OrderFormVoidReasonEnumSchema,
  expires_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
    ),
    v.metadata({ examples: ['2026-06-30T23:59:59Z'] }),
  ),
  signed_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
    ),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  voided_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
    ),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  signed_document_url: v.pipe(
    v.nullable(v.pipe(v.string(), v.url())),
    v.description(
      'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
    ),
    v.metadata({
      examples: [
        'https://api.getlago.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMi/OF-2026-0001',
      ],
    }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the customer the order form is addressed to, created by Lago.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_quote_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the quote the order form comes from, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_quote_version_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the order form was created.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the order form was last updated.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
})

export type OrderFormObject = v.InferOutput<typeof OrderFormObjectSchema>

export const OrderFormsPaginatedSchema = v.object({
  order_forms: v.array(OrderFormObjectSchema),
  meta: PaginationMetaSchema,
})

export type OrderFormsPaginated = v.InferOutput<typeof OrderFormsPaginatedSchema>

export const OrderFormSchema = v.object({ order_form: OrderFormObjectSchema })

export type OrderForm = v.InferOutput<typeof OrderFormSchema>

export const OrderExecutionModeEnumSchema = v.pipe(
  v.picklist(['execute_in_lago', 'order_only']),
  v.description(
    'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
  ),
  v.metadata({ examples: ['execute_in_lago'] }),
)

export type OrderExecutionModeEnum = v.InferOutput<typeof OrderExecutionModeEnumSchema>

export const OrderFormMarkAsSignedInputSchema = v.pipe(
  v.partial(
    v.object({
      order_form: v.partial(
        v.object({
          signed_document: v.pipe(
            v.string(),
            v.description(
              'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
            ),
            v.metadata({ examples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'] }),
          ),
          execution_mode: v.pipe(
            OrderExecutionModeEnumSchema,
            v.description(
              'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
            ),
          ),
          execute_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
            ),
            v.metadata({ examples: ['2026-07-01T00:00:00Z'] }),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
  ),
)

export type OrderFormMarkAsSignedInput = v.InferOutput<typeof OrderFormMarkAsSignedInputSchema>

export const OrderStatusEnumSchema = v.pipe(
  v.picklist(['created', 'executed', 'failed']),
  v.description(
    'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
  ),
  v.metadata({ examples: ['created'] }),
)

export type OrderStatusEnum = v.InferOutput<typeof OrderStatusEnumSchema>

export const QuoteOrderTypeEnumSchema = v.pipe(
  v.picklist(['subscription_creation', 'subscription_amendment', 'one_off']),
  v.description(
    "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
  ),
  v.metadata({ examples: ['subscription_creation'] }),
)

export type QuoteOrderTypeEnum = v.InferOutput<typeof QuoteOrderTypeEnumSchema>

export const OrderExecutionModeEnumOrNullSchema = v.pipe(
  v.nullable(v.picklist(['execute_in_lago', 'order_only'])),
  v.description(
    'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
  ),
  v.metadata({ examples: ['execute_in_lago'] }),
)

export type OrderExecutionModeEnumOrNull = v.InferOutput<typeof OrderExecutionModeEnumOrNullSchema>

export const OrderExecutionRecordObjectSchema = v.pipe(
  v.object({
    executed_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
      ),
      v.metadata({ examples: ['2026-07-01T00:00:00Z'] }),
    ),
    execution_mode: v.pipe(
      OrderExecutionModeEnumOrNullSchema,
      v.description('The mode the execution ran in.'),
    ),
    invoice_id: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    subscription_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifiers of the subscriptions created by the execution, created by Lago.',
      ),
      v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
    ),
    terminated_subscription_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
      ),
      v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
    ),
    applied_coupon_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
      ),
      v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
    ),
    wallet_ids: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
      ),
      v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
    ),
    errors: v.pipe(
      v.array(v.string()),
      v.description(
        'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
      ),
      v.metadata({ examples: [['plan_not_found']] }),
    ),
  }),
  v.description(
    'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
  ),
)

export type OrderExecutionRecordObject = v.InferOutput<typeof OrderExecutionRecordObjectSchema>

export const OrderObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the order, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  number: v.pipe(
    v.string(),
    v.description('The unique number assigned to the order by Lago.'),
    v.metadata({ examples: ['OR-2026-0001'] }),
  ),
  status: OrderStatusEnumSchema,
  order_type: QuoteOrderTypeEnumSchema,
  execution_mode: OrderExecutionModeEnumOrNullSchema,
  currency: v.pipe(
    CurrencyOrNullSchema,
    v.description(
      'The currency the order is denominated in, inherited from the quote version it comes from.',
    ),
  ),
  executed_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
    ),
    v.metadata({ examples: ['2026-07-01T00:00:00Z'] }),
  ),
  execution_record: OrderExecutionRecordObjectSchema,
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the customer the order was placed for, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_order_form_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the order was created.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the order was last updated.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
})

export type OrderObject = v.InferOutput<typeof OrderObjectSchema>

export const QuoteBillingItemAddOnObjectSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  localId: v.pipe(
    v.string(),
    v.description(
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    ),
    v.metadata({ examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'] }),
  ),
  type: v.pipe(
    v.literal('add_on'),
    v.description('The kind of billing item.'),
    v.metadata({ examples: ['add_on'] }),
  ),
  payload: v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('Unique code identifying the add-on.'),
          v.metadata({ examples: ['setup_fee'] }),
        ),
        units: v.pipe(
          v.number(),
          v.description('The number of units billed. It must be greater than 0.'),
          v.metadata({ examples: [1] }),
        ),
        unitAmountCents: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The amount of one unit, in cents, in the currency of the quote version.'),
          v.metadata({ examples: [10000] }),
        ),
        totalAmountCents: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The total amount billed for the entry, in cents, in the currency of the quote version.',
          ),
          v.metadata({ examples: [10000] }),
        ),
        fromDatetime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The beginning of the period covered by the entry, in UTC (ISO 8601).'),
          v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
        ),
        toDatetime: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The end of the period covered by the entry, in UTC (ISO 8601).'),
          v.metadata({ examples: ['2026-12-31T23:59:59Z'] }),
        ),
      }),
    ),
    v.description(
      'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
    ),
  ),
  overrides: v.optional(
    v.pipe(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('Overrides the description of the add-on.'),
            v.metadata({ examples: ['Onboarding package, discounted for the first year'] }),
          ),
          units: v.pipe(
            v.number(),
            v.description('Overrides the number of units billed. It must be greater than 0.'),
            v.metadata({ examples: [2] }),
          ),
          unitAmountCents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Overrides the amount of one unit, in cents.'),
            v.metadata({ examples: [8000] }),
          ),
          totalAmountCents: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Overrides the total amount billed for the entry, in cents.'),
            v.metadata({ examples: [16000] }),
          ),
          invoiceDisplayName: v.pipe(
            v.string(),
            v.description('Overrides the name of the add-on as it appears on the invoice.'),
            v.metadata({ examples: ['Onboarding'] }),
          ),
          fromDatetime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).',
            ),
            v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
          ),
          toDatetime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Overrides the end of the period covered by the entry, in UTC (ISO 8601).',
            ),
            v.metadata({ examples: ['2026-12-31T23:59:59Z'] }),
          ),
        }),
      ),
      v.description(
        'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
      ),
    ),
  ),
})

export type QuoteBillingItemAddOnObject = v.InferOutput<typeof QuoteBillingItemAddOnObjectSchema>

export const QuoteBillingItemPlanObjectSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  localId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      ),
      v.metadata({ examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'] }),
    ),
  ),
  type: v.pipe(
    v.literal('plan'),
    v.description('The kind of billing item.'),
    v.metadata({ examples: ['plan'] }),
  ),
  payload: v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('Unique code identifying the plan.'),
          v.metadata({ examples: ['premium_plan'] }),
        ),
        subscriptionExternalId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
          ),
          v.metadata({ examples: ['sub_1234567890'] }),
        ),
        subscriptionName: v.pipe(
          v.nullable(v.string()),
          v.description('The name to assign to the subscription created from the entry.'),
          v.metadata({ examples: ['Premium plan - Acme Corp'] }),
        ),
        billingTime: v.pipe(
          v.nullable(v.picklist(['calendar', 'anniversary'])),
          v.description('The billing time of the subscription created from the entry.'),
          v.metadata({ examples: ['calendar'] }),
        ),
        startDate: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
          ),
          v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
        ),
        endDate: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
          ),
          v.metadata({ examples: ['2027-01-01T00:00:00Z'] }),
        ),
        paymentMethodId: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Unique identifier of the payment method to charge for the subscription, created by Lago.',
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        charges: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      'Unique identifier of the charge in Lago. It is required to approve the version.',
                    ),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                  billableMetric: v.pipe(
                    v.partial(
                      v.object({
                        code: v.pipe(
                          v.string(),
                          v.description(
                            'Unique code identifying the billable metric. It is required to approve the version.',
                          ),
                          v.metadata({ examples: ['api_calls'] }),
                        ),
                      }),
                    ),
                    v.description('The billable metric the charge is based on.'),
                  ),
                  chargeModel: v.pipe(
                    v.nullable(
                      v.picklist([
                        'standard',
                        'graduated',
                        'graduated_percentage',
                        'package',
                        'percentage',
                        'volume',
                        'custom',
                        'dynamic',
                      ]),
                    ),
                    v.description('The pricing model of the charge.'),
                    v.metadata({ examples: ['standard'] }),
                  ),
                }),
              ),
            ),
          ),
          v.description(
            'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
          ),
        ),
        fixedCharges: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description(
                      'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
                    ),
                    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
                  ),
                  addOn: v.pipe(
                    v.partial(
                      v.object({
                        code: v.pipe(
                          v.string(),
                          v.description(
                            'Unique code identifying the add-on. It is required to approve the version.',
                          ),
                          v.metadata({ examples: ['seats'] }),
                        ),
                      }),
                    ),
                    v.description('The add-on the fixed charge is based on.'),
                  ),
                  chargeModel: v.pipe(
                    v.nullable(v.picklist(['standard', 'graduated', 'volume'])),
                    v.description('The pricing model of the fixed charge.'),
                    v.metadata({ examples: ['standard'] }),
                  ),
                }),
              ),
            ),
          ),
          v.description(
            'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
          ),
        ),
      }),
    ),
    v.description(
      'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
    ),
  ),
  overrides: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            amountCents: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Overrides the base amount of the plan, in cents.'),
              v.metadata({ examples: [50000] }),
            ),
            amountCurrency: v.pipe(
              CurrencyOrNullSchema,
              v.description(
                'Overrides the currency the plan is priced in, which is how a catalog plan is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
              ),
            ),
            invoiceDisplayName: v.pipe(
              v.nullable(v.string()),
              v.description('Overrides the name of the plan as it appears on the invoice.'),
              v.metadata({ examples: ['Premium'] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description('Overrides the name of the plan.'),
              v.metadata({ examples: ['Premium plan - Acme Corp'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description('Overrides the description of the plan.'),
              v.metadata({ examples: ['Negotiated premium plan'] }),
            ),
            trialPeriod: v.pipe(
              v.nullable(v.number()),
              v.description('Overrides the trial period of the plan, in days.'),
              v.metadata({ examples: [30] }),
            ),
            minimumCommitment: v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    amountCents: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'The amount of the minimum commitment, in cents. It must be greater than 0.',
                      ),
                      v.metadata({ examples: [100000] }),
                    ),
                    invoiceDisplayName: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The name of the minimum commitment as it appears on the invoice.',
                      ),
                      v.metadata({ examples: ['Annual commitment'] }),
                    ),
                  }),
                ),
              ),
              v.description('Overrides the minimum commitment of the plan.'),
            ),
            usageThresholds: v.pipe(
              v.nullable(
                v.array(
                  v.object({
                    amountCents: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
                      ),
                      v.metadata({ examples: [100000] }),
                    ),
                    recurring: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Whether the threshold applies to every period, instead of only once.',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                    ),
                    thresholdDisplayName: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The name of the threshold as it appears on the invoice.'),
                        v.metadata({ examples: ['First 1,000 EUR of usage'] }),
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Overrides the progressive billing thresholds of the plan.'),
            ),
            charges: v.pipe(
              v.nullable(
                v.array(
                  v.object({
                    billableMetricCode: v.pipe(
                      v.string(),
                      v.description(
                        'Unique code identifying the billable metric of the charge to override.',
                      ),
                      v.metadata({ examples: ['api_calls'] }),
                    ),
                    chargeModel: v.optional(
                      v.pipe(
                        v.nullable(
                          v.picklist([
                            'standard',
                            'graduated',
                            'graduated_percentage',
                            'package',
                            'percentage',
                            'volume',
                            'custom',
                            'dynamic',
                          ]),
                        ),
                        v.description('The pricing model of the charge.'),
                        v.metadata({ examples: ['standard'] }),
                      ),
                    ),
                    properties: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description(
                          'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                        ),
                        v.metadata({ examples: [{ amount: '0.02' }] }),
                      ),
                    ),
                    minAmountCents: v.optional(
                      v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('The minimum amount billed for the charge, in cents.'),
                        v.metadata({ examples: [10000] }),
                      ),
                    ),
                    invoiceDisplayName: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The name of the charge as it appears on the invoice.'),
                        v.metadata({ examples: ['API calls'] }),
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
              ),
            ),
            fixedCharges: v.pipe(
              v.nullable(
                v.array(
                  v.object({
                    addOnCode: v.pipe(
                      v.string(),
                      v.description(
                        'Unique code identifying the add-on of the fixed charge to override.',
                      ),
                      v.metadata({ examples: ['seats'] }),
                    ),
                    units: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The number of units billed by the fixed charge.'),
                        v.metadata({ examples: ['10'] }),
                      ),
                    ),
                    properties: v.optional(
                      v.pipe(
                        v.nullable(v.object({})),
                        v.description(
                          'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                        ),
                        v.metadata({ examples: [{ amount: '5' }] }),
                      ),
                    ),
                    invoiceDisplayName: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The name of the fixed charge as it appears on the invoice.'),
                        v.metadata({ examples: ['Seats'] }),
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
      ),
    ),
  ),
})

export type QuoteBillingItemPlanObject = v.InferOutput<typeof QuoteBillingItemPlanObjectSchema>

export const QuoteBillingItemCouponObjectSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  localId: v.pipe(
    v.string(),
    v.description(
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    ),
    v.metadata({ examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'] }),
  ),
  type: v.pipe(
    v.literal('coupon'),
    v.description('The kind of billing item.'),
    v.metadata({ examples: ['coupon'] }),
  ),
  payload: v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.string(),
          v.description('Unique code identifying the coupon.'),
          v.metadata({ examples: ['welcome_offer'] }),
        ),
        type: v.pipe(
          v.picklist(['fixed_amount', 'percentage']),
          v.description('Whether the coupon deducts a fixed amount or a percentage.'),
          v.metadata({ examples: ['fixed_amount'] }),
        ),
        amountCents: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
          ),
          v.metadata({ examples: [10000] }),
        ),
        currency: v.pipe(
          CurrencyOrNullSchema,
          v.description('The currency of `amountCents`. Only for a `fixed_amount` coupon.'),
        ),
        percentageRate: v.pipe(
          v.nullable(v.number()),
          v.description(
            'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
          ),
          v.metadata({ examples: [10.5] }),
        ),
        frequency: v.pipe(
          v.nullable(v.picklist(['once', 'recurring', 'forever'])),
          v.description('How often the coupon is deducted.'),
          v.metadata({ examples: ['once'] }),
        ),
        frequencyDuration: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    v.description(
      'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
    ),
  ),
  overrides: v.optional(
    v.pipe(
      v.nullable(
        v.partial(
          v.object({
            amountCents: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Overrides the amount deducted by the coupon, in cents.'),
              v.metadata({ examples: [15000] }),
            ),
            amountCurrency: v.pipe(
              CurrencyOrNullSchema,
              v.description(
                'Overrides the currency the coupon is priced in, which is how a catalog coupon is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
              ),
            ),
            percentageRate: v.pipe(
              v.nullable(v.number()),
              v.description(
                'Overrides the percentage deducted by the coupon. It must be greater than 0.',
              ),
              v.metadata({ examples: [15] }),
            ),
            frequency: v.pipe(
              v.nullable(v.picklist(['once', 'recurring', 'forever'])),
              v.description('Overrides how often the coupon is deducted.'),
              v.metadata({ examples: ['recurring'] }),
            ),
            frequencyDuration: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
              ),
              v.metadata({ examples: [6] }),
            ),
          }),
        ),
      ),
      v.description(
        'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
      ),
    ),
  ),
})

export type QuoteBillingItemCouponObject = v.InferOutput<typeof QuoteBillingItemCouponObjectSchema>

export const QuoteBillingItemWalletCreditObjectSchema = v.object({
  localId: v.pipe(
    v.string(),
    v.description(
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
    ),
    v.metadata({ examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'] }),
  ),
  type: v.pipe(
    v.literal('wallet_credit'),
    v.description('The kind of billing item.'),
    v.metadata({ examples: ['wallet_credit'] }),
  ),
  payload: v.pipe(
    v.partial(
      v.object({
        paidCredits: v.pipe(
          v.nullable(v.string()),
          v.description('The number of credits the customer pays for.'),
          v.metadata({ examples: ['100.0'] }),
        ),
        grantedCredits: v.pipe(
          v.nullable(v.string()),
          v.description('The number of credits granted for free.'),
          v.metadata({ examples: ['20.0'] }),
        ),
        rateAmount: v.pipe(
          v.nullable(v.string()),
          v.description('The value of one credit, in the currency of the wallet.'),
          v.metadata({ examples: ['1.0'] }),
        ),
        currency: v.pipe(CurrencyOrNullSchema, v.description('The currency of the wallet.')),
        expirationAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time in UTC (ISO 8601) when the credits expire.'),
          v.metadata({ examples: ['2027-01-01T00:00:00Z'] }),
        ),
        appliesTo: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                feeTypes: v.pipe(
                  v.nullable(
                    v.array(
                      v.picklist([
                        'charge',
                        'add_on',
                        'subscription',
                        'credit',
                        'commitment',
                        'fixed_charge',
                        'product',
                      ]),
                    ),
                  ),
                  v.description('The fee types the credits can be spent on.'),
                  v.metadata({ examples: [['charge']] }),
                ),
                billableMetricCodes: v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description('The codes of the billable metrics the credits can be spent on.'),
                  v.metadata({ examples: [['api_calls']] }),
                ),
              }),
            ),
          ),
          v.description('The limitations restricting what the credits can be spent on.'),
        ),
        recurringTransactionRules: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  trigger: v.pipe(
                    v.nullable(v.picklist(['interval', 'threshold'])),
                    v.description('What triggers the top-up.'),
                    v.metadata({ examples: ['interval'] }),
                  ),
                  interval: v.pipe(
                    v.nullable(
                      v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
                    ),
                    v.description(
                      'How often the wallet is topped up. Only for an `interval` trigger.',
                    ),
                    v.metadata({ examples: ['monthly'] }),
                  ),
                  thresholdCredits: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
                    ),
                    v.metadata({ examples: ['10.0'] }),
                  ),
                  method: v.pipe(
                    v.nullable(v.picklist(['fixed', 'target'])),
                    v.description(
                      'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
                    ),
                    v.metadata({ examples: ['fixed'] }),
                  ),
                  targetOngoingBalance: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The balance the top-up brings the wallet up to. Only for a `target` method.',
                    ),
                    v.metadata({ examples: ['100.0'] }),
                  ),
                  grantsTargetTopUp: v.pipe(
                    v.nullable(v.boolean()),
                    v.description('Whether the granted credits count towards the target balance.'),
                    v.metadata({ examples: [false] }),
                  ),
                  paidCredits: v.pipe(
                    v.nullable(v.string()),
                    v.description('The number of credits the customer pays for on every top-up.'),
                    v.metadata({ examples: ['100.0'] }),
                  ),
                  grantedCredits: v.pipe(
                    v.nullable(v.string()),
                    v.description('The number of credits granted for free on every top-up.'),
                    v.metadata({ examples: ['20.0'] }),
                  ),
                  startedAt: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description(
                      'The date and time in UTC (ISO 8601) when the rule starts applying.',
                    ),
                    v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
                  ),
                  expirationAt: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description(
                      'The date and time in UTC (ISO 8601) when the rule stops applying.',
                    ),
                    v.metadata({ examples: ['2027-01-01T00:00:00Z'] }),
                  ),
                  transactionName: v.pipe(
                    v.nullable(v.string()),
                    v.description('The name given to the wallet transactions created by the rule.'),
                    v.metadata({ examples: ['Monthly top-up'] }),
                  ),
                  invoiceRequiresSuccessfulPayment: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether the credits are granted only once the top-up invoice is paid.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                }),
              ),
            ),
          ),
          v.description(
            'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
          ),
        ),
      }),
    ),
    v.description(
      'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
    ),
  ),
})

export type QuoteBillingItemWalletCreditObject = v.InferOutput<
  typeof QuoteBillingItemWalletCreditObjectSchema
>

export const QuoteBillingItemsSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        addOns: v.pipe(
          v.array(QuoteBillingItemAddOnObjectSchema),
          v.description(
            'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
          ),
        ),
        plans: v.pipe(
          v.array(QuoteBillingItemPlanObjectSchema),
          v.description(
            'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
          ),
        ),
        coupons: v.pipe(
          v.array(QuoteBillingItemCouponObjectSchema),
          v.description('The coupons applied to the customer when the quote is executed.'),
        ),
        walletCredits: v.pipe(
          v.array(QuoteBillingItemWalletCreditObjectSchema),
          v.description(
            'The prepaid credit wallets created for the customer when the quote is executed.',
          ),
        ),
      }),
    ),
  ),
  v.description(
    "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
  ),
)

export type QuoteBillingItems = v.InferOutput<typeof QuoteBillingItemsSchema>

export const OrderObjectExtendedSchema = v.intersect([
  OrderObjectSchema,
  v.object({
    billing_snapshot: v.pipe(
      QuoteBillingItemsSchema,
      v.description(
        'The billing items of the quote version the order comes from, as they stood when it was approved. This is what the execution applies. It is omitted from the webhook payloads, being a heavy blob.',
      ),
    ),
  }),
])

export type OrderObjectExtended = v.InferOutput<typeof OrderObjectExtendedSchema>

export const OrdersPaginatedSchema = v.object({
  orders: v.array(OrderObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type OrdersPaginated = v.InferOutput<typeof OrdersPaginatedSchema>

export const OrderSchema = v.object({ order: OrderObjectExtendedSchema })

export type Order = v.InferOutput<typeof OrderSchema>

export const OrderExecuteInputSchema = v.pipe(
  v.partial(
    v.object({
      order: v.partial(
        v.object({
          execution_mode: v.pipe(
            OrderExecutionModeEnumSchema,
            v.description(
              'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
            ),
          ),
        }),
      ),
    }),
  ),
  v.description(
    'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
  ),
)

export type OrderExecuteInput = v.InferOutput<typeof OrderExecuteInputSchema>

export const OrganizationBillingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      invoice_footer: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
        ),
        v.metadata({ examples: ['This is my customer footer'] }),
      ),
      invoice_grace_period: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
        ),
        v.metadata({ examples: [3] }),
      ),
      document_locale: v.pipe(
        v.string(),
        v.description(
          'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
    }),
  ),
  v.description('The custom billing settings for your organization.'),
)

export type OrganizationBillingConfiguration = v.InferOutput<
  typeof OrganizationBillingConfigurationSchema
>

export const OrganizationObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of your organization.'),
    v.metadata({ examples: ['Name1'] }),
  ),
  slug: v.pipe(
    v.string(),
    v.description(
      'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
    ),
    v.metadata({ examples: ['name1'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-05-02T13:04:09Z'] }),
  ),
  webhook_url: v.pipe(
    v.string(),
    v.description(
      'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
    ),
    v.metadata({ examples: ['https://webhook.brex.com'] }),
  ),
  webhook_urls: v.pipe(
    v.array(v.string()),
    v.description(
      'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
    ),
    v.metadata({ examples: [['https://webhook.brex.com', 'https://webhook2.brex.com']] }),
  ),
  country: v.pipe(
    CountryOrNullSchema,
    v.description('The country of your organization.'),
    v.metadata({ examples: ['US'] }),
  ),
  default_currency: v.pipe(
    CurrencySchema,
    v.description('The default currency of an organization.'),
    v.metadata({ examples: ['USD'] }),
  ),
  address_line1: v.pipe(
    v.nullable(v.string()),
    v.description("The first line of your organization's billing address."),
    v.metadata({ examples: ['100 Brex Street'] }),
  ),
  address_line2: v.pipe(
    v.nullable(v.string()),
    v.description("The second line of your organization's billing address."),
    v.metadata({ examples: [null] }),
  ),
  state: v.pipe(
    v.nullable(v.string()),
    v.description("The state of your organization's billing address."),
    v.metadata({ examples: ['NYC'] }),
  ),
  zipcode: v.pipe(
    v.nullable(v.string()),
    v.description("The zipcode of your organization's billing address."),
    v.metadata({ examples: ['10000'] }),
  ),
  email: v.pipe(
    v.nullable(v.pipe(v.string(), v.email())),
    v.description('The email address of your organization used to bill your customers.'),
    v.metadata({ examples: ['brex@brex.com'] }),
  ),
  city: v.pipe(
    v.nullable(v.string()),
    v.description("The city of your organization's billing address."),
    v.metadata({ examples: ['New York'] }),
  ),
  legal_name: v.pipe(
    v.nullable(v.string()),
    v.description('The legal name of your organization.'),
    v.metadata({ examples: [null] }),
  ),
  legal_number: v.pipe(
    v.nullable(v.string()),
    v.description('The legal number of your organization.'),
    v.metadata({ examples: [null] }),
  ),
  document_numbering: v.pipe(
    v.picklist(['per_customer', 'per_organization']),
    v.description(
      "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
    ),
    v.metadata({ examples: ['per_customer'] }),
  ),
  document_number_prefix: v.pipe(
    v.string(),
    v.description(
      'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
    ),
    v.metadata({ examples: ['ORG-1234'] }),
  ),
  payment_term: v.pipe(
    v.union([PaymentTermObjectSchema, v.null()]),
    v.description(
      "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
    ),
  ),
  net_payment_term: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
    ),
    v.metadata({ examples: [30], deprecated: true }),
  ),
  tax_identification_number: v.pipe(
    v.nullable(v.string()),
    v.description('The tax identification number of your organization.'),
    v.metadata({ examples: ['US123456789'] }),
  ),
  timezone: v.pipe(
    TimezoneSchema,
    v.description(
      "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone.",
    ),
    v.metadata({ examples: ['America/New_York'] }),
  ),
  email_settings: v.pipe(
    v.array(v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'])),
    v.description(
      'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
    ),
    v.metadata({ examples: [['invoice.finalized', 'credit_note.created']] }),
  ),
  customer_portal_locked_fields: v.pipe(
    v.array(
      v.picklist([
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
    ),
    v.description(
      'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
    ),
    v.metadata({ examples: [['country', 'zipcode', 'tax_identification_number']] }),
  ),
  billing_configuration: OrganizationBillingConfigurationSchema,
  taxes: v.pipe(v.array(TaxObjectSchema), v.description('List of default organization taxes')),
  finalize_zero_amount_invoice: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
    ),
    v.metadata({ examples: [false] }),
  ),
  document_url_expiration_days: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(120)), 30),
    v.description(
      'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
    ),
    v.metadata({ examples: [30] }),
  ),
  events_store: v.pipe(
    v.picklist(['clickhouse', 'postgres']),
    v.description(
      'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
    ),
    v.metadata({ examples: ['clickhouse'] }),
  ),
})

export type OrganizationObject = v.InferOutput<typeof OrganizationObjectSchema>

export const OrganizationSchema = v.object({ organization: OrganizationObjectSchema })

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const OrganizationUpdateInputSchema = v.object({
  organization: v.object({
    webhook_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
        ),
        v.metadata({ examples: ['https://webhook.brex.com'] }),
      ),
    ),
    country: v.optional(
      v.pipe(
        CountryOrNullSchema,
        v.description('The country of your organization.'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    default_currency: v.optional(
      v.pipe(
        CurrencySchema,
        v.description('The default currency of an organization.'),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    address_line1: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The first line of your organization's billing address."),
        v.metadata({ examples: ['100 Brex Street'] }),
      ),
    ),
    address_line2: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The second line of your organization's billing address."),
        v.metadata({ examples: [null] }),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The state of your organization's billing address."),
        v.metadata({ examples: ['NYC'] }),
      ),
    ),
    zipcode: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The zipcode of your organization's billing address."),
        v.metadata({ examples: ['10000'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.email())),
        v.description('The email address of your organization used to bill your customers.'),
        v.metadata({ examples: ['brex@brex.com'] }),
      ),
    ),
    city: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The city of your organization's billing address."),
        v.metadata({ examples: ['New York'] }),
      ),
    ),
    legal_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The legal name of your organization.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    legal_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The legal number of your organization.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    document_numbering: v.optional(
      v.pipe(
        v.picklist(['per_customer', 'per_organization']),
        v.description(
          "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
        ),
        v.metadata({ examples: ['per_customer'] }),
      ),
    ),
    document_number_prefix: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
        ),
        v.metadata({ examples: ['ORG-1234'] }),
      ),
    ),
    net_payment_term: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(365)),
        v.description(
          "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
        ),
        v.metadata({ examples: [30], deprecated: true }),
      ),
    ),
    tax_identification_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tax identification number of your organization.'),
        v.metadata({ examples: ['US123456789'] }),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        TimezoneSchema,
        v.description(
          "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone. This is a premium feature, the value is ignored without a premium license.",
        ),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    ),
    email_settings: v.optional(
      v.pipe(
        v.array(
          v.picklist(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']),
        ),
        v.description(
          'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
        ),
        v.metadata({ examples: [['invoice.finalized', 'credit_note.created']] }),
      ),
    ),
    customer_portal_locked_fields: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
        ),
        v.metadata({ examples: [['country', 'zipcode', 'tax_identification_number']] }),
      ),
    ),
    billing_configuration: v.optional(OrganizationBillingConfigurationSchema),
    finalize_zero_amount_invoice: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    document_url_expiration_days: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(120)), 30),
      v.description(
        'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
      ),
      v.metadata({ examples: [30] }),
    ),
    slug: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
        ),
        v.metadata({ examples: ['name1'] }),
      ),
    ),
  }),
})

export type OrganizationUpdateInput = v.InferOutput<typeof OrganizationUpdateInputSchema>

export const PaymentReceiptObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the payment receipt, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  number: v.pipe(
    v.string(),
    v.description('The unique number assigned to the payment receipt.'),
    v.metadata({ examples: ['LAG-1234-001-002'] }),
  ),
  file_url: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
    ),
    v.metadata({ examples: ['https://getlago.com/payment_receipt/file'] }),
  ),
  xml_url: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
    ),
    v.metadata({ examples: ['https://getlago.com/payment_receipt/xml'] }),
  ),
  payment: PaymentObjectSchema,
})

export type PaymentReceiptObject = v.InferOutput<typeof PaymentReceiptObjectSchema>

export const PaymentReceiptsPaginatedSchema = v.object({
  payment_receipts: v.array(PaymentReceiptObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentReceiptsPaginated = v.InferOutput<typeof PaymentReceiptsPaginatedSchema>

export const PaymentReceiptSchema = v.object({ payment_receipt: PaymentReceiptObjectSchema })

export type PaymentReceipt = v.InferOutput<typeof PaymentReceiptSchema>

export const PaymentRequestCreateInputSchema = v.object({
  payment_request: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.description('The customer external unique identifier (provided by your own application).'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email()),
        v.description(
          "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
        ),
        v.metadata({ examples: ['dinesh@piedpiper.example'] }),
      ),
    ),
    lago_invoice_ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      ),
      v.description(
        "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
      ),
    ),
    payment_method: v.optional(
      v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing the payment request.'),
      ),
    ),
  }),
})

export type PaymentRequestCreateInput = v.InferOutput<typeof PaymentRequestCreateInputSchema>

export const PaymentRequestSchema = v.object({ payment_request: PaymentRequestObjectSchema })

export type PaymentRequest = v.InferOutput<typeof PaymentRequestSchema>

export const PaymentCreateInputSchema = v.object({
  payment: v.object({
    invoice_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Unique identifier of the invoice the payment is recorded on, created by Lago.',
      ),
      v.metadata({ examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'] }),
    ),
    amount_cents: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('The payment amount in cents. It must be greater than zero.'),
      v.metadata({ examples: [100] }),
    ),
    reference: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(40)),
      v.description('Reference for the payment, such as the bank transfer or cheque number.'),
      v.metadata({ examples: ['ref1'] }),
    ),
    paid_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description(
          "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
        ),
        v.metadata({ examples: ['2025-02-20'] }),
      ),
    ),
  }),
})

export type PaymentCreateInput = v.InferOutput<typeof PaymentCreateInputSchema>

export const PaymentSchema = v.object({ payment: PaymentObjectSchema })

export type Payment = v.InferOutput<typeof PaymentSchema>

export const MinimumCommitmentObjectSchema = v.nullable(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the minimum commitment, created by Lago.'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    plan_code: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique code representing the plan to be attached to the customer.'),
        v.metadata({ examples: ['premium'] }),
      ),
    ),
    amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of the minimum commitment in cents.'),
      v.metadata({ examples: [100000] }),
    ),
    invoice_display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        ),
        v.metadata({ examples: ['Minimum Commitment (C1)'] }),
      ),
    ),
    interval: v.optional(
      v.pipe(
        v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
        v.description(
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
        ),
        v.metadata({ examples: ['monthly'] }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
      ),
      v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
        ),
        v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
      ),
    ),
    taxes: v.optional(
      v.pipe(
        v.array(TaxObjectSchema),
        v.description('All taxes applied to the minimum commitment.'),
      ),
    ),
  }),
)

export type MinimumCommitmentObject = v.InferOutput<typeof MinimumCommitmentObjectSchema>

export const ChargePropertiesSchema = v.partial(
  v.object({
    grouped_by: v.pipe(
      v.array(v.string()),
      v.description(
        '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
      ),
      v.metadata({ examples: [['agent_name']], deprecated: true }),
    ),
    pricing_group_keys: v.pipe(
      v.array(v.string()),
      v.description(
        'The list of event properties that are used to group the events on the invoice.',
      ),
      v.metadata({ examples: [['agent_name']] }),
    ),
    graduated_ranges: v.pipe(
      v.array(
        v.object({
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['10'] }),
          ),
          per_unit_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['0.5'] }),
          ),
        }),
      ),
      v.description(
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
      ),
    ),
    graduated_percentage_ranges: v.pipe(
      v.array(
        v.object({
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          rate: v.pipe(
            v.string(),
            v.description(
              'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          flat_amount: v.pipe(
            v.string(),
            v.description(
              'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['10'] }),
          ),
        }),
      ),
      v.description(
        'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
      ),
    ),
    amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      ),
      v.metadata({ examples: ['30'] }),
    ),
    free_units: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
      ),
      v.metadata({ examples: [100] }),
    ),
    package_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
      ),
      v.metadata({ examples: [1000] }),
    ),
    rate: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      ),
      v.metadata({ examples: ['1'] }),
    ),
    fixed_amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      ),
      v.metadata({ examples: ['0.5'] }),
    ),
    free_units_per_events: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      ),
      v.metadata({ examples: [5] }),
    ),
    free_units_per_total_aggregation: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
      v.description(
        'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      ),
      v.metadata({ examples: ['500'] }),
    ),
    per_transaction_max_amount: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
      ),
      v.metadata({ examples: ['3.75'] }),
    ),
    per_transaction_min_amount: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
      ),
      v.metadata({ examples: ['1.75'] }),
    ),
    volume_ranges: v.pipe(
      v.array(
        v.object({
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['10'] }),
          ),
          per_unit_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['0.5'] }),
          ),
        }),
      ),
      v.description(
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
      ),
    ),
  }),
)

export type ChargeProperties = v.InferOutput<typeof ChargePropertiesSchema>

export const ChargeObjectPropertiesSchema = v.intersect([
  ChargePropertiesSchema,
  v.partial(
    v.object({
      presentation_group_keys: v.pipe(
        v.array(
          v.partial(
            v.object({
              value: v.pipe(
                v.string(),
                v.description('The event property to group by.'),
                v.metadata({ examples: ['region'] }),
              ),
              options: v.partial(
                v.object({
                  display_in_invoice: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                }),
              ),
            }),
          ),
        ),
        v.description(
          'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
        ),
        v.metadata({ examples: [[{ value: 'region', options: { display_in_invoice: true } }]] }),
      ),
    }),
  ),
])

export type ChargeObjectProperties = v.InferOutput<typeof ChargeObjectPropertiesSchema>

export const ChargeFilterObjectSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the charge filter, created by Lago.'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    charge_code: v.pipe(
      v.string(),
      v.description('Unique code identifying the charge this filter belongs to.'),
      v.metadata({ examples: ['api_requests_charge'] }),
    ),
    invoice_display_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
      ),
      v.metadata({ examples: ['AWS'] }),
    ),
    properties: v.pipe(
      ChargePropertiesSchema,
      v.description('List of all thresholds utilized for calculating the charge.'),
    ),
    values: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      ),
      v.metadata({ examples: [{ region: ['us-east-1'] }] }),
    ),
  }),
  v.description(
    'Values used to apply differentiated pricing based on additional event properties.',
  ),
)

export type ChargeFilterObject = v.InferOutput<typeof ChargeFilterObjectSchema>

export const ChargeObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of charge, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_billable_metric_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the billable metric created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique code identifying the charge within the plan.'),
      v.metadata({ examples: ['api_requests_charge'] }),
    ),
  ),
  billable_metric_code: v.pipe(
    v.string(),
    v.description('Unique code identifying a billable metric.'),
    v.metadata({ examples: ['requests'] }),
  ),
  invoice_display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      ),
      v.metadata({ examples: ['Setup'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2022-09-14T16:35:31Z'] }),
  ),
  charge_model: ChargeModelEnumSchema,
  pay_in_advance: v.pipe(
    v.boolean(),
    v.description(
      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
    ),
    v.metadata({ examples: [true] }),
  ),
  invoiceable: v.pipe(
    v.boolean(),
    v.description(
      'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
    ),
    v.metadata({ examples: [true] }),
  ),
  regroup_paid_fees: v.pipe(
    v.nullable(v.literal('invoice')),
    v.description(
      'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
    ),
    v.metadata({ examples: ['invoice'] }),
  ),
  prorated: v.pipe(
    v.boolean(),
    v.description(
      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
    ),
    v.metadata({ examples: [false] }),
  ),
  min_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
    ),
    v.metadata({ examples: [1200] }),
  ),
  properties: v.pipe(
    ChargeObjectPropertiesSchema,
    v.description('List of all thresholds utilized for calculating the charge.'),
  ),
  filters: v.pipe(
    v.array(ChargeFilterObjectSchema),
    v.description(
      'List of filters used to apply differentiated pricing based on additional event properties.',
    ),
  ),
  taxes: v.optional(
    v.pipe(v.array(TaxObjectSchema), v.description('All taxes applied to the charge.')),
  ),
  applied_pricing_unit: v.optional(
    v.pipe(
      v.nullable(
        v.object({
          code: v.pipe(
            v.string(),
            v.description('The code of the pricing unit.'),
            v.metadata({ examples: ['unit_code'] }),
          ),
          conversion_rate: v.pipe(
            v.string(),
            v.description("The conversion rate from pricing units to the plan's currency."),
            v.metadata({ examples: ['0.5'] }),
          ),
        }),
      ),
      v.description('The pricing unit applied to the charge.'),
    ),
  ),
  accepts_target_wallet: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  lago_parent_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier of the parent charge (if this is an override).'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
})

export type ChargeObject = v.InferOutput<typeof ChargeObjectSchema>

export const FixedChargePropertiesSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
      v.description(
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      ),
      v.metadata({ examples: ['30'] }),
    ),
    graduated_ranges: v.pipe(
      v.array(
        v.object({
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['10'] }),
          ),
          per_unit_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['0.5'] }),
          ),
        }),
      ),
      v.description(
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
      ),
    ),
    volume_ranges: v.pipe(
      v.array(
        v.object({
          from_value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            ),
            v.metadata({ examples: [0] }),
          ),
          to_value: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
            ),
            v.metadata({ examples: [10] }),
          ),
          flat_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['10'] }),
          ),
          per_unit_amount: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
            v.description(
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            ),
            v.metadata({ examples: ['0.5'] }),
          ),
        }),
      ),
      v.description(
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
      ),
    ),
  }),
)

export type FixedChargeProperties = v.InferOutput<typeof FixedChargePropertiesSchema>

export const FixedChargeObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the fixed charge, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_add_on_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the add-on associated with this fixed charge.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  invoice_display_name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    ),
    v.metadata({ examples: ['Setup fee'] }),
  ),
  add_on_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the add-on.'),
    v.metadata({ examples: ['setup_fee'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
    v.metadata({ examples: ['2023-06-27T19:43:42Z'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code for the fixed charge.'),
    v.metadata({ examples: ['setup_fee'] }),
  ),
  charge_model: v.pipe(
    v.picklist(['standard', 'graduated', 'volume']),
    v.description(
      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
    ),
    v.metadata({ examples: ['standard'] }),
  ),
  pay_in_advance: v.pipe(
    v.boolean(),
    v.description(
      'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
    ),
    v.metadata({ examples: [false] }),
  ),
  prorated: v.pipe(
    v.boolean(),
    v.description(
      'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
    ),
    v.metadata({ examples: [false] }),
  ),
  properties: v.pipe(
    FixedChargePropertiesSchema,
    v.description('List of all thresholds utilized for calculating the fixed charge.'),
  ),
  units: v.pipe(
    v.string(),
    v.description(
      'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
    ),
    v.metadata({ examples: ['1.0'] }),
  ),
  lago_parent_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description('Unique identifier of the parent fixed charge (for plan versions).'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  ),
  taxes: v.optional(
    v.pipe(v.array(TaxObjectSchema), v.description('List of taxes applied to the fixed charge.')),
  ),
})

export type FixedChargeObject = v.InferOutput<typeof FixedChargeObjectSchema>

export const ApplicableUsageThresholdSchema = v.object({
  threshold_display_name: v.pipe(
    v.nullable(v.string()),
    v.description('The display name of the usage threshold.'),
    v.metadata({ examples: ['Threshold 1'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount to reach to trigger a `progressive_billing` invoice.'),
    v.metadata({ examples: [10000] }),
  ),
  recurring: v.pipe(
    v.boolean(),
    v.description(
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    ),
    v.metadata({ examples: [true] }),
  ),
})

export type ApplicableUsageThreshold = v.InferOutput<typeof ApplicableUsageThresholdSchema>

export const PlanEntitlementPrivilegeObjectSchema = v.intersect([
  FeaturePrivilegeObjectSchema,
  v.object({
    value: v.pipe(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Value for integer type privileges')),
        v.pipe(v.boolean(), v.description('Value for boolean type privileges')),
        v.pipe(v.string(), v.description('Value for string or select type privileges')),
      ]),
      v.description(
        "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
      ),
      v.metadata({ examples: [10] }),
    ),
  }),
])

export type PlanEntitlementPrivilegeObject = v.InferOutput<
  typeof PlanEntitlementPrivilegeObjectSchema
>

export const PlanEntitlementObjectSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the feature. Max 255 characters.'),
    v.metadata({ examples: ['seats'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Name of the feature. Max 255 characters.'),
    v.metadata({ examples: ['Number of seats'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Description of the feature. Max 600 characters.'),
    v.metadata({ examples: ['Number of users of the account'] }),
  ),
  privileges: v.pipe(
    v.array(PlanEntitlementPrivilegeObjectSchema),
    v.description(
      'Privileges associated with this feature. Each privilege must have a value assigned.',
    ),
    v.metadata({
      examples: [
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
  ),
})

export type PlanEntitlementObject = v.InferOutput<typeof PlanEntitlementObjectSchema>

export const PlanEntitlementSchema = v.object({ entitlement: PlanEntitlementObjectSchema })

export type PlanEntitlement = v.InferOutput<typeof PlanEntitlementSchema>

export const PlanObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the plan created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the plan.'),
    v.metadata({ examples: ['Startup'] }),
  ),
  invoice_display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      ),
      v.metadata({ examples: ['Startup plan'] }),
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
    ),
    v.metadata({ examples: ['2023-06-27T19:43:42Z'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    ),
    v.metadata({ examples: ['startup'] }),
  ),
  interval: v.pipe(
    v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
    v.description(
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
    ),
    v.metadata({ examples: ['monthly'] }),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The description on the plan.'),
      v.metadata({ examples: ['Plan for early stage startups.'] }),
    ),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    ),
    v.metadata({ examples: [10000] }),
  ),
  amount_currency: v.pipe(
    CurrencySchema,
    v.description(
      "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    ),
    v.metadata({ examples: ['USD'] }),
  ),
  trial_period: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'The duration in days during which the base cost of the plan is offered for free.',
      ),
      v.metadata({ examples: [5] }),
    ),
  ),
  pay_in_advance: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      ),
      v.metadata({ examples: [true] }),
    ),
  ),
  bill_charges_monthly: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  bill_fixed_charges_monthly: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  parent_id: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      v.description(
        'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  pending_deletion: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  minimum_commitment: v.optional(MinimumCommitmentObjectSchema),
  charges: v.optional(
    v.pipe(
      v.array(ChargeObjectSchema),
      v.description('Additional usage-based charges for this plan.'),
      v.metadata({
        examples: [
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
  ),
  fixed_charges: v.optional(
    v.pipe(
      v.array(FixedChargeObjectSchema),
      v.description(
        'List of fixed charges for this plan. Only returned when creating, retrieving, updating or deleting a plan. It is not returned when listing plans, in the plan webhooks, or on the plan nested in a subscription.',
      ),
      v.metadata({
        examples: [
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
  ),
  taxes: v.optional(
    v.pipe(v.array(TaxObjectSchema), v.description('All taxes applied to the plan.')),
  ),
  usage_thresholds: v.optional(
    v.pipe(
      v.array(UsageThresholdObjectSchema),
      v.description('List of usage thresholds applied to the plan.'),
    ),
  ),
  applicable_usage_thresholds: v.optional(
    v.pipe(
      v.array(ApplicableUsageThresholdSchema),
      v.description(
        'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
      ),
    ),
  ),
  entitlements: v.optional(
    v.pipe(
      v.array(PlanEntitlementSchema),
      v.description(
        'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
      ),
    ),
  ),
  metadata: v.optional(MetadataObjectSchema),
})

export type PlanObject = v.InferOutput<typeof PlanObjectSchema>

export const PlansPaginatedSchema = v.object({
  plans: v.array(PlanObjectSchema),
  meta: PaginationMetaSchema,
})

export type PlansPaginated = v.InferOutput<typeof PlansPaginatedSchema>

export const MinimumCommitmentInputSchema = v.pipe(
  v.nullable(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of the minimum commitment in cents.'),
        v.metadata({ examples: [100000] }),
      ),
      invoice_display_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
          ),
          v.metadata({ examples: ['Minimum Commitment (C1)'] }),
        ),
      ),
      tax_codes: v.optional(TaxCodesSchema),
    }),
  ),
  v.description('Minimum commitment for this plan.'),
)

export type MinimumCommitmentInput = v.InferOutput<typeof MinimumCommitmentInputSchema>

export const ChargeFilterInputSchema = v.pipe(
  v.object({
    invoice_display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        v.metadata({ examples: ['AWS'] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        ChargePropertiesSchema,
        v.description('List of all thresholds utilized for calculating the charge.'),
      ),
    ),
    values: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      ),
      v.metadata({ examples: [{ region: ['us-east-1'] }] }),
    ),
  }),
  v.description(
    'Values used to apply differentiated pricing based on additional event properties.',
  ),
)

export type ChargeFilterInput = v.InferOutput<typeof ChargeFilterInputSchema>

export const UsageThresholdInputSchema = v.object({
  threshold_display_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The display name of the usage threshold.'),
      v.metadata({ examples: ['Threshold 1'] }),
    ),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount to reach to trigger a `progressive_billing` invoice.'),
    v.metadata({ examples: [10000] }),
  ),
  recurring: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
    ),
    v.metadata({ examples: [true] }),
  ),
})

export type UsageThresholdInput = v.InferOutput<typeof UsageThresholdInputSchema>

export const PlanCreateInputSchema = v.object({
  plan: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the plan.'),
      v.metadata({ examples: ['Startup'] }),
    ),
    invoice_display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        ),
        v.metadata({ examples: ['Startup plan'] }),
      ),
    ),
    code: v.pipe(
      v.string(),
      v.description(
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      ),
      v.metadata({ examples: ['startup'] }),
    ),
    interval: v.pipe(
      v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
      v.description(
        'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
      ),
      v.metadata({ examples: ['monthly'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The description on the plan.'),
        v.metadata({ examples: ['Plan for early stage startups.'] }),
      ),
    ),
    amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      ),
      v.metadata({ examples: [10000] }),
    ),
    amount_currency: v.pipe(
      CurrencySchema,
      v.description(
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      ),
      v.metadata({ examples: ['USD'] }),
    ),
    trial_period: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'The duration in days during which the base cost of the plan is offered for free.',
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
    pay_in_advance: v.pipe(
      v.boolean(),
      v.description(
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      ),
      v.metadata({ examples: [true] }),
    ),
    bill_charges_monthly: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    bill_fixed_charges_monthly: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    tax_codes: v.optional(TaxCodesSchema),
    minimum_commitment: v.optional(MinimumCommitmentInputSchema),
    charges: v.optional(
      v.pipe(
        v.array(
          v.object({
            billable_metric_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier of the billable metric created by Lago.'),
              v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
            ),
            code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
                ),
                v.metadata({ examples: ['api_requests_charge'] }),
              ),
            ),
            charge_model: ChargeModelEnumSchema,
            pay_in_advance: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            invoiceable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            regroup_paid_fees: v.optional(
              v.pipe(
                v.nullable(v.literal('invoice')),
                v.description(
                  'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                ),
                v.metadata({ examples: ['invoice'] }),
              ),
            ),
            invoice_display_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup'] }),
              ),
            ),
            prorated: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            min_amount_cents: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                ),
                v.metadata({ examples: [0] }),
              ),
            ),
            properties: v.optional(
              v.pipe(
                ChargeObjectPropertiesSchema,
                v.description('List of all thresholds utilized for calculating the charge.'),
              ),
            ),
            filters: v.optional(
              v.pipe(
                v.array(ChargeFilterInputSchema),
                v.description(
                  'List of filters used to apply differentiated pricing based on additional event properties.',
                ),
              ),
            ),
            tax_codes: v.optional(TaxCodesSchema),
            applied_pricing_unit: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.string(),
                      v.description('The code of the pricing unit.'),
                      v.metadata({ examples: ['credits'] }),
                    ),
                    conversion_rate: v.pipe(
                      v.string(),
                      v.description(
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
                      ),
                      v.metadata({ examples: ['0.5'] }),
                    ),
                  }),
                ),
                v.description('The pricing unit to apply to the charge.'),
              ),
            ),
            accepts_target_wallet: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description('Additional usage-based charges for this plan.'),
        v.metadata({
          examples: [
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
    ),
    fixed_charges: v.optional(
      v.pipe(
        v.array(
          v.object({
            add_on_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier of the add-on associated with this fixed charge.'),
              v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
            ),
            code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                ),
                v.metadata({ examples: ['setup_fee'] }),
              ),
            ),
            invoice_display_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup fee'] }),
              ),
            ),
            units: v.pipe(
              v.optional(v.number(), 0),
              v.description(
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              ),
              v.metadata({ examples: [1] }),
            ),
            charge_model: v.pipe(
              v.picklist(['standard', 'graduated', 'volume']),
              v.description(
                'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
              ),
              v.metadata({ examples: ['standard'] }),
            ),
            pay_in_advance: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              ),
              v.metadata({ examples: [false] }),
            ),
            prorated: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              ),
              v.metadata({ examples: [false] }),
            ),
            properties: v.optional(
              v.pipe(
                FixedChargePropertiesSchema,
                v.description('List of all thresholds utilized for calculating the fixed charge.'),
              ),
            ),
            tax_codes: v.optional(
              v.pipe(TaxCodesSchema, v.description('List of taxes applied to the fixed charge.')),
            ),
            apply_units_immediately: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Additional fixed charges for this plan.'),
        v.metadata({
          examples: [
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
      ),
    ),
    usage_thresholds: v.optional(
      v.pipe(
        v.array(UsageThresholdInputSchema),
        v.description('List of usage thresholds to apply to the plan.'),
      ),
    ),
    metadata: v.optional(MetadataInputSchema),
  }),
})

export type PlanCreateInput = v.InferOutput<typeof PlanCreateInputSchema>

export const PlanSchema = v.object({ plan: PlanObjectSchema })

export type Plan = v.InferOutput<typeof PlanSchema>

export const PlanUpdateInputSchema = v.object({
  plan: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the plan.'),
        v.metadata({ examples: ['Startup'] }),
      ),
      invoice_display_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        ),
        v.metadata({ examples: ['Startup plan'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description(
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        ),
        v.metadata({ examples: ['startup'] }),
      ),
      interval: v.pipe(
        v.picklist(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly']),
        v.description(
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        ),
        v.metadata({ examples: ['monthly'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('The description on the plan.'),
        v.metadata({ examples: ['Plan for early stage startups.'] }),
      ),
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        ),
        v.metadata({ examples: [10000] }),
      ),
      amount_currency: v.pipe(
        CurrencySchema,
        v.description(
          "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      trial_period: v.pipe(
        v.nullable(v.number()),
        v.description(
          'The duration in days during which the base cost of the plan is offered for free.',
        ),
        v.metadata({ examples: [5] }),
      ),
      pay_in_advance: v.pipe(
        v.boolean(),
        v.description(
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        ),
        v.metadata({ examples: [true] }),
      ),
      bill_charges_monthly: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        v.metadata({ examples: [null] }),
      ),
      bill_fixed_charges_monthly: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        ),
        v.metadata({ examples: [null] }),
      ),
      tax_codes: TaxCodesSchema,
      minimum_commitment: MinimumCommitmentInputSchema,
      charges: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier of the charge created by Lago.'),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
              billable_metric_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier of the billable metric created by Lago.'),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
              code: v.pipe(
                v.string(),
                v.description(
                  'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                ),
                v.metadata({ examples: ['api_requests_charge'] }),
              ),
              charge_model: ChargeModelEnumSchema,
              pay_in_advance: v.pipe(
                v.boolean(),
                v.description(
                  'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                ),
                v.metadata({ examples: [false] }),
              ),
              invoiceable: v.pipe(
                v.boolean(),
                v.description(
                  'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                ),
                v.metadata({ examples: [true] }),
              ),
              regroup_paid_fees: v.pipe(
                v.nullable(v.literal('invoice')),
                v.description(
                  'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                ),
                v.metadata({ examples: ['invoice'] }),
              ),
              invoice_display_name: v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup'] }),
              ),
              prorated: v.pipe(
                v.boolean(),
                v.description(
                  'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                ),
                v.metadata({ examples: [false] }),
              ),
              min_amount_cents: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                ),
                v.metadata({ examples: [0] }),
              ),
              properties: v.pipe(
                ChargeObjectPropertiesSchema,
                v.description('List of all thresholds utilized for calculating the charge.'),
              ),
              filters: v.pipe(
                v.array(ChargeFilterInputSchema),
                v.description(
                  'List of filters used to apply differentiated pricing based on additional event properties.',
                ),
              ),
              tax_codes: TaxCodesSchema,
              applied_pricing_unit: v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.string(),
                      v.description(
                        'The code of the pricing unit. Only used when the charge is created by this request.',
                      ),
                      v.metadata({ examples: ['credits'] }),
                    ),
                    conversion_rate: v.pipe(
                      v.string(),
                      v.description(
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                      ),
                      v.metadata({ examples: ['0.5'] }),
                    ),
                  }),
                ),
                v.description(
                  'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                ),
              ),
              accepts_target_wallet: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                ),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
        ),
        v.description('Additional usage-based charges for this plan.'),
        v.metadata({
          examples: [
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
      fixed_charges: v.pipe(
        v.array(
          v.object({
            id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description(
                  'Unique identifier of the fixed charge created by Lago (required for updates).',
                ),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
            ),
            add_on_id: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier of the add-on associated with this fixed charge.'),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
            ),
            code: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                ),
                v.metadata({ examples: ['setup_fee'] }),
              ),
            ),
            invoice_display_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup fee'] }),
              ),
            ),
            units: v.pipe(
              v.optional(v.number(), 0),
              v.description(
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              ),
              v.metadata({ examples: [1] }),
            ),
            charge_model: v.optional(
              v.pipe(
                v.picklist(['standard', 'graduated', 'volume']),
                v.description(
                  'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                ),
                v.metadata({ examples: ['standard'] }),
              ),
            ),
            pay_in_advance: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              ),
              v.metadata({ examples: [false] }),
            ),
            prorated: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              ),
              v.metadata({ examples: [false] }),
            ),
            properties: v.optional(
              v.pipe(
                FixedChargePropertiesSchema,
                v.description('List of all thresholds utilized for calculating the fixed charge.'),
              ),
            ),
            tax_codes: v.optional(
              v.pipe(TaxCodesSchema, v.description('List of taxes applied to the fixed charge.')),
            ),
            apply_units_immediately: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
        ),
        v.description('Additional fixed charges for this plan.'),
        v.metadata({
          examples: [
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
      ),
      usage_thresholds: v.pipe(
        v.array(UsageThresholdInputSchema),
        v.description('List of usage thresholds to apply to the plan.'),
      ),
      cascade_updates: v.pipe(
        v.boolean(),
        v.description(
          'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        ),
        v.metadata({ examples: [true] }),
      ),
      metadata: MetadataInputSchema,
    }),
  ),
})

export type PlanUpdateInput = v.InferOutput<typeof PlanUpdateInputSchema>

export const PlanEntitlementsSchema = v.object({
  entitlements: v.array(PlanEntitlementObjectSchema),
})

export type PlanEntitlements = v.InferOutput<typeof PlanEntitlementsSchema>

export const EntitlementUpdateInputSchema = v.partial(
  v.object({
    entitlements: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.boolean(), v.string()])),
          v.description(
            'Privilege values for this feature. All privileges must exist on the feature.',
          ),
        ),
      ),
      v.description(
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
      ),
      v.metadata({
        examples: [{ seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } }],
      }),
    ),
  }),
)

export type EntitlementUpdateInput = v.InferOutput<typeof EntitlementUpdateInputSchema>

export const PlanMetadataResponseSchema = v.object({ metadata: MetadataObjectSchema })

export type PlanMetadataResponse = v.InferOutput<typeof PlanMetadataResponseSchema>

export const ChargesPaginatedSchema = v.object({
  charges: v.array(ChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export type ChargesPaginated = v.InferOutput<typeof ChargesPaginatedSchema>

export const ChargeOverridableInputSchema = v.pipe(
  v.partial(
    v.object({
      invoice_display_name: v.pipe(
        v.string(),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        v.metadata({ examples: ['Setup'] }),
      ),
      min_amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
        ),
        v.metadata({ examples: [0] }),
      ),
      properties: v.pipe(
        ChargeObjectPropertiesSchema,
        v.description('List of all thresholds utilized for calculating the charge.'),
      ),
      filters: v.pipe(
        v.array(ChargeFilterInputSchema),
        v.description(
          'List of filters used to apply differentiated pricing based on additional event properties.',
        ),
      ),
      tax_codes: TaxCodesSchema,
      applied_pricing_unit: v.pipe(
        v.partial(
          v.object({
            code: v.pipe(
              v.string(),
              v.description('The code of the pricing unit.'),
              v.metadata({ examples: ['credits'] }),
            ),
            conversion_rate: v.pipe(
              v.string(),
              v.description(
                "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
              ),
              v.metadata({ examples: ['0.5'] }),
            ),
          }),
        ),
        v.description('The pricing unit to apply to the charge.'),
      ),
    }),
  ),
  v.description('Properties of a charge that can be overridden at the subscription level.'),
)

export type ChargeOverridableInput = v.InferOutput<typeof ChargeOverridableInputSchema>

export const ChargeInputSchema = v.intersect([
  ChargeOverridableInputSchema,
  v.partial(
    v.object({
      billable_metric_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the billable metric created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Unique code identifying the charge within the plan.'),
        v.metadata({ examples: ['api_requests_charge'] }),
      ),
      charge_model: ChargeModelEnumSchema,
      pay_in_advance: v.pipe(
        v.boolean(),
        v.description(
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
        ),
        v.metadata({ examples: [false] }),
      ),
      invoiceable: v.pipe(
        v.boolean(),
        v.description(
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
        ),
        v.metadata({ examples: [true] }),
      ),
      regroup_paid_fees: v.pipe(
        v.nullable(v.literal('invoice')),
        v.description(
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        ),
        v.metadata({ examples: [null] }),
      ),
      prorated: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      accepts_target_wallet: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
])

export type ChargeInput = v.InferOutput<typeof ChargeInputSchema>

export const ChargeCreateInputSchema = v.object({
  charge: v.intersect([
    ChargeInputSchema,
    v.any(),
    v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description(
            'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ]),
})

export type ChargeCreateInput = v.InferOutput<typeof ChargeCreateInputSchema>

export const ChargeSchema = v.object({ charge: ChargeObjectSchema })

export type Charge = v.InferOutput<typeof ChargeSchema>

export const ChargeUpdateInputSchema = v.object({
  charge: v.intersect([
    ChargeInputSchema,
    v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description(
            'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ]),
})

export type ChargeUpdateInput = v.InferOutput<typeof ChargeUpdateInputSchema>

export const ChargeDeleteInputSchema = v.partial(
  v.object({
    charge: v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description('When set to `true`, the deletion will be cascaded to the children plans.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  }),
)

export type ChargeDeleteInput = v.InferOutput<typeof ChargeDeleteInputSchema>

export const ChargeFilterFullObjectSchema = v.pipe(
  v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the charge filter, created by Lago.'),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    charge_code: v.pipe(
      v.string(),
      v.description('Unique code identifying the charge this filter belongs to.'),
      v.metadata({ examples: ['api_requests_charge'] }),
    ),
    invoice_display_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
      ),
      v.metadata({ examples: ['AWS'] }),
    ),
    properties: v.pipe(
      ChargePropertiesSchema,
      v.description('List of all thresholds utilized for calculating the charge.'),
    ),
    values: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      ),
      v.metadata({ examples: [{ region: ['us-east-1'] }] }),
    ),
  }),
  v.description(
    'Charge filter values used to apply differentiated pricing based on additional event properties.',
  ),
)

export type ChargeFilterFullObject = v.InferOutput<typeof ChargeFilterFullObjectSchema>

export const ChargeFiltersPaginatedSchema = v.object({
  filters: v.array(ChargeFilterFullObjectSchema),
  meta: PaginationMetaSchema,
})

export type ChargeFiltersPaginated = v.InferOutput<typeof ChargeFiltersPaginatedSchema>

export const ChargeFilterCreateInputSchema = v.object({
  filter: v.object({
    cascade_updates: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    invoice_display_name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        v.metadata({ examples: ['AWS'] }),
      ),
    ),
    properties: v.optional(
      v.pipe(
        ChargePropertiesSchema,
        v.description('List of all thresholds utilized for calculating the charge.'),
      ),
    ),
    values: v.pipe(
      v.record(v.string(), v.array(v.string())),
      v.description(
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      ),
      v.metadata({ examples: [{ region: ['us-east-1'] }] }),
    ),
  }),
})

export type ChargeFilterCreateInput = v.InferOutput<typeof ChargeFilterCreateInputSchema>

export const ChargeFilterResponseSchema = v.object({ filter: ChargeFilterFullObjectSchema })

export type ChargeFilterResponse = v.InferOutput<typeof ChargeFilterResponseSchema>

export const ChargeFilterUpdateInputSchema = v.object({
  filter: v.partial(
    v.object({
      cascade_updates: v.pipe(
        v.boolean(),
        v.description(
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        ),
        v.metadata({ examples: [true] }),
      ),
      invoice_display_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        ),
        v.metadata({ examples: ['AWS'] }),
      ),
      properties: v.pipe(
        ChargePropertiesSchema,
        v.description('List of all thresholds utilized for calculating the charge.'),
      ),
      values: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description(
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        ),
        v.metadata({ examples: [{ region: ['us-east-1'] }] }),
      ),
    }),
  ),
})

export type ChargeFilterUpdateInput = v.InferOutput<typeof ChargeFilterUpdateInputSchema>

export const ChargeFilterDeleteInputSchema = v.partial(
  v.object({
    filter: v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description('When set to `true`, the deletion will be cascaded to the children plans.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  }),
)

export type ChargeFilterDeleteInput = v.InferOutput<typeof ChargeFilterDeleteInputSchema>

export const FixedChargesPaginatedSchema = v.object({
  fixed_charges: v.array(FixedChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export type FixedChargesPaginated = v.InferOutput<typeof FixedChargesPaginatedSchema>

export const FixedChargeOverridableInputSchema = v.pipe(
  v.partial(
    v.object({
      invoice_display_name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
        ),
        v.metadata({ examples: ['Setup Fee'] }),
      ),
      units: v.pipe(
        v.string(),
        v.description('The quantity of units for the fixed charge.'),
        v.metadata({ examples: ['1.0'] }),
      ),
      apply_units_immediately: v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
        ),
        v.metadata({ examples: [false] }),
      ),
      properties: v.pipe(
        ChargePropertiesSchema,
        v.description('List of all thresholds utilized for calculating the fixed charge.'),
      ),
      tax_codes: TaxCodesSchema,
    }),
  ),
  v.description('Properties of a fixed charge that can be overridden at the subscription level.'),
)

export type FixedChargeOverridableInput = v.InferOutput<typeof FixedChargeOverridableInputSchema>

export const FixedChargeModelEnumSchema = v.pipe(
  v.picklist(['standard', 'graduated', 'volume']),
  v.description(
    'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
  ),
)

export type FixedChargeModelEnum = v.InferOutput<typeof FixedChargeModelEnumSchema>

export const FixedChargeInputSchema = v.intersect([
  FixedChargeOverridableInputSchema,
  v.partial(
    v.object({
      add_on_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      add_on_code: v.pipe(
        v.string(),
        v.description(
          'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
        ),
        v.metadata({ examples: ['setup_fee'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Unique code identifying the fixed charge within the plan.'),
        v.metadata({ examples: ['setup_fee_charge'] }),
      ),
      charge_model: FixedChargeModelEnumSchema,
      pay_in_advance: v.pipe(
        v.boolean(),
        v.description(
          'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
        ),
        v.metadata({ examples: [true] }),
      ),
      prorated: v.pipe(
        v.boolean(),
        v.description(
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
])

export type FixedChargeInput = v.InferOutput<typeof FixedChargeInputSchema>

export const FixedChargeCreateInputSchema = v.object({
  fixed_charge: v.intersect([
    FixedChargeInputSchema,
    v.any(),
    v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description(
            'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ]),
})

export type FixedChargeCreateInput = v.InferOutput<typeof FixedChargeCreateInputSchema>

export const FixedChargeSchema = v.object({ fixed_charge: FixedChargeObjectSchema })

export type FixedCharge = v.InferOutput<typeof FixedChargeSchema>

export const FixedChargeUpdateInputSchema = v.object({
  fixed_charge: v.intersect([
    FixedChargeInputSchema,
    v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description(
            'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ]),
})

export type FixedChargeUpdateInput = v.InferOutput<typeof FixedChargeUpdateInputSchema>

export const FixedChargeDeleteInputSchema = v.partial(
  v.object({
    fixed_charge: v.partial(
      v.object({
        cascade_updates: v.pipe(
          v.boolean(),
          v.description('When set to `true`, the deletion will be cascaded to the children plans.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  }),
)

export type FixedChargeDeleteInput = v.InferOutput<typeof FixedChargeDeleteInputSchema>

export const QuoteBaseObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the quote, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  number: v.pipe(
    v.string(),
    v.description('The unique number assigned to the quote by Lago.'),
    v.metadata({ examples: ['QT-2026-0001'] }),
  ),
  order_type: QuoteOrderTypeEnumSchema,
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the customer the quote is addressed to, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_subscription_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the quote was created.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the quote was last updated.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
})

export type QuoteBaseObject = v.InferOutput<typeof QuoteBaseObjectSchema>

export const QuoteVersionStatusEnumSchema = v.pipe(
  v.picklist(['draft', 'approved', 'voided']),
  v.description(
    'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
  ),
  v.metadata({ examples: ['draft'] }),
)

export type QuoteVersionStatusEnum = v.InferOutput<typeof QuoteVersionStatusEnumSchema>

export const QuoteVersionVoidReasonEnumSchema = v.pipe(
  v.nullable(v.picklist(['manual', 'superseded', 'cascade_of_expired', 'cascade_of_voided'])),
  v.description(
    'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
  ),
  v.metadata({ examples: ['manual'] }),
)

export type QuoteVersionVoidReasonEnum = v.InferOutput<typeof QuoteVersionVoidReasonEnumSchema>

export const QuoteVersionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the quote version, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_quote_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the quote the version belongs to, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
    ),
    v.metadata({ examples: [1] }),
  ),
  status: QuoteVersionStatusEnumSchema,
  currency: v.pipe(CurrencyOrNullSchema, v.description('The currency the version is quoted in.')),
  billing_entity_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
    ),
    v.metadata({ examples: ['acme_corp'] }),
  ),
  void_reason: QuoteVersionVoidReasonEnumSchema,
  approved_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
    ),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  voided_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
    ),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the version was created.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the version was last updated.'),
    v.metadata({ examples: ['2026-04-29T08:59:51Z'] }),
  ),
})

export type QuoteVersionObject = v.InferOutput<typeof QuoteVersionObjectSchema>

export const QuoteObjectSchema = v.intersect([
  QuoteBaseObjectSchema,
  v.object({
    current_version: v.pipe(
      v.union([QuoteVersionObjectSchema, v.null()]),
      v.description(
        'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
      ),
    ),
  }),
])

export type QuoteObject = v.InferOutput<typeof QuoteObjectSchema>

export const QuotesPaginatedSchema = v.object({
  quotes: v.array(QuoteObjectSchema),
  meta: PaginationMetaSchema,
})

export type QuotesPaginated = v.InferOutput<typeof QuotesPaginatedSchema>

export const QuoteOwnerObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the user owning the quote, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  email: v.pipe(
    v.nullable(v.pipe(v.string(), v.email())),
    v.description('The email address of the user owning the quote.'),
    v.metadata({ examples: ['sales@getlago.com'] }),
  ),
})

export type QuoteOwnerObject = v.InferOutput<typeof QuoteOwnerObjectSchema>

export const QuoteObjectExtendedSchema = v.intersect([
  QuoteObjectSchema,
  v.object({
    owners: v.pipe(
      v.array(QuoteOwnerObjectSchema),
      v.description('The users of the organization responsible for the quote.'),
    ),
  }),
])

export type QuoteObjectExtended = v.InferOutput<typeof QuoteObjectExtendedSchema>

export const QuoteSchema = v.object({ quote: QuoteObjectExtendedSchema })

export type Quote = v.InferOutput<typeof QuoteSchema>

export const QuoteVersionsPaginatedSchema = v.object({
  quote_versions: v.array(QuoteVersionObjectSchema),
  meta: PaginationMetaSchema,
})

export type QuoteVersionsPaginated = v.InferOutput<typeof QuoteVersionsPaginatedSchema>

export const QuoteVersionObjectExtendedSchema = v.intersect([
  QuoteVersionObjectSchema,
  v.object({
    content: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
      ),
      v.metadata({ examples: ['<h1>Quote QT-2026-0001</h1><p>Prepared for Acme Corp.</p>'] }),
    ),
    billing_items: QuoteBillingItemsSchema,
  }),
])

export type QuoteVersionObjectExtended = v.InferOutput<typeof QuoteVersionObjectExtendedSchema>

export const QuoteVersionSchema = v.object({ quote_version: QuoteVersionObjectExtendedSchema })

export type QuoteVersion = v.InferOutput<typeof QuoteVersionSchema>

export const QuoteVersionApproveInputSchema = v.pipe(
  v.partial(
    v.object({
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
        ),
        v.metadata({ examples: ['2026-06-30T23:59:59Z'] }),
      ),
    }),
  ),
  v.description('Parameters available when approving a quote version.'),
)

export type QuoteVersionApproveInput = v.InferOutput<typeof QuoteVersionApproveInputSchema>

export const PlanOverridesObjectSchema = v.pipe(
  v.partial(
    v.object({
      amount_cents: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        ),
        v.metadata({ examples: [10000] }),
      ),
      amount_currency: v.pipe(
        CurrencySchema,
        v.description(
          "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
        ),
        v.metadata({ examples: ['USD'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description on the plan.'),
        v.metadata({ examples: ['Plan for early stage startups.'] }),
      ),
      invoice_display_name: v.pipe(
        v.string(),
        v.description(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        ),
        v.metadata({ examples: ['Startup plan'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the plan.'),
        v.metadata({ examples: ['Startup'] }),
      ),
      tax_codes: TaxCodesSchema,
      trial_period: v.pipe(
        v.number(),
        v.description(
          'The duration in days during which the base cost of the plan is offered for free.',
        ),
        v.metadata({ examples: [5] }),
      ),
      minimum_commitment: MinimumCommitmentInputSchema,
      charges: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier of the charge created by Lago.'),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
              billable_metric_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Unique identifier of the billable metric created by Lago.'),
                v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
              ),
              code: v.pipe(
                v.string(),
                v.description('Unique code identifying the charge within the plan.'),
                v.metadata({ examples: ['api_requests_charge'] }),
              ),
              charge_model: ChargeModelEnumSchema,
              invoice_display_name: v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup'] }),
              ),
              min_amount_cents: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                ),
                v.metadata({ examples: [0] }),
              ),
              properties: v.pipe(
                ChargeObjectPropertiesSchema,
                v.description('List of all thresholds utilized for calculating the charge.'),
              ),
              filters: v.pipe(
                v.array(ChargeFilterInputSchema),
                v.description(
                  'List of filters used to apply differentiated pricing based on additional event properties.',
                ),
              ),
              tax_codes: TaxCodesSchema,
              applied_pricing_unit: v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.string(),
                      v.description('The code of the pricing unit.'),
                      v.metadata({ examples: ['credits'] }),
                    ),
                    conversion_rate: v.pipe(
                      v.string(),
                      v.description(
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                      ),
                      v.metadata({ examples: ['0.5'] }),
                    ),
                  }),
                ),
                v.description(
                  'Updates the pricing unit conversion rate for this charge. Only applies if the charge has applied pricing unit.',
                ),
              ),
            }),
          ),
        ),
        v.description('Additional usage-based charges for this plan.'),
      ),
      fixed_charges: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Unique identifier of the fixed charge created by Lago.'),
              v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
            ),
            invoice_display_name: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                ),
                v.metadata({ examples: ['Setup fee'] }),
              ),
            ),
            units: v.pipe(
              v.optional(v.number(), 0),
              v.description(
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              ),
              v.metadata({ examples: [1] }),
            ),
            apply_units_immediately: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            properties: v.optional(
              v.pipe(
                FixedChargePropertiesSchema,
                v.description('List of all thresholds utilized for calculating the fixed charge.'),
              ),
            ),
            tax_codes: v.optional(
              v.pipe(TaxCodesSchema, v.description('List of taxes applied to the fixed charge.')),
            ),
          }),
        ),
        v.description(
          'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
        ),
      ),
      usage_thresholds: v.pipe(
        v.array(UsageThresholdInputSchema),
        v.description(
          '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Based plan overrides.'),
)

export type PlanOverridesObject = v.InferOutput<typeof PlanOverridesObjectSchema>

export const SubscriptionActivationRuleInputSchema = v.object({
  type: v.pipe(
    v.literal('payment'),
    v.description(
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
    ),
    v.metadata({ examples: ['payment'] }),
  ),
  timeout_hours: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
      ),
      v.metadata({ examples: [48] }),
    ),
  ),
})

export type SubscriptionActivationRuleInput = v.InferOutput<
  typeof SubscriptionActivationRuleInputSchema
>

export const SubscriptionCreateInputSchema = v.object({
  authorization: v.optional(
    v.pipe(
      v.object({
        amount_cents: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The amount of the authorization in cents.'),
          v.metadata({ examples: [1000] }),
        ),
        amount_currency: v.pipe(
          v.string(),
          v.description('The currency of the authorization.'),
          v.metadata({ examples: ['USD'] }),
        ),
      }),
      v.description(
        "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
      ),
    ),
  ),
  subscription: v.object({
    billing_entity_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
        ),
        v.metadata({ examples: ['default'] }),
      ),
    ),
    external_customer_id: v.pipe(
      v.string(),
      v.description('The customer external unique identifier (provided by your own application)'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    plan_code: v.pipe(
      v.string(),
      v.description(
        'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
      ),
      v.metadata({ examples: ['premium'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        ),
        v.metadata({ examples: ['Repository A'] }),
      ),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
      ),
      v.metadata({ examples: ['my_sub_1234567890'] }),
    ),
    billing_time: v.optional(
      v.pipe(
        v.picklist(['calendar', 'anniversary']),
        v.description(
          'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
        ),
        v.metadata({ examples: ['anniversary'] }),
      ),
    ),
    ending_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        ),
        v.metadata({ examples: ['2022-10-08T00:00:00Z'] }),
      ),
    ),
    subscription_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        ),
        v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
      ),
    ),
    plan_overrides: v.optional(
      v.pipe(
        PlanOverridesObjectSchema,
        v.description(
          'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
        ),
      ),
    ),
    invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
    payment_method: v.optional(
      v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing subscription payments.'),
      ),
    ),
    consolidate_invoice: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
      ),
      v.metadata({ examples: [true] }),
    ),
    purchase_order_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        ),
        v.metadata({ examples: ['PO-123'] }),
      ),
    ),
    payment_term: v.optional(
      v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
        ),
      ),
    ),
    progressive_billing_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
      ),
      v.metadata({ examples: [true] }),
    ),
    usage_thresholds: v.optional(
      v.pipe(
        v.array(UsageThresholdInputSchema),
        v.description(
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
        ),
      ),
    ),
    activation_rules: v.optional(
      v.pipe(
        v.array(SubscriptionActivationRuleInputSchema),
        v.description(
          "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
        ),
      ),
    ),
  }),
})

export type SubscriptionCreateInput = v.InferOutput<typeof SubscriptionCreateInputSchema>

export const SubscriptionEntitlementPrivilegeObjectSchema = v.intersect([
  FeaturePrivilegeObjectSchema,
  v.object({
    value: v.pipe(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Value for integer type privileges')),
        v.pipe(v.boolean(), v.description('Value for boolean type privileges')),
        v.pipe(v.string(), v.description('Value for string or select type privileges')),
      ]),
      v.description(
        "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
      ),
      v.metadata({ examples: [10] }),
    ),
    plan_value: v.pipe(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Value for integer type privileges')),
        v.pipe(v.boolean(), v.description('Value for boolean type privileges')),
        v.pipe(v.string(), v.description('Value for string or select type privileges')),
        v.pipe(v.null(), v.description('No plan value set')),
      ]),
      v.description(
        "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
      ),
      v.metadata({ examples: [10] }),
    ),
    override_value: v.pipe(
      v.union([
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Value for integer type privileges')),
        v.pipe(v.boolean(), v.description('Value for boolean type privileges')),
        v.pipe(v.string(), v.description('Value for string or select type privileges')),
        v.pipe(v.null(), v.description('No override value set')),
      ]),
      v.description(
        "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
      ),
      v.metadata({ examples: [10] }),
    ),
  }),
])

export type SubscriptionEntitlementPrivilegeObject = v.InferOutput<
  typeof SubscriptionEntitlementPrivilegeObjectSchema
>

export const SubscriptionEntitlementObjectSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the feature. Max 255 characters.'),
    v.metadata({ examples: ['seats'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Name of the feature. Max 255 characters.'),
    v.metadata({ examples: ['Number of seats'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Description of the feature. Max 600 characters.'),
    v.metadata({ examples: ['Number of users of the account'] }),
  ),
  privileges: v.pipe(
    v.array(SubscriptionEntitlementPrivilegeObjectSchema),
    v.description(
      'Privileges associated with this feature. Each privilege shows the plan value and any subscription override.',
    ),
    v.metadata({
      examples: [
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
  ),
  overrides: v.pipe(
    v.any(),
    v.description(
      'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
    ),
    v.metadata({ examples: [{ max: 15, provider: 'okta' }] }),
  ),
})

export type SubscriptionEntitlementObject = v.InferOutput<
  typeof SubscriptionEntitlementObjectSchema
>

export const SubscriptionObjectExtendedSchema = v.intersect([
  SubscriptionObjectSchema,
  v.partial(
    v.object({
      plan: PlanObjectSchema,
      applicable_usage_thresholds: v.pipe(
        v.array(ApplicableUsageThresholdSchema),
        v.description(
          'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
        ),
      ),
      entitlements: v.pipe(
        v.array(SubscriptionEntitlementObjectSchema),
        v.description(
          'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
        ),
      ),
    }),
  ),
])

export type SubscriptionObjectExtended = v.InferOutput<typeof SubscriptionObjectExtendedSchema>

export const SubscriptionExtendedSchema = v.object({
  subscription: SubscriptionObjectExtendedSchema,
  authorization: v.optional(
    v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The identifier of the Stripe payment intent.'),
          v.metadata({ examples: ['pi_1a901a901a901a901a901a90'] }),
        ),
        object: v.pipe(
          v.string(),
          v.description('The Stripe object type. Always `payment_intent`.'),
          v.metadata({ examples: ['payment_intent'] }),
        ),
        amount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The authorized amount, in cents.'),
          v.metadata({ examples: [5000] }),
        ),
        amount_capturable: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The amount that can still be captured from the authorization, in cents.'),
          v.metadata({ examples: [5000] }),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
          ),
          v.metadata({ examples: ['requires_capture'] }),
        ),
      }),
      v.description(
        'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
      ),
    ),
  ),
})

export type SubscriptionExtended = v.InferOutput<typeof SubscriptionExtendedSchema>

export const SubscriptionUpdateInputSchema = v.object({
  status: v.optional(
    v.pipe(
      v.picklist(['active', 'pending']),
      v.description(
        'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  ),
  subscription: v.object({
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        ),
        v.metadata({ examples: ['Repository B'] }),
      ),
    ),
    ending_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        ),
        v.metadata({ examples: ['2022-10-08T00:00:00Z'] }),
      ),
    ),
    subscription_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        ),
        v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
      ),
    ),
    plan_overrides: v.optional(
      v.pipe(
        PlanOverridesObjectSchema,
        v.description(
          'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
        ),
      ),
    ),
    invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
    payment_method: v.optional(
      v.pipe(
        PaymentMethodReferenceSchema,
        v.description('Optional payment method to use for processing subscription payments.'),
      ),
    ),
    consolidate_invoice: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    billing_entity_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
        ),
        v.metadata({ examples: ['default'] }),
      ),
    ),
    on_termination_credit_note: v.optional(
      v.pipe(
        v.picklist(['credit', 'refund', 'offset', 'skip']),
        v.description(
          'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
        ),
        v.metadata({ examples: ['credit'] }),
      ),
    ),
    on_termination_invoice: v.optional(
      v.pipe(
        v.picklist(['generate', 'skip']),
        v.description(
          'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
        ),
        v.metadata({ examples: ['generate'] }),
      ),
    ),
    purchase_order_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        ),
        v.metadata({ examples: ['PO-123'] }),
      ),
    ),
    payment_term: v.optional(
      v.pipe(
        v.union([PaymentTermObjectSchema, v.null()]),
        v.description(
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
        ),
      ),
    ),
    progressive_billing_disabled: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    usage_thresholds: v.optional(
      v.pipe(
        v.array(UsageThresholdInputSchema),
        v.description(
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
        ),
      ),
    ),
    activation_rules: v.optional(
      v.pipe(
        v.array(SubscriptionActivationRuleInputSchema),
        v.description(
          'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
        ),
      ),
    ),
  }),
})

export type SubscriptionUpdateInput = v.InferOutput<typeof SubscriptionUpdateInputSchema>

export const LifetimeUsageThresholdObjectSchema = v.object({
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The usage threshold amount in cents.'),
    v.metadata({ examples: [100] }),
  ),
  completion_ratio: v.pipe(
    v.number(),
    v.description('The completion ratio of the usage threshold.'),
    v.metadata({ examples: [0.5] }),
  ),
  reached_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
    ),
    v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
  ),
})

export type LifetimeUsageThresholdObject = v.InferOutput<typeof LifetimeUsageThresholdObjectSchema>

export const LifetimeUsageObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_subscription_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description(
      'The subscription external unique identifier (provided by your own application).',
    ),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  external_historical_usage_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The historical usage amount in cents for the subscription (provided by your own application).',
    ),
    v.metadata({ examples: [100] }),
  ),
  invoiced_usage_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total invoiced usage amount in cents for the subscription.'),
    v.metadata({ examples: [100] }),
  ),
  current_usage_amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The current usage amount in cents for the subscription on the current billing period.',
    ),
    v.metadata({ examples: [100] }),
  ),
  from_datetime: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    ),
    v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
  ),
  to_datetime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    ),
    v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
  ),
  usage_thresholds: v.optional(
    v.pipe(
      v.array(LifetimeUsageThresholdObjectSchema),
      v.description(
        'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
      ),
    ),
  ),
})

export type LifetimeUsageObject = v.InferOutput<typeof LifetimeUsageObjectSchema>

export const LifetimeUsageSchema = v.object({ lifetime_usage: LifetimeUsageObjectSchema })

export type LifetimeUsage = v.InferOutput<typeof LifetimeUsageSchema>

export const LifetimeUsageInputSchema = v.object({
  lifetime_usage: v.object({
    external_historical_usage_amount_cents: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The historical usage amount in cents for the subscription (provided by your own application).',
      ),
      v.metadata({ examples: [100] }),
    ),
  }),
})

export type LifetimeUsageInput = v.InferOutput<typeof LifetimeUsageInputSchema>

export const AlertObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the alert, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.string(),
    v.description(
      'The subscription external unique identifier (provided by your own application).',
    ),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  lago_wallet_id: v.pipe(
    v.null(),
    v.description(
      'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    ),
  ),
  wallet_code: v.pipe(
    v.null(),
    v.description(
      'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    ),
  ),
  billable_metric: v.pipe(
    v.union([BillableMetricObjectSchema, v.null()]),
    v.description(
      'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
    ),
  ),
  alert_type: v.pipe(
    v.picklist([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
    ]),
    v.description('The type of alert.'),
    v.metadata({ examples: ['billable_metric_current_usage_amount'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the alert.'),
    v.metadata({ examples: ['storage_threshold_alert'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the alert.'),
    v.metadata({ examples: ['Storage Usage Alert'] }),
  ),
  direction: v.pipe(
    v.picklist(['increasing', 'decreasing']),
    v.description(
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
    ),
    v.metadata({ examples: ['increasing'] }),
  ),
  previous_value: v.pipe(
    v.string(),
    v.description(
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['1000.0'] }),
  ),
  last_processed_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    ),
    v.metadata({ examples: ['2025-05-19T10:04:21Z'] }),
  ),
  thresholds: v.pipe(
    v.array(AlertThresholdObjectSchema),
    v.description('Array of thresholds associated with the alert.'),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the alert was created.'),
    v.metadata({ examples: ['2025-03-20T10:00:00Z'] }),
  ),
})

export type AlertObject = v.InferOutput<typeof AlertObjectSchema>

export const AlertsSchema = v.object({
  alerts: v.array(AlertObjectSchema),
  meta: v.optional(PaginationMetaSchema),
})

export type Alerts = v.InferOutput<typeof AlertsSchema>

export const AlertCreateInputSchema = v.object({
  alert: v.intersect([
    AlertBaseInputSchema,
    v.pipe(
      v.looseObject({
        alert_type: v.pipe(
          v.picklist([
            'current_usage_amount',
            'billable_metric_current_usage_amount',
            'billable_metric_current_usage_units',
            'lifetime_usage_amount',
            'billable_metric_lifetime_usage_units',
          ]),
          v.description('The type of alert.'),
          v.metadata({ examples: ['billable_metric_current_usage_amount'] }),
        ),
        code: v.pipe(
          v.string(),
          v.description('Unique code used to identify the alert.'),
          v.metadata({ examples: ['storage_threshold_alert'] }),
        ),
        billable_metric_code: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
            ),
            v.metadata({ examples: ['storage_usage'] }),
          ),
        ),
      }),
      v.check((input) => ['thresholds'].every((key) => key in input)),
    ),
  ]),
})

export type AlertCreateInput = v.InferOutput<typeof AlertCreateInputSchema>

export const AlertBatchCreateInputSchema = v.object({
  alerts: v.pipe(
    v.array(
      v.intersect([
        AlertBaseInputSchema,
        v.pipe(
          v.looseObject({
            alert_type: v.pipe(
              v.picklist([
                'current_usage_amount',
                'billable_metric_current_usage_amount',
                'billable_metric_current_usage_units',
                'lifetime_usage_amount',
                'billable_metric_lifetime_usage_units',
              ]),
              v.description('The type of alert.'),
              v.metadata({ examples: ['billable_metric_current_usage_amount'] }),
            ),
            code: v.pipe(
              v.string(),
              v.description('Unique code used to identify the alert.'),
              v.metadata({ examples: ['storage_threshold_alert'] }),
            ),
            billable_metric_code: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                ),
                v.metadata({ examples: ['storage_usage'] }),
              ),
            ),
          }),
          v.check((input) => ['thresholds'].every((key) => key in input)),
        ),
      ]),
    ),
    v.description(
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    ),
  ),
})

export type AlertBatchCreateInput = v.InferOutput<typeof AlertBatchCreateInputSchema>

export const AlertSchema = v.object({ alert: AlertObjectSchema })

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertUpdateInputSchema = v.object({
  alert: v.intersect([
    AlertBaseInputSchema,
    v.partial(
      v.object({
        billable_metric_code: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          ),
          v.metadata({ examples: ['storage_usage'] }),
        ),
      }),
    ),
  ]),
})

export type AlertUpdateInput = v.InferOutput<typeof AlertUpdateInputSchema>

export const SubscriptionEntitlementsSchema = v.object({
  entitlements: v.array(SubscriptionEntitlementObjectSchema),
})

export type SubscriptionEntitlements = v.InferOutput<typeof SubscriptionEntitlementsSchema>

export const SubscriptionChargeOverrideSchema = v.object({ charge: ChargeOverridableInputSchema })

export type SubscriptionChargeOverride = v.InferOutput<typeof SubscriptionChargeOverrideSchema>

export const SubscriptionFixedChargeOverrideSchema = v.object({
  fixed_charge: FixedChargeOverridableInputSchema,
})

export type SubscriptionFixedChargeOverride = v.InferOutput<
  typeof SubscriptionFixedChargeOverrideSchema
>

export const TaxesPaginatedSchema = v.object({
  taxes: v.array(TaxObjectSchema),
  meta: PaginationMetaSchema,
})

export type TaxesPaginated = v.InferOutput<typeof TaxesPaginatedSchema>

export const TaxBaseInputSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Name of the tax.'), v.metadata({ examples: ['TVA'] })),
    code: v.pipe(
      v.string(),
      v.description('Unique code used to identify the tax associated with the API request.'),
      v.metadata({ examples: ['french_standard_vat'] }),
    ),
    rate: v.pipe(
      v.union([v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)), v.number()]),
      v.description('The percentage rate of the tax. Accepts a number or a decimal string.'),
      v.metadata({ examples: ['20.0'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Internal description of the tax.'),
      v.metadata({ examples: ['French standard VAT'] }),
    ),
    applied_to_organization: v.pipe(
      v.boolean(),
      v.description(
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      ),
      v.metadata({ examples: [true], deprecated: true }),
    ),
  }),
)

export type TaxBaseInput = v.InferOutput<typeof TaxBaseInputSchema>

export const TaxCreateInputSchema = v.object({ tax: TaxBaseInputSchema })

export type TaxCreateInput = v.InferOutput<typeof TaxCreateInputSchema>

export const TaxSchema = v.object({ tax: TaxObjectSchema })

export type Tax = v.InferOutput<typeof TaxSchema>

export const TaxUpdateInputSchema = v.object({ tax: TaxBaseInputSchema })

export type TaxUpdateInput = v.InferOutput<typeof TaxUpdateInputSchema>

export const UsageAttributionTypeRoleEnumSchema = v.pipe(
  v.picklist(['hierarchical', 'flat']),
  v.description(
    'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
  ),
  v.metadata({ examples: ['hierarchical'] }),
)

export type UsageAttributionTypeRoleEnum = v.InferOutput<typeof UsageAttributionTypeRoleEnumSchema>

export const UsageAttributionTypeObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the usage attribution type, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description(
      'Unique code used to identify the usage attribution type within the organization.',
    ),
    v.metadata({ examples: ['team'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('Name of the usage attribution type.'),
    v.metadata({ examples: ['Team'] }),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Description of the usage attribution type.'),
    v.metadata({ examples: ['Team that consumed the usage.'] }),
  ),
  attribution_keys: v.pipe(
    v.array(v.string()),
    v.description(
      'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
    ),
    v.metadata({ examples: [['team', 'team_id']] }),
  ),
  role: UsageAttributionTypeRoleEnumSchema,
  lago_parent_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  parent_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Code of the parent usage attribution type. It is `null` when the type has no parent.',
    ),
    v.metadata({ examples: ['department'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Creation date of the usage attribution type, in UTC.'),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date of the last update of the usage attribution type, in UTC.'),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
})

export type UsageAttributionTypeObject = v.InferOutput<typeof UsageAttributionTypeObjectSchema>

export const UsageAttributionTypesPaginatedSchema = v.object({
  usage_attribution_types: v.array(UsageAttributionTypeObjectSchema),
  meta: PaginationMetaSchema,
})

export type UsageAttributionTypesPaginated = v.InferOutput<
  typeof UsageAttributionTypesPaginatedSchema
>

export const UsageAttributionTypeBaseInputSchema = v.partial(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
      ),
      v.metadata({ examples: ['team'] }),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Name of the usage attribution type.'),
      v.metadata({ examples: ['Team'] }),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Description of the usage attribution type.'),
      v.metadata({ examples: ['Team that consumed the usage.'] }),
    ),
    attribution_keys: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(255))), v.minLength(1), v.maxLength(4)),
      v.description(
        'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
      ),
      v.metadata({ examples: [['team', 'team_id']] }),
    ),
    role: v.pipe(
      UsageAttributionTypeRoleEnumSchema,
      v.description(
        'Role of the usage attribution type. A `flat` type cannot have a parent, and a type with children cannot become `flat`. Once usage is attributed to the type, the role cannot be changed.',
      ),
    ),
    parent_code: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
      ),
      v.metadata({ examples: ['department'] }),
    ),
  }),
)

export type UsageAttributionTypeBaseInput = v.InferOutput<
  typeof UsageAttributionTypeBaseInputSchema
>

export const UsageAttributionTypeCreateInputSchema = v.object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeCreateInput = v.InferOutput<
  typeof UsageAttributionTypeCreateInputSchema
>

export const UsageAttributionTypeSchema = v.object({
  usage_attribution_type: UsageAttributionTypeObjectSchema,
})

export type UsageAttributionType = v.InferOutput<typeof UsageAttributionTypeSchema>

export const UsageAttributionTypeUpdateInputSchema = v.object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeUpdateInput = v.InferOutput<
  typeof UsageAttributionTypeUpdateInputSchema
>

export const WalletCreateInputSchema = v.object({
  wallet: v.intersect([
    WalletBaseInputSchema,
    v.pipe(
      v.looseObject({
        external_customer_id: v.pipe(
          v.string(),
          v.description(
            'The customer external unique identifier (provided by your own application)',
          ),
          v.metadata({ examples: ['hooli_1234'] }),
        ),
      }),
      v.check((input) => ['rate_amount'].every((key) => key in input)),
    ),
  ]),
})

export type WalletCreateInput = v.InferOutput<typeof WalletCreateInputSchema>

export const WalletTransactionCreateInputSchema = v.object({
  wallet_transaction: v.object({
    wallet_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
        ),
        v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
      ),
    ),
    paid_credits: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
        v.description('The number of paid credits.'),
        v.metadata({ examples: ['20.0'] }),
      ),
    ),
    granted_credits: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
        v.description('The number of free granted credits.'),
        v.metadata({ examples: ['10.0'] }),
      ),
    ),
    voided_credits: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
        v.description('The number of voided credits.'),
        v.metadata({ examples: ['5.0'] }),
      ),
    ),
    voided_transaction_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description(
          'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    ),
    priority: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        v.description(
          'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        ),
        v.metadata({ examples: [50] }),
      ),
    ),
    invoice_requires_successful_payment: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    ignore_paid_top_up_limits: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    purchase_order_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
        ),
        v.metadata({ examples: ['PO-123'] }),
      ),
    ),
    invoice_custom_section: v.optional(InvoiceCustomSectionInputSchema),
    payment_method: v.optional(
      v.pipe(
        PaymentMethodReferenceSchema,
        v.description(
          'Optional payment method to use for processing the wallet transaction payment.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.description('The unique identifier for the attribute.')),
                value: v.pipe(v.string(), v.description('The value associated with the key.')),
              }),
            ),
          ),
        ),
        v.description(
          'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
        ),
        v.metadata({
          examples: [
            [
              { key: 'example key', value: 'example value' },
              { key: 'another key', value: 'another value' },
            ],
          ],
        }),
      ),
    ),
  }),
})

export type WalletTransactionCreateInput = v.InferOutput<typeof WalletTransactionCreateInputSchema>

export const WalletTransactionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_wallet_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  billing_entity_code: v.pipe(
    v.string(),
    v.description(
      "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
    ),
    v.metadata({ examples: ['default'] }),
  ),
  lago_invoice_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_credit_note_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_voided_invoice_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  status: v.pipe(
    v.picklist(['pending', 'settled', 'failed']),
    v.description(
      'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
    ),
    v.metadata({ examples: ['settled'] }),
  ),
  source: v.pipe(
    v.picklist(['manual', 'interval', 'threshold']),
    v.description(
      'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
    ),
    v.metadata({ examples: ['manual'] }),
  ),
  transaction_status: v.pipe(
    v.picklist(['purchased', 'granted', 'voided', 'invoiced']),
    v.description(
      'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
    ),
    v.metadata({ examples: ['purchased'] }),
  ),
  transaction_type: v.pipe(
    v.picklist(['inbound', 'outbound']),
    v.description(
      'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
    ),
    v.metadata({ examples: ['inbound'] }),
  ),
  amount: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The amount of credits based on the rate and the currency.'),
    v.metadata({ examples: ['10.0'] }),
  ),
  credit_amount: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The number of credits used in the wallet transaction.'),
    v.metadata({ examples: ['100.0'] }),
  ),
  invoice_requires_successful_payment: v.pipe(
    v.boolean(),
    v.description(
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    ),
    v.metadata({ examples: [false] }),
  ),
  metadata: v.pipe(
    v.array(
      v.partial(
        v.object({
          key: v.pipe(v.string(), v.description('The unique identifier for the attribute.')),
          value: v.pipe(v.string(), v.description('The value associated with the key.')),
        }),
      ),
    ),
    v.description(
      'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
    ),
    v.metadata({
      examples: [
        [
          { key: 'example key', value: 'example value' },
          { key: 'another key', value: 'another value' },
        ],
      ],
    }),
  ),
  remaining_amount_cents: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description(
      'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
    ),
    v.metadata({ examples: [5000] }),
  ),
  remaining_credit_amount: v.pipe(
    v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/))),
    v.description(
      'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
    ),
    v.metadata({ examples: ['5.0'] }),
  ),
  priority: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
    ),
    v.metadata({ examples: [50] }),
  ),
  settled_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  failed_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
    ),
    v.metadata({ examples: ["Tokens for models 'high-fidelity-boost'"] }),
  ),
  applied_invoice_custom_sections: v.optional(
    v.pipe(
      v.array(AppliedInvoiceCustomSectionObjectSchema),
      v.description(
        'The invoice custom sections applied to invoices generated by this wallet transaction.',
      ),
    ),
  ),
  payment_method: v.pipe(
    PaymentMethodReferenceSchema,
    v.description(
      'The payment method assigned to this wallet transaction for processing the payment.',
    ),
  ),
  purchase_order_number: v.pipe(
    v.nullable(v.string()),
    v.description(
      "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
    ),
    v.metadata({ examples: ['PO-123'] }),
  ),
})

export type WalletTransactionObject = v.InferOutput<typeof WalletTransactionObjectSchema>

export const WalletTransactionsSchema = v.object({
  wallet_transactions: v.array(WalletTransactionObjectSchema),
})

export type WalletTransactions = v.InferOutput<typeof WalletTransactionsSchema>

export const WalletTransactionSchema = v.object({
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransaction = v.InferOutput<typeof WalletTransactionSchema>

export const WalletTransactionPaymentUrlSchema = v.pipe(
  v.object({
    wallet_transaction_payment_details: v.object({
      lago_customer_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      lago_wallet_transaction_id: v.pipe(
        v.string(),
        v.description(
          "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
        ),
        v.metadata({ examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.description('The customer external unique identifier (provided by your own application)'),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      payment_provider: v.pipe(
        v.string(),
        v.description('The Payment Provider name linked to the Customer.'),
        v.metadata({ examples: ['stripe'] }),
      ),
      payment_url: v.pipe(
        v.string(),
        v.description('The generated Payment URL for the Wallet transaction.'),
        v.metadata({ examples: ['https://foo.bar'] }),
      ),
    }),
  }),
  v.description('The payment details generated for a wallet transaction.'),
)

export type WalletTransactionPaymentUrl = v.InferOutput<typeof WalletTransactionPaymentUrlSchema>

export const WalletTransactionConsumptionObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount consumed from the inbound wallet transaction, expressed in cents.'),
    v.metadata({ examples: [5000] }),
  ),
  credit_amount: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The amount consumed from the inbound wallet transaction, expressed in credits.'),
    v.metadata({ examples: ['5.0'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionConsumptionObject = v.InferOutput<
  typeof WalletTransactionConsumptionObjectSchema
>

export const WalletTransactionConsumptionsSchema = v.object({
  wallet_transaction_consumptions: v.array(WalletTransactionConsumptionObjectSchema),
})

export type WalletTransactionConsumptions = v.InferOutput<
  typeof WalletTransactionConsumptionsSchema
>

export const WalletTransactionConsumptionsPaginatedSchema = v.intersect([
  WalletTransactionConsumptionsSchema,
  v.object({ meta: PaginationMetaSchema }),
])

export type WalletTransactionConsumptionsPaginated = v.InferOutput<
  typeof WalletTransactionConsumptionsPaginatedSchema
>

export const WalletTransactionFundingObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the wallet transaction funding within the Lago application.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount funded from the inbound wallet transaction, expressed in cents.'),
    v.metadata({ examples: [5000] }),
  ),
  credit_amount: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]+.?[0-9]*$/)),
    v.description('The amount funded from the inbound wallet transaction, expressed in credits.'),
    v.metadata({ examples: ['5.0'] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionFundingObject = v.InferOutput<
  typeof WalletTransactionFundingObjectSchema
>

export const WalletTransactionFundingsSchema = v.object({
  wallet_transaction_fundings: v.array(WalletTransactionFundingObjectSchema),
})

export type WalletTransactionFundings = v.InferOutput<typeof WalletTransactionFundingsSchema>

export const WalletTransactionFundingsPaginatedSchema = v.intersect([
  WalletTransactionFundingsSchema,
  v.object({ meta: PaginationMetaSchema }),
])

export type WalletTransactionFundingsPaginated = v.InferOutput<
  typeof WalletTransactionFundingsPaginatedSchema
>

export const WalletTransactionsPaginatedSchema = v.intersect([
  WalletTransactionsSchema,
  v.object({ meta: PaginationMetaSchema }),
])

export type WalletTransactionsPaginated = v.InferOutput<typeof WalletTransactionsPaginatedSchema>

export const WebhookPublicKeyObjectSchema = v.object({
  public_key: v.pipe(
    v.string(),
    v.description(
      'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
    ),
    v.metadata({
      examples: [
        'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
      ],
    }),
  ),
})

export type WebhookPublicKeyObject = v.InferOutput<typeof WebhookPublicKeyObjectSchema>

export const WebhookPublicKeySchema = v.object({ webhook: WebhookPublicKeyObjectSchema })

export type WebhookPublicKey = v.InferOutput<typeof WebhookPublicKeySchema>

export const WebhookEndpointSigningKeyObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the signing key, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  secret_key: v.pipe(
    v.pipe(v.string(), v.regex(/^whsec_/)),
    v.description(
      'The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.',
    ),
    v.metadata({ examples: ['whsec_ZmFrZS1zZWNyZXQtZm9yLWRvY3VtZW50YXRpb24tb25seQ=='] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
})

export type WebhookEndpointSigningKeyObject = v.InferOutput<
  typeof WebhookEndpointSigningKeyObjectSchema
>

export const WebhookEndpointObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  webhook_url: v.pipe(
    v.string(),
    v.description('The URL of the webhook endpoint.'),
    v.metadata({ examples: ['https://foo.bar'] }),
  ),
  signature_algo: v.pipe(
    v.picklist(['jwt', 'hmac', 'standard_webhooks']),
    v.description('The algorithm used to sign the webhook payload.'),
    v.metadata({ examples: ['hmac'] }),
  ),
  name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the webhook endpoint.'),
    v.metadata({ examples: ['EC2-production'] }),
  ),
  event_types: v.pipe(
    v.nullable(v.array(v.string())),
    v.description(
      'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
    ),
    v.metadata({ examples: [['invoice.voided', 'customer.created']] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    v.metadata({ examples: ['2022-04-29T08:59:51Z'] }),
  ),
  signing_keys: v.optional(
    v.pipe(
      v.array(WebhookEndpointSigningKeyObjectSchema),
      v.description(
        'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
      ),
    ),
  ),
})

export type WebhookEndpointObject = v.InferOutput<typeof WebhookEndpointObjectSchema>

export const WebhookEndpointsPaginatedSchema = v.object({
  webhook_endpoints: v.array(WebhookEndpointObjectSchema),
  meta: PaginationMetaSchema,
})

export type WebhookEndpointsPaginated = v.InferOutput<typeof WebhookEndpointsPaginatedSchema>

export const WebhookEndpointCreateInputSchema = v.object({
  webhook_endpoint: v.object({
    webhook_url: v.pipe(
      v.string(),
      v.description(
        'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
      ),
      v.metadata({ examples: ['https://foo.bar'] }),
    ),
    signature_algo: v.pipe(
      v.optional(v.nullable(v.picklist(['jwt', 'hmac', 'standard_webhooks'])), 'jwt'),
      v.description(
        'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
      ),
      v.metadata({ examples: ['hmac'] }),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The name of the webhook endpoint.'),
        v.metadata({ examples: ['EC2-production'] }),
      ),
    ),
    event_types: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        ),
        v.metadata({ examples: [['invoice.voided', 'customer.created']] }),
      ),
    ),
  }),
})

export type WebhookEndpointCreateInput = v.InferOutput<typeof WebhookEndpointCreateInputSchema>

export const WebhookEndpointSchema = v.object({ webhook_endpoint: WebhookEndpointObjectSchema })

export type WebhookEndpoint = v.InferOutput<typeof WebhookEndpointSchema>

export const WebhookEndpointUpdateInputSchema = v.object({
  webhook_endpoint: v.partial(
    v.object({
      webhook_url: v.pipe(
        v.string(),
        v.description(
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        ),
        v.metadata({ examples: ['https://foo.bar'] }),
      ),
      signature_algo: v.pipe(
        v.picklist(['jwt', 'hmac', 'standard_webhooks']),
        v.description(
          "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
        ),
        v.metadata({ examples: ['hmac'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the webhook endpoint.'),
        v.metadata({ examples: ['EC2-production'] }),
      ),
      event_types: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        ),
        v.metadata({ examples: [['invoice.voided', 'customer.created']] }),
      ),
    }),
  ),
})

export type WebhookEndpointUpdateInput = v.InferOutput<typeof WebhookEndpointUpdateInputSchema>

export const AlertCrossedThresholdObjectSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Code identifying the threshold inside the alert. Null when the threshold has no code.',
      ),
      v.metadata({ examples: ['warn'] }),
    ),
    value: v.pipe(
      v.pipe(v.string(), v.regex(/^-?[0-9]+(\.[0-9]+)?$/)),
      v.description(
        'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
      ),
      v.metadata({ examples: ['99.0'] }),
    ),
    recurring: v.pipe(
      v.boolean(),
      v.description(
        'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.description('A threshold line of the alert, as it was recorded when the webhook was sent.'),
)

export type AlertCrossedThresholdObject = v.InferOutput<typeof AlertCrossedThresholdObjectSchema>

export const ResolvedAlertObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the resolution, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_alert_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the alert, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_subscription_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    ),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  lago_wallet_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    ),
    v.metadata({ examples: [null] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['cust_1234567890'] }),
  ),
  billable_metric_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    ),
    v.metadata({ examples: ['storage_usage'] }),
  ),
  alert_type: v.pipe(
    v.picklist([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ]),
    v.description('The type of the resolved alert.'),
    v.metadata({ examples: ['billable_metric_current_usage_amount'] }),
  ),
  alert_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the alert.'),
    v.metadata({ examples: ['storage_threshold_alert'] }),
  ),
  alert_name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the alert.'),
    v.metadata({ examples: ['Storage Usage Alert'] }),
  ),
  current_value: v.pipe(
    v.string(),
    v.description(
      'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['700.0'] }),
  ),
  previous_value: v.pipe(
    v.string(),
    v.description(
      'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['1200.0'] }),
  ),
  recovered_thresholds: v.pipe(
    v.array(AlertCrossedThresholdObjectSchema),
    v.description(
      'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
    ),
  ),
  in_alarm_thresholds: v.pipe(
    v.array(v.string()),
    v.description(
      'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
    ),
    v.metadata({ examples: [['warning']] }),
  ),
  fully_resolved: v.pipe(
    v.boolean(),
    v.description(
      'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
    ),
    v.metadata({ examples: [false] }),
  ),
  reason: v.pipe(
    v.picklist(['recovered', 'threshold_updated', 'threshold_removed']),
    v.description(
      'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
    ),
    v.metadata({ examples: ['recovered'] }),
  ),
  resolved_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when Lago resolved the alert.'),
    v.metadata({ examples: ['2025-05-19T10:04:21Z'] }),
  ),
})

export type ResolvedAlertObject = v.InferOutput<typeof ResolvedAlertObjectSchema>

export const TriggeredAlertObjectSchema = v.object({
  lago_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the triggered alert, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_organization_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the organization, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_alert_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier of the alert, created by Lago.'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_subscription_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_subscription_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    ),
    v.metadata({ examples: ['sub_1234567890'] }),
  ),
  lago_wallet_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['cust_1234567890'] }),
  ),
  billable_metric_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    ),
    v.metadata({ examples: ['storage_usage'] }),
  ),
  alert_type: v.pipe(
    v.picklist([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ]),
    v.description('The type of alert triggered.'),
    v.metadata({ examples: ['billable_metric_current_usage_amount'] }),
  ),
  alert_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the alert triggered.'),
    v.metadata({ examples: ['storage_threshold_alert'] }),
  ),
  alert_name: v.pipe(
    v.nullable(v.string()),
    v.description('The name of the alert triggered.'),
    v.metadata({ examples: ['Storage Usage Alert'] }),
  ),
  current_value: v.pipe(
    v.string(),
    v.description(
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['1200.0'] }),
  ),
  previous_value: v.pipe(
    v.string(),
    v.description(
      'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
    ),
    v.metadata({ examples: ['900.0'] }),
  ),
  triggered_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time in UTC (ISO 8601) when the system triggered the alert.'),
    v.metadata({ examples: ['2025-05-19T10:04:21Z'] }),
  ),
  crossed_thresholds: v.pipe(
    v.array(AlertCrossedThresholdObjectSchema),
    v.description(
      'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
    ),
  ),
})

export type TriggeredAlertObject = v.InferOutput<typeof TriggeredAlertObjectSchema>

export const CustomerIntegrationErrorObjectSchema = v.object({
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  accounting_provider: v.pipe(
    v.picklist(['anrok', 'hubspot', 'netsuite', 'xero']),
    v.description(
      'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
    ),
    v.metadata({ examples: ['netsuite'] }),
  ),
  accounting_provider_code: v.pipe(
    v.string(),
    v.description('Code of the accounting provider'),
    v.metadata({ examples: ['Netsuite Prod'] }),
  ),
  provider_error: v.union([v.string(), v.any()]),
})

export type CustomerIntegrationErrorObject = v.InferOutput<
  typeof CustomerIntegrationErrorObjectSchema
>

export const CustomerPaymentProviderErrorObjectSchema = v.object({
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  payment_provider: v.pipe(
    v.picklist(['adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash', 'stripe']),
    v.description('The type of payment provider the customer is attached to.'),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
    ),
    v.metadata({ examples: ['stripe-eu-1'] }),
  ),
  provider_error: v.pipe(
    v.union([v.string(), v.any()]),
    v.description(
      'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
    ),
  ),
})

export type CustomerPaymentProviderErrorObject = v.InferOutput<
  typeof CustomerPaymentProviderErrorObjectSchema
>

export const CustomerTaxProviderErrorObjectSchema = v.object({
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  tax_provider: v.pipe(
    v.picklist(['anrok', 'avalara']),
    v.description('The type of tax provider'),
    v.metadata({ examples: ['anrok'] }),
  ),
  tax_provider_code: v.pipe(
    v.string(),
    v.description('Code of the tax provider'),
    v.metadata({ examples: ['Anrok Prod'] }),
  ),
  provider_error: v.union([v.string(), v.any()]),
})

export type CustomerTaxProviderErrorObject = v.InferOutput<
  typeof CustomerTaxProviderErrorObjectSchema
>

export const CustomerViesCheckObjectSchema = v.intersect([
  CustomerBaseObjectSchema,
  v.partial(
    v.object({
      vies_check: v.pipe(
        v.partial(
          v.object({
            valid: v.pipe(
              v.boolean(),
              v.description(
                'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
              ),
              v.metadata({ examples: [true] }),
            ),
            valid_format: v.pipe(
              v.boolean(),
              v.description(
                'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
              ),
              v.metadata({ examples: [true] }),
            ),
            error: v.pipe(
              v.string(),
              v.description(
                'Message returned when the VIES service could not be reached. Sent only in that case.',
              ),
              v.metadata({
                examples: ['The VIES web service returned the error: rate limit exceeded'],
              }),
            ),
          }),
        ),
        v.description(
          'Result of the VIES lookup. When VIES answers with a match, the object also carries the details returned by VIES, such as the country code and the VAT number.',
        ),
      ),
    }),
  ),
])

export type CustomerViesCheckObject = v.InferOutput<typeof CustomerViesCheckObjectSchema>

export const CreditNotePaymentProviderRefundErrorSchema = v.object({
  lago_credit_note_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  provider_customer_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the customer within the payment provider'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  ),
  payment_provider: v.pipe(
    v.picklist(['adyen', 'cashfree', 'gocardless', 'stripe']),
    v.description('The type of payment provider code'),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code of the payment provider'),
      v.metadata({ examples: ['Stripe Prod'] }),
    ),
  ),
  provider_error: v.optional(v.union([v.string(), v.any()])),
})

export type CreditNotePaymentProviderRefundError = v.InferOutput<
  typeof CreditNotePaymentProviderRefundErrorSchema
>

export const OverdueBalancePerCurrencyObjectSchema = v.object({
  amount_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The amount of the overdue balance for this currency, expressed in cents.'),
    v.metadata({ examples: [120] }),
  ),
  currency: v.pipe(
    CurrencySchema,
    v.description('The currency of the overdue balance.'),
    v.metadata({ examples: ['EUR'] }),
  ),
})

export type OverdueBalancePerCurrencyObject = v.InferOutput<
  typeof OverdueBalancePerCurrencyObjectSchema
>

export const DunningCampaignFinishedObjectSchema = v.object({
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application).'),
    v.metadata({ examples: ['cus_0987654321'] }),
  ),
  dunning_campaign_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify the dunning campaign that finished.'),
    v.metadata({ examples: ['dun_code_1234'] }),
  ),
  overdue_balance_cents: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
    ),
    v.metadata({ examples: [120] }),
  ),
  overdue_balance_currency: v.pipe(
    CurrencySchema,
    v.description(
      'The currency of the customer, which is the currency of `overdue_balance_cents`.',
    ),
    v.metadata({ examples: ['EUR'] }),
  ),
  overdue_balances: v.pipe(
    v.array(OverdueBalancePerCurrencyObjectSchema),
    v.description('Overdue balance broken down per currency.'),
  ),
})

export type DunningCampaignFinishedObject = v.InferOutput<
  typeof DunningCampaignFinishedObjectSchema
>

export const EventErrorsObjectSchema = v.object({
  status: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP status code. It will always be 422'),
    v.metadata({ examples: [422] }),
  ),
  error: v.pipe(
    v.string(),
    v.description('HTTP error description. It will always be "Unprocessable entity"'),
    v.metadata({ examples: ['Unprocessable entity'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description(
      'The validation errors that were detected on the event, serialized as a JSON string.',
    ),
    v.metadata({ examples: ['{"target_wallet_code":["target_wallet_code_not_found"]}'] }),
  ),
  event: EventObjectSchema,
})

export type EventErrorsObject = v.InferOutput<typeof EventErrorsObjectSchema>

export const EventsErrorsObjectSchema = v.object({
  invalid_code: v.pipe(
    v.array(v.string()),
    v.description('List of event transaction_id with an invalid code'),
    v.metadata({ examples: [['transaction_1234567890']] }),
  ),
  missing_aggregation_property: v.pipe(
    v.array(v.string()),
    v.description('List of event transaction_id with a missing aggregation property'),
    v.metadata({ examples: [['transaction_1234567890']] }),
  ),
  invalid_filter_values: v.pipe(
    v.array(v.string()),
    v.description('List of event transaction_id with invalid filter values'),
    v.metadata({ examples: [['transaction_1234567890']] }),
  ),
  missing_group_key: v.pipe(
    v.nullable(v.array(v.string())),
    v.description(
      '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
    ),
    v.metadata({ examples: [null], deprecated: true }),
  ),
})

export type EventsErrorsObject = v.InferOutput<typeof EventsErrorsObjectSchema>

export const FeeTaxProviderErrorObjectSchema = v.object({
  tax_provider_code: v.pipe(
    v.string(),
    v.description('Code of the tax provider connection that returned the error.'),
    v.metadata({ examples: ['Anrok Prod'] }),
  ),
  lago_charge_id: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('Unique identifier assigned to the charge that the fee belongs to'),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  event_transaction_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
    ),
    v.metadata({ examples: ['transaction_1234567890'] }),
  ),
  provider_error: v.union([v.string(), v.any()]),
})

export type FeeTaxProviderErrorObject = v.InferOutput<typeof FeeTaxProviderErrorObjectSchema>

export const InvoicePaymentDisputeLostObjectSchema = v.object({
  invoice: v.pipe(
    InvoiceObjectSchema,
    v.description('The invoice whose payment dispute was lost.'),
  ),
  provider_error: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
      ),
      v.metadata({ examples: ['fraudulent'] }),
    ),
  ),
})

export type InvoicePaymentDisputeLostObject = v.InferOutput<
  typeof InvoicePaymentDisputeLostObjectSchema
>

export const InvoicePaymentFailureObjectSchema = v.object({
  lago_invoice_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  provider_customer_id: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
    ),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  payment_provider: v.pipe(
    v.nullable(v.picklist(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'])),
    v.description(
      'The payment provider of the customer. It is `null` when the customer has no payment provider.',
    ),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
    ),
    v.metadata({ examples: ['stripe-eu-1'] }),
  ),
  provider_error: v.pipe(
    v.union([
      v.null(),
      v.partial(
        v.looseObject({
          message: v.pipe(
            v.nullable(v.string()),
            v.description('The error message returned by the payment provider.'),
            v.metadata({ examples: ['Your card was declined.'] }),
          ),
          error_code: v.pipe(
            v.nullable(v.string()),
            v.description('The error code returned by the payment provider.'),
            v.metadata({ examples: ['card_declined'] }),
          ),
        }),
      ),
    ]),
    v.description(
      'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
    ),
  ),
  error_details: v.pipe(
    v.nullable(v.any()),
    v.description(
      'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
    ),
    v.metadata({ examples: [{ code: 'customer_must_have_payment_provider' }] }),
  ),
})

export type InvoicePaymentFailureObject = v.InferOutput<typeof InvoicePaymentFailureObjectSchema>

export const IntegrationProviderErrorObjectSchema = v.object({
  lago_integration_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  provider: v.pipe(
    v.string(),
    v.description('The type of integration provider'),
    v.metadata({ examples: ['netsuite'] }),
  ),
  provider_code: v.pipe(
    v.string(),
    v.description('Unique code used to identify an integration connection.'),
    v.metadata({ examples: ['netsuite-eu-1'] }),
  ),
  provider_error: v.union([v.string(), v.any()]),
})

export type IntegrationProviderErrorObject = v.InferOutput<
  typeof IntegrationProviderErrorObjectSchema
>

export const PaymentProviderErrorObjectSchema = v.object({
  lago_payment_provider_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  payment_provider_name: v.pipe(
    v.string(),
    v.description('The name of the payment provider connection.'),
    v.metadata({ examples: ['Stripe Prod'] }),
  ),
  payment_provider_code: v.pipe(
    v.string(),
    v.description('Code of the payment provider connection.'),
    v.metadata({ examples: ['stripe'] }),
  ),
  source: v.pipe(
    v.literal('stripe'),
    v.description('The payment provider that raised the error.'),
    v.metadata({ examples: ['stripe'] }),
  ),
  action: v.pipe(
    v.literal('payment_provider.register_webhook'),
    v.description('The action that was being performed when the error occurred.'),
    v.metadata({ examples: ['payment_provider.register_webhook'] }),
  ),
  provider_error: v.pipe(
    v.union([v.string(), v.any()]),
    v.description(
      'The error returned by the payment provider. It carries a `message` and a `code` key.',
    ),
  ),
})

export type PaymentProviderErrorObject = v.InferOutput<typeof PaymentProviderErrorObjectSchema>

export const PaymentRequestPaymentFailureObjectSchema = v.object({
  lago_payment_request_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_invoice_ids: v.pipe(
    v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description(
      'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
    ),
    v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  provider_customer_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the customer within the payment provider'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  ),
  payment_provider: v.pipe(
    v.picklist(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe']),
    v.description('The type of payment provider'),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code of the payment provider'),
      v.metadata({ examples: ['Stripe Prod'] }),
    ),
  ),
  provider_error: v.optional(v.union([v.string(), v.any()])),
})

export type PaymentRequestPaymentFailureObject = v.InferOutput<
  typeof PaymentRequestPaymentFailureObjectSchema
>

export const QuoteWithVersionObjectSchema = v.intersect([
  QuoteBaseObjectSchema,
  v.object({
    version: v.pipe(
      QuoteVersionObjectSchema,
      v.description(
        'The version of the quote the event happened to. It is not necessarily the current version of the quote, as a `quote.voided` event triggered by a clone names the version that was voided while the quote already carries its replacement. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
      ),
    ),
  }),
])

export type QuoteWithVersionObject = v.InferOutput<typeof QuoteWithVersionObjectSchema>

export const SubscriptionWithCustomerObjectSchema = v.intersect([
  SubscriptionObjectSchema,
  v.object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    entitlements: v.optional(
      v.pipe(
        v.array(SubscriptionEntitlementObjectSchema),
        v.description(
          'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
        ),
      ),
    ),
  }),
])

export type SubscriptionWithCustomerObject = v.InferOutput<
  typeof SubscriptionWithCustomerObjectSchema
>

export const SubscriptionWithThresholdObjectSchema = v.intersect([
  SubscriptionObjectSchema,
  v.object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    usage_threshold: UsageThresholdObjectSchema,
    applicable_usage_thresholds: v.pipe(
      v.array(ApplicableUsageThresholdSchema),
      v.description('List of usage thresholds applicable to this subscription.'),
    ),
  }),
])

export type SubscriptionWithThresholdObject = v.InferOutput<
  typeof SubscriptionWithThresholdObjectSchema
>

export const WalletTransactionObjectExtendedSchema = v.intersect([
  WalletTransactionObjectSchema,
  v.object({ wallet: WalletObjectSchema }),
])

export type WalletTransactionObjectExtended = v.InferOutput<
  typeof WalletTransactionObjectExtendedSchema
>

export const WalletTransactionPaymentFailureObjectSchema = v.object({
  lago_wallet_transaction_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  lago_customer_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
    ),
    v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
  external_customer_id: v.pipe(
    v.string(),
    v.description('The customer external unique identifier (provided by your own application)'),
    v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  ),
  provider_customer_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Unique identifier of the customer within the payment provider'),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  ),
  payment_provider: v.pipe(
    v.picklist(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe']),
    v.description('The type of payment provider'),
    v.metadata({ examples: ['stripe'] }),
  ),
  payment_provider_code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code of the payment provider'),
      v.metadata({ examples: ['Stripe Prod'] }),
    ),
  ),
  provider_error: v.optional(v.union([v.string(), v.any()])),
})

export type WalletTransactionPaymentFailureObject = v.InferOutput<
  typeof WalletTransactionPaymentFailureObjectSchema
>

export const SubscriptionSchema = v.object({ subscription: SubscriptionObjectSchema })

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionEntitlementSchema = v.object({
  entitlement: SubscriptionEntitlementObjectSchema,
})

export type SubscriptionEntitlement = v.InferOutput<typeof SubscriptionEntitlementSchema>

export const PageParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [1] }),
)
export const PerPageParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [20] }),
)
export const ExternalCustomerIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
)
export const ExternalSubscriptionIdParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
)
export const BillingEntityCodeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['acme_corp'] }),
)
export const MonthsParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
  v.metadata({ examples: [12] }),
)
export const PurchaseOrderNumberParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['PO-123'] }),
)
export const ExternalCustomerIdPathParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
)
export const CurrencyParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['EUR'] }))
export const PaymentStatusParamsSchema = v.pipe(
  v.picklist(['pending', 'failed', 'succeeded']),
  v.metadata({ examples: ['pending'] }),
)
export const WalletCodeParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] }))
export const LagoInvoiceIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const LagoOrderFormIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const LagoOrderIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const PlanCodeParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['startup'] }))
export const ChargeCodeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['api_requests_charge'] }),
)
export const ChargeFilterIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const FixedChargeCodeParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['setup_fee_charge'] }),
)
export const LagoQuoteIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const LagoQuoteVersionIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const SubscriptionStatusParamsSchema = v.pipe(
  v.optional(v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']), 'active'),
  v.metadata({ examples: ['active'] }),
)
export const SubscriptionExternalIdPathParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['sub_1234567890'] }),
)
export const WebhookSignatureParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
)
export const WebhookSignatureAlgorithmParamsSchema = v.pipe(
  v.picklist(['jwt', 'hmac']),
  v.metadata({ examples: ['hmac'] }),
)
export const WebhookUniqueKeyParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const StandardWebhooksIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
)
export const StandardWebhooksTimestampParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  v.metadata({ examples: ['1651222791'] }),
)
export const StandardWebhooksSignatureParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^v1,/)),
  v.metadata({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const UnauthorizedResponse = {
  description: 'Unauthorized error',
  content: { 'application/json': { schema: ApiErrorUnauthorizedSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ApiErrorForbiddenSchema } },
}
export const BadRequestResponse = {
  description: 'Bad Request error',
  content: { 'application/json': { schema: ApiErrorBadRequestSchema } },
}
export const UnprocessableEntityResponse = {
  description: 'Unprocessable entity error',
  content: { 'application/json': { schema: ApiErrorUnprocessableEntitySchema } },
}
export const NotFoundResponse = {
  description: 'Not Found error',
  content: { 'application/json': { schema: ApiErrorNotFoundSchema } },
}
export const NotAllowedResponse = {
  description: 'Not Allowed error',
  content: { 'application/json': { schema: ApiErrorNotAllowedSchema } },
}

export const getBillingEntitiesHandler = defineHandler({
  response: v.object({ billing_entities: v.array(BillingEntityObjectSchema) }),
})

export const postBillingEntitiesHandler = defineHandler({
  json: BillingEntityCreateInputSchema,
  response: v.object({ billing_entity: BillingEntityObjectSchema }),
})

export const getBillingEntitiesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })) }),
  response: v.object({ billing_entity: BillingEntityObjectExtendedSchema }),
})

export const putBillingEntitiesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })) }),
  json: BillingEntityUpdateInputSchema,
  response: v.object({ billing_entity: BillingEntityObjectExtendedSchema }),
})

export const getActivityLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      from_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      to_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      'activity_types[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billable_metric.created', 'billable_metric.updated']] }),
      ),
      'activity_sources[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['api', 'front', 'system'])),
        ),
        v.metadata({ examples: [['api', 'front']] }),
      ),
      'user_emails[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['dinesh@piedpiper.example']] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_subscription_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      'resource_ids[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({
          examples: [
            ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
          ],
        }),
      ),
      'resource_types[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['BillableMetric', 'Invoice']] }),
      ),
    }),
  ),
  response: ActivityLogsPaginatedSchema,
})

export const getActivityLogsActivityIdHandler = defineHandler({
  param: v.object({
    activity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
    ),
  }),
  response: ActivityLogSchema,
})

export const getAddOnsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: AddOnsPaginatedSchema,
})

export const postAddOnsHandler = defineHandler({
  json: AddOnCreateInputSchema,
  response: AddOnSchema,
})

export const getAddOnsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
  response: AddOnSchema,
})

export const putAddOnsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
  json: AddOnUpdateInputSchema,
  response: AddOnSchema,
})

export const deleteAddOnsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee'] })) }),
  response: AddOnSchema,
})

export const getApiLogsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      from_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      to_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      'http_methods[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['post', 'put', 'patch', 'delete'])),
        ),
        v.metadata({ examples: [['post', 'put']] }),
      ),
      'http_statuses[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.picklist(['succeeded', 'failed']),
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(100),
                v.maxValue(599),
              ),
            ]),
          ),
        ),
        v.metadata({ examples: [['failed', 'succeeded', 404]] }),
      ),
      api_version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
      'request_paths[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] }),
      ),
      'clients[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['Lago Ruby v1.26.0']] }),
      ),
    }),
  ),
  response: ApiLogsPaginatedSchema,
})

export const getApiLogsRequestIdHandler = defineHandler({
  param: v.object({
    request_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
    ),
  }),
  response: ApiLogSchema,
})

export const getAnalyticsGrossRevenueHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      months: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  response: GrossRevenuesSchema,
})

export const getAnalyticsInvoiceCollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      months: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  response: InvoiceCollectionsSchema,
})

export const getAnalyticsInvoicedUsageHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      months: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  response: InvoicedUsagesSchema,
})

export const getAnalyticsMrrHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      months: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  response: MrrsSchema,
})

export const getAnalyticsOverdueBalanceHandler = defineHandler({
  query: v.partial(
    v.object({
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      billing_entity_code: v.pipe(v.string(), v.metadata({ examples: ['acme_corp'] })),
      months: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [12] }),
      ),
    }),
  ),
  response: OverdueBalancesSchema,
})

export const getAnalyticsUsageHandler = defineHandler({
  query: v.object({
    time_granularity: v.pipe(
      v.optional(v.picklist(['daily', 'weekly', 'monthly']), 'daily'),
      v.metadata({ examples: ['monthly'] }),
    ),
    currency: v.optional(
      v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
    ),
    from_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-11-01'] }),
      ),
    ),
    to_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2023-11-30'] }),
      ),
    ),
    customer_type: v.optional(
      v.pipe(v.picklist(['individual', 'company']), v.metadata({ examples: ['individual'] })),
    ),
    external_customer_id: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['ext-customer-123'] })),
    ),
    customer_country: v.optional(
      v.intersect([CountrySchema, v.pipe(v.any(), v.metadata({ examples: ['US'] }))]),
    ),
    external_subscription_id: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['ext-subscription-123'] })),
    ),
    is_billable_metric_recurring: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    plan_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['plan-code-123'] }))),
    billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['code1'] }))),
  }),
  response: UsagesSchema,
})

export const getAppliedCouponsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      status: v.pipe(v.picklist(['active', 'terminated']), v.metadata({ examples: ['active'] })),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      'coupon_code[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
      ),
    }),
  ),
  response: AppliedCouponsPaginatedSchema,
})

export const postAppliedCouponsHandler = defineHandler({
  json: AppliedCouponInputSchema,
  response: AppliedCouponSchema,
})

export const getBillableMetricsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: BillableMetricsPaginatedSchema,
})

export const postBillableMetricsHandler = defineHandler({
  json: BillableMetricCreateInputSchema,
  response: BillableMetricSchema,
})

export const postBillableMetricsEvaluateExpressionHandler = defineHandler({
  json: BillableMetricEvaluateExpressionInputSchema,
  response: BillableMetricEvaluateExpressionResultSchema,
})

export const getBillableMetricsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
  response: BillableMetricSchema,
})

export const putBillableMetricsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
  json: BillableMetricUpdateInputSchema,
  response: BillableMetricSchema,
})

export const deleteBillableMetricsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
  response: BillableMetricSchema,
})

export const getFeaturesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
    }),
  ),
  response: FeaturesPaginatedSchema,
})

export const postFeaturesHandler = defineHandler({
  json: FeatureCreateInputSchema,
  response: FeatureSchema,
})

export const getFeaturesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
  response: FeatureSchema,
})

export const putFeaturesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
  json: FeatureUpdateInputSchema,
  response: FeatureSchema,
})

export const deleteFeaturesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })) }),
  response: FeatureSchema,
})

export const deleteFeaturesCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
    privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
  }),
  response: FeatureSchema,
})

export const getCouponsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: CouponsPaginatedSchema,
})

export const postCouponsHandler = defineHandler({
  json: CouponCreateInputSchema,
  response: CouponSchema,
})

export const getCouponsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
  response: CouponSchema,
})

export const putCouponsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
  json: CouponUpdateInputSchema,
  response: CouponSchema,
})

export const deleteCouponsCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }),
  response: CouponSchema,
})

export const getCreditNotesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      issuing_date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-07-08'] }),
      ),
      issuing_date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      reason: v.picklist([
        'product_unsatisfactory',
        'order_change',
        'order_cancellation',
        'fraudulent_charge',
        'duplicated_charge',
        'other',
      ]),
      credit_status: v.picklist(['available', 'consumed', 'voided']),
      refund_status: v.picklist(['pending', 'succeeded', 'failed']),
      invoice_number: v.pipe(v.string(), v.metadata({ examples: ['INV-001-002'] })),
      purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
      amount_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [9000] }),
      ),
      amount_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [100000] }),
      ),
      'types[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['credit', 'refund', 'offset'])),
        ),
        v.metadata({ examples: [['credit', 'refund']] }),
      ),
      self_billed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: CreditNotesPaginatedSchema,
})

export const postCreditNotesHandler = defineHandler({
  json: CreditNoteCreateInputSchema,
  response: CreditNoteExtendedSchema,
})

export const getCreditNotesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: CreditNoteExtendedSchema,
})

export const putCreditNotesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: CreditNoteUpdateInputSchema,
  response: CreditNoteExtendedSchema,
})

export const postCreditNotesLagoIdDownloadHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: CreditNoteSchema,
})

export const postCreditNotesLagoIdDownloadXmlHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: CreditNoteSchema,
})

export const postCreditNotesEstimateHandler = defineHandler({
  json: CreditNoteEstimateInputSchema,
  response: CreditNoteEstimatedSchema,
})

export const putCreditNotesLagoIdVoidHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: CreditNoteExtendedSchema,
})

export const postCreditNotesLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }),
    ),
  }),
  json: CreditNoteMetadataRequestSchema,
  response: CreditNoteMetadataResponseSchema,
})

export const deleteCreditNotesLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: CreditNoteMetadataResponseSchema,
})

export const patchCreditNotesLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: CreditNoteMetadataRequestSchema,
  response: CreditNoteMetadataResponseSchema,
})

export const deleteCreditNotesLagoIdMetadataKeyHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
  }),
  response: CreditNoteMetadataResponseSchema,
})

export const getCustomersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      'account_type[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['customer', 'partner'])),
        ),
        v.metadata({ examples: [['customer', 'partner']] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['John Doe'] })),
      'countries[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CountrySchema),
        ),
        v.metadata({ examples: [['US', 'FR']] }),
      ),
      'states[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['CA', 'Paris']] }),
      ),
      'zipcodes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['10115', '75001']] }),
      ),
      'currencies[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(CurrencySchema),
        ),
        v.metadata({ examples: [['USD', 'EUR']] }),
      ),
      has_tax_identification_number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['value'] })),
      customer_type: v.pipe(
        v.picklist(['company', 'individual']),
        v.metadata({ examples: ['company'] }),
      ),
      has_customer_type: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: CustomersPaginatedSchema,
})

export const postCustomersHandler = defineHandler({
  json: CustomerCreateInputSchema,
  response: CustomerSchema,
})

export const getCustomersExternalCustomerIdHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: CustomerSchema,
})

export const deleteCustomersExternalCustomerIdHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: CustomerSchema,
})

export const getCustomersExternalCustomerIdAppliedCouponsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      status: v.pipe(v.picklist(['active', 'terminated']), v.metadata({ examples: ['active'] })),
      'coupon_code[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
      ),
    }),
  ),
  response: AppliedCouponsPaginatedSchema,
})

export const deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    applied_coupon_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: AppliedCouponSchema,
})

export const getCustomersExternalCustomerIdCreditNotesHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      issuing_date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-07-08'] }),
      ),
      issuing_date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      reason: v.picklist([
        'product_unsatisfactory',
        'order_change',
        'order_cancellation',
        'fraudulent_charge',
        'duplicated_charge',
        'other',
      ]),
      credit_status: v.picklist(['available', 'consumed', 'voided']),
      refund_status: v.picklist(['pending', 'succeeded', 'failed']),
      invoice_number: v.pipe(v.string(), v.metadata({ examples: ['INV-001-002'] })),
      purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
      amount_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [9000] }),
      ),
      amount_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [100000] }),
      ),
      'types[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['credit', 'refund', 'offset'])),
        ),
        v.metadata({ examples: [['credit', 'refund']] }),
      ),
      self_billed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: CreditNotesPaginatedSchema,
})

export const getCustomersExternalCustomerIdInvoicesHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      amount_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [9000] }),
      ),
      amount_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [100000] }),
      ),
      issuing_date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-07-08'] }),
      ),
      issuing_date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      status: v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided']),
      'statuses[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided'])),
      ),
      payment_status: v.picklist(['pending', 'failed', 'succeeded']),
      'payment_statuses[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['pending', 'failed', 'succeeded'])),
      ),
      payment_overdue: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      payment_dispute_lost: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      invoice_type: v.picklist([
        'subscription',
        'add_on',
        'credit',
        'one_off',
        'advance_charges',
        'progressive_billing',
      ]),
      self_billed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      partially_paid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'settlements[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['payment', 'credit_note'])),
        ),
        v.metadata({ examples: [['payment', 'credit_note']] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['acme_corp', 'foo_bar']] }),
      ),
      'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['someValue'] })),
      purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
    }),
  ),
  response: InvoicesPaginatedSchema,
})

export const getCustomersExternalCustomerIdPaymentsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      invoice_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  ),
  response: PaymentsPaginatedSchema,
})

export const getCustomersExternalCustomerIdPaymentRequestsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      payment_status: v.pipe(
        v.picklist(['pending', 'failed', 'succeeded']),
        v.metadata({ examples: ['pending'] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: PaymentRequestsPaginatedSchema,
})

export const getCustomersExternalCustomerIdPortalUrlHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: v.object({
    customer: v.object({
      portal_url: v.pipe(
        v.string(),
        v.description('An embeddable link for displaying a customer portal'),
        v.metadata({ examples: ['https://app.lago.com/customer-portal/1234567890'] }),
      ),
    }),
  }),
})

export const getCustomersExternalCustomerIdSubscriptionsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      external_id: v.pipe(v.string(), v.metadata({ examples: ['subscription_premium'] })),
      plan_code: v.pipe(v.string(), v.metadata({ examples: ['premium'] })),
      overridden: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'status[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
        ),
        v.metadata({ examples: [['active', 'pending']] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: SubscriptionsPaginatedSchema,
})

export const getCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: WalletsPaginatedSchema,
})

export const postCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  json: CustomerWalletCreateInputSchema,
  response: WalletSchema,
})

export const getCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  response: WalletSchema,
})

export const putCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  json: WalletUpdateInputSchema,
  response: WalletSchema,
})

export const deleteCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  response: WalletSchema,
})

export const postCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  response: WalletMetadataResponseSchema,
})

export const patchCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
    key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
  }),
  response: WalletMetadataResponseSchema,
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: WalletAlertsSchema,
})

export const postCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
  json: v.union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
  response: v.union([WalletAlertSchema, WalletAlertsSchema]),
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
  }),
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
  }),
  response: WalletAlertSchema,
})

export const putCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
  }),
  json: WalletAlertUpdateInputSchema,
  response: WalletAlertSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    wallet_code: v.pipe(v.string(), v.metadata({ examples: ['wallet-code'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['balance_threshold_alert'] })),
  }),
  response: WalletAlertSchema,
})

export const getCustomersExternalCustomerIdCurrentUsageHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    apply_taxes: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
    charge_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    ),
    charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
    billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
    group: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
    ),
    filter_by_charge_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    ),
    filter_by_charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
    filter_by_group: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
    ),
    full_usage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [true] }),
    ),
    filter_by_presentation: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
    ),
  }),
  response: CustomerUsageSchema,
})

export const getCustomersExternalCustomerIdProjectedUsageHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    apply_taxes: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
    charge_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    ),
    charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
    billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['storage'] }))),
    group: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.metadata({ examples: [{ cloud: 'aws' }] })),
    ),
    filter_by_presentation: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['["engineering", "operations"]'] })),
    ),
  }),
  response: CustomerProjectedUsageSchema,
})

export const getCustomersExternalCustomerIdPastUsageHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    billable_metric_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['cpu'] }))),
    periods_count: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [5] }),
      ),
    ),
  }),
  response: CustomerPastUsageSchema,
})

export const getCustomersExternalCustomerIdAttributedUsageHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    external_subscription_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    group_by: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
    filters: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
        ),
        v.metadata({ examples: [{ department: 'rnd' }] }),
      ),
    ),
    from_datetime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-04-01T00:00:00Z'] }),
      ),
    ),
    to_datetime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-04-30T23:59:59Z'] }),
      ),
    ),
    'charge_codes[]': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['tokens']] }),
      ),
    ),
    split_charge_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tokens'] }))),
    split_filters_offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 20000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(20000),
        ),
        '0',
      ),
      v.metadata({ examples: [10], default: 0 }),
    ),
    search_term: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.metadata({ examples: ['eng'] })),
    ),
    basis: v.pipe(
      v.optional(v.picklist(['units', 'amount']), 'units'),
      v.metadata({ examples: ['amount'] }),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ examples: [20], default: 50 }),
    ),
  }),
  response: AttributedUsageSchema,
})

export const postCustomersExternalCustomerIdCheckoutUrlHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: v.object({ customer: CustomerCheckoutUrlSchema }),
})

export const getCustomersExternalCustomerIdPaymentMethodsHandler = defineHandler({
  param: v.object({
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: PaymentMethodsPaginatedSchema,
})

export const putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: PaymentMethodSchema,
})

export const deleteCustomersExternalCustomerIdPaymentMethodsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    external_customer_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: PaymentMethodSchema,
})

export const getEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_subscription_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      code: v.pipe(v.string(), v.metadata({ examples: ['event-123'] })),
      timestamp_from_started_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      timestamp_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
      ),
      timestamp_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-08T00:00:00Z'] }),
      ),
    }),
  ),
  response: EventsPaginatedSchema,
})

export const postEventsHandler = defineHandler({
  json: EventInputSchema,
  response: EventCreatedSchema,
})

export const postEventsBatchHandler = defineHandler({
  json: EventBatchInputSchema,
  response: EventsCreatedSchema,
})

export const postEventsEstimateFeesHandler = defineHandler({
  json: EventEstimateFeesInputSchema,
  response: FeesSchema,
})

export const postEventsEstimateInstantFeesHandler = defineHandler({
  json: EventEstimateInstantFeesInputSchema,
  response: FeesEstimateSchema,
})

export const postEventsBatchEstimateInstantFeesHandler = defineHandler({
  json: EventBatchEstimateInstantFeesInputSchema,
  response: FeesEstimateSchema,
})

export const getEventsTransactionIdHandler = defineHandler({
  param: v.object({
    transaction_id: v.pipe(v.string(), v.metadata({ examples: ['transaction_1234567890'] })),
  }),
  response: EventSchema,
})

export const getFeesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_subscription_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      event_transaction_id: v.pipe(v.string(), v.metadata({ examples: ['et_12345678'] })),
      currency: v.intersect([CurrencySchema, v.pipe(v.any(), v.metadata({ examples: ['USD'] }))]),
      fee_type: v.pipe(
        v.picklist(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment']),
        v.metadata({ examples: ['charge'] }),
      ),
      billable_metric_code: v.pipe(v.string(), v.metadata({ examples: ['bm_code'] })),
      payment_status: v.pipe(
        v.picklist(['pending', 'succeeded', 'failed', 'refunded']),
        v.metadata({ examples: ['succeeded'] }),
      ),
      created_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      created_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      succeeded_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      succeeded_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      failed_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      failed_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      refunded_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
      refunded_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-03-28T12:21:51Z'] }),
      ),
    }),
  ),
  response: FeesPaginatedSchema,
})

export const getFeesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: FeeSchema,
})

export const putFeesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: FeeUpdateInputSchema,
  response: FeeSchema,
})

export const deleteFeesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: FeeSchema,
})

export const getInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      amount_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [9000] }),
      ),
      amount_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [100000] }),
      ),
      issuing_date_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-07-08'] }),
      ),
      issuing_date_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2022-08-09'] }),
      ),
      status: v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided']),
      'statuses[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['draft', 'finalized', 'failed', 'pending', 'voided'])),
      ),
      payment_status: v.picklist(['pending', 'failed', 'succeeded']),
      'payment_statuses[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['pending', 'failed', 'succeeded'])),
      ),
      payment_overdue: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['Jane'] })),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      payment_dispute_lost: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      partially_paid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'settlements[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['payment', 'credit_note'])),
        ),
        v.metadata({ examples: [['payment', 'credit_note']] }),
      ),
      invoice_type: v.picklist([
        'subscription',
        'add_on',
        'credit',
        'one_off',
        'advance_charges',
        'progressive_billing',
      ]),
      self_billed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['acme_corp', 'foo_bar']] }),
      ),
      'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['someValue'] })),
      purchase_order_number: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
    }),
  ),
  response: InvoicesPaginatedSchema,
})

export const postInvoicesHandler = defineHandler({
  json: InvoiceOneOffCreateInputSchema,
  response: InvoiceSchema,
})

export const getInvoicesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: InvoiceUpdateInputSchema,
  response: InvoiceSchema,
})

export const deleteInvoicesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdDownloadHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdDownloadXmlHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdFinalizeHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdLoseDisputeHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdRefreshHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdRetryHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdPaymentUrlHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: InvoicePaymentUrlSchema,
})

export const postInvoicesPreviewHandler = defineHandler({
  json: InvoicePreviewInputSchema,
  response: InvoiceSchema,
})

export const postInvoicesLagoIdRetryPaymentHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: v.partial(v.object({ payment_method: PaymentMethodReferenceSchema })),
})

export const postInvoicesLagoIdVoidHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: InvoiceVoidInputSchema,
  response: InvoiceSchema,
})

export const getOrderFormsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      'status[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['generated', 'signed', 'expired', 'voided'])),
      ),
      'customer_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
      ),
      'number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['OF-2026-0001', 'OF-2026-0002']] }),
      ),
      'quote_number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['QT-2026-0001']] }),
      ),
      'owner_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['OF-2026'] })),
      created_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
      ),
      created_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-12-31T23:59:59Z'] }),
      ),
      expires_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
      ),
      expires_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-12-31T23:59:59Z'] }),
      ),
    }),
  ),
  response: OrderFormsPaginatedSchema,
})

export const getOrderFormsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: OrderFormSchema,
})

export const postOrderFormsLagoIdMarkAsSignedHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: OrderFormMarkAsSignedInputSchema,
  response: OrderFormSchema,
})

export const postOrderFormsLagoIdVoidHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: OrderFormSchema,
})

export const getOrdersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      'status[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['created', 'executed', 'failed'])),
      ),
      'order_type[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['subscription_creation', 'subscription_amendment', 'one_off'])),
      ),
      'execution_mode[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['execute_in_lago', 'order_only'])),
      ),
      'customer_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
      ),
      'number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['OR-2026-0001', 'OR-2026-0002']] }),
      ),
      'order_form_number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['OF-2026-0001']] }),
      ),
      'quote_number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['QT-2026-0001']] }),
      ),
      'owner_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
      ),
      search_term: v.pipe(v.string(), v.metadata({ examples: ['OR-2026'] })),
      executed_at_from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-01-01T00:00:00Z'] }),
      ),
      executed_at_to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2026-12-31T23:59:59Z'] }),
      ),
    }),
  ),
  response: OrdersPaginatedSchema,
})

export const getOrdersLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: OrderSchema,
})

export const postOrdersLagoIdExecuteHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: OrderExecuteInputSchema,
  response: OrderSchema,
})

export const getOrganizationsHandler = defineHandler({ response: OrganizationSchema })

export const putOrganizationsHandler = defineHandler({
  json: OrganizationUpdateInputSchema,
  response: OrganizationSchema,
})

export const getPaymentReceiptsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      invoice_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  ),
  response: PaymentReceiptsPaginatedSchema,
})

export const getPaymentReceiptsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: PaymentReceiptSchema,
})

export const getPaymentRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      payment_status: v.pipe(
        v.picklist(['pending', 'failed', 'succeeded']),
        v.metadata({ examples: ['pending'] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: PaymentRequestsPaginatedSchema,
})

export const postPaymentRequestsHandler = defineHandler({
  json: PaymentRequestCreateInputSchema,
  response: PaymentRequestSchema,
})

export const getPaymentRequestsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
    ),
  }),
  response: PaymentRequestSchema,
})

export const getPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      invoice_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
    }),
  ),
  response: PaymentsPaginatedSchema,
})

export const postPaymentsHandler = defineHandler({
  json: PaymentCreateInputSchema,
  response: PaymentSchema,
})

export const getPaymentsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
    ),
  }),
  response: PaymentSchema,
})

export const getPlansHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: PlansPaginatedSchema,
})

export const postPlansHandler = defineHandler({ json: PlanCreateInputSchema, response: PlanSchema })

export const getPlansCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  response: PlanSchema,
})

export const putPlansCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: PlanUpdateInputSchema,
  response: PlanSchema,
})

export const deletePlansCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  response: PlanSchema,
})

export const getPlansCodeEntitlementsHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  response: PlanEntitlementsSchema,
})

export const postPlansCodeEntitlementsHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: EntitlementUpdateInputSchema,
  response: PlanEntitlementsSchema,
})

export const patchPlansCodeEntitlementsHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: EntitlementUpdateInputSchema,
  response: PlanEntitlementsSchema,
})

export const getPlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
  }),
  response: PlanEntitlementSchema,
})

export const deletePlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
  }),
  response: PlanEntitlementSchema,
})

export const deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
    privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
  }),
  response: PlanEntitlementSchema,
})

export const postPlansCodeMetadataHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: PlanMetadataResponseSchema,
  response: PlanMetadataResponseSchema,
})

export const deletePlansCodeMetadataHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  response: PlanMetadataResponseSchema,
})

export const patchPlansCodeMetadataHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: PlanMetadataResponseSchema,
  response: PlanMetadataResponseSchema,
})

export const deletePlansCodeMetadataKeyHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
  }),
  response: PlanMetadataResponseSchema,
})

export const getPlansCodeChargesHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: ChargesPaginatedSchema,
})

export const postPlansCodeChargesHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: ChargeCreateInputSchema,
  response: ChargeSchema,
})

export const getPlansCodeChargesChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  response: ChargeSchema,
})

export const putPlansCodeChargesChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  json: ChargeUpdateInputSchema,
  response: ChargeSchema,
})

export const deletePlansCodeChargesChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  json: ChargeDeleteInputSchema,
  response: ChargeSchema,
})

export const getPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: ChargeFiltersPaginatedSchema,
})

export const postPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  json: ChargeFilterCreateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: ChargeFilterResponseSchema,
})

export const putPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: ChargeFilterUpdateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const deletePlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: ChargeFilterDeleteInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getPlansCodeFixedChargesHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: FixedChargesPaginatedSchema,
})

export const postPlansCodeFixedChargesHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }),
  json: FixedChargeCreateInputSchema,
  response: FixedChargeSchema,
})

export const getPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
  }),
  response: FixedChargeSchema,
})

export const putPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
  }),
  json: FixedChargeUpdateInputSchema,
  response: FixedChargeSchema,
})

export const deletePlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
    fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
  }),
  json: FixedChargeDeleteInputSchema,
  response: FixedChargeSchema,
})

export const getQuotesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      'status[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['draft', 'approved', 'voided'])),
      ),
      'order_type[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['subscription_creation', 'subscription_amendment', 'one_off'])),
      ),
      'number[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.regex(/^QT-\d{4}-\d{4,}$/))),
        ),
        v.metadata({ examples: [['QT-2026-0001', 'QT-2026-0002']] }),
      ),
      'owner_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        v.metadata({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] }),
      ),
      'external_customer_id[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['external_id_1234']] }),
      ),
      from_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2026-01-01'] }),
      ),
      to_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2026-12-31'] }),
      ),
    }),
  ),
  response: QuotesPaginatedSchema,
})

export const getQuotesLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: QuoteSchema,
})

export const getQuotesLagoIdVersionsHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: QuoteVersionsPaginatedSchema,
})

export const getQuoteVersionsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdApproveHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: QuoteVersionApproveInputSchema,
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdVoidHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdCloneHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: QuoteVersionSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      external_id: v.pipe(v.string(), v.metadata({ examples: ['my_sub_1234567890'] })),
      plan_code: v.pipe(v.string(), v.metadata({ examples: ['premium'] })),
      overridden: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      'status[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
        ),
        v.metadata({ examples: [['active', 'pending']] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: SubscriptionsPaginatedSchema,
})

export const postSubscriptionsHandler = defineHandler({
  json: SubscriptionCreateInputSchema,
  response: SubscriptionExtendedSchema,
})

export const getSubscriptionsExternalIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    status: v.pipe(
      v.optional(
        v.picklist(['active', 'terminated', 'pending', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: SubscriptionExtendedSchema,
})

export const putSubscriptionsExternalIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    status: v.pipe(
      v.optional(v.picklist(['active', 'pending']), 'active'),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: SubscriptionUpdateInputSchema,
  response: SubscriptionExtendedSchema,
})

export const deleteSubscriptionsExternalIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    status: v.pipe(v.optional(v.string(), 'active'), v.metadata({ examples: ['incomplete'] })),
    on_termination_credit_note: v.optional(
      v.pipe(
        v.picklist(['credit', 'refund', 'offset', 'skip']),
        v.metadata({ examples: ['credit'] }),
      ),
    ),
    on_termination_invoice: v.optional(
      v.pipe(v.picklist(['generate', 'skip']), v.metadata({ examples: ['generate'] })),
    ),
  }),
  response: SubscriptionExtendedSchema,
})

export const getSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  response: LifetimeUsageSchema,
})

export const putSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  json: LifetimeUsageInputSchema,
  response: LifetimeUsageSchema,
})

export const getSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
  }),
  response: AlertsSchema,
})

export const postSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: v.union([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
  response: v.union([AlertSchema, AlertsSchema]),
})

export const deleteSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
})

export const getSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: AlertSchema,
})

export const putSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: AlertUpdateInputSchema,
  response: AlertSchema,
})

export const deleteSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    code: v.pipe(v.string(), v.metadata({ examples: ['storage_threshold_alert'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: AlertSchema,
})

export const getSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: SubscriptionEntitlementsSchema,
})

export const patchSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: EntitlementUpdateInputSchema,
  response: SubscriptionEntitlementsSchema,
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    ),
    feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: SubscriptionEntitlementsSchema,
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler =
  defineHandler({
    param: v.object({
      external_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      feature_code: v.pipe(v.string(), v.metadata({ examples: ['seats'] })),
      privilege_code: v.pipe(v.string(), v.metadata({ examples: ['max_admins'] })),
    }),
    query: v.object({
      subscription_status: v.pipe(
        v.optional(
          v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
          'active',
        ),
        v.metadata({ examples: ['active'] }),
      ),
    }),
    response: SubscriptionEntitlementsSchema,
  })

export const getSubscriptionsExternalIdFixedChargesHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: FixedChargesPaginatedSchema,
})

export const getSubscriptionsExternalIdChargesHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: ChargesPaginatedSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: ChargeSchema,
})

export const putSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: SubscriptionChargeOverrideSchema,
  response: ChargeSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    per_page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    ),
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: ChargeFiltersPaginatedSchema,
})

export const postSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: ChargeFilterCreateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: ChargeFilterResponseSchema,
})

export const putSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: ChargeFilterUpdateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    charge_code: v.pipe(v.string(), v.metadata({ examples: ['api_requests_charge'] })),
    filter_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: ChargeFilterResponseSchema,
})

export const getSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  response: FixedChargeSchema,
})

export const putSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: v.object({
    external_id: v.pipe(v.string(), v.metadata({ examples: ['sub_1234567890'] })),
    fixed_charge_code: v.pipe(v.string(), v.metadata({ examples: ['setup_fee_charge'] })),
  }),
  query: v.object({
    subscription_status: v.pipe(
      v.optional(
        v.picklist(['pending', 'active', 'terminated', 'canceled', 'incomplete']),
        'active',
      ),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  json: SubscriptionFixedChargeOverrideSchema,
  response: FixedChargeSchema,
})

export const getTaxesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: TaxesPaginatedSchema,
})

export const postTaxesHandler = defineHandler({ json: TaxCreateInputSchema, response: TaxSchema })

export const getTaxesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
  response: TaxSchema,
})

export const putTaxesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
  json: TaxUpdateInputSchema,
  response: TaxSchema,
})

export const deleteTaxesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
  response: TaxSchema,
})

export const getUsageAttributionTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      role: UsageAttributionTypeRoleEnumSchema,
      search_term: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
    }),
  ),
  response: UsageAttributionTypesPaginatedSchema,
})

export const postUsageAttributionTypesHandler = defineHandler({
  json: UsageAttributionTypeCreateInputSchema,
  response: UsageAttributionTypeSchema,
})

export const getUsageAttributionTypesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }),
  response: UsageAttributionTypeSchema,
})

export const putUsageAttributionTypesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }),
  json: UsageAttributionTypeUpdateInputSchema,
  response: UsageAttributionTypeSchema,
})

export const deleteUsageAttributionTypesCodeHandler = defineHandler({
  param: v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }),
  response: UsageAttributionTypeSchema,
})

export const getWalletsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
      external_customer_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      ),
      'billing_entity_codes[]': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
      ),
    }),
  ),
  response: WalletsPaginatedSchema,
})

export const postWalletsHandler = defineHandler({
  json: WalletCreateInputSchema,
  response: WalletSchema,
})

export const getWalletsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WalletSchema,
})

export const putWalletsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: WalletUpdateInputSchema,
  response: WalletSchema,
})

export const deleteWalletsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WalletSchema,
})

export const postWalletsLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteWalletsLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WalletMetadataResponseSchema,
})

export const patchWalletsLagoIdMetadataHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteWalletsLagoIdMetadataKeyHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
    key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
  }),
  response: WalletMetadataResponseSchema,
})

export const getWalletsLagoIdWalletTransactionsHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['pending'] })),
      transaction_status: v.pipe(v.string(), v.metadata({ examples: ['purchased'] })),
      transaction_type: v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
      'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['someValue'] })),
    }),
  ),
  response: WalletTransactionsPaginatedSchema,
})

export const postWalletTransactionsHandler = defineHandler({
  json: WalletTransactionCreateInputSchema,
  response: WalletTransactionsSchema,
})

export const getWalletTransactionsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }),
    ),
  }),
  response: WalletTransactionSchema,
})

export const postWalletTransactionsLagoIdPaymentUrlHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WalletTransactionPaymentUrlSchema,
})

export const getWalletTransactionsLagoIdConsumptionsHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: WalletTransactionConsumptionsPaginatedSchema,
})

export const getWalletTransactionsLagoIdFundingsHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: WalletTransactionFundingsPaginatedSchema,
})

export const getWebhooksPublicKeyHandler = defineHandler({})

export const getWebhooksJsonPublicKeyHandler = defineHandler({ response: WebhookPublicKeySchema })

export const getWebhookEndpointsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      per_page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  response: WebhookEndpointsPaginatedSchema,
})

export const postWebhookEndpointsHandler = defineHandler({
  json: WebhookEndpointCreateInputSchema,
  response: WebhookEndpointSchema,
})

export const getWebhookEndpointsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WebhookEndpointSchema,
})

export const putWebhookEndpointsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  json: WebhookEndpointUpdateInputSchema,
  response: WebhookEndpointSchema,
})

export const deleteWebhookEndpointsLagoIdHandler = defineHandler({
  param: v.object({
    lago_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    ),
  }),
  response: WebhookEndpointSchema,
})
