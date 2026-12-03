import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CurrencySchema = type.enumerated(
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
)

export type Currency = typeof CurrencySchema.infer

export const PaymentTermObjectSchema = type({
  term_type: type(
    "'due_on_receipt' | 'net' | 'end_of_month' | 'net_end_of_month' | 'days_end_of_month' | 'day_of_month'",
  ).describe('The type of payment term. It decides which other fields are accepted and returned.'),
  'days?': type('number.integer >= 0 & number.integer <= 365').describe(
    'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
  ),
  'day_of_month?': type('number.integer >= 1 & number.integer <= 31').describe(
    'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
  ),
  'month_offset?': type('number.integer >= 0 & number.integer <= 12').describe(
    'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
  ),
}).describe(
  'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
)

export type PaymentTermObject = typeof PaymentTermObjectSchema.infer

export const CountryOrNullSchema = type(
  type.enumerated(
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
  ),
).or('null')

export type CountryOrNull = typeof CountryOrNullSchema.infer

export const TimezoneSchema = type.enumerated(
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
)

export type Timezone = typeof TimezoneSchema.infer

export const BillingEntityObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'A unique identifier for the billing entity in the Lago application',
  ),
  code: type('string').describe('The unique code of the billing entity'),
  name: type('string').describe('The name of the billing entity'),
  default_currency: CurrencySchema.describe('The default currency of the billing entity'),
  document_locale: type('string').describe(
    'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
  ),
  document_numbering: type("'per_customer' | 'per_billing_entity'").describe(
    'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
  ),
  document_number_prefix: type('string | null').describe(
    'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
  ),
  finalize_zero_amount_invoice: type('boolean').describe(
    'Whether to finalize invoices with zero amount for this billing entity',
  ),
  invoice_footer: type('string | null').describe(
    'The footer text to be displayed on invoices for this billing entity',
  ),
  invoice_grace_period: type('number.integer').describe(
    'The grace period (in days) for invoice finalization',
  ),
  subscription_invoice_issuing_date_anchor: type(
    "'current_period_end' | 'next_period_start'",
  ).describe(
    "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
  ),
  subscription_invoice_issuing_date_adjustment: type(
    "'align_with_finalization_date' | 'keep_anchor'",
  ).describe(
    'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
  ),
  is_default: type('boolean').describe(
    "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
  ),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
    ),
  net_payment_term: type('number.integer | null').describe(
    '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
  ),
  address_line1: type('string | null').describe('The first line of the billing address'),
  address_line2: type('string | null').describe('The second line of the billing address'),
  phone: type('string | null').describe('The phone number of the billing entity'),
  city: type('string | null').describe('The city of the billing address'),
  state: type('string | null').describe('The state of the billing address'),
  country: CountryOrNullSchema.describe('The country code of the billing address'),
  zipcode: type('string | null').describe('The zipcode of the billing address'),
  email: type('string.email | null').describe('The email address of the billing entity'),
  legal_name: type('string | null').describe('The legal name of the billing entity'),
  legal_number: type('string | null').describe(
    'The legal registration number of the billing entity',
  ),
  tax_identification_number: type('string | null').describe(
    'The tax identification number of the billing entity',
  ),
  timezone: TimezoneSchema.describe('The timezone of the billing entity'),
  email_settings: type("'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'")
    .array()
    .describe('The email notification settings for this billing entity'),
  eu_tax_management: type('boolean | null').describe(
    'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
  ),
  einvoicing: type('boolean').describe(
    'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
  ),
  logo_url: type('string.url | null').describe("The URL of the billing entity's logo"),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the billing entity was created'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the billing entity was last updated'),
}).describe('Billing entity object')

export type BillingEntityObject = typeof BillingEntityObjectSchema.infer

export const ApiErrorUnauthorizedSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
})

export type ApiErrorUnauthorized = typeof ApiErrorUnauthorizedSchema.infer

export const ApiErrorForbiddenSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
  code: 'string',
})

export type ApiErrorForbidden = typeof ApiErrorForbiddenSchema.infer

export const BillingEntityCreateInputSchema = type({
  billing_entity: type({
    code: type('string').describe('The unique code of the billing entity'),
    name: type('string').describe('The name of the billing entity'),
    'default_currency?': CurrencySchema.describe('The default currency of the billing entity'),
    'document_numbering?': type("'per_customer' | 'per_billing_entity'").describe(
      'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
    ),
    'document_number_prefix?': type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
    )
      .or('null')
      .describe(
        'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
      ),
    'finalize_zero_amount_invoice?': type('boolean').describe(
      'Whether to finalize invoices with zero amount for this billing entity',
    ),
    'billing_configuration?': type({
      'invoice_footer?': type('string')
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe(
          'The footer text to be displayed on invoices for this billing entity (600 characters max).',
        ),
      'document_locale?': type('string').describe(
        'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
      ),
      'invoice_grace_period?': type('number.integer').describe(
        'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
      ),
      'subscription_invoice_issuing_date_anchor?': type(
        "'current_period_end' | 'next_period_start'",
      ).describe(
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      ),
      'subscription_invoice_issuing_date_adjustment?': type(
        "'align_with_finalization_date' | 'keep_anchor'",
      ).describe(
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      ),
    }),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
      ),
    'net_payment_term?': type('number.integer >= 0 & number.integer <= 365 | null').describe(
      '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
    ),
    'address_line1?': type('string | null').describe('The first line of the billing address'),
    'address_line2?': type('string | null').describe('The second line of the billing address'),
    'phone?': type('string | null').describe('The phone number of the billing entity'),
    'city?': type('string | null').describe('The city of the billing address'),
    'state?': type('string | null').describe('The state of the billing address'),
    'country?': CountryOrNullSchema.describe('The country code of the billing address'),
    'zipcode?': type('string | null').describe('The zipcode of the billing address'),
    'email?': type('string.email | null').describe('The email address of the billing entity'),
    'legal_name?': type('string | null').describe('The legal name of the billing entity'),
    'legal_number?': type('string | null').describe(
      'The legal registration number of the billing entity',
    ),
    'tax_identification_number?': type('string | null').describe(
      'The tax identification number of the billing entity',
    ),
    'timezone?': TimezoneSchema.describe(
      'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
    ),
    'email_settings?': type(
      "'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'",
    )
      .array()
      .describe(
        'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
      ),
    'eu_tax_management?': type('boolean').describe(
      'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
    ),
    'einvoicing?': type('boolean').describe(
      'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
    ),
    'logo?': type('string.url | null').describe(
      'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
    ),
  }),
}).describe('Billing entity create input')

export type BillingEntityCreateInput = typeof BillingEntityCreateInputSchema.infer

export const ApiErrorBadRequestSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
})

export type ApiErrorBadRequest = typeof ApiErrorBadRequestSchema.infer

export const ApiErrorUnprocessableEntitySchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
  code: 'string',
  error_details: type({}),
})

export type ApiErrorUnprocessableEntity = typeof ApiErrorUnprocessableEntitySchema.infer

export const TaxObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the tax, created by Lago.'),
  name: type('string').describe('Name of the tax.'),
  code: type('string').describe(
    'Unique code used to identify the tax associated with the API request.',
  ),
  description: type('string | null').describe('Internal description of the tax.'),
  rate: type('number').describe('The percentage rate of the tax.'),
  applied_to_organization: type('boolean').describe(
    "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
  ),
  'applied_to_billing_entities_codes?': type('string[]').describe(
    'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the tax.'),
})

export type TaxObject = typeof TaxObjectSchema.infer

export const InvoiceCustomSectionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
  ),
  name: type('string').describe('Name of the invoice custom section.'),
  code: type('string').describe(
    'Unique code identifying the invoice custom section for the API request.',
  ),
  'description?': type('string').describe('Internal description of the invoice custom section.'),
  'details?': type('string').describe('The value shown on the invoice PDF.'),
  'display_name?': type('string').describe(
    'The name of the invoice custom section displayed on the invoice.',
  ),
  'applied_to_organization?': type('boolean').describe(
    "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
  ),
  'organization_id?': type('string.uuid').describe(
    'Unique identifier for the organization associated with the invoice custom section.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the tax.'),
})

export type InvoiceCustomSectionObject = typeof InvoiceCustomSectionObjectSchema.infer

export const BillingEntityObjectExtendedSchema = type(BillingEntityObjectSchema).and(
  type({
    'taxes?': type(TaxObjectSchema).array(),
    'selected_invoice_custom_sections?': type(InvoiceCustomSectionObjectSchema).array(),
  }),
)

export type BillingEntityObjectExtended = typeof BillingEntityObjectExtendedSchema.infer

export const ApiErrorNotFoundSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
  code: 'string',
})

export type ApiErrorNotFound = typeof ApiErrorNotFoundSchema.infer

export const TaxCodesSchema = type('string[]').describe(
  'List of unique code used to identify the taxes.',
)

export type TaxCodes = typeof TaxCodesSchema.infer

export const BillingEntityUpdateInputSchema = type({
  billing_entity: type({
    'name?': type('string').describe('The name of the billing entity'),
    'default_currency?': CurrencySchema.describe('The default currency of the billing entity'),
    'document_numbering?': type("'per_customer' | 'per_billing_entity'").describe(
      'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
    ),
    'document_number_prefix?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
      .describe(
        'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
      ),
    'finalize_zero_amount_invoice?': type('boolean').describe(
      'Whether to finalize invoices with zero amount for this billing entity',
    ),
    'billing_configuration?': type({
      'invoice_footer?': type('string')
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe(
          'The footer text to be displayed on invoices for this billing entity (600 characters max).',
        ),
      'document_locale?': type('string').describe(
        'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
      ),
      'invoice_grace_period?': type('number.integer').describe(
        'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
      ),
      'subscription_invoice_issuing_date_anchor?': type(
        "'current_period_end' | 'next_period_start'",
      ).describe(
        "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      ),
      'subscription_invoice_issuing_date_adjustment?': type(
        "'align_with_finalization_date' | 'keep_anchor'",
      ).describe(
        'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      ),
    }),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
      ),
    'net_payment_term?': type('number.integer >= 0 & number.integer <= 365 | null').describe(
      "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
    ),
    'address_line1?': type('string | null').describe('The first line of the billing address'),
    'address_line2?': type('string | null').describe('The second line of the billing address'),
    'phone?': type('string | null').describe('The phone number of the billing entity'),
    'city?': type('string | null').describe('The city of the billing address'),
    'state?': type('string | null').describe('The state of the billing address'),
    'country?': CountryOrNullSchema.describe('The country code of the billing address'),
    'zipcode?': type('string | null').describe('The zipcode of the billing address'),
    'email?': type('string.email | null').describe('The email address of the billing entity'),
    'legal_name?': type('string | null').describe('The legal name of the billing entity'),
    'legal_number?': type('string | null').describe(
      'The legal registration number of the billing entity',
    ),
    'tax_identification_number?': type('string | null').describe(
      'The tax identification number of the billing entity',
    ),
    'timezone?': TimezoneSchema.describe(
      'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
    ),
    'tax_codes?': TaxCodesSchema.describe(
      'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
    ),
    'email_settings?': type(
      "'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'",
    )
      .array()
      .describe(
        'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
      ),
    'eu_tax_management?': type('boolean').describe(
      'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
    ),
    'einvoicing?': type('boolean').describe(
      'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
    ),
    'logo?': type('string.url | null').describe(
      'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
    ),
    'invoice_custom_section_codes?': type('string[]').describe(
      'The codes of the invoice custom section that should be associated with this billing entity',
    ),
  }),
}).describe('Billing entity update input')

export type BillingEntityUpdateInput = typeof BillingEntityUpdateInputSchema.infer

export const ActivityLogObjectSchema = type({
  activity_id: type('string.uuid').describe(
    'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
  ),
  user_email: type('string.email | null').describe(
    'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
  ),
  activity_type: type('string').describe('The action that was performed on the resource.'),
  activity_source: type("'api' | 'front' | 'system'").describe(
    'The source that triggered the action.',
  ),
  activity_object: type({}).describe(
    'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
  ),
  activity_object_changes: type({}).describe(
    'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
  ),
  external_customer_id: type('string | null').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  external_subscription_id: type('string | null').describe(
    'Unique identifier assigned to the subscription in your application.',
  ),
  resource_id: type('string.uuid').describe(
    'The unique identifier of the resource the action was applied to.',
  ),
  resource_type: type('string').describe('The type of the resource the action was applied to.'),
  logged_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  ),
})

export type ActivityLogObject = typeof ActivityLogObjectSchema.infer

export const PaginationMetaSchema = type({
  current_page: type('number.integer').describe('Current page.'),
  'next_page?': type('number.integer | null').describe('Next page.'),
  'prev_page?': type('number.integer | null').describe('Previous page.'),
  total_pages: type('number.integer').describe('Total number of pages.'),
  total_count: type('number.integer').describe('Total number of records.'),
})

export type PaginationMeta = typeof PaginationMetaSchema.infer

export const ActivityLogsPaginatedSchema = type({
  activity_logs: type(ActivityLogObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type ActivityLogsPaginated = typeof ActivityLogsPaginatedSchema.infer

export const ActivityLogSchema = type({ activity_log: ActivityLogObjectSchema })

export type ActivityLog = typeof ActivityLogSchema.infer

export const AddOnObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the add-on, created by Lago.'),
  name: type('string').describe('The name of the add-on.'),
  invoice_display_name: type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
  ),
  code: type('string').describe('Unique code used to identify the add-on.'),
  amount_cents: type('number.integer').describe(
    'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
  ),
  amount_currency: CurrencySchema.describe('The currency of the add-on.'),
  description: type('string | null').describe('The description of the add-on.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
  ),
  taxes: type(TaxObjectSchema).array().describe('All taxes applied to the add-on.'),
})

export type AddOnObject = typeof AddOnObjectSchema.infer

export const AddOnsPaginatedSchema = type({
  add_ons: type(AddOnObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type AddOnsPaginated = typeof AddOnsPaginatedSchema.infer

export const AddOnBaseInputSchema = type({
  'name?': type('string').describe('The name of the add-on.'),
  'invoice_display_name?': type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
  ),
  'code?': type('string').describe('Unique code used to identify the add-on.'),
  'amount_cents?': type('number.integer >= 1').describe(
    'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
  ),
  'amount_currency?': CurrencySchema.describe('The currency of the add-on.'),
  'description?': type('string | null').describe('The description of the add-on.'),
  'tax_codes?': TaxCodesSchema,
})

export type AddOnBaseInput = typeof AddOnBaseInputSchema.infer

export const AddOnCreateInputSchema = type({ add_on: AddOnBaseInputSchema })

export type AddOnCreateInput = typeof AddOnCreateInputSchema.infer

export const AddOnSchema = type({ add_on: AddOnObjectSchema })

export type AddOn = typeof AddOnSchema.infer

export const AddOnUpdateInputSchema = type({ add_on: AddOnBaseInputSchema })

export type AddOnUpdateInput = typeof AddOnUpdateInputSchema.infer

export const ApiLogObjectSchema = type({
  api_version: type('string').describe('Lago API version used in the request.'),
  client: type('string').describe(
    'The client that made the request, as reported by its user agent.',
  ),
  http_method: type("'post' | 'put' | 'patch' | 'delete'").describe(
    'The HTTP method of the request. Requests made with the GET method are not logged.',
  ),
  http_status: type('number.integer').describe('The HTTP status Lago returned for the request.'),
  logged_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  ),
  request_body: type('unknown').describe(
    'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
  ),
  request_origin: type('string').describe('The base URL the request was sent to.'),
  request_path: type('string').describe('The path of the request.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  ),
  request_id: type('string').describe(
    'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
  ),
  request_response: type('unknown').describe(
    'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
  ),
})

export type ApiLogObject = typeof ApiLogObjectSchema.infer

export const ApiLogsPaginatedSchema = type({
  api_logs: type(ApiLogObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type ApiLogsPaginated = typeof ApiLogsPaginatedSchema.infer

export const ApiLogSchema = type({ api_log: ApiLogObjectSchema })

export type ApiLog = typeof ApiLogSchema.infer

export const GrossRevenueObjectSchema = type({
  month: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The month the revenue is reported for, returned as the first instant of that month in UTC.',
  ),
  amount_cents: type('number.integer').describe(
    'The total amount of revenue for a period, expressed in cents.',
  ),
  currency: CurrencySchema.describe('The currency of revenue analytics. Format must be ISO 4217.'),
  invoices_count: type('number.integer').describe(
    'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
  ),
  billing_entity_id: type('string.uuid').describe(
    'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
  ),
})

export type GrossRevenueObject = typeof GrossRevenueObjectSchema.infer

export const GrossRevenuesSchema = type({ gross_revenues: type(GrossRevenueObjectSchema).array() })

export type GrossRevenues = typeof GrossRevenuesSchema.infer

export const InvoiceCollectionObjectSchema = type({
  month: type('string').describe('Identifies the month of the invoice issuing date.'),
  payment_status: type("'pending' | 'succeeded' | 'failed' | null").describe(
    'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
  ),
  invoices_count: type('number.integer').describe(
    'The number of finalized invoices issued during the month with this payment status.',
  ),
  amount_cents: type('number.integer').describe(
    'The total amount of the finalized invoices counted in this row, expressed in cents.',
  ),
  currency: type(CurrencySchema)
    .or('null')
    .describe(
      'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
    ),
})

export type InvoiceCollectionObject = typeof InvoiceCollectionObjectSchema.infer

export const InvoiceCollectionsSchema = type({
  invoice_collections: type(InvoiceCollectionObjectSchema).array(),
})

export type InvoiceCollections = typeof InvoiceCollectionsSchema.infer

export const InvoicedUsageObjectSchema = type({
  month: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
  ),
  code: type('string').describe('The code of the billable metric the usage fees were charged for.'),
  amount_cents: type('number.integer').describe(
    'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
  ),
  currency: CurrencySchema.describe('The currency of revenue analytics. Format must be ISO 4217.'),
})

export type InvoicedUsageObject = typeof InvoicedUsageObjectSchema.infer

export const InvoicedUsagesSchema = type({
  invoiced_usages: type(InvoicedUsageObjectSchema).array(),
})

export type InvoicedUsages = typeof InvoicedUsagesSchema.infer

export const MrrObjectSchema = type({
  month: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The month the MRR is reported for, returned as the first instant of that month in UTC.',
  ),
  amount_cents: type('number.integer | null').describe(
    'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
  ),
  currency: type(CurrencySchema)
    .or('null')
    .describe(
      'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
    ),
})

export type MrrObject = typeof MrrObjectSchema.infer

export const MrrsSchema = type({ mrrs: type(MrrObjectSchema).array() })

export type Mrrs = typeof MrrsSchema.infer

export const OverdueBalanceObjectSchema = type({
  month: type('string').describe(
    'Identifies the month of the payment due date of the overdue invoices.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
  ),
  currency: CurrencySchema.describe(
    'The currency of the overdue invoices. Format must be ISO 4217.',
  ),
  lago_invoice_ids: type('string.uuid[]').describe(
    'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
  ),
  billing_entity_id: type('string.uuid').describe(
    'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
  ),
})

export type OverdueBalanceObject = typeof OverdueBalanceObjectSchema.infer

export const OverdueBalancesSchema = type({
  overdue_balances: type(OverdueBalanceObjectSchema).array(),
})

export type OverdueBalances = typeof OverdueBalancesSchema.infer

export const CountrySchema = type.enumerated(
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
)

export type Country = typeof CountrySchema.infer

export const UsageObjectSchema = type({
  organization_id: type('string.uuid').describe(
    'The unique identifier of the organization for which the usage analytics is calculated.',
  ),
  start_of_period_dt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the period for which the usage analytics is calculated.'),
  end_of_period_dt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the period for which the usage analytics is calculated.'),
  amount_currency: CurrencySchema.describe(
    'The currency of usage analytics. Format must be ISO 4217.',
  ),
  amount_cents: type('number.integer').describe(
    'The total amount for usages for a period, expressed in cents.',
  ),
  billable_metric_code: type('string').describe('The code of the usage-based billable metrics.'),
  units: type('number').describe('The total number of units for the usage-based billable metrics.'),
  is_billable_metric_deleted: type('boolean').describe(
    'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
  ),
})

export type UsageObject = typeof UsageObjectSchema.infer

export const UsagesSchema = type({ usages: type(UsageObjectSchema).array() })

export type Usages = typeof UsagesSchema.infer

export const CurrencyOrNullSchema = type(
  type.enumerated(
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
  ),
).or('null')

export type CurrencyOrNull = typeof CurrencyOrNullSchema.infer

export const AppliedCouponObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the applied coupon, created by Lago.',
  ),
  lago_coupon_id: type('string.uuid').describe('Unique identifier of the coupon, created by Lago.'),
  coupon_code: type('string').describe('Unique code used to identify the coupon.'),
  coupon_name: type('string').describe('The name of the coupon.'),
  'coupon_description?': type('string | null').describe('The description of the parent coupon.'),
  coupon_status: type("'active' | 'terminated'").describe(
    'The status of the parent coupon. Can be either `active` or `terminated`.',
  ),
  'coupon_deleted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
    ),
  lago_customer_id: type('string.uuid').describe(
    'Unique identifier of the customer, created by Lago.',
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  status: type("'active' | 'terminated'").describe(
    'The status of the coupon. Can be either `active` or `terminated`.',
  ),
  'amount_cents?': type('number.integer | null').describe(
    'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
  ),
  'amount_cents_remaining?': type('number.integer | null').describe(
    'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
  ),
  'amount_currency?': CurrencyOrNullSchema.describe(
    'The currency of the coupon amount. It is set for a coupon with the `fixed_amount` type.',
  ),
  'percentage_rate?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe(
      'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
    ),
  frequency: type("'once' | 'recurring' | 'forever'").describe(
    'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
  ),
  'frequency_duration?': type('number.integer | null').describe(
    'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
  ),
  'frequency_duration_remaining?': type('number.integer | null').describe(
    'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
  ),
  'expiration_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
  'terminated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
    ),
})

export type AppliedCouponObject = typeof AppliedCouponObjectSchema.infer

export const CreditObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
  ),
  amount_cents: type('number.integer').describe(
    'The amount of credit associated with the invoice, expressed in cents.',
  ),
  amount_currency: CurrencySchema.describe('The currency of the credit.'),
  before_taxes: type('boolean').describe(
    'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
  ),
  item: type({
    lago_item_id: type('string.uuid').describe(
      'Unique identifier assigned to the credit item within the Lago application.',
    ),
    type: type("'coupon' | 'credit_note' | 'invoice'").describe(
      'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
    ),
    code: type('string').describe(
      "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
    ),
    name: type('string').describe(
      "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
    ),
    description: type('string | null').describe(
      'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
    ),
  }).describe('The item attached to the credit.'),
  invoice: type({ lago_id: 'string.uuid', payment_status: "'pending' | 'succeeded' | 'failed'" }),
})

export type CreditObject = typeof CreditObjectSchema.infer

export const AppliedCouponObjectExtendedSchema = type(AppliedCouponObjectSchema).and(
  type({ credits: type(CreditObjectSchema).array() }),
)

export type AppliedCouponObjectExtended = typeof AppliedCouponObjectExtendedSchema.infer

export const AppliedCouponsPaginatedSchema = type({
  applied_coupons: type(AppliedCouponObjectExtendedSchema).array(),
  meta: PaginationMetaSchema,
})

export type AppliedCouponsPaginated = typeof AppliedCouponsPaginatedSchema.infer

export const AppliedCouponInputSchema = type({
  applied_coupon: type({
    external_customer_id: type('string').describe(
      'The customer external unique identifier (provided by your own application)',
    ),
    coupon_code: type('string').describe('Unique code used to identify the coupon.'),
    'frequency?': type("'once' | 'recurring' | 'forever' | null").describe(
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
    ),
    'frequency_duration?': type('number.integer | null').describe(
      'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
    ),
    'amount_cents?': type('number.integer | null').describe(
      'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
    ),
    'amount_currency?': CurrencyOrNullSchema.describe(
      'The currency of the coupon amount. If it is not set, the currency of the coupon is used.',
    ),
    'percentage_rate?': type(type(type('string').and(/^[0-9]+.?[0-9]*$/)).or('number'))
      .or('null')
      .describe(
        'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
      ),
  }),
})

export type AppliedCouponInput = typeof AppliedCouponInputSchema.infer

export const AppliedCouponSchema = type({ applied_coupon: AppliedCouponObjectSchema })

export type AppliedCoupon = typeof AppliedCouponSchema.infer

export const ApiErrorNotAllowedSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
  code: 'string',
})

export type ApiErrorNotAllowed = typeof ApiErrorNotAllowedSchema.infer

export const BillableMetricFilterObjectSchema = type({
  key: type('string').describe('Filter key to add to the event properties payload'),
  values: type('string[]').describe('List of possible filter values'),
}).describe('Values used to apply differentiated pricing based on additional event properties.')

export type BillableMetricFilterObject = typeof BillableMetricFilterObjectSchema.infer

export const BillableMetricObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the billable metric created by Lago.',
  ),
  name: type('string').describe('Name of the billable metric.'),
  code: type('string').describe(
    'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
  ),
  description: type('string | null').describe('Internal description of the billable metric.'),
  recurring: type('boolean').describe(
    'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
  ),
  rounding_function: type("'ceil' | 'floor' | 'round' | null").describe(
    'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
  ),
  rounding_precision: type('number.integer | null').describe(
    'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the billable metric.'),
  expression: type('string | null').describe(
    'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
  ),
  field_name: type('string | null').describe(
    'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
  ),
  aggregation_type: type(
    "'count_agg' | 'sum_agg' | 'max_agg' | 'unique_count_agg' | 'weighted_sum_agg' | 'latest_agg'",
  ).describe('Aggregation method used to compute usage for this billable metric.'),
  weighted_interval: type("'seconds' | null").describe(
    'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
  ),
  filters: type(BillableMetricFilterObjectSchema).array(),
})

export type BillableMetricObject = typeof BillableMetricObjectSchema.infer

export const BillableMetricsPaginatedSchema = type({
  billable_metrics: type(BillableMetricObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type BillableMetricsPaginated = typeof BillableMetricsPaginatedSchema.infer

export const BillableMetricFilterInputSchema = type({
  key: type('string').describe('Filter key to add to the event properties payload'),
  values: type('string[]').describe(
    'List of possible filter values. It must hold at least one value.',
  ),
}).describe('Values used to apply differentiated pricing based on additional event properties.')

export type BillableMetricFilterInput = typeof BillableMetricFilterInputSchema.infer

export const BillableMetricBaseInputSchema = type({
  'name?': type('string').describe('Name of the billable metric.'),
  'code?': type('string').describe(
    'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
  ),
  'description?': type('string | null').describe('Internal description of the billable metric.'),
  'recurring?': type('boolean').describe(
    'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
  ),
  'expression?': type('string | null').describe(
    'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
  ),
  'rounding_function?': type("'ceil' | 'floor' | 'round' | null").describe(
    'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
  ),
  'rounding_precision?': type('number.integer | null').describe(
    'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
  ),
  'field_name?': type('string | null').describe(
    'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
  ),
  'aggregation_type?': type(
    "'count_agg' | 'sum_agg' | 'max_agg' | 'unique_count_agg' | 'weighted_sum_agg' | 'latest_agg'",
  ).describe('Aggregation method used to compute usage for this billable metric.'),
  'weighted_interval?': type("'seconds' | null").describe(
    'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
  ),
  'filters?': type(BillableMetricFilterInputSchema)
    .array()
    .describe(
      'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
    ),
})

export type BillableMetricBaseInput = typeof BillableMetricBaseInputSchema.infer

export const BillableMetricCreateInputSchema = type({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricCreateInput = typeof BillableMetricCreateInputSchema.infer

export const BillableMetricSchema = type({ billable_metric: BillableMetricObjectSchema })

export type BillableMetric = typeof BillableMetricSchema.infer

export const BillableMetricEvaluateExpressionInputSchema = type({
  expression: type('string').describe(
    'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
  ),
  event: type({
    'code?': type('string').describe('The code that identifies a targeted billable metric.'),
    'timestamp?': type('number.integer | string').describe(
      'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
    ),
    'properties?': type({ '[string]': 'string | number.integer | number' }).describe(
      'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
    ),
  }),
})

export type BillableMetricEvaluateExpressionInput =
  typeof BillableMetricEvaluateExpressionInputSchema.infer

export const BillableMetricEvaluateExpressionResultSchema = type({
  expression_result: type({
    value: type('string').describe(
      'Result of evaluating the expression. A numeric result is returned as a decimal string.',
    ),
  }),
})

export type BillableMetricEvaluateExpressionResult =
  typeof BillableMetricEvaluateExpressionResultSchema.infer

export const BillableMetricUpdateInputSchema = type({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricUpdateInput = typeof BillableMetricUpdateInputSchema.infer

export const FeaturePrivilegeObjectSchema = type({
  code: type('string').describe('Unique code for the privilege.'),
  name: type('string | null').describe('Display name for the privilege.'),
  value_type: type("'integer' | 'boolean' | 'string' | 'select'").describe(
    'Data type of the privilege value. It defaults to `string`.',
  ),
  config: type({
    'select_options?': type('string[]').describe(
      'The values the privilege accepts. It is only sent when the value type is `select`.',
    ),
  }).describe(
    'Extra configuration of the privilege. It is empty unless the value type is `select`.',
  ),
})

export type FeaturePrivilegeObject = typeof FeaturePrivilegeObjectSchema.infer

export const FeatureObjectSchema = type({
  code: type('string').describe('Unique code used to identify the feature. Max 255 characters.'),
  name: type('string | null').describe('Name of the feature. Max 255 characters.'),
  description: type('string | null').describe('Description of the feature. Max 600 characters.'),
  privileges: type(FeaturePrivilegeObjectSchema)
    .array()
    .describe('Privileges associated with this feature. Can be empty.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the feature.'),
})

export type FeatureObject = typeof FeatureObjectSchema.infer

export const FeaturesPaginatedSchema = type({
  features: type(FeatureObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type FeaturesPaginated = typeof FeaturesPaginatedSchema.infer

export const FeatureBaseInputSchema = type({
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Name of the feature. Max 255 characters.'),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'),
    ),
  )
    .or('null')
    .describe('Internal description of the feature. Max 600 characters.'),
  'privileges?': type(
    type({
      code: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Unique code for the privilege. Max 255 characters.'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Display name for the privilege. Max 255 characters.'),
      'value_type?': type("'integer' | 'boolean' | 'string' | 'select'").describe(
        'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
      ),
      'config?': type({
        'select_options?': type('string[]').describe(
          'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
        ),
      }).describe(
        'Extra configuration of the privilege. It must be left out unless the value type is `select`.',
      ),
    }),
  )
    .array()
    .describe(
      'Privileges associated with this feature. Can be empty. Each privilege code must appear only once in the list.',
    ),
})

export type FeatureBaseInput = typeof FeatureBaseInputSchema.infer

export const FeatureCreateInputSchema = type({
  feature: type(FeatureBaseInputSchema).and(
    type({
      code: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Unique code used to identify the feature. Max 255 characters.'),
    }),
  ),
})

export type FeatureCreateInput = typeof FeatureCreateInputSchema.infer

export const FeatureSchema = type({ feature: FeatureObjectSchema })

export type Feature = typeof FeatureSchema.infer

export const FeatureUpdateInputSchema = type({ feature: FeatureBaseInputSchema })

export type FeatureUpdateInput = typeof FeatureUpdateInputSchema.infer

export const CouponObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the coupon, created by Lago.'),
  name: type('string').describe('The name of the coupon.'),
  code: type('string').describe('Unique code used to identify the coupon.'),
  'description?': type('string | null').describe('Description of the coupon.'),
  coupon_type: type("'fixed_amount' | 'percentage'").describe(
    'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
  ),
  'amount_cents?': type('number.integer | null').describe(
    'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
  ),
  'amount_currency?': CurrencyOrNullSchema.describe(
    'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
  ),
  reusable: type('boolean').describe(
    'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
  ),
  limited_plans: type('boolean').describe(
    'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
  ),
  'plan_codes?': type('string[]').describe(
    "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
  ),
  limited_billable_metrics: type('boolean').describe(
    'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
  ),
  'billable_metric_codes?': type('string[]').describe(
    "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
  ),
  'percentage_rate?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe(
      'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
    ),
  frequency: type("'once' | 'recurring' | 'forever'").describe(
    'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
  ),
  'frequency_duration?': type('number.integer | null').describe(
    'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
  ),
  expiration: type("'no_expiration' | 'time_limit'").describe(
    'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
  ),
  'expiration_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
  ),
  'terminated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
    ),
})

export type CouponObject = typeof CouponObjectSchema.infer

export const CouponsPaginatedSchema = type({
  coupons: type(CouponObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type CouponsPaginated = typeof CouponsPaginatedSchema.infer

export const CouponBaseInputSchema = type({
  'name?': type('string').describe('The name of the coupon.'),
  'code?': type('string').describe('Unique code used to identify the coupon.'),
  'description?': type('string | null').describe('Description of the coupon.'),
  'coupon_type?': type("'fixed_amount' | 'percentage'").describe(
    'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
  ),
  'amount_cents?': type('number.integer | null').describe(
    'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
  ),
  'amount_currency?': CurrencyOrNullSchema.describe(
    'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
  ),
  'reusable?': type('boolean').describe(
    'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
  ),
  'percentage_rate?': type(type(type('string').and(/^[0-9]+.?[0-9]*$/)).or('number'))
    .or('null')
    .describe(
      'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
    ),
  'frequency?': type("'once' | 'recurring' | 'forever'").describe(
    'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
  ),
  'frequency_duration?': type('number.integer | null').describe(
    'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
  ),
  'expiration?': type("'no_expiration' | 'time_limit'").describe(
    'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
  ),
  'expiration_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
    ),
  'applies_to?': type(
    type({
      'plan_codes?': type('string[] | null').describe(
        "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
      ),
      'billable_metric_codes?': type('string[] | null').describe(
        "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
      ),
    }),
  )
    .or('null')
    .describe('Set coupon limitations to plans or specific metrics.'),
})

export type CouponBaseInput = typeof CouponBaseInputSchema.infer

export const CouponCreateInputSchema = type({ coupon: CouponBaseInputSchema })

export type CouponCreateInput = typeof CouponCreateInputSchema.infer

export const CouponSchema = type({ coupon: CouponObjectSchema })

export type Coupon = typeof CouponSchema.infer

export const CouponUpdateInputSchema = type({ coupon: CouponBaseInputSchema })

export type CouponUpdateInput = typeof CouponUpdateInputSchema.infer

export const FeeAmountDetailsSchema = type({
  'plan_amount_cents?': type('number.integer').describe(
    'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
  ),
  'graduated_ranges?': type(
    type({
      units: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe('Total units received in Lago.'),
      from_value: type('number.integer').describe(
        "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
      ),
      to_value: type('number.integer | null').describe(
        'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
      ),
      flat_unit_amount: type('string').describe('Flat unit amount within a specified tier.'),
      per_unit_amount: type('string').describe('Amount per unit within a specified tier.'),
      per_unit_total_amount: type('string').describe(
        'Total amount of received units to be charged within a specified tier.',
      ),
      total_with_flat_amount: type('string').describe(
        'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
      ),
    }),
  )
    .array()
    .describe('Graduated ranges, used for a `graduated` charge model.'),
  'graduated_percentage_ranges?': type(
    type({
      units: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe('Total units received in Lago.'),
      from_value: type('number.integer').describe(
        "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
      ),
      to_value: type('number.integer | null').describe(
        'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
      ),
      flat_unit_amount: type('string').describe('Flat unit amount within a specified tier.'),
      rate: type('string').describe('Percentage rate applied within a specified tier.'),
      per_unit_total_amount: type('string').describe(
        'Total amount of received units to be charged within a specified tier.',
      ),
      total_with_flat_amount: type('string').describe(
        'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
      ),
    }),
  )
    .array()
    .describe('Graduated percentage ranges, used for a `graduated_percentage` charge model.'),
  'free_units?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
    ),
  'paid_units?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
    ),
  'per_package_size?': type('number.integer').describe(
    'The quantity of units included, defined for Package or Percentage charge model.',
  ),
  'per_package_unit_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
    ),
  'per_unit_total_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'Total amount of received units to be charged for the Volume or Percentage charge model.',
    ),
  'units?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The total units received in Lago for the Percentage charge model.'),
  'free_events?': type('number.integer').describe(
    'Total number of free events allowed for the Percentage charge model.',
  ),
  'rate?': type('string').describe('Percentage rate applied for the Percentage charge model.'),
  'paid_events?': type('number.integer').describe(
    'Total number of paid events for the Percentage charge model.',
  ),
  'fixed_fee_unit_amount?': type('string').describe(
    'Fixed fee unit price per received paid_event for the Percentage charge model.',
  ),
  'fixed_fee_total_amount?': type('string').describe(
    'Total amount to charge for received paid_events for the Percentage charge model.',
  ),
  'min_max_adjustment_total_amount?': type('string').describe(
    'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
  ),
  'per_unit_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The flat amount for a whole tier, excluding tax, for a `volume` charge model.'),
  'flat_unit_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The unit price, excluding tax, for a specific tier of a `volume` charge model.'),
})

export type FeeAmountDetails = typeof FeeAmountDetailsSchema.infer

export const BaseAppliedTaxSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the applied tax, created by Lago.'),
  lago_tax_id: type('string.uuid | null').describe(
    'Unique identifier of the tax, created by Lago.',
  ),
  tax_name: type('string').describe('Name of the tax.'),
  tax_code: type('string').describe(
    'Unique code used to identify the tax associated with the API request.',
  ),
  tax_rate: type('number').describe('The percentage rate of the tax'),
  tax_description: type('string | null').describe('Internal description of the tax'),
  amount_cents: type('number.integer').describe('Amount of the tax'),
  amount_currency: CurrencySchema.describe('Currency of the tax'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
  ),
})

export type BaseAppliedTax = typeof BaseAppliedTaxSchema.infer

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type FeeAppliedTaxObject = typeof FeeAppliedTaxObjectSchema.infer

export const PricingUnitDetailsObjectSchema = type({
  lago_pricing_unit_id: type('string.uuid').describe(
    'Unique identifier of the pricing unit, created by Lago.',
  ),
  pricing_unit_code: type('string').describe('The code of the pricing unit.'),
  short_name: type('string').describe(
    'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
  ),
  amount_cents: type('number.integer').describe('The amount in cents in the pricing unit.'),
  precise_amount_cents: type('string').describe('The precise amount in cents in the pricing unit.'),
  unit_amount_cents: type('number.integer').describe(
    'The unit amount in cents in the pricing unit.',
  ),
  precise_unit_amount: type('string').describe('The precise unit amount in the pricing unit.'),
  conversion_rate: type('string').describe(
    "The conversion rate from pricing units to the plan's currency.",
  ),
})

export type PricingUnitDetailsObject = typeof PricingUnitDetailsObjectSchema.infer

export const PresentationBreakdownsObjectSchema = type(
  type({
    'presentation_by?': type({ '[string]': 'string' }).describe(
      'Key value list of event properties used for presentation grouping.',
    ),
    'units?': type('string').describe(
      'The number of units consumed for a specific presentation group.',
    ),
  }),
)
  .array()
  .describe(
    'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  )

export type PresentationBreakdownsObject = typeof PresentationBreakdownsObjectSchema.infer

export const FeeObjectSchema = type({
  'lago_id?': type('string.uuid | null').describe(
    "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
  ),
  'lago_charge_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the charge that the fee belongs to',
  ),
  'lago_charge_filter_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the charge filter that the fee belongs to',
  ),
  'lago_fixed_charge_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the fixed charge that the fee belongs to',
  ),
  'lago_invoice_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the invoice that the fee belongs to',
  ),
  'lago_true_up_fee_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
  ),
  'lago_true_up_parent_fee_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
  ),
  'lago_original_fee_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
  ),
  'lago_subscription_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'lago_customer_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'external_customer_id?': type('string | null').describe(
    'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'external_subscription_id?': type('string | null').describe(
    'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  amount_cents: type('number.integer').describe(
    'The cost of this specific fee, excluding any applicable taxes.',
  ),
  'precise_amount?': type('string').describe(
    'The cost of this specific fee, excluding any applicable taxes, with precision.',
  ),
  'precise_total_amount?': type('string').describe(
    'The cost of this specific fee, including any applicable taxes, with precision.',
  ),
  amount_currency: CurrencySchema.describe(
    "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
  ),
  taxes_amount_cents: type('number.integer').describe(
    'The cost of the tax associated with this specific fee.',
  ),
  'taxes_precise_amount?': type('string').describe(
    'The cost of the tax associated with this specific fee, with precision.',
  ),
  taxes_rate: type('number').describe('The tax rate associated with this specific fee.'),
  units: type('string').describe(
    'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
  ),
  precise_unit_amount: type('string').describe(
    'The unit amount of the fee per unit, with precision.',
  ),
  total_aggregated_units: type('string | null').describe(
    'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
  ),
  total_amount_cents: type('number.integer').describe(
    'The cost of this specific fee, including any applicable taxes.',
  ),
  total_amount_currency: CurrencySchema.describe(
    'The currency of this specific fee, including any applicable taxes.',
  ),
  'events_count?': type('number.integer | null').describe(
    'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
  ),
  pay_in_advance: type('boolean').describe(
    'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
  ),
  invoiceable: type('boolean').describe(
    'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
  ),
  'from_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
    ),
  'to_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
    ),
  payment_status: type("'pending' | 'succeeded' | 'failed' | 'refunded'").describe(
    'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
  ),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
    ),
  'succeeded_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
    ),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
    ),
  'refunded_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
    ),
  'event_transaction_id?': type('string | null').describe(
    'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
  ),
  'description?': type('string | null').describe('The description of the fee.'),
  'precise_coupons_amount_cents?': type('string').describe(
    'The coupon amount applied to the fee, with precision.',
  ),
  sub_total_excluding_taxes_amount_cents: type('number.integer').describe(
    'The sub total of the fee excluding taxes, in cents.',
  ),
  sub_total_excluding_taxes_precise_amount_cents: type('string').describe(
    'The sub total of the fee excluding taxes, with precision.',
  ),
  'amount_details?': FeeAmountDetailsSchema.describe(
    'List of all unit amount details for calculating the fee.',
  ),
  'self_billed?': type('boolean').describe(
    'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
  ),
  item: type({
    type: type(
      "'charge' | 'fixed_charge' | 'add_on' | 'subscription' | 'credit' | 'commitment'",
    ).describe(
      'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
    ),
    code: type('string').describe(
      'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
    ),
    name: type('string').describe(
      'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
    ),
    description: type('string | null').describe(
      'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
    ),
    invoice_display_name: type('string').describe(
      "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
    ),
    filter_invoice_display_name: type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
    ),
    filters: type(type({ '[string]': 'string[]' }))
      .or('null')
      .describe('Key value list of event properties'),
    lago_item_id: type('string.uuid').describe(
      'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
    ),
    item_type: type("'AddOn' | 'BillableMetric' | 'Subscription' | 'WalletTransaction'").describe(
      'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
    ),
    grouped_by: type({ '[string]': 'string' }).describe(
      'Key value list of event properties aggregated by the charge model',
    ),
  }).describe('Item attached to the fee'),
  'applied_taxes?': type(FeeAppliedTaxObjectSchema).array().describe('List of fee applied taxes'),
  'pricing_unit_details?': type(PricingUnitDetailsObjectSchema)
    .or('null')
    .describe(
      'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
    ),
  'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
})

export type FeeObject = typeof FeeObjectSchema.infer

export const CreditNoteItemObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "The credit note's item unique identifier, created by Lago.",
  ),
  amount_cents: type('number.integer').describe(
    "The credit note's item amount, expressed in cents.",
  ),
  precise_amount_cents: type('string').describe(
    "The credit note's item amount, expressed in cents, with precision.",
  ),
  amount_currency: CurrencySchema.describe("The credit note's item currency."),
  fee: FeeObjectSchema.describe('The fee object related to the credit note item.'),
})

export type CreditNoteItemObject = typeof CreditNoteItemObjectSchema.infer

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type CreditNoteAppliedTaxObject = typeof CreditNoteAppliedTaxObjectSchema.infer

export const TimezoneOrNullSchema = type(
  type.enumerated(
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
  ),
).or('null')

export type TimezoneOrNull = typeof TimezoneOrNullSchema.infer

export const CustomerBillingConfigurationSchema = type({
  'invoice_grace_period?': type('number.integer | null').describe(
    'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
  ),
  'subscription_invoice_issuing_date_anchor?': type(
    "'current_period_end' | 'next_period_start' | null",
  ).describe(
    "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
  ),
  'subscription_invoice_issuing_date_adjustment?': type(
    "'align_with_finalization_date' | 'keep_anchor' | null",
  ).describe(
    'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
  ),
  'payment_provider?': type(
    "'stripe' | 'adyen' | 'cashfree' | 'flutterwave' | 'gocardless' | 'moneyhash' | null",
  ).describe(
    'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
  ),
  'payment_provider_code?': type('string | null').describe(
    'Unique code used to identify a payment provider connection.',
  ),
  'document_locale?': type('string | null').describe(
    'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
  ),
  'provider_payment_methods?': type('string[] | null').describe(
    'Specifies the available payment methods that can be used for this customer when `payment_provider` is set to `stripe`. The `provider_payment_methods` field is an array that allows multiple payment options to be defined. If this field is not explicitly set, the payment methods will be set to `card`. For now, possible values are `card`, `sepa_debit`, `us_bank_account`, `bacs_debit`, `boleto`, `link`, `crypto` and `customer_balance`. Note that when `link` is selected, `card` should also be provided in the array. When `customer_balance` is selected, no other payment can be selected.',
  ),
}).describe(
  'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
)

export type CustomerBillingConfiguration = typeof CustomerBillingConfigurationSchema.infer

export const CustomerBillingConfigurationObjectSchema = type(
  CustomerBillingConfigurationSchema,
).and(
  type({
    'provider_customer_id?': type('string | null').describe(
      "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
    ),
    invoice_grace_period: 'unknown',
    subscription_invoice_issuing_date_anchor: 'unknown',
    subscription_invoice_issuing_date_adjustment: 'unknown',
    payment_provider: 'unknown',
    payment_provider_code: 'unknown',
    document_locale: 'unknown',
  }).describe(
    'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
  ),
)

export type CustomerBillingConfigurationObject =
  typeof CustomerBillingConfigurationObjectSchema.infer

export const AddressSchema = type({
  'address_line1?': type('string | null').describe('The first line of the shipping address'),
  'address_line2?': type('string | null').describe('The second line of the shipping address'),
  'city?': type('string | null').describe("The city of the customer's shipping address"),
  'country?': CountryOrNullSchema.describe(
    "Country code of the customer's shipping address. Format must be ISO 3166 (alpha-2)",
  ),
  'state?': type('string | null').describe("The state of the customer's shipping address"),
  'zipcode?': type('string | null').describe("The zipcode of the customer's shipping address"),
}).describe('The shipping address of the customer.')

export type Address = typeof AddressSchema.infer

export const CustomerMetadataSchema = type({
  lago_id: type('string.uuid').describe(
    'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
  ),
  key: type('string').describe('The metadata object key'),
  value: type('string').describe('The metadata object value'),
  display_in_invoice: type('boolean').describe(
    'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
  ),
}).describe(
  'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
)

export type CustomerMetadata = typeof CustomerMetadataSchema.infer

export const CustomerBaseObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  ),
  sequential_id: type('number.integer').describe(
    "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
  ),
  slug: type('string').describe(
    "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
  ),
  external_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  billing_entity_code: type('string').describe(
    'The unique code of the billing entity associated with the customer.',
  ),
  address_line1: type('string | null').describe('The first line of the billing address'),
  address_line2: type('string | null').describe('The second line of the billing address'),
  applicable_timezone: TimezoneSchema.describe(
    "The customer's applicable timezone, used for billing purposes in their local time.",
  ),
  city: type('string | null').describe("The city of the customer's billing address"),
  country: CountryOrNullSchema.describe(
    "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
  ),
  currency: CurrencyOrNullSchema.describe('Currency of the customer. Format must be ISO 4217'),
  email: type('string.email | null').describe('The email of the customer'),
  legal_name: type('string | null').describe('The legal company name of the customer'),
  legal_number: type('string | null').describe('The legal company number of the customer'),
  logo_url: type('string | null').describe('The logo URL of the customer'),
  name: type('string | null').describe('The full name of the customer'),
  firstname: type('string | null').describe('First name of the customer'),
  lastname: type('string | null').describe('Last name of the customer'),
  account_type: type("'customer' | 'partner'").describe(
    'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
  ),
  customer_type: type("'company' | 'individual' | null").describe(
    'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
  ),
  phone: type('string | null').describe('The phone number of the customer'),
  state: type('string | null').describe("The state of the customer's billing address"),
  tax_identification_number: type('string | null').describe(
    'The tax identification number of the customer',
  ),
  timezone: TimezoneOrNullSchema.describe(
    "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
  ),
  url: type('string | null').describe('The custom website URL of the customer'),
  zipcode: type('string | null').describe("The zipcode of the customer's billing address"),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
    ),
  net_payment_term: type('number.integer | null').describe(
    '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
  ),
  external_salesforce_id: type('string | null').describe(
    'The customer ID within the Salesforce system',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
  ),
  finalize_zero_amount_invoice: type("'inherit' | 'skip' | 'finalize'").describe(
    'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
  ),
  skip_invoice_custom_sections: type('boolean').describe(
    'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
  ),
  billing_configuration: CustomerBillingConfigurationObjectSchema,
  shipping_address: AddressSchema,
  metadata: type(CustomerMetadataSchema).array(),
})

export type CustomerBaseObject = typeof CustomerBaseObjectSchema.infer

export const IntegrationCustomerSchema = type({
  lago_id: type('string.uuid').describe(
    'A unique identifier for the integration customer object in the Lago application.',
  ),
  type: type("'netsuite' | 'anrok' | 'avalara' | 'xero' | 'hubspot' | 'salesforce'").describe(
    'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
  ),
  integration_code: type('string').describe(
    'Unique code used to identify an integration connection.',
  ),
  code: type('string | null').describe(
    'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
  ),
  is_default: type('boolean').describe(
    'Whether this integration customer is the default one of its category for the customer.',
  ),
  category: type("'payment' | 'tax' | 'accounting' | 'crm' | null").describe(
    'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
  ),
  external_customer_id: type('string | null').describe(
    "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
  ),
  'sync_with_provider?': type('boolean | null').describe(
    "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
  ),
  'subsidiary_id?': type('string').describe(
    'This optional field is needed only when working with `netsuite` connection.',
  ),
  'targeted_object?': type('string | null').describe(
    'This optional field is present only when working with `hubspot` connection.',
  ),
  'email?': type('string | null').describe(
    'This optional field is present only when working with `hubspot` connection.',
  ),
}).describe(
  'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
)

export type IntegrationCustomer = typeof IntegrationCustomerSchema.infer

export const CustomerObjectSchema = type(CustomerBaseObjectSchema).and(
  type({ 'integration_customers?': type(IntegrationCustomerSchema).array() }),
)

export type CustomerObject = typeof CustomerObjectSchema.infer

export const MetadataObjectSchema = type(type({ '[string]': 'string | null' }))
  .or('null')
  .describe(
    'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
  )

export type MetadataObject = typeof MetadataObjectSchema.infer

export const CreditNoteErrorDetailsObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'The credit note error details unique identifier, created by Lago.',
  ),
  error_code: type(
    "'not_provided' | 'tax_error' | 'tax_voiding_error' | 'invoice_generation_error'",
  ).describe('The type of the error.'),
  details: type({}).describe('The details of the error.'),
})

export type CreditNoteErrorDetailsObject = typeof CreditNoteErrorDetailsObjectSchema.infer

export const CreditNoteObjectSchema = type({
  lago_id: type('string.uuid').describe('The credit note unique identifier, created by Lago.'),
  billing_entity_code: type('string').describe(
    'The unique code of the billing entity associated with the credit note.',
  ),
  sequential_id: type('number.integer').describe(
    'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
  ),
  number: type('string').describe('The credit note unique number.'),
  lago_invoice_id: type('string.uuid').describe(
    'Unique identifier assigned to the invoice that the credit note belongs to',
  ),
  invoice_number: type('string').describe('The invoice unique number, related to the credit note.'),
  purchase_order_number: type('string | null').describe(
    'The purchase order number of the invoice the credit note belongs to.',
  ),
  issuing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
  ),
  credit_status: type("'available' | 'consumed' | 'voided' | null").describe(
    'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
  ),
  refund_status: type("'pending' | 'succeeded' | 'failed' | null").describe(
    'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
  ),
  reason: type(
    "'duplicated_charge' | 'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'other'",
  ).describe(
    'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
  ),
  description: type('string | null').describe('The description of the credit note.'),
  currency: CurrencySchema.describe('The currency of the credit note.'),
  total_amount_cents: type('number.integer').describe(
    'The total amount of the credit note, expressed in cents.',
  ),
  precise_total_amount_cents: type('string').describe(
    'The total amount of the credit note, expressed in cents, with precision.',
  ),
  taxes_amount_cents: type('number.integer').describe(
    'The tax amount of the credit note, expressed in cents.',
  ),
  precise_taxes_amount_cents: type('string').describe(
    'The tax amount of the credit note, expressed in cents, with precision.',
  ),
  taxes_rate: type('number').describe('The tax rate associated with this specific credit note.'),
  sub_total_excluding_taxes_amount_cents: type('number.integer').describe(
    'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
  ),
  balance_amount_cents: type('number.integer').describe(
    'The remaining credit note amount, expressed in cents.',
  ),
  credit_amount_cents: type('number.integer').describe(
    'The credited amount of the credit note, expressed in cents.',
  ),
  refund_amount_cents: type('number.integer').describe(
    'The refunded amount of the credit note, expressed in cents.',
  ),
  offset_amount_cents: type('number.integer').describe(
    'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
  ),
  coupons_adjustment_amount_cents: type('number.integer').describe(
    'The pro-rated amount of the coupons applied to the source invoice.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
  ),
  file_url: type('string | null').describe(
    'The PDF file of the credit note. It is `null` while no PDF has been generated.',
  ),
  xml_url: type('string | null').describe(
    'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
  ),
  'items?': type(CreditNoteItemObjectSchema).array().describe("Array of credit note's items."),
  'applied_taxes?': type(CreditNoteAppliedTaxObjectSchema).array(),
  self_billed: type('boolean').describe(
    'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
  ),
  'customer?': CustomerObjectSchema,
  'metadata?': MetadataObjectSchema,
  'error_details?': type(CreditNoteErrorDetailsObjectSchema)
    .array()
    .describe(
      'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
    ),
})

export type CreditNoteObject = typeof CreditNoteObjectSchema.infer

export const CreditNotesPaginatedSchema = type({
  credit_notes: type(CreditNoteObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type CreditNotesPaginated = typeof CreditNotesPaginatedSchema.infer

export const MetadataInputSchema = type({ '[string]': 'string | null' }).describe(
  'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
)

export type MetadataInput = typeof MetadataInputSchema.infer

export const CreditNoteCreateInputSchema = type({
  credit_note: type({
    invoice_id: type('string.uuid').describe('The invoice unique identifier, created by Lago.'),
    'reason?': type(
      "'duplicated_charge' | 'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'other' | null",
    ).describe(
      'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
    ),
    'description?': type('string').describe('The description of the credit note.'),
    'credit_amount_cents?': type('number.integer | null').describe(
      "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
    ),
    'refund_amount_cents?': type('number.integer | null').describe(
      "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
    ),
    'offset_amount_cents?': type('number.integer | null').describe(
      "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
    ),
    items: type(
      type({
        fee_id: type('string.uuid').describe('The fee unique identifier, created by Lago.'),
        amount_cents: type('number.integer').describe(
          'This is the amount of the credit note item excluding taxes, expressed in cents.',
        ),
      }),
    )
      .array()
      .describe("The list of credit note's items."),
    'metadata?': MetadataInputSchema,
  }),
})

export type CreditNoteCreateInput = typeof CreditNoteCreateInputSchema.infer

export const CreditNoteExtendedObjectSchema = type(CreditNoteObjectSchema).and(
  type({ 'customer?': CustomerObjectSchema }),
)

export type CreditNoteExtendedObject = typeof CreditNoteExtendedObjectSchema.infer

export const CreditNoteExtendedSchema = type({ credit_note: CreditNoteExtendedObjectSchema })

export type CreditNoteExtended = typeof CreditNoteExtendedSchema.infer

export const CreditNoteUpdateInputSchema = type({
  credit_note: type({
    'refund_status?': type("'pending' | 'succeeded' | 'failed'").describe(
      'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
    ),
    'metadata?': MetadataInputSchema.describe(
      'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
    ),
  }),
})

export type CreditNoteUpdateInput = typeof CreditNoteUpdateInputSchema.infer

export const CreditNoteSchema = type({ credit_note: CreditNoteObjectSchema })

export type CreditNote = typeof CreditNoteSchema.infer

export const CreditNoteEstimateInputSchema = type({
  credit_note: type({
    invoice_id: type('string.uuid').describe('The invoice unique identifier, created by Lago.'),
    items: type(
      type({
        fee_id: type('string.uuid').describe('The fee unique identifier, created by Lago.'),
        amount_cents: type('number.integer').describe(
          'The amount of the credit note item, expressed in cents.',
        ),
      }),
    )
      .array()
      .describe("The list of credit note's items."),
  }),
})

export type CreditNoteEstimateInput = typeof CreditNoteEstimateInputSchema.infer

export const CreditNoteEstimatedSchema = type({
  estimated_credit_note: type({
    lago_invoice_id: type('string.uuid').describe(
      'Unique identifier assigned to the invoice that the credit note belongs to',
    ),
    invoice_number: type('string').describe(
      'The invoice unique number, related to the credit note.',
    ),
    currency: CurrencySchema.describe('The currency of the credit note.'),
    taxes_amount_cents: type('number.integer').describe(
      'The tax amount of the credit note, expressed in cents.',
    ),
    precise_taxes_amount_cents: type('string').describe(
      'The precise tax amount of the credit note, expressed in cents with decimal precision.',
    ),
    taxes_rate: type('number').describe('The tax rate associated with this specific credit note.'),
    sub_total_excluding_taxes_amount_cents: type('number.integer').describe(
      'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
    ),
    max_creditable_amount_cents: type('number.integer').describe(
      'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
    ),
    max_refundable_amount_cents: type('number.integer').describe(
      'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
    ),
    max_offsettable_amount_cents: type('number.integer').describe(
      'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
    ),
    coupons_adjustment_amount_cents: type('number.integer').describe(
      'The pro-rated amount of the coupons applied to the source invoice.',
    ),
    precise_coupons_adjustment_amount_cents: type('string').describe(
      'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
    ),
    items: type(
      type({
        amount_cents: type('number.integer').describe(
          "The credit note's item amount, expressed in cents.",
        ),
        lago_fee_id: type('string.uuid | null').describe(
          "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
        ),
      }),
    )
      .array()
      .describe("Array of credit note's items."),
    applied_taxes: type(
      type({
        'lago_tax_id?': type('string.uuid').describe(
          'Unique identifier of the tax, created by Lago.',
        ),
        'tax_name?': type('string').describe('Name of the tax.'),
        'tax_code?': type('string').describe(
          'Unique code used to identify the tax associated with the API request.',
        ),
        'tax_rate?': type('number').describe('The percentage rate of the tax'),
        'tax_description?': type('string').describe('Internal description of the tax'),
        'base_amount_cents?': 'number.integer',
        'amount_cents?': type('number.integer').describe('Amount of the tax'),
        'amount_currency?': CurrencySchema.describe('Currency of the tax'),
      }),
    ).array(),
  }),
})

export type CreditNoteEstimated = typeof CreditNoteEstimatedSchema.infer

export const CreditNoteMetadataRequestSchema = type({ 'metadata?': MetadataInputSchema })

export type CreditNoteMetadataRequest = typeof CreditNoteMetadataRequestSchema.infer

export const CreditNoteMetadataResponseSchema = type({ metadata: MetadataObjectSchema })

export type CreditNoteMetadataResponse = typeof CreditNoteMetadataResponseSchema.infer

export const ErrorDetailObjectSchema = type({
  lago_id: type('string.uuid | null').describe(
    "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
  ),
  error_code: type('string').describe(
    'Code that specifies part of the application / connection, where the error originally happened',
  ),
  details: type({ '[string]': 'string' }).describe(
    'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
  ),
})

export type ErrorDetailObject = typeof ErrorDetailObjectSchema.infer

export const CustomerObjectExtendedSchema = type(CustomerObjectSchema).and(
  type({
    'metadata?': type(CustomerMetadataSchema).array(),
    'taxes?': type(TaxObjectSchema).array().describe('List of customer taxes'),
    'applicable_invoice_custom_sections?': type(InvoiceCustomSectionObjectSchema)
      .array()
      .describe("The customer's invoice custom sections used for generating invoices."),
    'error_details?': type(ErrorDetailObjectSchema)
      .array()
      .describe(
        'List of errors with details that might have been raised while processing background actions for the customer',
      ),
  }),
)

export type CustomerObjectExtended = typeof CustomerObjectExtendedSchema.infer

export const CustomersPaginatedSchema = type({
  customers: type(CustomerObjectExtendedSchema).array(),
  meta: PaginationMetaSchema,
})

export type CustomersPaginated = typeof CustomersPaginatedSchema.infer

export const CustomerBillingConfigurationInputSchema = type(CustomerBillingConfigurationSchema).and(
  type({
    'provider_customer_id?': type('string').describe(
      "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
    ),
    'sync?': type('boolean').describe(
      'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
    ),
    'sync_with_provider?': type('boolean').describe(
      "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
    ),
  }).describe(
    'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
  ),
)

export type CustomerBillingConfigurationInput = typeof CustomerBillingConfigurationInputSchema.infer

export const CustomerCreateInputSchema = type({
  customer: type({
    external_id: type('string').describe(
      'The customer external unique identifier (provided by your own application)',
    ),
    'billing_entity_code?': type('string | null').describe(
      'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
    ),
    'address_line1?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    )
      .or('null')
      .describe('The first line of the billing address (500 characters max).'),
    'address_line2?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    )
      .or('null')
      .describe('The second line of the billing address (500 characters max).'),
    'city?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe("The city of the customer's billing address (255 characters max)."),
    'country?': CountryOrNullSchema.describe(
      "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
    ),
    'currency?': CurrencyOrNullSchema.describe('Currency of the customer. Format must be ISO 4217'),
    'email?': type('string.email | null').describe('The email of the customer'),
    'legal_name?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('The legal company name of the customer (255 characters max).'),
    'legal_number?': type('string | null').describe('The legal company number of the customer'),
    'logo_url?': type('string | null').describe('The logo URL of the customer'),
    'name?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('The full name of the customer (255 characters max).'),
    'firstname?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('First name of the customer (255 characters max).'),
    'lastname?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Last name of the customer (255 characters max).'),
    'account_type?': type("'customer' | 'partner'").describe(
      'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
    ),
    'customer_type?': type("'company' | 'individual' | null").describe(
      'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
    ),
    'phone?': type('string | null').describe('The phone number of the customer'),
    'state?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe("The state of the customer's billing address (255 characters max)."),
    'tax_codes?': TaxCodesSchema,
    'tax_identification_number?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('The tax identification number of the customer (255 characters max).'),
    'timezone?': TimezoneOrNullSchema.describe(
      "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone. This is a premium feature, the value is ignored without a premium license.",
    ),
    'url?': type('string | null').describe('The custom website URL of the customer'),
    'zipcode?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe("The zipcode of the customer's billing address (255 characters max)."),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
      ),
    'net_payment_term?': type('number.integer >= 0 & number.integer <= 365 | null').describe(
      "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
    ),
    'external_salesforce_id?': type('string | null').describe(
      'The customer ID within the Salesforce system',
    ),
    'finalize_zero_amount_invoice?': type("'inherit' | 'skip' | 'finalize'").describe(
      'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
    ),
    'billing_configuration?': CustomerBillingConfigurationInputSchema,
    'shipping_address?': type(AddressSchema)
      .and(
        type({
          'address_line1?': 'unknown',
          'address_line2?': 'unknown',
          'city?': 'unknown',
          'state?': 'unknown',
          'zipcode?': 'unknown',
        }),
      )
      .describe(
        'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
      ),
    'integration_customers?': type(
      type({
        'id?': type('string.uuid').describe(
          'A unique identifier for the integration customer object in the Lago application.',
        ),
        'integration_type?': type(
          "'netsuite' | 'anrok' | 'avalara' | 'xero' | 'hubspot' | 'salesforce'",
        ).describe(
          'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
        ),
        'integration_code?': type('string').describe(
          'Unique code used to identify an integration connection.',
        ),
        'code?': type('string').describe(
          'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
        ),
        'external_customer_id?': type('string').describe(
          "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
        ),
        'sync_with_provider?': type('boolean').describe(
          "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        ),
        'subsidiary_id?': type('string').describe(
          'This optional field is needed only when working with `netsuite` connection.',
        ),
        'targeted_object?': type('string | null').describe(
          'This optional field is needed only when working with `hubspot` connection.',
        ),
      }),
    )
      .array()
      .describe(
        'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
      ),
    'metadata?': type(
      type(
        type({
          'id?': type('string.uuid').describe(
            'Identifier for the metadata object, only required when updating a key-value pair',
          ),
          key: type('string')
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe(
              'The metadata object key (20 characters max). It must be unique for the customer.',
            ),
          value: type('string')
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
            .describe('The metadata object value (100 characters max).'),
          'display_in_invoice?': type('boolean').describe(
            'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
          ),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 5'))
      .describe(
        'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format. A customer can hold up to 5 key-value pairs.',
      ),
    'skip_invoice_custom_sections?': type('boolean').describe(
      'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
    ),
    'invoice_custom_section_codes?': type('string[]').describe(
      'List of unique codes identifying the invoice custom sections.',
    ),
  }),
})

export type CustomerCreateInput = typeof CustomerCreateInputSchema.infer

export const CustomerSchema = type({ customer: CustomerObjectExtendedSchema })

export type Customer = typeof CustomerSchema.infer

export const InvoiceBaseObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  ),
  billing_entity_code: type('string').describe(
    'The unique code of the billing entity the invoice was issued from.',
  ),
  sequential_id: type('number.integer | null').describe(
    "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
  ),
  number: type('string').describe(
    'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
  ),
  purchase_order_number: type('string | null').describe(
    'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
  ),
  issuing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when the invoice was issued. It is provided in the ISO 8601 date format.'),
  payment_dispute_lost_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
    ),
  payment_due_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The payment due date for the invoice, specified in the ISO 8601 date format.'),
  payment_overdue: type('boolean').describe('Specifies if the payment is considered as overdue.'),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
    ),
  net_payment_term: type('number.integer | null').describe(
    '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
  ),
  invoice_type: type(
    "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
  ).describe(
    'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
  ),
  status: type("'draft' | 'finalized' | 'voided' | 'failed' | 'pending' | 'deleted'").describe(
    "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
  ),
  payment_status: type("'pending' | 'succeeded' | 'failed'").describe(
    'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
  ),
  currency: CurrencySchema.describe('The currency of the invoice issued.'),
  fees_amount_cents: type('number.integer').describe(
    'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
  ),
  coupons_amount_cents: type('number.integer').describe(
    'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
  ),
  credit_notes_amount_cents: type('number.integer').describe(
    'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
  ),
  sub_total_excluding_taxes_amount_cents: type('number.integer').describe(
    'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
  ),
  taxes_amount_cents: type('number.integer').describe(
    'The sum of tax amount associated with the invoice, expressed in cents.',
  ),
  sub_total_including_taxes_amount_cents: type('number.integer').describe(
    'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
  ),
  prepaid_credit_amount_cents: type('number.integer').describe(
    'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
  ),
  prepaid_granted_credit_amount_cents: type('number.integer | null').describe(
    'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
  ),
  prepaid_purchased_credit_amount_cents: type('number.integer | null').describe(
    'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
  ),
  progressive_billing_credit_amount_cents: type('number.integer').describe(
    'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
  ),
  progressive_billing_trigger: type("'usage_threshold' | 'wallet_expiration' | null").describe(
    'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
  ),
  total_amount_cents: type('number.integer').describe(
    'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
  ),
  total_paid_amount_cents: type('number.integer').describe(
    'The amount already paid on the invoice, expressed in cents.',
  ),
  total_offsetted_credit_note_amount_cents: type('number.integer').describe(
    'The amount of the invoice settled by finalized credit notes, expressed in cents.',
  ),
  total_due_amount_cents: type('number.integer').describe(
    'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
  ),
  version_number: type('number.integer').describe(
    'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
  ),
  self_billed: type('boolean').describe(
    'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
  ),
  file_url: type('string.url | null').describe(
    'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
  ),
  xml_url: type('string.url | null').describe(
    'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
  ),
  web_url: type('string.url | null').describe(
    'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
  ),
  voided_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
    ),
})

export type InvoiceBaseObject = typeof InvoiceBaseObjectSchema.infer

export const InvoiceMetadataObjectSchema = type({
  'lago_id?': type('string.uuid').describe(
    'Unique identifier assigned to the invoice metadata within the Lago application.',
  ),
  'key?': type('string').describe("Represents the key of the metadata's key-value pair."),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("Represents the value of the metadata's key-value pair (140 characters max)."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
  ),
})

export type InvoiceMetadataObject = typeof InvoiceMetadataObjectSchema.infer

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type InvoiceAppliedTaxObject = typeof InvoiceAppliedTaxObjectSchema.infer

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the applied invoice custom section in the Lago application.',
  ),
  lago_invoice_id: type('string.uuid').describe(
    'Unique identifier of the invoice this custom section is applied to.',
  ),
  code: type('string').describe('Unique code identifying the invoice custom section.'),
  details: type('string').describe('The value shown on the invoice PDF.'),
  display_name: type('string').describe(
    'The name of the invoice custom section displayed on the invoice.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
})

export type InvoiceAppliedInvoiceCustomSectionObject =
  typeof InvoiceAppliedInvoiceCustomSectionObjectSchema.infer

export const UsageThresholdObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the usage threshold created by Lago.',
  ),
  threshold_display_name: type('string | null').describe(
    'The display name of the usage threshold.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount to reach to trigger a `progressive_billing` invoice.',
  ),
  recurring: type('boolean').describe(
    'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
})

export type UsageThresholdObject = typeof UsageThresholdObjectSchema.infer

export const AppliedUsageThresholdObjectSchema = type({
  lifetime_usage_amount_cents: type('number.integer').describe(
    'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
  usage_threshold: UsageThresholdObjectSchema,
})

export type AppliedUsageThresholdObject = typeof AppliedUsageThresholdObjectSchema.infer

export const InvoiceObjectSchema = type(InvoiceBaseObjectSchema).and(
  type({
    'customer?': CustomerObjectSchema.describe(
      'The customer on which the invoice applies. It refers to the customer account or entity associated with the invoice.',
    ),
    'metadata?': type(InvoiceMetadataObjectSchema).array(),
    'applied_taxes?': type(InvoiceAppliedTaxObjectSchema).array(),
    'applied_invoice_custom_sections?': type(InvoiceAppliedInvoiceCustomSectionObjectSchema)
      .array()
      .describe('The invoice custom sections applied to this invoice for PDF generation.'),
    'applied_usage_thresholds?': type(AppliedUsageThresholdObjectSchema).array(),
  }),
)

export type InvoiceObject = typeof InvoiceObjectSchema.infer

export const InvoicesPaginatedSchema = type({
  invoices: type(InvoiceObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type InvoicesPaginated = typeof InvoicesPaginatedSchema.infer

export const PaymentMethodObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'The unique identifier of the payment method, created by Lago.',
  ),
  is_default: type('boolean').describe(
    'Indicates whether this payment method is the default one for the customer.',
  ),
  payment_provider_code: type('string | null').describe(
    'Code of the payment provider associated with this payment method.',
  ),
  payment_provider_name: type('string | null').describe(
    'Human-readable name of the payment provider.',
  ),
  payment_provider_type: type(
    "'adyen' | 'cashfree' | 'gocardless' | 'stripe' | 'flutterwave' | 'moneyhash' | null",
  ).describe(
    'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
  ),
  provider_method_id: type('string').describe(
    'Unique identifier of the payment method within the payment provider.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Timestamp when the payment method was created in Lago's database."),
})

export type PaymentMethodObject = typeof PaymentMethodObjectSchema.infer

export const PaymentObjectSchema = type({
  lago_id: type('string.uuid').describe('The unique identifier of the payment, created by Lago.'),
  lago_customer_id: type('string.uuid').describe(
    'Unique identifier of the customer, created by Lago.',
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  invoice_ids: type('string.uuid[]').describe('List of invoice IDs associated with the payment.'),
  invoice_numbers: type('string[]').describe(
    'List of invoice numbers associated with the payment.',
  ),
  lago_payable_id: type('string.uuid').describe(
    'The unique identifier of the paid resource, created by Lago.',
  ),
  payable_type: type("'Invoice' | 'PaymentRequest'").describe(
    'The type of the paid resource, associated with the `lago_payable_id`.',
  ),
  amount_cents: type('number.integer').describe('The amount of the payment in cents.'),
  amount_currency: CurrencySchema.describe('The currency of the payment amount.'),
  status: type('string').describe(
    'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
  ),
  payment_status: type("'succeeded' | 'failed' | 'pending' | 'processing' | null").describe(
    'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
  ),
  type: type("'manual' | 'provider'").describe('The type of payment.'),
  reference: type('string | null').describe(
    'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
  ),
  payment_provider_code: type('string | null').describe(
    'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
  ),
  payment_provider_type: type(
    "'adyen' | 'cashfree' | 'gocardless' | 'stripe' | 'flutterwave' | 'moneyhash' | null",
  ).describe(
    'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
  ),
  external_payment_id: type('string | null').describe(
    '**Deprecated.** Use `provider_payment_id` instead. It holds the same value.',
  ),
  provider_payment_id: type('string | null').describe(
    'Unique identifier of the payment within the payment provider (if applicable).',
  ),
  provider_customer_id: type('string | null').describe(
    'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
  ),
  next_action: type('unknown').describe(
    'The next action to be taken by the customer to complete the payment. Should usually be empty, except when receiving the `payment.requires_action` webhook.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
  ),
  'payment_method?': PaymentMethodObjectSchema.describe(
    'The payment method used for the payment. It is only sent on the `payment.succeeded` webhook, and only when a payment method is attached to the payment.',
  ),
})

export type PaymentObject = typeof PaymentObjectSchema.infer

export const PaymentsPaginatedSchema = type({
  payments: type(PaymentObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type PaymentsPaginated = typeof PaymentsPaginatedSchema.infer

export const PaymentRequestObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the payment request, created by Lago.',
  ),
  email: type('string.email | null').describe(
    "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
  ),
  amount_cents: type('number.integer').describe(
    'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
  ),
  amount_currency: CurrencySchema.describe('The currency of the payment request.'),
  payment_status: type("'pending' | 'succeeded' | 'failed'").describe(
    'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
  ),
  customer: CustomerBaseObjectSchema.describe(
    'The customer on which the payment request applies. It refers to the customer account or entity associated with the payment request.',
  ),
  invoices: type(InvoiceBaseObjectSchema)
    .array()
    .describe('The overdue invoices the payment request collects the payment for.'),
})

export type PaymentRequestObject = typeof PaymentRequestObjectSchema.infer

export const PaymentRequestsPaginatedSchema = type({
  payment_requests: type(PaymentRequestObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type PaymentRequestsPaginated = typeof PaymentRequestsPaginatedSchema.infer

export const AppliedInvoiceCustomSectionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the applied invoice custom section in the Lago application.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  'invoice_custom_section_id?': type('string.uuid').describe(
    '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
  ),
  invoice_custom_section: InvoiceCustomSectionObjectSchema,
})

export type AppliedInvoiceCustomSectionObject = typeof AppliedInvoiceCustomSectionObjectSchema.infer

export const PaymentMethodReferenceSchema = type({
  'payment_method_type?': type("'provider' | 'manual'").describe(
    'The type of payment method to use.',
  ),
  'payment_method_id?': type('string.uuid').describe(
    'The unique identifier of the payment method (required when using a specific provider payment method).',
  ),
}).describe('Reference to a specific payment method for processing the payment.')

export type PaymentMethodReference = typeof PaymentMethodReferenceSchema.infer

export const SubscriptionActivationRuleObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
  ),
  type: type("'payment'").describe(
    'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
  ),
  timeout_hours: type('number.integer').describe(
    'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
  ),
  status: type(
    "'inactive' | 'pending' | 'satisfied' | 'declined' | 'failed' | 'expired' | 'not_applicable'",
  ).describe(
    'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
  ),
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
})

export type SubscriptionActivationRuleObject = typeof SubscriptionActivationRuleObjectSchema.infer

export const SubscriptionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
  ),
  external_id: type('string').describe(
    'The subscription external unique identifier (provided by your own application).',
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  'billing_entity_code?': type('string').describe(
    'The code of the billing entity associated with the subscription.',
  ),
  billing_time: type("'calendar' | 'anniversary'").describe(
    'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
  ),
  name: type('string | null').describe(
    "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
  ),
  plan_code: type('string').describe(
    'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
  ),
  plan_amount_cents: type('number.integer').describe(
    'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
  ),
  plan_amount_currency: CurrencySchema.describe(
    "The currency of the related plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
  ),
  status: type("'active' | 'canceled' | 'incomplete' | 'pending' | 'terminated'").describe(
    'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
  ),
  canceled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
  started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
  ending_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
    ),
  subscription_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  terminated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
    ),
  previous_plan_code: type('string | null').describe(
    'The code identifying the previous plan associated with this subscription.',
  ),
  next_plan_code: type('string | null').describe(
    'The code identifying the next plan in the case of a downgrade.',
  ),
  downgrade_plan_date: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date when the plan will be downgraded, represented in ISO 8601 date format.'),
  trial_ended_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when the free trial is ended, represented in ISO 8601 date format.'),
  current_billing_period_started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the current billing period started, represented in ISO 8601 date format.',
    ),
  current_billing_period_ending_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the current billing period ends, represented in ISO 8601 date format.',
    ),
  on_termination_credit_note: type("'credit' | 'refund' | 'offset' | 'skip' | null").describe(
    'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
  ),
  on_termination_invoice: type("'generate' | 'skip'").describe(
    'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
  ),
  'applied_invoice_custom_sections?': type(AppliedInvoiceCustomSectionObjectSchema)
    .array()
    .describe(
      'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
    ),
  payment_method: PaymentMethodReferenceSchema.describe(
    'The payment method assigned to this subscription for processing payments.',
  ),
  consolidate_invoice: type('boolean').describe(
    "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
  ),
  progressive_billing_disabled: type('boolean').describe(
    'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
  ),
  cancellation_reason: type("'payment_failed' | 'timeout' | 'manual' | null").describe(
    'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
  ),
  activated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
    ),
  activation_rules: type(SubscriptionActivationRuleObjectSchema)
    .array()
    .describe(
      'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
    ),
  purchase_order_number: type('string | null').describe(
    'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
  ),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
    ),
})

export type SubscriptionObject = typeof SubscriptionObjectSchema.infer

export const SubscriptionsPaginatedSchema = type({
  subscriptions: type(SubscriptionObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type SubscriptionsPaginated = typeof SubscriptionsPaginatedSchema.infer

export const WalletFeeTypeEnumSchema = type(
  "'charge' | 'subscription' | 'commitment' | 'fixed_charge' | 'credit'",
).describe(
  'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
)

export type WalletFeeTypeEnum = typeof WalletFeeTypeEnumSchema.infer

export const WalletRecurringTransactionRuleSchema = type({
  lago_id: type('string.uuid').describe(
    'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
  ),
  trigger: type("'interval' | 'threshold'").describe(
    'The trigger. Possible values are `interval` or `threshold`.',
  ),
  method: type("'fixed' | 'target'").describe(
    'The method used for recurring top-up. Possible values are `fixed` or `target`.',
  ),
  interval: type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly' | null").describe(
    'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
  ),
  status: type("'active' | 'terminated'").describe(
    'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
  ),
  threshold_credits: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
    ),
  paid_credits: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of paid credits. Required only if there is no granted credits.'),
  granted_credits: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of free granted credits. Required only if there is no paid credits.'),
  grants_target_top_up: type('boolean | null').describe(
    'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
  ),
  started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
  target_ongoing_balance: type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe(
      'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  expiration_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  invoice_requires_successful_payment: type('boolean').describe(
    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  ),
  transaction_metadata: type(
    type({
      'key?': type('string').describe('The unique identifier for the attribute.'),
      'value?': type('string').describe('The value associated with the key.'),
    }),
  )
    .array()
    .describe(
      'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
    ),
  transaction_name: type('string | null').describe(
    'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
  ),
  ignore_paid_top_up_limits: type('boolean').describe(
    'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
  ),
  applied_invoice_custom_sections: type(AppliedInvoiceCustomSectionObjectSchema)
    .array()
    .describe(
      'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
    ),
  payment_method: PaymentMethodReferenceSchema.describe(
    'The payment method assigned to this recurring transaction rule for processing top-up payments.',
  ),
  purchase_order_number: type('string | null').describe(
    "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
  ),
}).describe('Object that represents rule for wallet recurring transactions.')

export type WalletRecurringTransactionRule = typeof WalletRecurringTransactionRuleSchema.infer

export const WalletObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  billing_entity_code: type('string').describe(
    'The code of the billing entity associated with the wallet.',
  ),
  status: type("'active' | 'terminated'").describe(
    'The status of the wallet. Possible values are `active` or `terminated`.',
  ),
  currency: CurrencySchema.describe('The currency of the wallet.'),
  name: type('string | null').describe('The name of the wallet.'),
  code: type('string | null').describe('The code of the wallet.'),
  priority: type('number.integer >= 1 & number.integer <= 50').describe(
    'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
  ),
  rate_amount: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
    ),
  credits_balance: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
    ),
  balance_cents: type('number.integer').describe(
    'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
  ),
  consumed_credits: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of consumed credits.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  expiration_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  last_balance_sync_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  last_consumed_credit_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  terminated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  invoice_requires_successful_payment: type('boolean').describe(
    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  ),
  'invoice_usage_on_expiration?': type('boolean').describe(
    'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
  ),
  'applies_to?': type({
    'fee_types?': type(WalletFeeTypeEnumSchema)
      .array()
      .describe(
        "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
      ),
    'billable_metric_codes?': type('string[]').describe(
      "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
    ),
  }).describe(
    'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
  ),
  'recurring_transaction_rules?': type(WalletRecurringTransactionRuleSchema)
    .array()
    .describe(
      'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
    ),
  ongoing_balance_cents: type('number.integer').describe(
    'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
  ),
  ongoing_usage_balance_cents: type('number.integer').describe(
    'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
  ),
  credits_ongoing_balance: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
    ),
  credits_ongoing_usage_balance: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
    ),
  paid_top_up_min_amount_cents: type('number.integer | null').describe(
    'The minimum amount, in cents, of a single paid top-up transaction.',
  ),
  paid_top_up_max_amount_cents: type('number.integer | null').describe(
    'The maximum amount, in cents, of a single paid top-up transaction.',
  ),
  'applied_invoice_custom_sections?': type(AppliedInvoiceCustomSectionObjectSchema)
    .array()
    .describe('The invoice custom sections applied to invoices generated by this wallet.'),
  payment_method: PaymentMethodReferenceSchema.describe(
    'The payment method assigned to this wallet for processing top-up payments.',
  ),
  purchase_order_number: type('string | null').describe(
    'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
  ),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
    ),
  'metadata?': MetadataObjectSchema,
})

export type WalletObject = typeof WalletObjectSchema.infer

export const WalletsPaginatedSchema = type({
  wallets: type(WalletObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type WalletsPaginated = typeof WalletsPaginatedSchema.infer

export const InvoiceCustomSectionInputSchema = type({
  'skip_invoice_custom_sections?': type('boolean').describe(
    'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
  ),
  'invoice_custom_section_codes?': type('string[]').describe(
    'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
  ),
}).describe(
  'Configuration for invoice custom sections to apply to invoices generated by this resource.',
)

export type InvoiceCustomSectionInput = typeof InvoiceCustomSectionInputSchema.infer

export const WalletBaseInputSchema = type({
  'name?': type('string | null').describe('The name of the wallet.'),
  'code?': type('string | null').describe('The code of the wallet.'),
  'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
    'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
  ),
  'rate_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
    ),
  'currency?': CurrencySchema.describe(
    "The currency of the wallet. Required when the customer has no currency yet. When omitted, the wallet uses the customer's currency. When provided on a customer without a currency, it also sets the customer's currency.",
  ),
  'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe('The number of paid credits. Required only if there is no granted credits.'),
  'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe('The number of free granted credits. Required only if there is no paid credits.'),
  'billing_entity_code?': type('string').describe(
    "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
  ),
  'expiration_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    ),
  'invoice_requires_successful_payment?': type('boolean').describe(
    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  ),
  'invoice_usage_on_expiration?': type('boolean').describe(
    'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
  ),
  'transaction_metadata?': type(
    type(
      type({
        'key?': type('string').describe('The unique identifier for the attribute.'),
        'value?': type('string').describe('The corresponding value for the key.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
    ),
  'transaction_name?': type('string | null').describe(
    'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
  ),
  'transaction_priority?': type('number.integer >= 1 & number.integer <= 50').describe(
    'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
  ),
  'purchase_order_number?': type('string | null').describe(
    'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
  ),
  'payment_term?': type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
    ),
  'applies_to?': type(
    type({
      'fee_types?': type(type(WalletFeeTypeEnumSchema).array())
        .or('null')
        .describe(
          "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
        ),
      'billable_metric_codes?': type('string[] | null').describe(
        "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
      ),
    }),
  )
    .or('null')
    .describe(
      'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
    ),
  'paid_top_up_min_amount_cents?': type('number.integer | null').describe(
    'The minimum amount, in cents, of a single paid top-up transaction.',
  ),
  'paid_top_up_max_amount_cents?': type('number.integer | null').describe(
    'The maximum amount, in cents, of a single paid top-up transaction.',
  ),
  'ignore_paid_top_up_limits_on_creation?': type('boolean | null').describe(
    'If set to true, the wallet will ignore paid top-up limits on creation.',
  ),
  'invoice_custom_section?': InvoiceCustomSectionInputSchema,
  'recurring_transaction_rules?': type(
    type(
      type({
        'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
          .or('null')
          .describe('The number of paid credits used for recurring top-up.'),
        'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
          .or('null')
          .describe('The number of free granted credits used for recurring top-up.'),
        'grants_target_top_up?': type('boolean | null').describe(
          'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
        ),
        'method?': type("'fixed' | 'target'").describe(
          'The method used for recurring top-up. Possible values are `fixed` or `target`.',
        ),
        trigger: type("'interval' | 'threshold'").describe(
          'The trigger. Possible values are `interval` or `threshold`.',
        ),
        'interval?': type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
          'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
        ),
        'started_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          ),
        'expiration_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
          ),
        'threshold_credits?': type('string')
          .and(/^[0-9]+.?[0-9]*$/)
          .describe(
            'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
          ),
        'target_ongoing_balance?': type('string')
          .and(/^[0-9]+.?[0-9]*$/)
          .describe(
            'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
          ),
        'invoice_requires_successful_payment?': type('boolean').describe(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        'transaction_metadata?': type(
          type({
            'key?': type('string').describe('The unique identifier for the attribute.'),
            'value?': type('string').describe('The value associated with the key.'),
          }),
        )
          .array()
          .describe(
            'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
          ),
        'transaction_name?': type('string | null').describe(
          'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        ),
        'purchase_order_number?': type('string | null').describe(
          "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
        ),
        'ignore_paid_top_up_limits?': type('boolean').describe(
          'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        ),
        'invoice_custom_section?': InvoiceCustomSectionInputSchema,
        'payment_method?': PaymentMethodReferenceSchema.describe(
          'Optional payment method to use for processing recurring top-up payments.',
        ),
      }).describe('Object that represents rule for wallet recurring transactions.'),
    ).array(),
  )
    .or('null')
    .describe(
      'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
    ),
  'payment_method?': PaymentMethodReferenceSchema.describe(
    'Optional payment method to use for processing wallet top-up payments.',
  ),
  'metadata?': MetadataInputSchema,
}).describe(
  'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
)

export type WalletBaseInput = typeof WalletBaseInputSchema.infer

export const CustomerWalletCreateInputSchema = type({ wallet: WalletBaseInputSchema })

export type CustomerWalletCreateInput = typeof CustomerWalletCreateInputSchema.infer

export const WalletSchema = type({ wallet: WalletObjectSchema })

export type Wallet = typeof WalletSchema.infer

export const WalletUpdateInputSchema = type({
  wallet: type({
    'name?': type('string | null').describe('The name of the wallet.'),
    'code?': type('string | null').describe('The code of the wallet.'),
    'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
      'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
    ),
    'expiration_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
      ),
    'invoice_requires_successful_payment?': type('boolean').describe(
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    ),
    'invoice_usage_on_expiration?': type('boolean').describe(
      'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
    ),
    'paid_top_up_min_amount_cents?': type('number.integer | null').describe(
      'The minimum amount, in cents, of a single paid top-up transaction.',
    ),
    'paid_top_up_max_amount_cents?': type('number.integer | null').describe(
      'The maximum amount, in cents, of a single paid top-up transaction.',
    ),
    'billing_entity_code?': type('string').describe(
      'The code of the billing entity associated with the wallet.',
    ),
    'purchase_order_number?': type('string | null').describe(
      'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
    ),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
      ),
    'invoice_custom_section?': InvoiceCustomSectionInputSchema,
    'recurring_transaction_rules?': type(
      type({
        'lago_id?': type('string.uuid').describe(
          'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
        ),
        trigger: type("'interval' | 'threshold'").describe(
          'The trigger. Possible values are `interval` or `threshold`.',
        ),
        'method?': type("'fixed' | 'target'").describe(
          'The method used for recurring top-up. Possible values are `fixed` or `target`.',
        ),
        'interval?': type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
          'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
        ),
        'threshold_credits?': type('string')
          .and(/^[0-9]+.?[0-9]*$/)
          .describe(
            'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
          ),
        'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
          .or('null')
          .describe('The number of paid credits. Required only if there is no granted credits.'),
        'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
          .or('null')
          .describe(
            'The number of free granted credits. Required only if there is no paid credits.',
          ),
        'grants_target_top_up?': type('boolean | null').describe(
          'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
        ),
        'started_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          ),
        'expiration_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
          ),
        'target_ongoing_balance?': type('string')
          .and(/^[0-9]+.?[0-9]*$/)
          .describe(
            'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
          ),
        'invoice_requires_successful_payment?': type('boolean').describe(
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        ),
        'transaction_metadata?': type(
          type({
            'key?': type('string').describe('The unique identifier for the attribute.'),
            'value?': type('string').describe('The value associated with the key.'),
          }),
        )
          .array()
          .describe(
            'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
          ),
        'transaction_name?': type('string | null').describe(
          'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        ),
        'purchase_order_number?': type('string | null').describe(
          "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
        ),
        'ignore_paid_top_up_limits?': type('boolean').describe(
          'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        ),
        'invoice_custom_section?': InvoiceCustomSectionInputSchema,
        'payment_method?': PaymentMethodReferenceSchema.describe(
          'Optional payment method to use for processing recurring top-up payments.',
        ),
      }).describe('Object that represents rule for wallet recurring transactions.'),
    )
      .array()
      .describe(
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
      ),
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing wallet top-up payments.',
    ),
    'applies_to?': type(
      type({
        'fee_types?': type(type(WalletFeeTypeEnumSchema).array())
          .or('null')
          .describe(
            "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
          ),
        'billable_metric_codes?': type('string[] | null').describe(
          "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
        ),
      }),
    )
      .or('null')
      .describe(
        'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      ),
    'metadata?': MetadataInputSchema,
  }),
})

export type WalletUpdateInput = typeof WalletUpdateInputSchema.infer

export const WalletMetadataResponseSchema = type({ metadata: MetadataObjectSchema })

export type WalletMetadataResponse = typeof WalletMetadataResponseSchema.infer

export const AlertThresholdBaseObjectSchema = type({
  'code?': type('string | null').describe(
    'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
  ),
  'notify_on?': type("'triggered' | 'resolved'")
    .array()
    .describe(
      'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
    ),
  'recurring?': type('boolean').describe(
    'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
  ),
})

export type AlertThresholdBaseObject = typeof AlertThresholdBaseObjectSchema.infer

export const AlertThresholdObjectSchema = type(AlertThresholdBaseObjectSchema).and(
  type({
    value: type('string')
      .and(/^-?[0-9]+(\.[0-9]+)?$/)
      .describe(
        'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
      ),
    code: 'unknown',
    recurring: 'unknown',
    notify_on: 'unknown',
  }),
)

export type AlertThresholdObject = typeof AlertThresholdObjectSchema.infer

export const WalletAlertObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the alert, created by Lago.'),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  external_subscription_id: type('null').describe(
    'Always null. An alert returned by the wallet endpoints is never attached to a subscription.',
  ),
  lago_wallet_id: type('string.uuid').describe('Unique identifier of the wallet, created by Lago.'),
  wallet_code: type('string').describe(
    'The wallet external unique identifier (provided by your own application).',
  ),
  billable_metric: type('null').describe(
    'Always null. A wallet alert is never based on a billable metric.',
  ),
  alert_type: type(
    "'wallet_balance_amount' | 'wallet_credits_balance' | 'wallet_ongoing_balance_amount' | 'wallet_credits_ongoing_balance'",
  ).describe('The type of alert.'),
  code: type('string').describe('Unique code used to identify the alert.'),
  name: type('string | null').describe('The name of the alert.'),
  direction: type("'increasing' | 'decreasing'").describe(
    'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
  ),
  previous_value: type('string').describe(
    'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
  ),
  last_processed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    ),
  thresholds: type(AlertThresholdObjectSchema)
    .array()
    .describe('Array of thresholds associated with the alert.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the alert was created.'),
})

export type WalletAlertObject = typeof WalletAlertObjectSchema.infer

export const WalletAlertsSchema = type({
  alerts: type(WalletAlertObjectSchema).array(),
  'meta?': PaginationMetaSchema,
})

export type WalletAlerts = typeof WalletAlertsSchema.infer

export const AlertThresholdInputSchema = type(AlertThresholdBaseObjectSchema).and(
  type({
    value: type('number | string').describe(
      'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    ),
  }),
)

export type AlertThresholdInput = typeof AlertThresholdInputSchema.infer

export const AlertBaseInputSchema = type({
  'code?': type('string').describe('Unique code used to identify the alert.'),
  'name?': type('string | null').describe('The name of the alert.'),
  'thresholds?': type(type(AlertThresholdInputSchema).array())
    .and(type('unknown[] <= 20'))
    .describe(
      'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
    ),
})

export type AlertBaseInput = typeof AlertBaseInputSchema.infer

export const WalletAlertCreateInputSchema = type({
  alert: type(AlertBaseInputSchema).and(
    type({
      alert_type: type(
        "'wallet_balance_amount' | 'wallet_credits_balance' | 'wallet_ongoing_balance_amount' | 'wallet_credits_ongoing_balance'",
      ).describe('The type of alert.'),
      code: type('string').describe('Unique code used to identify the alert.'),
      'name?': type('string | null').describe('The name of the alert.'),
      thresholds: 'unknown',
    }),
  ),
})

export type WalletAlertCreateInput = typeof WalletAlertCreateInputSchema.infer

export const WalletAlertBatchCreateInputSchema = type({
  alerts: type(
    type(AlertBaseInputSchema).and(
      type({
        alert_type: type(
          "'wallet_balance_amount' | 'wallet_credits_balance' | 'wallet_ongoing_balance_amount' | 'wallet_credits_ongoing_balance'",
        ).describe('The type of alert.'),
        code: type('string').describe('Unique code used to identify the alert.'),
        'name?': type('string | null').describe('The name of the alert.'),
        thresholds: 'unknown',
      }),
    ),
  )
    .array()
    .describe(
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    ),
})

export type WalletAlertBatchCreateInput = typeof WalletAlertBatchCreateInputSchema.infer

export const WalletAlertSchema = type({ alert: WalletAlertObjectSchema })

export type WalletAlert = typeof WalletAlertSchema.infer

export const WalletAlertUpdateInputSchema = type({
  alert: type(AlertBaseInputSchema).and(
    type({
      'code?': type('string').describe('Unique code used to identify the alert.'),
      'name?': type('string | null').describe('The name of the alert.'),
    }),
  ),
})

export type WalletAlertUpdateInput = typeof WalletAlertUpdateInputSchema.infer

export const UsagePricingUnitDetailsObjectSchema = type(
  type({
    amount_cents: type('number.integer').describe('The amount in cents in the pricing unit.'),
    short_name: type('string').describe('The short name of the pricing unit.'),
    conversion_rate: type('string').describe(
      "The conversion rate from pricing units to the plan's currency.",
    ),
  }),
)
  .or('null')
  .describe('Details about the pricing unit used for charge usage.')

export type UsagePricingUnitDetailsObject = typeof UsagePricingUnitDetailsObjectSchema.infer

export const ChargeModelEnumSchema = type(
  "'dynamic' | 'graduated' | 'graduated_percentage' | 'package' | 'percentage' | 'standard' | 'volume'",
).describe(
  'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
)

export type ChargeModelEnum = typeof ChargeModelEnumSchema.infer

export const CustomerChargeFiltersUsageObjectSchema = type(
  type({
    units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The number of units consumed for a specific charge filter related to a charge item.',
      ),
    total_aggregated_units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      ),
    amount_cents: type('number.integer').describe(
      'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
    ),
    events_count: type('number.integer').describe(
      'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
    ),
    'pricing_unit_details?': UsagePricingUnitDetailsObjectSchema,
    values: type(type({ '[string]': 'string[]' }))
      .or('null')
      .describe(
        'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      ),
    'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
  }),
)
  .array()
  .describe('Array of filter objects, representing multiple dimensions for a charge item.')

export type CustomerChargeFiltersUsageObject = typeof CustomerChargeFiltersUsageObjectSchema.infer

export const CustomerChargeGroupedUsageObjectSchema = type(
  type({
    amount_cents: type('number.integer').describe(
      'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
    ),
    events_count: type('number.integer').describe(
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe('The number of units consumed for a specific group related to a charge item.'),
    total_aggregated_units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      ),
    'pricing_unit_details?': UsagePricingUnitDetailsObjectSchema,
    grouped_by: type({ '[string]': 'string' }).describe(
      'Key value list of event properties aggregated by the charge model',
    ),
    'filters?': CustomerChargeFiltersUsageObjectSchema,
    'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
  }),
)
  .array()
  .describe(
    'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  )

export type CustomerChargeGroupedUsageObject = typeof CustomerChargeGroupedUsageObjectSchema.infer

export const CustomerChargeUsageObjectSchema = type({
  units: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of units consumed by the customer for a specific charge item.'),
  total_aggregated_units: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
    ),
  events_count: type('number.integer').describe(
    'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
  ),
  amount_currency: CurrencySchema.describe(
    'The currency of a usage item consumed by the customer.',
  ),
  'pricing_unit_details?': UsagePricingUnitDetailsObjectSchema,
  charge: type({
    lago_id: type('string.uuid').describe(
      "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
    ),
    code: type('string').describe('The code of the charge, unique within the plan.'),
    charge_model: ChargeModelEnumSchema,
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    ),
  }).describe('Object listing all the properties for a specific charge item.'),
  billable_metric: type({
    lago_id: type('string.uuid').describe(
      "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
    ),
    name: type('string').describe('The name of the billable metric used for this charge.'),
    code: type('string').describe('The code of the billable metric used for this charge.'),
    aggregation_type: type(
      "'count_agg' | 'sum_agg' | 'max_agg' | 'unique_count_agg' | 'weighted_sum_agg' | 'latest_agg'",
    ).describe('The aggregation type of the billable metric used for this charge.'),
  }).describe('The related billable metric object.'),
  'filters?': CustomerChargeFiltersUsageObjectSchema,
  'grouped_usage?': CustomerChargeGroupedUsageObjectSchema,
  'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
})

export type CustomerChargeUsageObject = typeof CustomerChargeUsageObjectSchema.infer

export const CustomerUsageObjectSchema = type({
  from_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  ),
  to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  ),
  issuing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of creation of the invoice.'),
  lago_invoice_id: type('string.uuid | null').describe(
    'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
  ),
  currency: CurrencySchema.describe("The currency of the customer's current usage."),
  amount_cents: type('number.integer').describe('The amount in cents, tax excluded.'),
  taxes_amount_cents: type('number.integer').describe('The tax amount in cents.'),
  total_amount_cents: type('number.integer').describe('The total amount in cents, tax included.'),
  charges_usage: type(CustomerChargeUsageObjectSchema)
    .array()
    .describe(
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    ),
})

export type CustomerUsageObject = typeof CustomerUsageObjectSchema.infer

export const CustomerUsageSchema = type({ customer_usage: CustomerUsageObjectSchema })

export type CustomerUsage = typeof CustomerUsageSchema.infer

export const ProjectedUsagePricingUnitDetailsObjectSchema = type(
  type({
    amount_cents: type('number.integer').describe('The amount in cents in the pricing unit.'),
    projected_amount_cents: type('number.integer').describe(
      'The projected amount in cents in the pricing unit.',
    ),
    short_name: type('string').describe('The short name of the pricing unit.'),
    conversion_rate: type('string').describe(
      "The conversion rate from pricing units to the plan's currency.",
    ),
  }),
)
  .or('null')
  .describe('Details about the pricing unit used for charge usage.')

export type ProjectedUsagePricingUnitDetailsObject =
  typeof ProjectedUsagePricingUnitDetailsObjectSchema.infer

export const CustomerProjectedChargeFiltersUsageObjectSchema = type(
  type({
    units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The number of units consumed for a specific charge filter related to a charge item.',
      ),
    projected_units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
      ),
    amount_cents: type('number.integer').describe(
      'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
    ),
    projected_amount_cents: type('number.integer').describe(
      'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
    ),
    events_count: type('number.integer').describe(
      'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
    ),
    'pricing_unit_details?': ProjectedUsagePricingUnitDetailsObjectSchema,
    values: type(type({ '[string]': 'string[]' }))
      .or('null')
      .describe(
        'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      ),
    'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
    'projected_presentation_breakdowns?': PresentationBreakdownsObjectSchema,
  }),
)
  .array()
  .describe('Array of filter objects, representing multiple dimensions for a charge item.')

export type CustomerProjectedChargeFiltersUsageObject =
  typeof CustomerProjectedChargeFiltersUsageObjectSchema.infer

export const CustomerProjectedChargeGroupedUsageObjectSchema = type(
  type({
    amount_cents: type('number.integer').describe(
      'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
    ),
    projected_amount_cents: type('number.integer').describe(
      'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
    ),
    events_count: type('number.integer').describe(
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    ),
    units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe('The number of units consumed for a specific group related to a charge item.'),
    projected_units: type('string')
      .and(/^[0-9]+.?[0-9]*$/)
      .describe(
        'The projected number of units that can be consumed for a specific group related to a charge item.',
      ),
    'pricing_unit_details?': ProjectedUsagePricingUnitDetailsObjectSchema,
    grouped_by: type({ '[string]': 'string' }).describe(
      'Key value list of event properties aggregated by the charge model',
    ),
    'filters?': CustomerProjectedChargeFiltersUsageObjectSchema,
    'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
    'projected_presentation_breakdowns?': PresentationBreakdownsObjectSchema,
  }),
)
  .array()
  .describe(
    'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  )

export type CustomerProjectedChargeGroupedUsageObject =
  typeof CustomerProjectedChargeGroupedUsageObjectSchema.infer

export const CustomerProjectedChargeUsageObjectSchema = type({
  units: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of units consumed by the customer for a specific charge item.'),
  projected_units: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The projected number of units that can be consumed by the customer for a specific charge item.',
    ),
  events_count: type('number.integer').describe(
    'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
  ),
  projected_amount_cents: type('number.integer').describe(
    'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
  ),
  amount_currency: CurrencySchema.describe(
    'The currency of a usage item consumed by the customer.',
  ),
  'pricing_unit_details?': ProjectedUsagePricingUnitDetailsObjectSchema,
  charge: type({
    lago_id: type('string.uuid').describe(
      "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
    ),
    charge_model: ChargeModelEnumSchema,
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    ),
  }).describe('Object listing all the properties for a specific charge item.'),
  billable_metric: type({
    lago_id: type('string.uuid').describe(
      "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
    ),
    name: type('string').describe('The name of the billable metric used for this charge.'),
    code: type('string').describe('The code of the billable metric used for this charge.'),
    aggregation_type: type(
      "'count_agg' | 'sum_agg' | 'max_agg' | 'unique_count_agg' | 'weighted_sum_agg' | 'latest_agg'",
    ).describe('The aggregation type of the billable metric used for this charge.'),
  }).describe('The related billable metric object.'),
  'filters?': CustomerProjectedChargeFiltersUsageObjectSchema,
  grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
  'presentation_breakdowns?': PresentationBreakdownsObjectSchema,
  'projected_presentation_breakdowns?': PresentationBreakdownsObjectSchema,
})

export type CustomerProjectedChargeUsageObject =
  typeof CustomerProjectedChargeUsageObjectSchema.infer

export const CustomerProjectedUsageObjectSchema = type({
  from_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  ),
  to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  ),
  issuing_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of creation of the invoice.'),
  lago_invoice_id: type('string.uuid | null').describe(
    'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
  ),
  currency: CurrencySchema.describe("The currency of the customer's current usage."),
  amount_cents: type('number.integer').describe('The amount in cents, tax excluded.'),
  projected_amount_cents: type('number.integer').describe(
    'The projected amount in cents, tax excluded.',
  ),
  taxes_amount_cents: type('number.integer').describe('The tax amount in cents.'),
  total_amount_cents: type('number.integer').describe('The total amount in cents, tax included.'),
  charges_usage: type(CustomerProjectedChargeUsageObjectSchema)
    .array()
    .describe(
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    ),
})

export type CustomerProjectedUsageObject = typeof CustomerProjectedUsageObjectSchema.infer

export const CustomerProjectedUsageSchema = type({
  customer_projected_usage: CustomerProjectedUsageObjectSchema,
})

export type CustomerProjectedUsage = typeof CustomerProjectedUsageSchema.infer

export const CustomerPastUsageSchema = type({
  usage_periods: type(CustomerUsageObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type CustomerPastUsage = typeof CustomerPastUsageSchema.infer

export const AttributedUsageChargeUsageObjectSchema = type({
  lago_charge_id: type('string.uuid').describe('Unique identifier of the charge, created by Lago.'),
  charge_code: type('string').describe('Code of the charge.'),
  billable_metric_code: type('string').describe('Code of the billable metric of the charge.'),
  lago_charge_filter_id: type('string.uuid | null').describe(
    'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
  ),
  charge_filter_values: type(type({ '[string]': 'string[]' }))
    .or('null')
    .describe(
      'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
    ),
  charge_filter_invoice_display_name: type('string | null').describe(
    'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
  ),
  units: type('string')
    .and(/^-?[0-9]+(\.[0-9]+)?$/)
    .describe('Number of units consumed, sent as a decimal string.'),
  amount_cents: type('number.integer | null').describe(
    'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
  ),
  precise_amount_cents: type(type('string').and(/^-?[0-9]+(\.[0-9]+)?$/))
    .or('null')
    .describe(
      'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
    ),
  events_count: type('number.integer').describe('Number of events.'),
})

export type AttributedUsageChargeUsageObject = typeof AttributedUsageChargeUsageObjectSchema.infer

export const AttributedUsageRowObjectSchema = type({
  value: type('string').describe(
    'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
  ),
  rank: type('number.integer').describe(
    'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
  ),
  amount_cents: type('number.integer | null').describe(
    'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
  ),
  precise_amount_cents: type(type('string').and(/^-?[0-9]+(\.[0-9]+)?$/))
    .or('null')
    .describe(
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    ),
  events_count: type('number.integer').describe('Number of events.'),
  split_charge_units: type(type('string').and(/^-?[0-9]+(\.[0-9]+)?$/))
    .or('null')
    .describe(
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    ),
  charges_usage: type(AttributedUsageChargeUsageObjectSchema)
    .array()
    .describe(
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    ),
})

export type AttributedUsageRowObject = typeof AttributedUsageRowObjectSchema.infer

export const AttributedUsageTotalsObjectSchema = type({
  amount_cents: type('number.integer | null').describe(
    'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
  ),
  precise_amount_cents: type(type('string').and(/^-?[0-9]+(\.[0-9]+)?$/))
    .or('null')
    .describe(
      'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    ),
  events_count: type('number.integer').describe('Number of events.'),
  split_charge_units: type(type('string').and(/^-?[0-9]+(\.[0-9]+)?$/))
    .or('null')
    .describe(
      'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    ),
  charges_usage: type(AttributedUsageChargeUsageObjectSchema)
    .array()
    .describe(
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    ),
})

export type AttributedUsageTotalsObject = typeof AttributedUsageTotalsObjectSchema.infer

export const AttributedUsageObjectSchema = type({
  lago_subscription_id: type('string.uuid').describe(
    'Unique identifier of the subscription, created by Lago.',
  ),
  external_subscription_id: type('string').describe(
    'Unique identifier of the subscription in your application.',
  ),
  group_by: type('string').describe('Code of the usage attribution type the usage is grouped by.'),
  basis: type("'units' | 'amount'").describe(
    'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
  ),
  from_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the period of the usage, in UTC.'),
  to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the period of the usage, in UTC.'),
  currency: CurrencySchema,
  split_filters_count: type('number.integer | null').describe(
    'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
  ),
  rows: type(AttributedUsageRowObjectSchema)
    .array()
    .describe('Usage of each attribution value of the page, ordered by rank.'),
  unattributed: AttributedUsageTotalsObjectSchema.describe(
    'Usage of the events that carry no value for the `group_by` usage attribution type.',
  ),
  totals: AttributedUsageTotalsObjectSchema.describe(
    'Usage of the whole level, attributed and unattributed, for all pages. A `search_term` does not narrow the totals.',
  ),
})

export type AttributedUsageObject = typeof AttributedUsageObjectSchema.infer

export const AttributedUsageSchema = type({
  attributed_usage: AttributedUsageObjectSchema,
  meta: PaginationMetaSchema,
})

export type AttributedUsage = typeof AttributedUsageSchema.infer

export const ApiErrorAttributedUsageQueryLimitSchema = type({
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  error: 'string',
  code: type("'too_many_groups' | 'query_timeout' | 'memory_limit_exceeded'").describe(
    'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
  ),
})

export type ApiErrorAttributedUsageQueryLimit = typeof ApiErrorAttributedUsageQueryLimitSchema.infer

export const CustomerCheckoutUrlSchema = type({
  lago_customer_id: type('string').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  payment_provider: type('string').describe('The Payment Provider name linked to the Customer.'),
  'payment_provider_code?': type('string').describe('Code of the payment provider'),
  'checkout_url?': type('string').describe(
    'The new generated Payment Provider Checkout URL for the Customer.',
  ),
})

export type CustomerCheckoutUrl = typeof CustomerCheckoutUrlSchema.infer

export const PaymentMethodsPaginatedSchema = type({
  payment_methods: type(PaymentMethodObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type PaymentMethodsPaginated = typeof PaymentMethodsPaginatedSchema.infer

export const PaymentMethodSchema = type({ payment_method: PaymentMethodObjectSchema })

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const EventObjectSchema = type({
  lago_id: type('string | null').describe(
    "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
  ),
  transaction_id: type('string').describe(
    'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
  ),
  lago_customer_id: type('string.uuid | null').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  ),
  code: type('string').describe(
    'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  ),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
  ),
  precise_total_amount_cents: type('string | null').describe(
    'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
  ),
  properties: type({
    'operation_type?': type("'add' | 'remove' | null").describe(
      'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
    ),
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['operation_type'].includes(key) ||
          type('string | number.integer | number').allows(value),
      ),
    )
    .describe(
      'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    ),
  lago_subscription_id: type('string.uuid | null').describe(
    "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
  ),
  external_subscription_id: type('string').describe(
    'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
  ),
  created_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
    ),
})

export type EventObject = typeof EventObjectSchema.infer

export const EventsPaginatedSchema = type({
  events: type(EventObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type EventsPaginated = typeof EventsPaginatedSchema.infer

export const EventInputObjectSchema = type({
  transaction_id: type('string').describe(
    'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
  ),
  external_subscription_id: type('string').describe(
    'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
  ),
  code: type('string').describe(
    'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  ),
  'timestamp?': type('number.integer | string').describe(
    'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
  ),
  'precise_total_amount_cents?': type('string | null').describe(
    'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
  ),
  'properties?': type(
    type({
      'operation_type?': type("'add' | 'remove' | null").describe(
        'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
      ),
      'target_wallet_code?': type('string | null').describe(
        'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
      ),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['operation_type', 'target_wallet_code'].includes(key) ||
          type('string | number.integer | number').allows(value),
      ),
    ),
  )
    .or('null')
    .describe(
      'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    ),
})

export type EventInputObject = typeof EventInputObjectSchema.infer

export const EventInputSchema = type({ event: EventInputObjectSchema })

export type EventInput = typeof EventInputSchema.infer

export const EventCreatedSchema = type({
  event: type(EventObjectSchema).and(
    type({
      'lago_customer_id?': type('null').describe(
        'The value will always be null in this response as the event processing is done asynchronously',
      ),
      'lago_subscription_id?': type('null').describe(
        'The value will always be null in this response as the event processing is done asynchronously',
      ),
    }),
  ),
})

export type EventCreated = typeof EventCreatedSchema.infer

export const EventBatchInputSchema = type({
  events: type(type(EventInputObjectSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
    ),
})

export type EventBatchInput = typeof EventBatchInputSchema.infer

export const EventsCreatedSchema = type({
  events: type(
    type(EventObjectSchema).and(
      type({
        'lago_customer_id?': type('null').describe(
          'The value will always be null in this response as the event processing is done asynchronously',
        ),
        'lago_subscription_id?': type('null').describe(
          'The value will always be null in this response as the event processing is done asynchronously',
        ),
      }),
    ),
  ).array(),
})

export type EventsCreated = typeof EventsCreatedSchema.infer

export const EventEstimateFeesInputSchema = type({
  event: type({
    code: type('string').describe(
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    ),
    external_subscription_id: type('string').describe(
      'The unique identifier of the subscription within your application.',
    ),
    'precise_total_amount_cents?': type('string | null').describe(
      'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
    ),
    'properties?': type({
      'target_wallet_code?': type('string | null').describe(
        'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
      ),
      '+': 'delete',
    }).describe(
      'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required. Any property of the targeted billable metric can be sent here, in addition to the documented fields below.',
    ),
  }),
})

export type EventEstimateFeesInput = typeof EventEstimateFeesInputSchema.infer

export const FeesSchema = type({ fees: type(FeeObjectSchema).array() })

export type Fees = typeof FeesSchema.infer

export const EventEstimateInstantFeesInputObjectSchema = type({
  code: type('string').describe(
    'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  ),
  external_subscription_id: type('string').describe(
    'The unique identifier of the subscription within your application.',
  ),
  'properties?': type({}).describe(
    'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
  ),
  'transaction_id?': type('string | null').describe(
    'This field represents a unique identifier for the event.',
  ),
})

export type EventEstimateInstantFeesInputObject =
  typeof EventEstimateInstantFeesInputObjectSchema.infer

export const EventEstimateInstantFeesInputSchema = type({
  event: EventEstimateInstantFeesInputObjectSchema,
})

export type EventEstimateInstantFeesInput = typeof EventEstimateInstantFeesInputSchema.infer

export const FeeEstimateObjectSchema = type({
  'lago_id?': 'null',
  'lago_charge_id?': type('string.uuid').describe(
    'Unique identifier assigned to the charge that the fee belongs to',
  ),
  'lago_charge_filter_id?': type('string.uuid | null').describe(
    'Unique identifier assigned to the charge filter that the fee belongs to',
  ),
  'lago_invoice_id?': 'null',
  'lago_true_up_fee_id?': 'null',
  'lago_true_up_parent_fee_id?': 'null',
  'lago_subscription_id?': type('string.uuid').describe(
    'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'lago_customer_id?': type('string.uuid').describe(
    'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'external_customer_id?': type('string').describe(
    'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  'external_subscription_id?': type('string').describe(
    'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
  ),
  amount_cents: type('string').describe(
    'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
  ),
  'precise_amount?': type('string').describe(
    'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
  ),
  'precise_total_amount?': type('string').describe(
    'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
  ),
  amount_currency: CurrencySchema.describe(
    "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
  ),
  taxes_amount_cents: type('number.integer').describe(
    'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
  ),
  'taxes_precise_amount?': type('number').describe(
    'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
  ),
  taxes_rate: type('number').describe(
    'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
  ),
  units: type('string').describe(
    'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
  ),
  'description?': 'null',
  precise_unit_amount: type('string').describe(
    'The cost of one unit of this specific fee, in cents and with precision.',
  ),
  'precise_coupons_amount_cents?': type('string').describe(
    'The coupon amount applied to the estimated instant fee. It is always `0.0`.',
  ),
  total_amount_cents: type('string').describe(
    'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
  ),
  total_amount_currency: CurrencySchema.describe(
    'The currency of this specific fee, including any applicable taxes.',
  ),
  'events_count?': type('number.integer').describe(
    'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
  ),
  pay_in_advance: type('boolean').describe(
    'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
  ),
  invoiceable: type('boolean').describe(
    'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
  ),
  payment_status: type("'pending'").describe(
    'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
  ),
  'created_at?': 'null',
  'succeeded_at?': 'null',
  'failed_at?': 'null',
  'refunded_at?': 'null',
  'event_transaction_id?': type('string').describe(
    'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
  ),
  'amount_details?': 'null',
  item: type({
    type: type("'charge'").describe('The fee type. The value will be `charge`.'),
    code: type('string').describe(
      'The code of the fee item. It will be the code of the `billable_metric`.',
    ),
    name: type('string').describe(
      'The name of the fee item. It will be the name of the `billable_metric`.',
    ),
    'description?': type('string | null').describe(
      'The description of the fee item. It will be the description of the `billable_metric`.',
    ),
    'invoice_display_name?': type('string').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    ),
    'filter_invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
    ),
    'filters?': type(type({ '[string]': 'string[]' }))
      .or('null')
      .describe('Key value list of event properties'),
    lago_item_id: type('string.uuid').describe(
      'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
    ),
    item_type: type("'BillableMetric'").describe(
      'The type of the fee item. The value is `BillableMetric`.',
    ),
    'grouped_by?': type({ '[string]': 'string' }).describe(
      'Key value list of event properties aggregated by the charge model',
    ),
  }).describe('Item attached to the fee'),
})

export type FeeEstimateObject = typeof FeeEstimateObjectSchema.infer

export const FeesEstimateSchema = type({ fees: type(FeeEstimateObjectSchema).array() })

export type FeesEstimate = typeof FeesEstimateSchema.infer

export const EventBatchEstimateInstantFeesInputSchema = type({
  events: type(EventEstimateInstantFeesInputObjectSchema).array(),
})

export type EventBatchEstimateInstantFeesInput =
  typeof EventBatchEstimateInstantFeesInputSchema.infer

export const EventSchema = type({ event: EventObjectSchema })

export type Event = typeof EventSchema.infer

export const FeesPaginatedSchema = type({
  fees: type(FeeObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type FeesPaginated = typeof FeesPaginatedSchema.infer

export const FeeSchema = type({ fee: FeeObjectSchema })

export type Fee = typeof FeeSchema.infer

export const FeeUpdateInputSchema = type({
  fee: type({
    payment_status: type("'pending' | 'succeeded' | 'failed' | 'refunded'").describe(
      'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
    ),
  }),
})

export type FeeUpdateInput = typeof FeeUpdateInputSchema.infer

export const InvoiceOneOffCreateInputSchema = type({
  invoice: type({
    external_customer_id: type('string').describe(
      'Unique identifier assigned to the customer in your application.',
    ),
    'billing_entity_code?': type('string').describe(
      "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
    ),
    'currency?': CurrencySchema.describe('The currency of the invoice.'),
    'skip_psp?': type('boolean | null').describe(
      'If true, the invoice will be created but not sent to the payment provider.',
    ),
    'purchase_order_number?': type('string | null').describe(
      'The purchase order number to associate with the invoice.',
    ),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
      ),
    fees: type(
      type({
        add_on_code: type('string').describe('The code of the add-on used as invoice item.'),
        'invoice_display_name?': type('string').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        'unit_amount_cents?': type('number.integer | null').describe(
          'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
        ),
        'units?': type(type(type('string').and(/^[0-9]+.?[0-9]*$/)).or('number'))
          .or('null')
          .describe(
            'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
          ),
        'description?': type('string | null').describe(
          'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
        ),
        'from_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        ),
        'to_datetime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        ),
        'tax_codes?': TaxCodesSchema,
      }),
    ).array(),
    'invoice_custom_section?': InvoiceCustomSectionInputSchema,
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing the invoice payment.',
    ),
  }),
})

export type InvoiceOneOffCreateInput = typeof InvoiceOneOffCreateInputSchema.infer

export const BillingPeriodObjectSchema = type({
  lago_subscription_id: type('string.uuid').describe(
    'Unique identifier assigned to the subscription, created by Lago.',
  ),
  external_subscription_id: type('string').describe(
    'Unique identifier assigned to the subscription in your application.',
  ),
  lago_plan_id: type('string.uuid').describe(
    'Unique identifier assigned to the plan, created by Lago.',
  ),
  subscription_from_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
  ),
  subscription_to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
  ),
  charges_from_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
  ),
  charges_to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
  ),
  'fixed_charges_from_datetime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
    ),
  'fixed_charges_to_datetime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
    ),
  invoicing_reason: type(
    "'subscription_starting' | 'subscription_periodic' | 'subscription_terminating' | 'in_advance_charge' | 'in_advance_charge_periodic' | 'progressive_billing'",
  ).describe('The reason explaining why this subscription appears on the invoice.'),
})

export type BillingPeriodObject = typeof BillingPeriodObjectSchema.infer

export const InvoiceObjectExtendedSchema = type(InvoiceObjectSchema).and(
  type({
    'billing_periods?': type(BillingPeriodObjectSchema).array(),
    'credits?': type(CreditObjectSchema).array(),
    'fees?': type(FeeObjectSchema).array(),
    'subscriptions?': type(SubscriptionObjectSchema).array(),
    'error_details?': type(ErrorDetailObjectSchema).array(),
  }),
)

export type InvoiceObjectExtended = typeof InvoiceObjectExtendedSchema.infer

export const InvoiceSchema = type({ invoice: InvoiceObjectExtendedSchema })

export type Invoice = typeof InvoiceSchema.infer

export const InvoiceUpdateInputSchema = type({
  invoice: type({
    'payment_status?': type("'pending' | 'succeeded' | 'failed'").describe(
      'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
    ),
    'metadata?': type(
      type({
        'id?': type('string.uuid').describe(
          'The metadata object identifier. Only required when updating existing metadata.',
        ),
        'key?': type('string').describe('The key in the key-value pair of the metadata.'),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('The value in the key-value pair of the metadata (140 characters max).'),
      }),
    ).array(),
  }),
})

export type InvoiceUpdateInput = typeof InvoiceUpdateInputSchema.infer

export const InvoicePaymentUrlSchema = type({
  'invoice_payment_details?': type({
    'lago_customer_id?': type('string').describe(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    'lago_invoice_id?': type('string').describe(
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
    ),
    'external_customer_id?': type('string').describe(
      'The customer external unique identifier (provided by your own application)',
    ),
    'payment_provider?': type('string').describe(
      'The Payment Provider name linked to the Customer.',
    ),
    'payment_url?': type('string').describe('The generated Payment URL for the Invoice.'),
  }),
}).describe(
  'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
)

export type InvoicePaymentUrl = typeof InvoicePaymentUrlSchema.infer

export const InvoicePreviewInputSchema = type({
  customer: type({
    'address_line1?': type('string').describe('The first line of the billing address'),
    'address_line2?': type('string | null').describe('The second line of the billing address'),
    'city?': type('string').describe("The city of the customer's billing address"),
    'country?': CountrySchema.describe(
      "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
    ),
    'external_id?': type('string').describe(
      'Unique identifier assigned to the customer in your application.',
    ),
    'integration_customers?': type(
      type({
        integration_type: type("'anrok' | 'avalara' | 'xero' | 'hubspot' | 'salesforce'").describe(
          'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
        ),
        integration_code: type('string').describe(
          'Unique code used to identify an integration connection.',
        ),
      }),
    ).array(),
    'name?': type('string').describe('The full name of the customer'),
    'currency?': CurrencySchema.describe('The currency of the invoice.'),
    'shipping_address?': AddressSchema,
    'state?': type('string').describe("The state of the customer's billing address"),
    'zipcode?': type('string').describe("The zipcode of the customer's billing address."),
    'tax_identification_number?': type('string').describe(
      'The tax identification number of the customer',
    ),
    'timezone?': TimezoneSchema.describe(
      "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
    ),
  }),
  'plan_code?': type('string').describe(
    'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
  ),
  'subscription_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  'billing_time?': type("'calendar' | 'anniversary'").describe(
    'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
  ),
  'coupons?': type(
    type({
      'name?': type('string').describe('The name of the coupon.'),
      code: type('string').describe('Unique code used to identify the coupon.'),
      'coupon_type?': type("'fixed_amount' | 'percentage'").describe(
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      ),
      'amount_cents?': type('number.integer | null').describe(
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      ),
      'amount_currency?': CurrencyOrNullSchema.describe(
        'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
      ),
      'percentage_rate?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
        .or('null')
        .describe(
          'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
        ),
      'frequency?': type("'once' | 'recurring' | 'forever'").describe(
        'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
      ),
      'frequency_duration?': type('number.integer | null').describe(
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
      ),
    }),
  ).array(),
  'subscriptions?': type({
    external_ids: type(
      type('string').describe("External identifiers of the customer's subscription."),
    ).array(),
    'plan_code?': type('string').describe(
      'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
    ),
    'terminated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when the subscription is terminated. It should defined in the future.',
    ),
  }),
  'billing_entity_code?': type('string').describe(
    'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
  ),
  'payment_term?': type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
    ),
})

export type InvoicePreviewInput = typeof InvoicePreviewInputSchema.infer

export const InvoiceVoidInputSchema = type({
  'generate_credit_note?': type('boolean').describe(
    'Set to `true` to force voiding the invoice and generate a credit note.',
  ),
  'refund_amount?': type('number.integer >= 0').describe(
    'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
  ),
  'credit_amount?': type('number.integer >= 0').describe(
    "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
  ),
}).describe('Parameters available when voiding an invoice that optionally generate credit notes.')

export type InvoiceVoidInput = typeof InvoiceVoidInputSchema.infer

export const OrderFormStatusEnumSchema = type(
  "'generated' | 'signed' | 'expired' | 'voided'",
).describe(
  "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
)

export type OrderFormStatusEnum = typeof OrderFormStatusEnumSchema.infer

export const OrderFormVoidReasonEnumSchema = type(
  "'manual' | 'expired' | 'invalid' | null",
).describe(
  'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
)

export type OrderFormVoidReasonEnum = typeof OrderFormVoidReasonEnumSchema.infer

export const OrderFormObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the order form, created by Lago.'),
  number: type('string').describe('The unique number assigned to the order form by Lago.'),
  status: OrderFormStatusEnumSchema,
  void_reason: OrderFormVoidReasonEnumSchema,
  expires_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
    ),
  signed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
    ),
  voided_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
    ),
  signed_document_url: type('string.url | null').describe(
    'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
  ),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  lago_customer_id: type('string.uuid').describe(
    'Unique identifier of the customer the order form is addressed to, created by Lago.',
  ),
  lago_quote_id: type('string.uuid').describe(
    'Unique identifier of the quote the order form comes from, created by Lago.',
  ),
  lago_quote_version_id: type('string.uuid').describe(
    'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the order form was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the order form was last updated.'),
})

export type OrderFormObject = typeof OrderFormObjectSchema.infer

export const OrderFormsPaginatedSchema = type({
  order_forms: type(OrderFormObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type OrderFormsPaginated = typeof OrderFormsPaginatedSchema.infer

export const OrderFormSchema = type({ order_form: OrderFormObjectSchema })

export type OrderForm = typeof OrderFormSchema.infer

export const OrderExecutionModeEnumSchema = type("'execute_in_lago' | 'order_only'").describe(
  'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
)

export type OrderExecutionModeEnum = typeof OrderExecutionModeEnumSchema.infer

export const OrderFormMarkAsSignedInputSchema = type({
  'order_form?': type({
    'signed_document?': type('string').describe(
      'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
    ),
    'execution_mode?': OrderExecutionModeEnumSchema.describe(
      'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
    ),
    'execute_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
    ),
  }),
}).describe(
  'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
)

export type OrderFormMarkAsSignedInput = typeof OrderFormMarkAsSignedInputSchema.infer

export const OrderStatusEnumSchema = type("'created' | 'executed' | 'failed'").describe(
  'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
)

export type OrderStatusEnum = typeof OrderStatusEnumSchema.infer

export const QuoteOrderTypeEnumSchema = type(
  "'subscription_creation' | 'subscription_amendment' | 'one_off'",
).describe(
  "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
)

export type QuoteOrderTypeEnum = typeof QuoteOrderTypeEnumSchema.infer

export const OrderExecutionModeEnumOrNullSchema = type(
  "'execute_in_lago' | 'order_only' | null",
).describe(
  'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
)

export type OrderExecutionModeEnumOrNull = typeof OrderExecutionModeEnumOrNullSchema.infer

export const OrderExecutionRecordObjectSchema = type({
  executed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
    ),
  execution_mode: OrderExecutionModeEnumOrNullSchema.describe('The mode the execution ran in.'),
  invoice_id: type('string.uuid | null').describe(
    'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
  ),
  subscription_ids: type('string.uuid[]').describe(
    'Unique identifiers of the subscriptions created by the execution, created by Lago.',
  ),
  terminated_subscription_ids: type('string.uuid[]').describe(
    'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
  ),
  applied_coupon_ids: type('string.uuid[]').describe(
    'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
  ),
  wallet_ids: type('string.uuid[]').describe(
    'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
  ),
  errors: type('string[]').describe(
    'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
  ),
}).describe(
  'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
)

export type OrderExecutionRecordObject = typeof OrderExecutionRecordObjectSchema.infer

export const OrderObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the order, created by Lago.'),
  number: type('string').describe('The unique number assigned to the order by Lago.'),
  status: OrderStatusEnumSchema,
  order_type: QuoteOrderTypeEnumSchema,
  execution_mode: OrderExecutionModeEnumOrNullSchema,
  currency: CurrencyOrNullSchema.describe(
    'The currency the order is denominated in, inherited from the quote version it comes from.',
  ),
  executed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
    ),
  execution_record: OrderExecutionRecordObjectSchema,
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  lago_customer_id: type('string.uuid').describe(
    'Unique identifier of the customer the order was placed for, created by Lago.',
  ),
  lago_order_form_id: type('string.uuid').describe(
    'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the order was last updated.'),
})

export type OrderObject = typeof OrderObjectSchema.infer

export const QuoteBillingItemAddOnObjectSchema = type({
  id: type('string.uuid').describe(
    'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
  ),
  localId: type('string').describe(
    'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  ),
  type: type("'add_on'").describe('The kind of billing item.'),
  payload: type({
    'code?': type('string').describe('Unique code identifying the add-on.'),
    'units?': type('number').describe('The number of units billed. It must be greater than 0.'),
    'unitAmountCents?': type('number.integer').describe(
      'The amount of one unit, in cents, in the currency of the quote version.',
    ),
    'totalAmountCents?': type('number.integer').describe(
      'The total amount billed for the entry, in cents, in the currency of the quote version.',
    ),
    'fromDatetime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The beginning of the period covered by the entry, in UTC (ISO 8601).'),
    'toDatetime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The end of the period covered by the entry, in UTC (ISO 8601).'),
  }).describe(
    'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
  ),
  'overrides?': type({
    'description?': type('string').describe('Overrides the description of the add-on.'),
    'units?': type('number').describe(
      'Overrides the number of units billed. It must be greater than 0.',
    ),
    'unitAmountCents?': type('number.integer').describe(
      'Overrides the amount of one unit, in cents.',
    ),
    'totalAmountCents?': type('number.integer').describe(
      'Overrides the total amount billed for the entry, in cents.',
    ),
    'invoiceDisplayName?': type('string').describe(
      'Overrides the name of the add-on as it appears on the invoice.',
    ),
    'fromDatetime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).'),
    'toDatetime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('Overrides the end of the period covered by the entry, in UTC (ISO 8601).'),
  }).describe(
    'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
  ),
})

export type QuoteBillingItemAddOnObject = typeof QuoteBillingItemAddOnObjectSchema.infer

export const QuoteBillingItemPlanObjectSchema = type({
  id: type('string.uuid').describe(
    'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
  ),
  'localId?': type('string | null').describe(
    'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  ),
  type: type("'plan'").describe('The kind of billing item.'),
  payload: type({
    'code?': type('string').describe('Unique code identifying the plan.'),
    'subscriptionExternalId?': type('string | null').describe(
      'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
    ),
    'subscriptionName?': type('string | null').describe(
      'The name to assign to the subscription created from the entry.',
    ),
    'billingTime?': type("'calendar' | 'anniversary' | null").describe(
      'The billing time of the subscription created from the entry.',
    ),
    'startDate?': type('string | null').describe(
      'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
    ),
    'endDate?': type('string | null').describe(
      "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
    ),
    'paymentMethodId?': type('string.uuid | null').describe(
      'Unique identifier of the payment method to charge for the subscription, created by Lago.',
    ),
    'charges?': type(
      type(
        type({
          'id?': type('string.uuid').describe(
            'Unique identifier of the charge in Lago. It is required to approve the version.',
          ),
          'billableMetric?': type({
            'code?': type('string').describe(
              'Unique code identifying the billable metric. It is required to approve the version.',
            ),
          }).describe('The billable metric the charge is based on.'),
          'chargeModel?': type(
            "'standard' | 'graduated' | 'graduated_percentage' | 'package' | 'percentage' | 'volume' | 'custom' | 'dynamic' | null",
          ).describe('The pricing model of the charge.'),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
      ),
    'fixedCharges?': type(
      type(
        type({
          'id?': type('string.uuid').describe(
            'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
          ),
          'addOn?': type({
            'code?': type('string').describe(
              'Unique code identifying the add-on. It is required to approve the version.',
            ),
          }).describe('The add-on the fixed charge is based on.'),
          'chargeModel?': type("'standard' | 'graduated' | 'volume' | null").describe(
            'The pricing model of the fixed charge.',
          ),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
      ),
  }).describe(
    'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
  ),
  'overrides?': type(
    type({
      'amountCents?': type('number.integer | null').describe(
        'Overrides the base amount of the plan, in cents.',
      ),
      'amountCurrency?': CurrencyOrNullSchema.describe(
        'Overrides the currency the plan is priced in, which is how a catalog plan is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
      ),
      'invoiceDisplayName?': type('string | null').describe(
        'Overrides the name of the plan as it appears on the invoice.',
      ),
      'name?': type('string | null').describe('Overrides the name of the plan.'),
      'description?': type('string | null').describe('Overrides the description of the plan.'),
      'trialPeriod?': type('number | null').describe(
        'Overrides the trial period of the plan, in days.',
      ),
      'minimumCommitment?': type(
        type({
          'amountCents?': type('number.integer | null').describe(
            'The amount of the minimum commitment, in cents. It must be greater than 0.',
          ),
          'invoiceDisplayName?': type('string | null').describe(
            'The name of the minimum commitment as it appears on the invoice.',
          ),
        }),
      )
        .or('null')
        .describe('Overrides the minimum commitment of the plan.'),
      'usageThresholds?': type(
        type(
          type({
            amountCents: type('number.integer').describe(
              'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
            ),
            'recurring?': type('boolean | null').describe(
              'Whether the threshold applies to every period, instead of only once.',
            ),
            'thresholdDisplayName?': type('string | null').describe(
              'The name of the threshold as it appears on the invoice.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe('Overrides the progressive billing thresholds of the plan.'),
      'charges?': type(
        type(
          type({
            billableMetricCode: type('string').describe(
              'Unique code identifying the billable metric of the charge to override.',
            ),
            'chargeModel?': type(
              "'standard' | 'graduated' | 'graduated_percentage' | 'package' | 'percentage' | 'volume' | 'custom' | 'dynamic' | null",
            ).describe('The pricing model of the charge.'),
            'properties?': type(type({}))
              .or('null')
              .describe(
                'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
              ),
            'minAmountCents?': type('number.integer | null').describe(
              'The minimum amount billed for the charge, in cents.',
            ),
            'invoiceDisplayName?': type('string | null').describe(
              'The name of the charge as it appears on the invoice.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
        ),
      'fixedCharges?': type(
        type(
          type({
            addOnCode: type('string').describe(
              'Unique code identifying the add-on of the fixed charge to override.',
            ),
            'units?': type('string | null').describe(
              'The number of units billed by the fixed charge.',
            ),
            'properties?': type(type({}))
              .or('null')
              .describe(
                'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
              ),
            'invoiceDisplayName?': type('string | null').describe(
              'The name of the fixed charge as it appears on the invoice.',
            ),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
        ),
    }),
  )
    .or('null')
    .describe(
      'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
    ),
})

export type QuoteBillingItemPlanObject = typeof QuoteBillingItemPlanObjectSchema.infer

export const QuoteBillingItemCouponObjectSchema = type({
  id: type('string.uuid').describe(
    'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
  ),
  localId: type('string').describe(
    'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  ),
  type: type("'coupon'").describe('The kind of billing item.'),
  payload: type({
    'code?': type('string').describe('Unique code identifying the coupon.'),
    'type?': type("'fixed_amount' | 'percentage'").describe(
      'Whether the coupon deducts a fixed amount or a percentage.',
    ),
    'amountCents?': type('number.integer | null').describe(
      'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
    ),
    'currency?': CurrencyOrNullSchema.describe(
      'The currency of `amountCents`. Only for a `fixed_amount` coupon.',
    ),
    'percentageRate?': type('number | null').describe(
      'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
    ),
    'frequency?': type("'once' | 'recurring' | 'forever' | null").describe(
      'How often the coupon is deducted.',
    ),
    'frequencyDuration?': type('number.integer | null').describe(
      'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
    ),
  }).describe(
    'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
  ),
  'overrides?': type(
    type({
      'amountCents?': type('number.integer | null').describe(
        'Overrides the amount deducted by the coupon, in cents.',
      ),
      'amountCurrency?': CurrencyOrNullSchema.describe(
        'Overrides the currency the coupon is priced in, which is how a catalog coupon is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
      ),
      'percentageRate?': type('number | null').describe(
        'Overrides the percentage deducted by the coupon. It must be greater than 0.',
      ),
      'frequency?': type("'once' | 'recurring' | 'forever' | null").describe(
        'Overrides how often the coupon is deducted.',
      ),
      'frequencyDuration?': type('number.integer | null').describe(
        'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
      ),
    }),
  )
    .or('null')
    .describe(
      'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
    ),
})

export type QuoteBillingItemCouponObject = typeof QuoteBillingItemCouponObjectSchema.infer

export const QuoteBillingItemWalletCreditObjectSchema = type({
  localId: type('string').describe(
    'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  ),
  type: type("'wallet_credit'").describe('The kind of billing item.'),
  payload: type({
    'paidCredits?': type('string | null').describe('The number of credits the customer pays for.'),
    'grantedCredits?': type('string | null').describe('The number of credits granted for free.'),
    'rateAmount?': type('string | null').describe(
      'The value of one credit, in the currency of the wallet.',
    ),
    'currency?': CurrencyOrNullSchema.describe('The currency of the wallet.'),
    'expirationAt?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe('The date and time in UTC (ISO 8601) when the credits expire.'),
    'appliesTo?': type(
      type({
        'feeTypes?': type(
          type(
            "'charge' | 'add_on' | 'subscription' | 'credit' | 'commitment' | 'fixed_charge' | 'product'",
          ).array(),
        )
          .or('null')
          .describe('The fee types the credits can be spent on.'),
        'billableMetricCodes?': type('string[] | null').describe(
          'The codes of the billable metrics the credits can be spent on.',
        ),
      }),
    )
      .or('null')
      .describe('The limitations restricting what the credits can be spent on.'),
    'recurringTransactionRules?': type(
      type(
        type({
          'trigger?': type("'interval' | 'threshold' | null").describe('What triggers the top-up.'),
          'interval?': type(
            "'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly' | null",
          ).describe('How often the wallet is topped up. Only for an `interval` trigger.'),
          'thresholdCredits?': type('string | null').describe(
            'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
          ),
          'method?': type("'fixed' | 'target' | null").describe(
            'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
          ),
          'targetOngoingBalance?': type('string | null').describe(
            'The balance the top-up brings the wallet up to. Only for a `target` method.',
          ),
          'grantsTargetTopUp?': type('boolean | null').describe(
            'Whether the granted credits count towards the target balance.',
          ),
          'paidCredits?': type('string | null').describe(
            'The number of credits the customer pays for on every top-up.',
          ),
          'grantedCredits?': type('string | null').describe(
            'The number of credits granted for free on every top-up.',
          ),
          'startedAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('The date and time in UTC (ISO 8601) when the rule starts applying.'),
          'expirationAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('The date and time in UTC (ISO 8601) when the rule stops applying.'),
          'transactionName?': type('string | null').describe(
            'The name given to the wallet transactions created by the rule.',
          ),
          'invoiceRequiresSuccessfulPayment?': type('boolean | null').describe(
            'Whether the credits are granted only once the top-up invoice is paid.',
          ),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
      ),
  }).describe(
    'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
  ),
})

export type QuoteBillingItemWalletCreditObject =
  typeof QuoteBillingItemWalletCreditObjectSchema.infer

export const QuoteBillingItemsSchema = type(
  type({
    'addOns?': type(QuoteBillingItemAddOnObjectSchema)
      .array()
      .describe(
        'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
      ),
    'plans?': type(QuoteBillingItemPlanObjectSchema)
      .array()
      .describe(
        'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
      ),
    'coupons?': type(QuoteBillingItemCouponObjectSchema)
      .array()
      .describe('The coupons applied to the customer when the quote is executed.'),
    'walletCredits?': type(QuoteBillingItemWalletCreditObjectSchema)
      .array()
      .describe('The prepaid credit wallets created for the customer when the quote is executed.'),
  }),
)
  .or('null')
  .describe(
    "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
  )

export type QuoteBillingItems = typeof QuoteBillingItemsSchema.infer

export const OrderObjectExtendedSchema = type(OrderObjectSchema).and(
  type({
    billing_snapshot: QuoteBillingItemsSchema.describe(
      'The billing items of the quote version the order comes from, as they stood when it was approved. This is what the execution applies. It is omitted from the webhook payloads, being a heavy blob.',
    ),
  }),
)

export type OrderObjectExtended = typeof OrderObjectExtendedSchema.infer

export const OrdersPaginatedSchema = type({
  orders: type(OrderObjectExtendedSchema).array(),
  meta: PaginationMetaSchema,
})

export type OrdersPaginated = typeof OrdersPaginatedSchema.infer

export const OrderSchema = type({ order: OrderObjectExtendedSchema })

export type Order = typeof OrderSchema.infer

export const OrderExecuteInputSchema = type({
  'order?': type({
    'execution_mode?': OrderExecutionModeEnumSchema.describe(
      'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
    ),
  }),
}).describe(
  'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
)

export type OrderExecuteInput = typeof OrderExecuteInputSchema.infer

export const OrganizationBillingConfigurationSchema = type({
  'invoice_footer?': type('string | null').describe(
    'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
  ),
  'invoice_grace_period?': type('number.integer').describe(
    "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
  ),
  'document_locale?': type('string').describe(
    'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
  ),
}).describe('The custom billing settings for your organization.')

export type OrganizationBillingConfiguration = typeof OrganizationBillingConfigurationSchema.infer

export const OrganizationObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
  ),
  name: type('string').describe('The name of your organization.'),
  slug: type('string').describe(
    'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  webhook_url: type('string').describe(
    'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
  ),
  webhook_urls: type('string[]').describe(
    'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
  ),
  country: CountryOrNullSchema.describe('The country of your organization.'),
  default_currency: CurrencySchema.describe('The default currency of an organization.'),
  address_line1: type('string | null').describe(
    "The first line of your organization's billing address.",
  ),
  address_line2: type('string | null').describe(
    "The second line of your organization's billing address.",
  ),
  state: type('string | null').describe("The state of your organization's billing address."),
  zipcode: type('string | null').describe("The zipcode of your organization's billing address."),
  email: type('string.email | null').describe(
    'The email address of your organization used to bill your customers.',
  ),
  city: type('string | null').describe("The city of your organization's billing address."),
  legal_name: type('string | null').describe('The legal name of your organization.'),
  legal_number: type('string | null').describe('The legal number of your organization.'),
  document_numbering: type("'per_customer' | 'per_organization'").describe(
    "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
  ),
  document_number_prefix: type('string').describe(
    'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
  ),
  payment_term: type(PaymentTermObjectSchema)
    .or('null')
    .describe(
      "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
    ),
  net_payment_term: type('number.integer | null').describe(
    "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
  ),
  tax_identification_number: type('string | null').describe(
    'The tax identification number of your organization.',
  ),
  timezone: TimezoneSchema.describe(
    "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone.",
  ),
  email_settings: type("'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'")
    .array()
    .describe(
      'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
    ),
  customer_portal_locked_fields: type(
    "'customer_type' | 'document_locale' | 'email' | 'firstname' | 'lastname' | 'legal_name' | 'name' | 'tax_identification_number' | 'address_line1' | 'address_line2' | 'city' | 'country' | 'state' | 'zipcode' | 'shipping_address'",
  )
    .array()
    .describe(
      'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
    ),
  billing_configuration: OrganizationBillingConfigurationSchema,
  taxes: type(TaxObjectSchema).array().describe('List of default organization taxes'),
  finalize_zero_amount_invoice: type('boolean').describe(
    'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
  ),
  document_url_expiration_days: type('number.integer >= 30 & number.integer <= 120').describe(
    'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
  ),
  events_store: type("'clickhouse' | 'postgres'").describe(
    'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
  ),
})

export type OrganizationObject = typeof OrganizationObjectSchema.infer

export const OrganizationSchema = type({ organization: OrganizationObjectSchema })

export type Organization = typeof OrganizationSchema.infer

export const OrganizationUpdateInputSchema = type({
  organization: type({
    'webhook_url?': type('string').describe(
      'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
    ),
    'country?': CountryOrNullSchema.describe('The country of your organization.'),
    'default_currency?': CurrencySchema.describe('The default currency of an organization.'),
    'address_line1?': type('string | null').describe(
      "The first line of your organization's billing address.",
    ),
    'address_line2?': type('string | null').describe(
      "The second line of your organization's billing address.",
    ),
    'state?': type('string | null').describe("The state of your organization's billing address."),
    'zipcode?': type('string | null').describe(
      "The zipcode of your organization's billing address.",
    ),
    'email?': type('string.email | null').describe(
      'The email address of your organization used to bill your customers.',
    ),
    'city?': type('string | null').describe("The city of your organization's billing address."),
    'legal_name?': type('string | null').describe('The legal name of your organization.'),
    'legal_number?': type('string | null').describe('The legal number of your organization.'),
    'document_numbering?': type("'per_customer' | 'per_organization'").describe(
      "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
    ),
    'document_number_prefix?': type('string').describe(
      'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
    ),
    'net_payment_term?': type('number.integer >= 0 & number.integer <= 365').describe(
      "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
    ),
    'tax_identification_number?': type('string | null').describe(
      'The tax identification number of your organization.',
    ),
    'timezone?': TimezoneSchema.describe(
      "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone. This is a premium feature, the value is ignored without a premium license.",
    ),
    'email_settings?': type(
      "'invoice.finalized' | 'credit_note.created' | 'payment_receipt.created'",
    )
      .array()
      .describe(
        'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
      ),
    'customer_portal_locked_fields?': type(
      "'customer_type' | 'document_locale' | 'email' | 'firstname' | 'lastname' | 'legal_name' | 'name' | 'tax_identification_number' | 'address_line1' | 'address_line2' | 'city' | 'country' | 'state' | 'zipcode' | 'shipping_address'",
    )
      .array()
      .describe(
        'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
      ),
    'billing_configuration?': OrganizationBillingConfigurationSchema,
    'finalize_zero_amount_invoice?': type('boolean').describe(
      'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
    ),
    'document_url_expiration_days?': type('number.integer >= 30 & number.integer <= 120').describe(
      'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
    ),
    'slug?': type('string').describe(
      'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
    ),
  }),
})

export type OrganizationUpdateInput = typeof OrganizationUpdateInputSchema.infer

export const PaymentReceiptObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the payment receipt, created by Lago.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
  ),
  number: type('string').describe('The unique number assigned to the payment receipt.'),
  file_url: type('string | null').describe(
    'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
  ),
  xml_url: type('string | null').describe(
    'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
  ),
  payment: PaymentObjectSchema,
})

export type PaymentReceiptObject = typeof PaymentReceiptObjectSchema.infer

export const PaymentReceiptsPaginatedSchema = type({
  payment_receipts: type(PaymentReceiptObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type PaymentReceiptsPaginated = typeof PaymentReceiptsPaginatedSchema.infer

export const PaymentReceiptSchema = type({ payment_receipt: PaymentReceiptObjectSchema })

export type PaymentReceipt = typeof PaymentReceiptSchema.infer

export const PaymentRequestCreateInputSchema = type({
  payment_request: type({
    external_customer_id: type('string').describe(
      'The customer external unique identifier (provided by your own application).',
    ),
    'email?': type('string.email').describe(
      "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
    ),
    lago_invoice_ids: type(
      type('string.uuid').describe(
        "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      ),
    )
      .array()
      .describe(
        "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
      ),
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing the payment request.',
    ),
  }),
})

export type PaymentRequestCreateInput = typeof PaymentRequestCreateInputSchema.infer

export const PaymentRequestSchema = type({ payment_request: PaymentRequestObjectSchema })

export type PaymentRequest = typeof PaymentRequestSchema.infer

export const PaymentCreateInputSchema = type({
  payment: type({
    invoice_id: type('string.uuid').describe(
      'Unique identifier of the invoice the payment is recorded on, created by Lago.',
    ),
    amount_cents: type('number.integer >= 1').describe(
      'The payment amount in cents. It must be greater than zero.',
    ),
    reference: type('string')
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe('Reference for the payment, such as the bank transfer or cheque number.'),
    'paid_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe(
      "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
    ),
  }),
})

export type PaymentCreateInput = typeof PaymentCreateInputSchema.infer

export const PaymentSchema = type({ payment: PaymentObjectSchema })

export type Payment = typeof PaymentSchema.infer

export const MinimumCommitmentObjectSchema = type(
  type({
    lago_id: type('string.uuid').describe(
      'Unique identifier of the minimum commitment, created by Lago.',
    ),
    'plan_code?': type('string').describe(
      'The unique code representing the plan to be attached to the customer.',
    ),
    amount_cents: type('number.integer').describe('The amount of the minimum commitment in cents.'),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
    ),
    'interval?': type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
    ),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
    ),
    'updated_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
    ),
    'taxes?': type(TaxObjectSchema)
      .array()
      .describe('All taxes applied to the minimum commitment.'),
  }),
).or('null')

export type MinimumCommitmentObject = typeof MinimumCommitmentObjectSchema.infer

export const ChargePropertiesSchema = type({
  'grouped_by?': type('string[]').describe(
    '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
  ),
  'pricing_group_keys?': type('string[]').describe(
    'The list of event properties that are used to group the events on the invoice.',
  ),
  'graduated_ranges?': type(
    type({
      from_value: type('number.integer').describe(
        "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
      ),
      to_value: type('number.integer | null').describe(
        'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
      ),
      flat_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
        ),
      per_unit_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
        ),
    }),
  )
    .array()
    .describe(
      'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    ),
  'graduated_percentage_ranges?': type(
    type({
      from_value: type('number.integer').describe(
        "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
      ),
      to_value: type('number.integer | null').describe(
        'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
      ),
      rate: type('string').describe(
        'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
      ),
      flat_amount: type('string').describe(
        'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
      ),
    }),
  )
    .array()
    .describe(
      'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
    ),
  'amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
    ),
  'free_units?': type('number.integer').describe(
    'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
  ),
  'package_size?': type('number.integer').describe(
    'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
  ),
  'rate?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
    ),
  'fixed_amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
    ),
  'free_units_per_events?': type('number.integer | null').describe(
    'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
  ),
  'free_units_per_total_aggregation?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe(
      'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
    ),
  'per_transaction_max_amount?': type('string | null').describe(
    'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
  ),
  'per_transaction_min_amount?': type('string | null').describe(
    'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
  ),
  'volume_ranges?': type(
    type({
      from_value: type('number.integer').describe(
        "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
      ),
      to_value: type('number.integer | null').describe(
        'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
      ),
      flat_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
        ),
      per_unit_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
        ),
    }),
  )
    .array()
    .describe('Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.'),
})

export type ChargeProperties = typeof ChargePropertiesSchema.infer

export const ChargeObjectPropertiesSchema = type(ChargePropertiesSchema).and(
  type({
    'presentation_group_keys?': type(
      type({
        'value?': type('string').describe('The event property to group by.'),
        'options?': type({ 'display_in_invoice?': 'boolean' }),
      }),
    )
      .array()
      .describe(
        'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
      ),
  }),
)

export type ChargeObjectProperties = typeof ChargeObjectPropertiesSchema.infer

export const ChargeFilterObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the charge filter, created by Lago.'),
  charge_code: type('string').describe(
    'Unique code identifying the charge this filter belongs to.',
  ),
  invoice_display_name: type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
  ),
  properties: ChargePropertiesSchema.describe(
    'List of all thresholds utilized for calculating the charge.',
  ),
  values: type({ '[string]': 'string[]' }).describe(
    'List of possible filter values. The key and values must match one of the billable metric filters.',
  ),
}).describe('Values used to apply differentiated pricing based on additional event properties.')

export type ChargeFilterObject = typeof ChargeFilterObjectSchema.infer

export const ChargeObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of charge, created by Lago.'),
  lago_billable_metric_id: type('string.uuid').describe(
    'Unique identifier of the billable metric created by Lago.',
  ),
  'code?': type('string').describe('Unique code identifying the charge within the plan.'),
  billable_metric_code: type('string').describe('Unique code identifying a billable metric.'),
  'invoice_display_name?': type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
  charge_model: ChargeModelEnumSchema,
  pay_in_advance: type('boolean').describe(
    'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
  ),
  invoiceable: type('boolean').describe(
    'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
  ),
  regroup_paid_fees: type("'invoice' | null").describe(
    'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
  ),
  prorated: type('boolean').describe(
    'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
  ),
  min_amount_cents: type('number.integer').describe(
    'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
  ),
  properties: ChargeObjectPropertiesSchema.describe(
    'List of all thresholds utilized for calculating the charge.',
  ),
  filters: type(ChargeFilterObjectSchema)
    .array()
    .describe(
      'List of filters used to apply differentiated pricing based on additional event properties.',
    ),
  'taxes?': type(TaxObjectSchema).array().describe('All taxes applied to the charge.'),
  'applied_pricing_unit?': type(
    type({
      code: type('string').describe('The code of the pricing unit.'),
      conversion_rate: type('string').describe(
        "The conversion rate from pricing units to the plan's currency.",
      ),
    }),
  )
    .or('null')
    .describe('The pricing unit applied to the charge.'),
  'accepts_target_wallet?': type('boolean').describe(
    'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
  ),
  'lago_parent_id?': type('string.uuid | null').describe(
    'Unique identifier of the parent charge (if this is an override).',
  ),
})

export type ChargeObject = typeof ChargeObjectSchema.infer

export const FixedChargePropertiesSchema = type({
  'amount?': type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe(
      '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
    ),
  'graduated_ranges?': type(
    type({
      from_value: type('number.integer').describe(
        "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
      ),
      to_value: type('number.integer | null').describe(
        'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
      ),
      flat_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
        ),
      per_unit_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
        ),
    }),
  )
    .array()
    .describe(
      'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    ),
  'volume_ranges?': type(
    type({
      from_value: type('number.integer').describe(
        "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
      ),
      to_value: type('number.integer | null').describe(
        'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
      ),
      flat_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
        ),
      per_unit_amount: type('string')
        .and(/^[0-9]+.?[0-9]*$/)
        .describe(
          'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
        ),
    }),
  )
    .array()
    .describe('Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.'),
})

export type FixedChargeProperties = typeof FixedChargePropertiesSchema.infer

export const FixedChargeObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the fixed charge, created by Lago.'),
  lago_add_on_id: type('string.uuid').describe(
    'Unique identifier of the add-on associated with this fixed charge.',
  ),
  invoice_display_name: type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
  ),
  add_on_code: type('string').describe('Unique code used to identify the add-on.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  ),
  code: type('string').describe('Unique code for the fixed charge.'),
  charge_model: type("'standard' | 'graduated' | 'volume'").describe(
    'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
  ),
  pay_in_advance: type('boolean').describe(
    'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
  ),
  prorated: type('boolean').describe(
    'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
  ),
  properties: FixedChargePropertiesSchema.describe(
    'List of all thresholds utilized for calculating the fixed charge.',
  ),
  units: type('string').describe(
    'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
  ),
  'lago_parent_id?': type('string.uuid | null').describe(
    'Unique identifier of the parent fixed charge (for plan versions).',
  ),
  'taxes?': type(TaxObjectSchema).array().describe('List of taxes applied to the fixed charge.'),
})

export type FixedChargeObject = typeof FixedChargeObjectSchema.infer

export const ApplicableUsageThresholdSchema = type({
  threshold_display_name: type('string | null').describe(
    'The display name of the usage threshold.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount to reach to trigger a `progressive_billing` invoice.',
  ),
  recurring: type('boolean').describe(
    'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
  ),
})

export type ApplicableUsageThreshold = typeof ApplicableUsageThresholdSchema.infer

export const PlanEntitlementPrivilegeObjectSchema = type(FeaturePrivilegeObjectSchema).and(
  type({
    value: type(
      type(type('number.integer').describe('Value for integer type privileges')).or(
        type('boolean').describe('Value for boolean type privileges'),
      ),
    )
      .or(type('string').describe('Value for string or select type privileges'))
      .describe(
        "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
      ),
  }),
)

export type PlanEntitlementPrivilegeObject = typeof PlanEntitlementPrivilegeObjectSchema.infer

export const PlanEntitlementObjectSchema = type({
  code: type('string').describe('Unique code used to identify the feature. Max 255 characters.'),
  name: type('string | null').describe('Name of the feature. Max 255 characters.'),
  description: type('string | null').describe('Description of the feature. Max 600 characters.'),
  privileges: type(PlanEntitlementPrivilegeObjectSchema)
    .array()
    .describe(
      'Privileges associated with this feature. Each privilege must have a value assigned.',
    ),
})

export type PlanEntitlementObject = typeof PlanEntitlementObjectSchema.infer

export const PlanEntitlementSchema = type({ entitlement: PlanEntitlementObjectSchema })

export type PlanEntitlement = typeof PlanEntitlementSchema.infer

export const PlanObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the plan created by Lago.'),
  name: type('string').describe('The name of the plan.'),
  'invoice_display_name?': type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
  ),
  code: type('string').describe(
    'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
  ),
  interval: type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
    'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
  ),
  'description?': type('string | null').describe('The description on the plan.'),
  amount_cents: type('number.integer').describe(
    'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
  ),
  amount_currency: CurrencySchema.describe(
    "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
  ),
  'trial_period?': type('number | null').describe(
    'The duration in days during which the base cost of the plan is offered for free.',
  ),
  'pay_in_advance?': type('boolean').describe(
    'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
  ),
  'bill_charges_monthly?': type('boolean | null').describe(
    "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
  ),
  'bill_fixed_charges_monthly?': type('boolean | null').describe(
    "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
  ),
  'parent_id?': type('string.uuid | null').describe(
    'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
  ),
  'pending_deletion?': type('boolean').describe(
    'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
  ),
  'minimum_commitment?': MinimumCommitmentObjectSchema,
  'charges?': type(ChargeObjectSchema)
    .array()
    .describe('Additional usage-based charges for this plan.'),
  'fixed_charges?': type(FixedChargeObjectSchema)
    .array()
    .describe(
      'List of fixed charges for this plan. Only returned when creating, retrieving, updating or deleting a plan. It is not returned when listing plans, in the plan webhooks, or on the plan nested in a subscription.',
    ),
  'taxes?': type(TaxObjectSchema).array().describe('All taxes applied to the plan.'),
  'usage_thresholds?': type(UsageThresholdObjectSchema)
    .array()
    .describe('List of usage thresholds applied to the plan.'),
  'applicable_usage_thresholds?': type(ApplicableUsageThresholdSchema)
    .array()
    .describe(
      'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
    ),
  'entitlements?': type(PlanEntitlementSchema)
    .array()
    .describe(
      'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
    ),
  'metadata?': MetadataObjectSchema,
})

export type PlanObject = typeof PlanObjectSchema.infer

export const PlansPaginatedSchema = type({
  plans: type(PlanObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type PlansPaginated = typeof PlansPaginatedSchema.infer

export const MinimumCommitmentInputSchema = type(
  type({
    amount_cents: type('number.integer').describe('The amount of the minimum commitment in cents.'),
    'invoice_display_name?': type('string').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
    ),
    'tax_codes?': TaxCodesSchema,
  }),
)
  .or('null')
  .describe('Minimum commitment for this plan.')

export type MinimumCommitmentInput = typeof MinimumCommitmentInputSchema.infer

export const ChargeFilterInputSchema = type({
  'invoice_display_name?': type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
  ),
  'properties?': ChargePropertiesSchema.describe(
    'List of all thresholds utilized for calculating the charge.',
  ),
  values: type({ '[string]': 'string[]' }).describe(
    'List of possible filter values. The key and values must match one of the billable metric filters.',
  ),
}).describe('Values used to apply differentiated pricing based on additional event properties.')

export type ChargeFilterInput = typeof ChargeFilterInputSchema.infer

export const UsageThresholdInputSchema = type({
  'threshold_display_name?': type('string | null').describe(
    'The display name of the usage threshold.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount to reach to trigger a `progressive_billing` invoice.',
  ),
  'recurring?': type('boolean').describe(
    'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
  ),
})

export type UsageThresholdInput = typeof UsageThresholdInputSchema.infer

export const PlanCreateInputSchema = type({
  plan: type({
    name: type('string').describe('The name of the plan.'),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
    ),
    code: type('string').describe(
      'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    ),
    interval: type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
    ),
    'description?': type('string | null').describe('The description on the plan.'),
    amount_cents: type('number.integer').describe(
      'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    ),
    amount_currency: CurrencySchema.describe(
      "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    ),
    'trial_period?': type('number | null').describe(
      'The duration in days during which the base cost of the plan is offered for free.',
    ),
    pay_in_advance: type('boolean').describe(
      'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
    ),
    'bill_charges_monthly?': type('boolean | null').describe(
      "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
    ),
    'bill_fixed_charges_monthly?': type('boolean | null').describe(
      "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
    ),
    'tax_codes?': TaxCodesSchema,
    'minimum_commitment?': MinimumCommitmentInputSchema,
    'charges?': type(
      type({
        billable_metric_id: type('string.uuid').describe(
          'Unique identifier of the billable metric created by Lago.',
        ),
        'code?': type('string').describe(
          'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
        ),
        charge_model: ChargeModelEnumSchema,
        'pay_in_advance?': type('boolean').describe(
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
        ),
        'invoiceable?': type('boolean').describe(
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
        ),
        'regroup_paid_fees?': type("'invoice' | null").describe(
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        ),
        'invoice_display_name?': type('string').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        'prorated?': type('boolean').describe(
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
        ),
        'min_amount_cents?': type('number.integer').describe(
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
        ),
        'properties?': ChargeObjectPropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        'filters?': type(ChargeFilterInputSchema)
          .array()
          .describe(
            'List of filters used to apply differentiated pricing based on additional event properties.',
          ),
        'tax_codes?': TaxCodesSchema,
        'applied_pricing_unit?': type({
          'code?': type('string').describe('The code of the pricing unit.'),
          'conversion_rate?': type('string').describe(
            "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
          ),
        }).describe('The pricing unit to apply to the charge.'),
        'accepts_target_wallet?': type('boolean | null').describe(
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
        ),
      }),
    )
      .array()
      .describe('Additional usage-based charges for this plan.'),
    'fixed_charges?': type(
      type({
        add_on_id: type('string.uuid').describe(
          'Unique identifier of the add-on associated with this fixed charge.',
        ),
        'code?': type('string').describe(
          'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
        ),
        'invoice_display_name?': type('string').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        'units?': type('number').describe(
          'The number of units for the fixed charge. Defaults to 0 if not provided.',
        ),
        charge_model: type("'standard' | 'graduated' | 'volume'").describe(
          'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
        ),
        'pay_in_advance?': type('boolean').describe(
          'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
        ),
        'prorated?': type('boolean').describe(
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
        ),
        'properties?': FixedChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the fixed charge.',
        ),
        'tax_codes?': TaxCodesSchema.describe('List of taxes applied to the fixed charge.'),
        'apply_units_immediately?': type('boolean').describe(
          'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
        ),
      }),
    )
      .array()
      .describe('Additional fixed charges for this plan.'),
    'usage_thresholds?': type(UsageThresholdInputSchema)
      .array()
      .describe('List of usage thresholds to apply to the plan.'),
    'metadata?': MetadataInputSchema,
  }),
})

export type PlanCreateInput = typeof PlanCreateInputSchema.infer

export const PlanSchema = type({ plan: PlanObjectSchema })

export type Plan = typeof PlanSchema.infer

export const PlanUpdateInputSchema = type({
  plan: type({
    'name?': type('string').describe('The name of the plan.'),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
    ),
    'code?': type('string').describe(
      'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    ),
    'interval?': type("'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'").describe(
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
    ),
    'description?': type('string | null').describe('The description on the plan.'),
    'amount_cents?': type('number.integer').describe(
      'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    ),
    'amount_currency?': CurrencySchema.describe(
      "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    ),
    'trial_period?': type('number | null').describe(
      'The duration in days during which the base cost of the plan is offered for free.',
    ),
    'pay_in_advance?': type('boolean').describe(
      'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
    ),
    'bill_charges_monthly?': type('boolean | null').describe(
      "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
    ),
    'bill_fixed_charges_monthly?': type('boolean | null').describe(
      "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
    ),
    'tax_codes?': TaxCodesSchema,
    'minimum_commitment?': MinimumCommitmentInputSchema,
    'charges?': type(
      type({
        'id?': type('string.uuid').describe('Unique identifier of the charge created by Lago.'),
        'billable_metric_id?': type('string.uuid').describe(
          'Unique identifier of the billable metric created by Lago.',
        ),
        'code?': type('string').describe(
          'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
        ),
        'charge_model?': ChargeModelEnumSchema,
        'pay_in_advance?': type('boolean').describe(
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
        ),
        'invoiceable?': type('boolean').describe(
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
        ),
        'regroup_paid_fees?': type("'invoice' | null").describe(
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        ),
        'invoice_display_name?': type('string').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        'prorated?': type('boolean').describe(
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
        ),
        'min_amount_cents?': type('number.integer').describe(
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
        ),
        'properties?': ChargeObjectPropertiesSchema.describe(
          'List of all thresholds utilized for calculating the charge.',
        ),
        'filters?': type(ChargeFilterInputSchema)
          .array()
          .describe(
            'List of filters used to apply differentiated pricing based on additional event properties.',
          ),
        'tax_codes?': TaxCodesSchema,
        'applied_pricing_unit?': type({
          'code?': type('string').describe(
            'The code of the pricing unit. Only used when the charge is created by this request.',
          ),
          'conversion_rate?': type('string').describe(
            "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
          ),
        }).describe(
          'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
        ),
        'accepts_target_wallet?': type('boolean | null').describe(
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
        ),
      }),
    )
      .array()
      .describe('Additional usage-based charges for this plan.'),
    'fixed_charges?': type(
      type({
        'id?': type('string.uuid').describe(
          'Unique identifier of the fixed charge created by Lago (required for updates).',
        ),
        'add_on_id?': type('string.uuid').describe(
          'Unique identifier of the add-on associated with this fixed charge.',
        ),
        'code?': type('string').describe(
          'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
        ),
        'invoice_display_name?': type('string').describe(
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        ),
        'units?': type('number').describe(
          'The number of units for the fixed charge. Defaults to 0 if not provided.',
        ),
        'charge_model?': type("'standard' | 'graduated' | 'volume'").describe(
          'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
        ),
        'pay_in_advance?': type('boolean').describe(
          'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
        ),
        'prorated?': type('boolean').describe(
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
        ),
        'properties?': FixedChargePropertiesSchema.describe(
          'List of all thresholds utilized for calculating the fixed charge.',
        ),
        'tax_codes?': TaxCodesSchema.describe('List of taxes applied to the fixed charge.'),
        'apply_units_immediately?': type('boolean').describe(
          'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
        ),
      }),
    )
      .array()
      .describe('Additional fixed charges for this plan.'),
    'usage_thresholds?': type(UsageThresholdInputSchema)
      .array()
      .describe('List of usage thresholds to apply to the plan.'),
    'cascade_updates?': type('boolean').describe(
      'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
    ),
    'metadata?': MetadataInputSchema,
  }),
})

export type PlanUpdateInput = typeof PlanUpdateInputSchema.infer

export const PlanEntitlementsSchema = type({
  entitlements: type(PlanEntitlementObjectSchema).array(),
})

export type PlanEntitlements = typeof PlanEntitlementsSchema.infer

export const EntitlementUpdateInputSchema = type({
  'entitlements?': type({
    '[string]': type({ '[string]': 'number.integer | boolean | string' }).describe(
      'Privilege values for this feature. All privileges must exist on the feature.',
    ),
  }).describe(
    'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
  ),
})

export type EntitlementUpdateInput = typeof EntitlementUpdateInputSchema.infer

export const PlanMetadataResponseSchema = type({ metadata: MetadataObjectSchema })

export type PlanMetadataResponse = typeof PlanMetadataResponseSchema.infer

export const ChargesPaginatedSchema = type({
  charges: type(ChargeObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type ChargesPaginated = typeof ChargesPaginatedSchema.infer

export const ChargeOverridableInputSchema = type({
  'invoice_display_name?': type('string').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
  ),
  'min_amount_cents?': type('number.integer').describe(
    'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
  ),
  'properties?': ChargeObjectPropertiesSchema.describe(
    'List of all thresholds utilized for calculating the charge.',
  ),
  'filters?': type(ChargeFilterInputSchema)
    .array()
    .describe(
      'List of filters used to apply differentiated pricing based on additional event properties.',
    ),
  'tax_codes?': TaxCodesSchema,
  'applied_pricing_unit?': type({
    'code?': type('string').describe('The code of the pricing unit.'),
    'conversion_rate?': type('string').describe(
      "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
    ),
  }).describe('The pricing unit to apply to the charge.'),
}).describe('Properties of a charge that can be overridden at the subscription level.')

export type ChargeOverridableInput = typeof ChargeOverridableInputSchema.infer

export const ChargeInputSchema = type(ChargeOverridableInputSchema).and(
  type({
    'billable_metric_id?': type('string.uuid').describe(
      'Unique identifier of the billable metric created by Lago.',
    ),
    'code?': type('string').describe('Unique code identifying the charge within the plan.'),
    'charge_model?': ChargeModelEnumSchema,
    'pay_in_advance?': type('boolean').describe(
      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
    ),
    'invoiceable?': type('boolean').describe(
      'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
    ),
    'regroup_paid_fees?': type("'invoice' | null").describe(
      'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
    ),
    'prorated?': type('boolean').describe(
      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
    ),
    'accepts_target_wallet?': type('boolean | null').describe(
      'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
    ),
  }),
)

export type ChargeInput = typeof ChargeInputSchema.infer

export const ChargeCreateInputSchema = type({
  charge: type(type(ChargeInputSchema).and('unknown')).and(
    type({
      'cascade_updates?': type('boolean').describe(
        'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
      ),
    }),
  ),
})

export type ChargeCreateInput = typeof ChargeCreateInputSchema.infer

export const ChargeSchema = type({ charge: ChargeObjectSchema })

export type Charge = typeof ChargeSchema.infer

export const ChargeUpdateInputSchema = type({
  charge: type(ChargeInputSchema).and(
    type({
      'cascade_updates?': type('boolean').describe(
        'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
      ),
    }),
  ),
})

export type ChargeUpdateInput = typeof ChargeUpdateInputSchema.infer

export const ChargeDeleteInputSchema = type({
  'charge?': type({
    'cascade_updates?': type('boolean').describe(
      'When set to `true`, the deletion will be cascaded to the children plans.',
    ),
  }),
})

export type ChargeDeleteInput = typeof ChargeDeleteInputSchema.infer

export const ChargeFilterFullObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the charge filter, created by Lago.'),
  charge_code: type('string').describe(
    'Unique code identifying the charge this filter belongs to.',
  ),
  invoice_display_name: type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
  ),
  properties: ChargePropertiesSchema.describe(
    'List of all thresholds utilized for calculating the charge.',
  ),
  values: type({ '[string]': 'string[]' }).describe(
    'List of possible filter values. The key and values must match one of the billable metric filters.',
  ),
}).describe(
  'Charge filter values used to apply differentiated pricing based on additional event properties.',
)

export type ChargeFilterFullObject = typeof ChargeFilterFullObjectSchema.infer

export const ChargeFiltersPaginatedSchema = type({
  filters: type(ChargeFilterFullObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type ChargeFiltersPaginated = typeof ChargeFiltersPaginatedSchema.infer

export const ChargeFilterCreateInputSchema = type({
  filter: type({
    'cascade_updates?': type('boolean').describe(
      'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
    ),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
    ),
    'properties?': ChargePropertiesSchema.describe(
      'List of all thresholds utilized for calculating the charge.',
    ),
    values: type({ '[string]': 'string[]' }).describe(
      'List of possible filter values. The key and values must match one of the billable metric filters.',
    ),
  }),
})

export type ChargeFilterCreateInput = typeof ChargeFilterCreateInputSchema.infer

export const ChargeFilterResponseSchema = type({ filter: ChargeFilterFullObjectSchema })

export type ChargeFilterResponse = typeof ChargeFilterResponseSchema.infer

export const ChargeFilterUpdateInputSchema = type({
  filter: type({
    'cascade_updates?': type('boolean').describe(
      'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
    ),
    'invoice_display_name?': type('string | null').describe(
      'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
    ),
    'properties?': ChargePropertiesSchema.describe(
      'List of all thresholds utilized for calculating the charge.',
    ),
    'values?': type({ '[string]': 'string[]' }).describe(
      'List of possible filter values. The key and values must match one of the billable metric filters.',
    ),
  }),
})

export type ChargeFilterUpdateInput = typeof ChargeFilterUpdateInputSchema.infer

export const ChargeFilterDeleteInputSchema = type({
  'filter?': type({
    'cascade_updates?': type('boolean').describe(
      'When set to `true`, the deletion will be cascaded to the children plans.',
    ),
  }),
})

export type ChargeFilterDeleteInput = typeof ChargeFilterDeleteInputSchema.infer

export const FixedChargesPaginatedSchema = type({
  fixed_charges: type(FixedChargeObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type FixedChargesPaginated = typeof FixedChargesPaginatedSchema.infer

export const FixedChargeOverridableInputSchema = type({
  'invoice_display_name?': type('string | null').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
  ),
  'units?': type('string').describe('The quantity of units for the fixed charge.'),
  'apply_units_immediately?': type('boolean').describe(
    'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
  ),
  'properties?': ChargePropertiesSchema.describe(
    'List of all thresholds utilized for calculating the fixed charge.',
  ),
  'tax_codes?': TaxCodesSchema,
}).describe('Properties of a fixed charge that can be overridden at the subscription level.')

export type FixedChargeOverridableInput = typeof FixedChargeOverridableInputSchema.infer

export const FixedChargeModelEnumSchema = type("'standard' | 'graduated' | 'volume'").describe(
  'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
)

export type FixedChargeModelEnum = typeof FixedChargeModelEnumSchema.infer

export const FixedChargeInputSchema = type(FixedChargeOverridableInputSchema).and(
  type({
    'add_on_id?': type('string.uuid').describe(
      'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
    ),
    'add_on_code?': type('string').describe(
      'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
    ),
    'code?': type('string').describe('Unique code identifying the fixed charge within the plan.'),
    'charge_model?': FixedChargeModelEnumSchema,
    'pay_in_advance?': type('boolean').describe(
      'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
    ),
    'prorated?': type('boolean').describe(
      'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
    ),
  }),
)

export type FixedChargeInput = typeof FixedChargeInputSchema.infer

export const FixedChargeCreateInputSchema = type({
  fixed_charge: type(type(FixedChargeInputSchema).and('unknown')).and(
    type({
      'cascade_updates?': type('boolean').describe(
        'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
      ),
    }),
  ),
})

export type FixedChargeCreateInput = typeof FixedChargeCreateInputSchema.infer

export const FixedChargeSchema = type({ fixed_charge: FixedChargeObjectSchema })

export type FixedCharge = typeof FixedChargeSchema.infer

export const FixedChargeUpdateInputSchema = type({
  fixed_charge: type(FixedChargeInputSchema).and(
    type({
      'cascade_updates?': type('boolean').describe(
        'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
      ),
    }),
  ),
})

export type FixedChargeUpdateInput = typeof FixedChargeUpdateInputSchema.infer

export const FixedChargeDeleteInputSchema = type({
  'fixed_charge?': type({
    'cascade_updates?': type('boolean').describe(
      'When set to `true`, the deletion will be cascaded to the children plans.',
    ),
  }),
})

export type FixedChargeDeleteInput = typeof FixedChargeDeleteInputSchema.infer

export const QuoteBaseObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the quote, created by Lago.'),
  number: type('string').describe('The unique number assigned to the quote by Lago.'),
  order_type: QuoteOrderTypeEnumSchema,
  lago_customer_id: type('string.uuid').describe(
    'Unique identifier of the customer the quote is addressed to, created by Lago.',
  ),
  lago_subscription_id: type('string.uuid | null').describe(
    'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
  ),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the quote was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the quote was last updated.'),
})

export type QuoteBaseObject = typeof QuoteBaseObjectSchema.infer

export const QuoteVersionStatusEnumSchema = type("'draft' | 'approved' | 'voided'").describe(
  'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
)

export type QuoteVersionStatusEnum = typeof QuoteVersionStatusEnumSchema.infer

export const QuoteVersionVoidReasonEnumSchema = type(
  "'manual' | 'superseded' | 'cascade_of_expired' | 'cascade_of_voided' | null",
).describe(
  'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
)

export type QuoteVersionVoidReasonEnum = typeof QuoteVersionVoidReasonEnumSchema.infer

export const QuoteVersionObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the quote version, created by Lago.'),
  lago_quote_id: type('string.uuid').describe(
    'Unique identifier of the quote the version belongs to, created by Lago.',
  ),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  version: type('number.integer').describe(
    'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
  ),
  status: QuoteVersionStatusEnumSchema,
  currency: CurrencyOrNullSchema.describe('The currency the version is quoted in.'),
  billing_entity_code: type('string | null').describe(
    "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
  ),
  void_reason: QuoteVersionVoidReasonEnumSchema,
  approved_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
    ),
  voided_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the version was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the version was last updated.'),
})

export type QuoteVersionObject = typeof QuoteVersionObjectSchema.infer

export const QuoteObjectSchema = type(QuoteBaseObjectSchema).and(
  type({
    current_version: type(QuoteVersionObjectSchema)
      .or('null')
      .describe(
        'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
      ),
  }),
)

export type QuoteObject = typeof QuoteObjectSchema.infer

export const QuotesPaginatedSchema = type({
  quotes: type(QuoteObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type QuotesPaginated = typeof QuotesPaginatedSchema.infer

export const QuoteOwnerObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the user owning the quote, created by Lago.',
  ),
  email: type('string.email | null').describe('The email address of the user owning the quote.'),
})

export type QuoteOwnerObject = typeof QuoteOwnerObjectSchema.infer

export const QuoteObjectExtendedSchema = type(QuoteObjectSchema).and(
  type({
    owners: type(QuoteOwnerObjectSchema)
      .array()
      .describe('The users of the organization responsible for the quote.'),
  }),
)

export type QuoteObjectExtended = typeof QuoteObjectExtendedSchema.infer

export const QuoteSchema = type({ quote: QuoteObjectExtendedSchema })

export type Quote = typeof QuoteSchema.infer

export const QuoteVersionsPaginatedSchema = type({
  quote_versions: type(QuoteVersionObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type QuoteVersionsPaginated = typeof QuoteVersionsPaginatedSchema.infer

export const QuoteVersionObjectExtendedSchema = type(QuoteVersionObjectSchema).and(
  type({
    content: type('string | null').describe(
      'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
    ),
    billing_items: QuoteBillingItemsSchema,
  }),
)

export type QuoteVersionObjectExtended = typeof QuoteVersionObjectExtendedSchema.infer

export const QuoteVersionSchema = type({ quote_version: QuoteVersionObjectExtendedSchema })

export type QuoteVersion = typeof QuoteVersionSchema.infer

export const QuoteVersionApproveInputSchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
  ),
}).describe('Parameters available when approving a quote version.')

export type QuoteVersionApproveInput = typeof QuoteVersionApproveInputSchema.infer

export const PlanOverridesObjectSchema = type({
  'amount_cents?': type('number.integer').describe(
    'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
  ),
  'amount_currency?': CurrencySchema.describe(
    "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
  ),
  'description?': type('string').describe('The description on the plan.'),
  'invoice_display_name?': type('string').describe(
    'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
  ),
  'name?': type('string').describe('The name of the plan.'),
  'tax_codes?': TaxCodesSchema,
  'trial_period?': type('number').describe(
    'The duration in days during which the base cost of the plan is offered for free.',
  ),
  'minimum_commitment?': MinimumCommitmentInputSchema,
  'charges?': type(
    type({
      'id?': type('string.uuid').describe('Unique identifier of the charge created by Lago.'),
      'billable_metric_id?': type('string.uuid').describe(
        'Unique identifier of the billable metric created by Lago.',
      ),
      'code?': type('string').describe('Unique code identifying the charge within the plan.'),
      'charge_model?': ChargeModelEnumSchema,
      'invoice_display_name?': type('string').describe(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      ),
      'min_amount_cents?': type('number.integer').describe(
        'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
      ),
      'properties?': ChargeObjectPropertiesSchema.describe(
        'List of all thresholds utilized for calculating the charge.',
      ),
      'filters?': type(ChargeFilterInputSchema)
        .array()
        .describe(
          'List of filters used to apply differentiated pricing based on additional event properties.',
        ),
      'tax_codes?': TaxCodesSchema,
      'applied_pricing_unit?': type({
        'code?': type('string').describe('The code of the pricing unit.'),
        'conversion_rate?': type('string').describe(
          "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
        ),
      }).describe(
        'Updates the pricing unit conversion rate for this charge. Only applies if the charge has applied pricing unit.',
      ),
    }),
  )
    .array()
    .describe('Additional usage-based charges for this plan.'),
  'fixed_charges?': type(
    type({
      id: type('string.uuid').describe('Unique identifier of the fixed charge created by Lago.'),
      'invoice_display_name?': type('string').describe(
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      ),
      'units?': type('number').describe(
        'The number of units for the fixed charge. Defaults to 0 if not provided.',
      ),
      'apply_units_immediately?': type('boolean').describe(
        'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
      ),
      'properties?': FixedChargePropertiesSchema.describe(
        'List of all thresholds utilized for calculating the fixed charge.',
      ),
      'tax_codes?': TaxCodesSchema.describe('List of taxes applied to the fixed charge.'),
    }),
  )
    .array()
    .describe(
      'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
    ),
  'usage_thresholds?': type(UsageThresholdInputSchema)
    .array()
    .describe(
      '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
    ),
}).describe('Based plan overrides.')

export type PlanOverridesObject = typeof PlanOverridesObjectSchema.infer

export const SubscriptionActivationRuleInputSchema = type({
  type: type("'payment'").describe(
    'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
  ),
  'timeout_hours?': type('number.integer').describe(
    'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
  ),
})

export type SubscriptionActivationRuleInput = typeof SubscriptionActivationRuleInputSchema.infer

export const SubscriptionCreateInputSchema = type({
  'authorization?': type({
    amount_cents: type('number.integer').describe('The amount of the authorization in cents.'),
    amount_currency: type('string').describe('The currency of the authorization.'),
  }).describe(
    "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
  ),
  subscription: type({
    'billing_entity_code?': type('string').describe(
      'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
    ),
    external_customer_id: type('string').describe(
      'The customer external unique identifier (provided by your own application)',
    ),
    plan_code: type('string').describe(
      'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
    ),
    'name?': type('string').describe(
      "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
    ),
    external_id: type('string').describe(
      'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
    ),
    'billing_time?': type("'calendar' | 'anniversary'").describe(
      'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
    ),
    'ending_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
    ),
    'subscription_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    'plan_overrides?': PlanOverridesObjectSchema.describe(
      'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
    ),
    'invoice_custom_section?': InvoiceCustomSectionInputSchema,
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing subscription payments.',
    ),
    'consolidate_invoice?': type('boolean').describe(
      "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
    ),
    'purchase_order_number?': type('string | null').describe(
      'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
    ),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
      ),
    'progressive_billing_disabled?': type('boolean').describe(
      "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
    ),
    'usage_thresholds?': type(UsageThresholdInputSchema)
      .array()
      .describe(
        'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
      ),
    'activation_rules?': type(SubscriptionActivationRuleInputSchema)
      .array()
      .describe(
        "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
      ),
  }),
})

export type SubscriptionCreateInput = typeof SubscriptionCreateInputSchema.infer

export const SubscriptionEntitlementPrivilegeObjectSchema = type(FeaturePrivilegeObjectSchema).and(
  type({
    value: type(
      type(type('number.integer').describe('Value for integer type privileges')).or(
        type('boolean').describe('Value for boolean type privileges'),
      ),
    )
      .or(type('string').describe('Value for string or select type privileges'))
      .describe(
        "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
      ),
    plan_value: type(
      type(
        type(type('number.integer').describe('Value for integer type privileges')).or(
          type('boolean').describe('Value for boolean type privileges'),
        ),
      ).or(type('string').describe('Value for string or select type privileges')),
    )
      .or(type('null').describe('No plan value set'))
      .describe(
        "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
      ),
    override_value: type(
      type(
        type(type('number.integer').describe('Value for integer type privileges')).or(
          type('boolean').describe('Value for boolean type privileges'),
        ),
      ).or(type('string').describe('Value for string or select type privileges')),
    )
      .or(type('null').describe('No override value set'))
      .describe(
        "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
      ),
  }),
)

export type SubscriptionEntitlementPrivilegeObject =
  typeof SubscriptionEntitlementPrivilegeObjectSchema.infer

export const SubscriptionEntitlementObjectSchema = type({
  code: type('string').describe('Unique code used to identify the feature. Max 255 characters.'),
  name: type('string | null').describe('Name of the feature. Max 255 characters.'),
  description: type('string | null').describe('Description of the feature. Max 600 characters.'),
  privileges: type(SubscriptionEntitlementPrivilegeObjectSchema)
    .array()
    .describe(
      'Privileges associated with this feature. Each privilege shows the plan value and any subscription override.',
    ),
  overrides: type('unknown').describe(
    'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
  ),
})

export type SubscriptionEntitlementObject = typeof SubscriptionEntitlementObjectSchema.infer

export const SubscriptionObjectExtendedSchema = type(SubscriptionObjectSchema).and(
  type({
    'plan?': PlanObjectSchema,
    'applicable_usage_thresholds?': type(ApplicableUsageThresholdSchema)
      .array()
      .describe(
        'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
      ),
    'entitlements?': type(SubscriptionEntitlementObjectSchema)
      .array()
      .describe(
        'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
      ),
  }),
)

export type SubscriptionObjectExtended = typeof SubscriptionObjectExtendedSchema.infer

export const SubscriptionExtendedSchema = type({
  subscription: SubscriptionObjectExtendedSchema,
  'authorization?': type({
    id: type('string').describe('The identifier of the Stripe payment intent.'),
    object: type('string').describe('The Stripe object type. Always `payment_intent`.'),
    amount: type('number.integer').describe('The authorized amount, in cents.'),
    amount_capturable: type('number.integer').describe(
      'The amount that can still be captured from the authorization, in cents.',
    ),
    status: type('string').describe(
      'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
    ),
  }).describe(
    'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
  ),
})

export type SubscriptionExtended = typeof SubscriptionExtendedSchema.infer

export const SubscriptionUpdateInputSchema = type({
  'status?': type("'active' | 'pending'").describe(
    'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
  ),
  subscription: type({
    'name?': type('string | null').describe(
      "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
    ),
    'ending_at?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
      ),
    'subscription_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
    'plan_overrides?': PlanOverridesObjectSchema.describe(
      'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
    ),
    'invoice_custom_section?': InvoiceCustomSectionInputSchema,
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing subscription payments.',
    ),
    'consolidate_invoice?': type('boolean').describe(
      "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
    ),
    'billing_entity_code?': type('string').describe(
      'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
    ),
    'on_termination_credit_note?': type("'credit' | 'refund' | 'offset' | 'skip'").describe(
      'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
    ),
    'on_termination_invoice?': type("'generate' | 'skip'").describe(
      'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
    ),
    'purchase_order_number?': type('string | null').describe(
      'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
    ),
    'payment_term?': type(PaymentTermObjectSchema)
      .or('null')
      .describe(
        "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
      ),
    'progressive_billing_disabled?': type('boolean').describe(
      'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
    ),
    'usage_thresholds?': type(UsageThresholdInputSchema)
      .array()
      .describe(
        'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
      ),
    'activation_rules?': type(SubscriptionActivationRuleInputSchema)
      .array()
      .describe(
        'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
      ),
  }),
})

export type SubscriptionUpdateInput = typeof SubscriptionUpdateInputSchema.infer

export const LifetimeUsageThresholdObjectSchema = type({
  amount_cents: type('number.integer').describe('The usage threshold amount in cents.'),
  completion_ratio: type('number').describe('The completion ratio of the usage threshold.'),
  reached_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
    ),
})

export type LifetimeUsageThresholdObject = typeof LifetimeUsageThresholdObjectSchema.infer

export const LifetimeUsageObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
  ),
  lago_subscription_id: type('string.uuid').describe(
    'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
  ),
  external_subscription_id: type('string').describe(
    'The subscription external unique identifier (provided by your own application).',
  ),
  external_historical_usage_amount_cents: type('number.integer').describe(
    'The historical usage amount in cents for the subscription (provided by your own application).',
  ),
  invoiced_usage_amount_cents: type('number.integer').describe(
    'The total invoiced usage amount in cents for the subscription.',
  ),
  current_usage_amount_cents: type('number.integer').describe(
    'The current usage amount in cents for the subscription on the current billing period.',
  ),
  from_datetime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    ),
  to_datetime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
  ),
  'usage_thresholds?': type(LifetimeUsageThresholdObjectSchema)
    .array()
    .describe(
      'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
    ),
})

export type LifetimeUsageObject = typeof LifetimeUsageObjectSchema.infer

export const LifetimeUsageSchema = type({ lifetime_usage: LifetimeUsageObjectSchema })

export type LifetimeUsage = typeof LifetimeUsageSchema.infer

export const LifetimeUsageInputSchema = type({
  lifetime_usage: type({
    external_historical_usage_amount_cents: type('number.integer').describe(
      'The historical usage amount in cents for the subscription (provided by your own application).',
    ),
  }),
})

export type LifetimeUsageInput = typeof LifetimeUsageInputSchema.infer

export const AlertObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the alert, created by Lago.'),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  external_subscription_id: type('string').describe(
    'The subscription external unique identifier (provided by your own application).',
  ),
  lago_wallet_id: type('null').describe(
    'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
  ),
  wallet_code: type('null').describe(
    'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
  ),
  billable_metric: type(BillableMetricObjectSchema)
    .or('null')
    .describe(
      'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
    ),
  alert_type: type(
    "'current_usage_amount' | 'billable_metric_current_usage_amount' | 'billable_metric_current_usage_units' | 'lifetime_usage_amount' | 'billable_metric_lifetime_usage_units'",
  ).describe('The type of alert.'),
  code: type('string').describe('Unique code used to identify the alert.'),
  name: type('string | null').describe('The name of the alert.'),
  direction: type("'increasing' | 'decreasing'").describe(
    'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
  ),
  previous_value: type('string').describe(
    'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
  ),
  last_processed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    ),
  thresholds: type(AlertThresholdObjectSchema)
    .array()
    .describe('Array of thresholds associated with the alert.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the alert was created.'),
})

export type AlertObject = typeof AlertObjectSchema.infer

export const AlertsSchema = type({
  alerts: type(AlertObjectSchema).array(),
  'meta?': PaginationMetaSchema,
})

export type Alerts = typeof AlertsSchema.infer

export const AlertCreateInputSchema = type({
  alert: type(AlertBaseInputSchema).and(
    type({
      alert_type: type(
        "'current_usage_amount' | 'billable_metric_current_usage_amount' | 'billable_metric_current_usage_units' | 'lifetime_usage_amount' | 'billable_metric_lifetime_usage_units'",
      ).describe('The type of alert.'),
      code: type('string').describe('Unique code used to identify the alert.'),
      'billable_metric_code?': type('string | null').describe(
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
      ),
      thresholds: 'unknown',
    }),
  ),
})

export type AlertCreateInput = typeof AlertCreateInputSchema.infer

export const AlertBatchCreateInputSchema = type({
  alerts: type(
    type(AlertBaseInputSchema).and(
      type({
        alert_type: type(
          "'current_usage_amount' | 'billable_metric_current_usage_amount' | 'billable_metric_current_usage_units' | 'lifetime_usage_amount' | 'billable_metric_lifetime_usage_units'",
        ).describe('The type of alert.'),
        code: type('string').describe('Unique code used to identify the alert.'),
        'billable_metric_code?': type('string | null').describe(
          'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
        ),
        thresholds: 'unknown',
      }),
    ),
  )
    .array()
    .describe(
      'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    ),
})

export type AlertBatchCreateInput = typeof AlertBatchCreateInputSchema.infer

export const AlertSchema = type({ alert: AlertObjectSchema })

export type Alert = typeof AlertSchema.infer

export const AlertUpdateInputSchema = type({
  alert: type(AlertBaseInputSchema).and(
    type({
      'billable_metric_code?': type('string | null').describe(
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
      ),
    }),
  ),
})

export type AlertUpdateInput = typeof AlertUpdateInputSchema.infer

export const SubscriptionEntitlementsSchema = type({
  entitlements: type(SubscriptionEntitlementObjectSchema).array(),
})

export type SubscriptionEntitlements = typeof SubscriptionEntitlementsSchema.infer

export const SubscriptionChargeOverrideSchema = type({ charge: ChargeOverridableInputSchema })

export type SubscriptionChargeOverride = typeof SubscriptionChargeOverrideSchema.infer

export const SubscriptionFixedChargeOverrideSchema = type({
  fixed_charge: FixedChargeOverridableInputSchema,
})

export type SubscriptionFixedChargeOverride = typeof SubscriptionFixedChargeOverrideSchema.infer

export const TaxesPaginatedSchema = type({
  taxes: type(TaxObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type TaxesPaginated = typeof TaxesPaginatedSchema.infer

export const TaxBaseInputSchema = type({
  'name?': type('string').describe('Name of the tax.'),
  'code?': type('string').describe(
    'Unique code used to identify the tax associated with the API request.',
  ),
  'rate?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('number')
    .describe('The percentage rate of the tax. Accepts a number or a decimal string.'),
  'description?': type('string | null').describe('Internal description of the tax.'),
  'applied_to_organization?': type('boolean').describe(
    "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
  ),
})

export type TaxBaseInput = typeof TaxBaseInputSchema.infer

export const TaxCreateInputSchema = type({ tax: TaxBaseInputSchema })

export type TaxCreateInput = typeof TaxCreateInputSchema.infer

export const TaxSchema = type({ tax: TaxObjectSchema })

export type Tax = typeof TaxSchema.infer

export const TaxUpdateInputSchema = type({ tax: TaxBaseInputSchema })

export type TaxUpdateInput = typeof TaxUpdateInputSchema.infer

export const UsageAttributionTypeRoleEnumSchema = type("'hierarchical' | 'flat'").describe(
  'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
)

export type UsageAttributionTypeRoleEnum = typeof UsageAttributionTypeRoleEnumSchema.infer

export const UsageAttributionTypeObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the usage attribution type, created by Lago.',
  ),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  code: type('string').describe(
    'Unique code used to identify the usage attribution type within the organization.',
  ),
  name: type('string | null').describe('Name of the usage attribution type.'),
  description: type('string | null').describe('Description of the usage attribution type.'),
  attribution_keys: type('string[]').describe(
    'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
  ),
  role: UsageAttributionTypeRoleEnumSchema,
  lago_parent_id: type('string.uuid | null').describe(
    'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
  ),
  parent_code: type('string | null').describe(
    'Code of the parent usage attribution type. It is `null` when the type has no parent.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation date of the usage attribution type, in UTC.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of the last update of the usage attribution type, in UTC.'),
})

export type UsageAttributionTypeObject = typeof UsageAttributionTypeObjectSchema.infer

export const UsageAttributionTypesPaginatedSchema = type({
  usage_attribution_types: type(UsageAttributionTypeObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type UsageAttributionTypesPaginated = typeof UsageAttributionTypesPaginatedSchema.infer

export const UsageAttributionTypeBaseInputSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Name of the usage attribution type.'),
  'description?': type('string | null').describe('Description of the usage attribution type.'),
  'attribution_keys?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 4'))
    .describe(
      'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
    ),
  'role?': UsageAttributionTypeRoleEnumSchema.describe(
    'Role of the usage attribution type. A `flat` type cannot have a parent, and a type with children cannot become `flat`. Once usage is attributed to the type, the role cannot be changed.',
  ),
  'parent_code?': type('string | null').describe(
    'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
  ),
})

export type UsageAttributionTypeBaseInput = typeof UsageAttributionTypeBaseInputSchema.infer

export const UsageAttributionTypeCreateInputSchema = type({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeCreateInput = typeof UsageAttributionTypeCreateInputSchema.infer

export const UsageAttributionTypeSchema = type({
  usage_attribution_type: UsageAttributionTypeObjectSchema,
})

export type UsageAttributionType = typeof UsageAttributionTypeSchema.infer

export const UsageAttributionTypeUpdateInputSchema = type({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeUpdateInput = typeof UsageAttributionTypeUpdateInputSchema.infer

export const WalletCreateInputSchema = type({
  wallet: type(WalletBaseInputSchema).and(
    type({
      external_customer_id: type('string').describe(
        'The customer external unique identifier (provided by your own application)',
      ),
      rate_amount: 'unknown',
    }),
  ),
})

export type WalletCreateInput = typeof WalletCreateInputSchema.infer

export const WalletTransactionCreateInputSchema = type({
  wallet_transaction: type({
    wallet_id: type('string.uuid').describe(
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    ),
    'name?': type('string | null').describe(
      'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
    ),
    'paid_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
      .or('null')
      .describe('The number of paid credits.'),
    'granted_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
      .or('null')
      .describe('The number of free granted credits.'),
    'voided_credits?': type(type('string').and(/^[0-9]+.?[0-9]*$/))
      .or('null')
      .describe('The number of voided credits.'),
    'voided_transaction_id?': type('string.uuid | null').describe(
      'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
    ),
    'priority?': type('number.integer >= 1 & number.integer <= 50').describe(
      'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
    ),
    'invoice_requires_successful_payment?': type('boolean').describe(
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    ),
    'ignore_paid_top_up_limits?': type('boolean').describe(
      'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
    ),
    'purchase_order_number?': type('string | null').describe(
      "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
    ),
    'invoice_custom_section?': InvoiceCustomSectionInputSchema,
    'payment_method?': PaymentMethodReferenceSchema.describe(
      'Optional payment method to use for processing the wallet transaction payment.',
    ),
    'metadata?': type(
      type(
        type({
          'key?': type('string').describe('The unique identifier for the attribute.'),
          'value?': type('string').describe('The value associated with the key.'),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
      ),
  }),
})

export type WalletTransactionCreateInput = typeof WalletTransactionCreateInputSchema.infer

export const WalletTransactionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
  ),
  lago_wallet_id: type('string.uuid').describe(
    "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
  ),
  billing_entity_code: type('string').describe(
    "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
  ),
  lago_invoice_id: type('string.uuid | null').describe(
    "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  ),
  lago_credit_note_id: type('string.uuid | null').describe(
    "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  ),
  lago_voided_invoice_id: type('string.uuid | null').describe(
    'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
  ),
  status: type("'pending' | 'settled' | 'failed'").describe(
    'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
  ),
  source: type("'manual' | 'interval' | 'threshold'").describe(
    'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
  ),
  transaction_status: type("'purchased' | 'granted' | 'voided' | 'invoiced'").describe(
    'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
  ),
  transaction_type: type("'inbound' | 'outbound'").describe(
    'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
  ),
  amount: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The amount of credits based on the rate and the currency.'),
  credit_amount: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The number of credits used in the wallet transaction.'),
  invoice_requires_successful_payment: type('boolean').describe(
    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  ),
  metadata: type(
    type({
      'key?': type('string').describe('The unique identifier for the attribute.'),
      'value?': type('string').describe('The value associated with the key.'),
    }),
  )
    .array()
    .describe(
      'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
    ),
  remaining_amount_cents: type('number.integer | null').describe(
    'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
  ),
  remaining_credit_amount: type(type('string').and(/^[0-9]+.?[0-9]*$/))
    .or('null')
    .describe(
      'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
    ),
  priority: type('number.integer').describe(
    'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
  ),
  settled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
  failed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  name: type('string | null').describe(
    'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
  ),
  'applied_invoice_custom_sections?': type(AppliedInvoiceCustomSectionObjectSchema)
    .array()
    .describe(
      'The invoice custom sections applied to invoices generated by this wallet transaction.',
    ),
  payment_method: PaymentMethodReferenceSchema.describe(
    'The payment method assigned to this wallet transaction for processing the payment.',
  ),
  purchase_order_number: type('string | null').describe(
    "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
  ),
})

export type WalletTransactionObject = typeof WalletTransactionObjectSchema.infer

export const WalletTransactionsSchema = type({
  wallet_transactions: type(WalletTransactionObjectSchema).array(),
})

export type WalletTransactions = typeof WalletTransactionsSchema.infer

export const WalletTransactionSchema = type({ wallet_transaction: WalletTransactionObjectSchema })

export type WalletTransaction = typeof WalletTransactionSchema.infer

export const WalletTransactionPaymentUrlSchema = type({
  wallet_transaction_payment_details: type({
    lago_customer_id: type('string').describe(
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    ),
    lago_wallet_transaction_id: type('string').describe(
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
    ),
    external_customer_id: type('string').describe(
      'The customer external unique identifier (provided by your own application)',
    ),
    payment_provider: type('string').describe('The Payment Provider name linked to the Customer.'),
    payment_url: type('string').describe('The generated Payment URL for the Wallet transaction.'),
  }),
}).describe('The payment details generated for a wallet transaction.')

export type WalletTransactionPaymentUrl = typeof WalletTransactionPaymentUrlSchema.infer

export const WalletTransactionConsumptionObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount consumed from the inbound wallet transaction, expressed in cents.',
  ),
  credit_amount: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The amount consumed from the inbound wallet transaction, expressed in credits.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionConsumptionObject =
  typeof WalletTransactionConsumptionObjectSchema.infer

export const WalletTransactionConsumptionsSchema = type({
  wallet_transaction_consumptions: type(WalletTransactionConsumptionObjectSchema).array(),
})

export type WalletTransactionConsumptions = typeof WalletTransactionConsumptionsSchema.infer

export const WalletTransactionConsumptionsPaginatedSchema = type(
  WalletTransactionConsumptionsSchema,
).and(type({ meta: PaginationMetaSchema }))

export type WalletTransactionConsumptionsPaginated =
  typeof WalletTransactionConsumptionsPaginatedSchema.infer

export const WalletTransactionFundingObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier assigned to the wallet transaction funding within the Lago application.',
  ),
  amount_cents: type('number.integer').describe(
    'The amount funded from the inbound wallet transaction, expressed in cents.',
  ),
  credit_amount: type('string')
    .and(/^[0-9]+.?[0-9]*$/)
    .describe('The amount funded from the inbound wallet transaction, expressed in credits.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionFundingObject = typeof WalletTransactionFundingObjectSchema.infer

export const WalletTransactionFundingsSchema = type({
  wallet_transaction_fundings: type(WalletTransactionFundingObjectSchema).array(),
})

export type WalletTransactionFundings = typeof WalletTransactionFundingsSchema.infer

export const WalletTransactionFundingsPaginatedSchema = type(WalletTransactionFundingsSchema).and(
  type({ meta: PaginationMetaSchema }),
)

export type WalletTransactionFundingsPaginated =
  typeof WalletTransactionFundingsPaginatedSchema.infer

export const WalletTransactionsPaginatedSchema = type(WalletTransactionsSchema).and(
  type({ meta: PaginationMetaSchema }),
)

export type WalletTransactionsPaginated = typeof WalletTransactionsPaginatedSchema.infer

export const WebhookPublicKeyObjectSchema = type({
  public_key: type('string').describe(
    'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
  ),
})

export type WebhookPublicKeyObject = typeof WebhookPublicKeyObjectSchema.infer

export const WebhookPublicKeySchema = type({ webhook: WebhookPublicKeyObjectSchema })

export type WebhookPublicKey = typeof WebhookPublicKeySchema.infer

export const WebhookEndpointSigningKeyObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the signing key, created by Lago.'),
  secret_key: type('string')
    .and(/^whsec_/)
    .describe('The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
})

export type WebhookEndpointSigningKeyObject = typeof WebhookEndpointSigningKeyObjectSchema.infer

export const WebhookEndpointObjectSchema = type({
  lago_id: type('string.uuid').describe(
    "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
  ),
  lago_organization_id: type('string.uuid').describe(
    "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
  ),
  webhook_url: type('string').describe('The URL of the webhook endpoint.'),
  signature_algo: type("'jwt' | 'hmac' | 'standard_webhooks'").describe(
    'The algorithm used to sign the webhook payload.',
  ),
  name: type('string | null').describe('The name of the webhook endpoint.'),
  event_types: type('string[] | null').describe(
    'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  ),
  'signing_keys?': type(WebhookEndpointSigningKeyObjectSchema)
    .array()
    .describe(
      'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
    ),
})

export type WebhookEndpointObject = typeof WebhookEndpointObjectSchema.infer

export const WebhookEndpointsPaginatedSchema = type({
  webhook_endpoints: type(WebhookEndpointObjectSchema).array(),
  meta: PaginationMetaSchema,
})

export type WebhookEndpointsPaginated = typeof WebhookEndpointsPaginatedSchema.infer

export const WebhookEndpointCreateInputSchema = type({
  webhook_endpoint: type({
    webhook_url: type('string').describe(
      'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
    ),
    'signature_algo?': type("'jwt' | 'hmac' | 'standard_webhooks' | null").describe(
      'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
    ),
    'name?': type('string | null').describe('The name of the webhook endpoint.'),
    'event_types?': type('string[] | null').describe(
      'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
    ),
  }),
})

export type WebhookEndpointCreateInput = typeof WebhookEndpointCreateInputSchema.infer

export const WebhookEndpointSchema = type({ webhook_endpoint: WebhookEndpointObjectSchema })

export type WebhookEndpoint = typeof WebhookEndpointSchema.infer

export const WebhookEndpointUpdateInputSchema = type({
  webhook_endpoint: type({
    'webhook_url?': type('string').describe(
      'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
    ),
    'signature_algo?': type("'jwt' | 'hmac' | 'standard_webhooks'").describe(
      "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
    ),
    'name?': type('string | null').describe('The name of the webhook endpoint.'),
    'event_types?': type('string[] | null').describe(
      'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
    ),
  }),
})

export type WebhookEndpointUpdateInput = typeof WebhookEndpointUpdateInputSchema.infer

export const AlertCrossedThresholdObjectSchema = type({
  code: type('string | null').describe(
    'Code identifying the threshold inside the alert. Null when the threshold has no code.',
  ),
  value: type('string')
    .and(/^-?[0-9]+(\.[0-9]+)?$/)
    .describe(
      'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    ),
  recurring: type('boolean').describe(
    'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
  ),
}).describe('A threshold line of the alert, as it was recorded when the webhook was sent.')

export type AlertCrossedThresholdObject = typeof AlertCrossedThresholdObjectSchema.infer

export const ResolvedAlertObjectSchema = type({
  lago_id: type('string.uuid').describe('Unique identifier of the resolution, created by Lago.'),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  lago_alert_id: type('string.uuid').describe('Unique identifier of the alert, created by Lago.'),
  lago_subscription_id: type('string.uuid | null').describe(
    'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
  ),
  external_subscription_id: type('string | null').describe(
    'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
  ),
  lago_wallet_id: type('string.uuid | null').describe(
    'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  billable_metric_code: type('string | null').describe(
    'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
  ),
  alert_type: type(
    "'current_usage_amount' | 'billable_metric_current_usage_amount' | 'billable_metric_current_usage_units' | 'lifetime_usage_amount' | 'billable_metric_lifetime_usage_units' | 'wallet_balance_amount' | 'wallet_credits_balance' | 'wallet_ongoing_balance_amount' | 'wallet_credits_ongoing_balance'",
  ).describe('The type of the resolved alert.'),
  alert_code: type('string').describe('Unique code used to identify the alert.'),
  alert_name: type('string | null').describe('The name of the alert.'),
  current_value: type('string').describe(
    'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
  ),
  previous_value: type('string').describe(
    'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
  ),
  recovered_thresholds: type(AlertCrossedThresholdObjectSchema)
    .array()
    .describe(
      'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
    ),
  in_alarm_thresholds: type('string[]').describe(
    'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
  ),
  fully_resolved: type('boolean').describe(
    'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
  ),
  reason: type("'recovered' | 'threshold_updated' | 'threshold_removed'").describe(
    'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
  ),
  resolved_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when Lago resolved the alert.'),
})

export type ResolvedAlertObject = typeof ResolvedAlertObjectSchema.infer

export const TriggeredAlertObjectSchema = type({
  lago_id: type('string.uuid').describe(
    'Unique identifier of the triggered alert, created by Lago.',
  ),
  lago_organization_id: type('string.uuid').describe(
    'Unique identifier of the organization, created by Lago.',
  ),
  lago_alert_id: type('string.uuid').describe('Unique identifier of the alert, created by Lago.'),
  lago_subscription_id: type('string.uuid | null').describe(
    'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
  ),
  external_subscription_id: type('string | null').describe(
    'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
  ),
  lago_wallet_id: type('string.uuid | null').describe(
    'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  billable_metric_code: type('string | null').describe(
    'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
  ),
  alert_type: type(
    "'current_usage_amount' | 'billable_metric_current_usage_amount' | 'billable_metric_current_usage_units' | 'lifetime_usage_amount' | 'billable_metric_lifetime_usage_units' | 'wallet_balance_amount' | 'wallet_credits_balance' | 'wallet_ongoing_balance_amount' | 'wallet_credits_ongoing_balance'",
  ).describe('The type of alert triggered.'),
  alert_code: type('string').describe('Unique code used to identify the alert triggered.'),
  alert_name: type('string | null').describe('The name of the alert triggered.'),
  current_value: type('string').describe(
    'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
  ),
  previous_value: type('string').describe(
    'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
  ),
  triggered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time in UTC (ISO 8601) when the system triggered the alert.'),
  crossed_thresholds: type(AlertCrossedThresholdObjectSchema)
    .array()
    .describe(
      'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
    ),
})

export type TriggeredAlertObject = typeof TriggeredAlertObjectSchema.infer

export const CustomerIntegrationErrorObjectSchema = type({
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  accounting_provider: type("'anrok' | 'hubspot' | 'netsuite' | 'xero'").describe(
    'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
  ),
  accounting_provider_code: type('string').describe('Code of the accounting provider'),
  provider_error: 'string | unknown',
})

export type CustomerIntegrationErrorObject = typeof CustomerIntegrationErrorObjectSchema.infer

export const CustomerPaymentProviderErrorObjectSchema = type({
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  payment_provider: type(
    "'adyen' | 'cashfree' | 'flutterwave' | 'gocardless' | 'moneyhash' | 'stripe'",
  ).describe('The type of payment provider the customer is attached to.'),
  payment_provider_code: type('string | null').describe(
    'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
  ),
  provider_error: type('string | unknown').describe(
    'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
  ),
})

export type CustomerPaymentProviderErrorObject =
  typeof CustomerPaymentProviderErrorObjectSchema.infer

export const CustomerTaxProviderErrorObjectSchema = type({
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  tax_provider: type("'anrok' | 'avalara'").describe('The type of tax provider'),
  tax_provider_code: type('string').describe('Code of the tax provider'),
  provider_error: 'string | unknown',
})

export type CustomerTaxProviderErrorObject = typeof CustomerTaxProviderErrorObjectSchema.infer

export const CustomerViesCheckObjectSchema = type(CustomerBaseObjectSchema).and(
  type({
    'vies_check?': type({
      'valid?': type('boolean').describe(
        'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
      ),
      'valid_format?': type('boolean').describe(
        'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
      ),
      'error?': type('string').describe(
        'Message returned when the VIES service could not be reached. Sent only in that case.',
      ),
    }).describe(
      'Result of the VIES lookup. When VIES answers with a match, the object also carries the details returned by VIES, such as the country code and the VAT number.',
    ),
  }),
)

export type CustomerViesCheckObject = typeof CustomerViesCheckObjectSchema.infer

export const CreditNotePaymentProviderRefundErrorSchema = type({
  lago_credit_note_id: type('string.uuid').describe(
    'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  'provider_customer_id?': type('string').describe(
    'Unique identifier of the customer within the payment provider',
  ),
  payment_provider: type("'adyen' | 'cashfree' | 'gocardless' | 'stripe'").describe(
    'The type of payment provider code',
  ),
  'payment_provider_code?': type('string').describe('Code of the payment provider'),
  'provider_error?': 'string | unknown',
})

export type CreditNotePaymentProviderRefundError =
  typeof CreditNotePaymentProviderRefundErrorSchema.infer

export const OverdueBalancePerCurrencyObjectSchema = type({
  amount_cents: type('number.integer').describe(
    'The amount of the overdue balance for this currency, expressed in cents.',
  ),
  currency: CurrencySchema.describe('The currency of the overdue balance.'),
})

export type OverdueBalancePerCurrencyObject = typeof OverdueBalancePerCurrencyObjectSchema.infer

export const DunningCampaignFinishedObjectSchema = type({
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application).',
  ),
  dunning_campaign_code: type('string').describe(
    'Unique code used to identify the dunning campaign that finished.',
  ),
  overdue_balance_cents: type('number.integer').describe(
    'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
  ),
  overdue_balance_currency: CurrencySchema.describe(
    'The currency of the customer, which is the currency of `overdue_balance_cents`.',
  ),
  overdue_balances: type(OverdueBalancePerCurrencyObjectSchema)
    .array()
    .describe('Overdue balance broken down per currency.'),
})

export type DunningCampaignFinishedObject = typeof DunningCampaignFinishedObjectSchema.infer

export const EventErrorsObjectSchema = type({
  status: type('number.integer').describe('HTTP status code. It will always be 422'),
  error: type('string').describe(
    'HTTP error description. It will always be "Unprocessable entity"',
  ),
  message: type('string').describe(
    'The validation errors that were detected on the event, serialized as a JSON string.',
  ),
  event: EventObjectSchema,
})

export type EventErrorsObject = typeof EventErrorsObjectSchema.infer

export const EventsErrorsObjectSchema = type({
  invalid_code: type('string[]').describe('List of event transaction_id with an invalid code'),
  missing_aggregation_property: type('string[]').describe(
    'List of event transaction_id with a missing aggregation property',
  ),
  invalid_filter_values: type('string[]').describe(
    'List of event transaction_id with invalid filter values',
  ),
  missing_group_key: type('string[] | null').describe(
    '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
  ),
})

export type EventsErrorsObject = typeof EventsErrorsObjectSchema.infer

export const FeeTaxProviderErrorObjectSchema = type({
  tax_provider_code: type('string').describe(
    'Code of the tax provider connection that returned the error.',
  ),
  lago_charge_id: type('string.uuid | null').describe(
    'Unique identifier assigned to the charge that the fee belongs to',
  ),
  event_transaction_id: type('string | null').describe(
    'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
  ),
  provider_error: 'string | unknown',
})

export type FeeTaxProviderErrorObject = typeof FeeTaxProviderErrorObjectSchema.infer

export const InvoicePaymentDisputeLostObjectSchema = type({
  invoice: InvoiceObjectSchema.describe('The invoice whose payment dispute was lost.'),
  'provider_error?': type('string').describe(
    'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
  ),
})

export type InvoicePaymentDisputeLostObject = typeof InvoicePaymentDisputeLostObjectSchema.infer

export const InvoicePaymentFailureObjectSchema = type({
  lago_invoice_id: type('string.uuid').describe(
    "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  provider_customer_id: type('string | null').describe(
    'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
  ),
  payment_provider: type(
    "'adyen' | 'cashfree' | 'gocardless' | 'moneyhash' | 'stripe' | null",
  ).describe(
    'The payment provider of the customer. It is `null` when the customer has no payment provider.',
  ),
  payment_provider_code: type('string | null').describe(
    'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
  ),
  provider_error: type('null')
    .or(
      type({
        'message?': type('string | null').describe(
          'The error message returned by the payment provider.',
        ),
        'error_code?': type('string | null').describe(
          'The error code returned by the payment provider.',
        ),
        '+': 'delete',
      }),
    )
    .describe(
      'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
    ),
  error_details: type('unknown | null').describe(
    'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
  ),
})

export type InvoicePaymentFailureObject = typeof InvoicePaymentFailureObjectSchema.infer

export const IntegrationProviderErrorObjectSchema = type({
  lago_integration_id: type('string.uuid').describe(
    "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
  ),
  provider: type('string').describe('The type of integration provider'),
  provider_code: type('string').describe('Unique code used to identify an integration connection.'),
  provider_error: 'string | unknown',
})

export type IntegrationProviderErrorObject = typeof IntegrationProviderErrorObjectSchema.infer

export const PaymentProviderErrorObjectSchema = type({
  lago_payment_provider_id: type('string.uuid').describe(
    "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
  ),
  payment_provider_name: type('string').describe('The name of the payment provider connection.'),
  payment_provider_code: type('string').describe('Code of the payment provider connection.'),
  source: type("'stripe'").describe('The payment provider that raised the error.'),
  action: type("'payment_provider.register_webhook'").describe(
    'The action that was being performed when the error occurred.',
  ),
  provider_error: type('string | unknown').describe(
    'The error returned by the payment provider. It carries a `message` and a `code` key.',
  ),
})

export type PaymentProviderErrorObject = typeof PaymentProviderErrorObjectSchema.infer

export const PaymentRequestPaymentFailureObjectSchema = type({
  lago_payment_request_id: type('string.uuid').describe(
    'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
  ),
  lago_invoice_ids: type('string.uuid[]').describe(
    'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  'provider_customer_id?': type('string').describe(
    'Unique identifier of the customer within the payment provider',
  ),
  payment_provider: type("'adyen' | 'cashfree' | 'gocardless' | 'moneyhash' | 'stripe'").describe(
    'The type of payment provider',
  ),
  'payment_provider_code?': type('string').describe('Code of the payment provider'),
  'provider_error?': 'string | unknown',
})

export type PaymentRequestPaymentFailureObject =
  typeof PaymentRequestPaymentFailureObjectSchema.infer

export const QuoteWithVersionObjectSchema = type(QuoteBaseObjectSchema).and(
  type({
    version: QuoteVersionObjectSchema.describe(
      'The version of the quote the event happened to. It is not necessarily the current version of the quote, as a `quote.voided` event triggered by a clone names the version that was voided while the quote already carries its replacement. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
    ),
  }),
)

export type QuoteWithVersionObject = typeof QuoteWithVersionObjectSchema.infer

export const SubscriptionWithCustomerObjectSchema = type(SubscriptionObjectSchema).and(
  type({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    'entitlements?': type(SubscriptionEntitlementObjectSchema)
      .array()
      .describe(
        'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
      ),
  }),
)

export type SubscriptionWithCustomerObject = typeof SubscriptionWithCustomerObjectSchema.infer

export const SubscriptionWithThresholdObjectSchema = type(SubscriptionObjectSchema).and(
  type({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    usage_threshold: UsageThresholdObjectSchema,
    applicable_usage_thresholds: type(ApplicableUsageThresholdSchema)
      .array()
      .describe('List of usage thresholds applicable to this subscription.'),
  }),
)

export type SubscriptionWithThresholdObject = typeof SubscriptionWithThresholdObjectSchema.infer

export const WalletTransactionObjectExtendedSchema = type(WalletTransactionObjectSchema).and(
  type({ wallet: WalletObjectSchema }),
)

export type WalletTransactionObjectExtended = typeof WalletTransactionObjectExtendedSchema.infer

export const WalletTransactionPaymentFailureObjectSchema = type({
  lago_wallet_transaction_id: type('string.uuid').describe(
    "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
  ),
  lago_customer_id: type('string.uuid').describe(
    "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  ),
  external_customer_id: type('string').describe(
    'The customer external unique identifier (provided by your own application)',
  ),
  'provider_customer_id?': type('string').describe(
    'Unique identifier of the customer within the payment provider',
  ),
  payment_provider: type("'adyen' | 'cashfree' | 'gocardless' | 'moneyhash' | 'stripe'").describe(
    'The type of payment provider',
  ),
  'payment_provider_code?': type('string').describe('Code of the payment provider'),
  'provider_error?': 'string | unknown',
})

export type WalletTransactionPaymentFailureObject =
  typeof WalletTransactionPaymentFailureObjectSchema.infer

export const SubscriptionSchema = type({ subscription: SubscriptionObjectSchema })

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionEntitlementSchema = type({
  entitlement: SubscriptionEntitlementObjectSchema,
})

export type SubscriptionEntitlement = typeof SubscriptionEntitlementSchema.infer

export const PageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PerPageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ExternalCustomerIdParamsSchema = type('string')
export const ExternalSubscriptionIdParamsSchema = type('string')
export const BillingEntityCodeParamsSchema = type('string')
export const MonthsParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PurchaseOrderNumberParamsSchema = type('string')
export const ExternalCustomerIdPathParamsSchema = type('string')
export const CurrencyParamsSchema = type('string')
export const PaymentStatusParamsSchema = type("'pending' | 'failed' | 'succeeded'")
export const WalletCodeParamsSchema = type('string')
export const LagoInvoiceIdParamsSchema = type('string.uuid')
export const LagoOrderFormIdParamsSchema = type('string.uuid')
export const LagoOrderIdParamsSchema = type('string.uuid')
export const PlanCodeParamsSchema = type('string')
export const ChargeCodeParamsSchema = type('string')
export const ChargeFilterIdParamsSchema = type('string.uuid')
export const FixedChargeCodeParamsSchema = type('string')
export const LagoQuoteIdParamsSchema = type('string.uuid')
export const LagoQuoteVersionIdParamsSchema = type('string.uuid')
export const SubscriptionStatusParamsSchema = type(
  "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
)
export const SubscriptionExternalIdPathParamsSchema = type('string')
export const WebhookSignatureParamsSchema = type('string')
export const WebhookSignatureAlgorithmParamsSchema = type("'jwt' | 'hmac'")
export const WebhookUniqueKeyParamsSchema = type('string.uuid')
export const StandardWebhooksIdParamsSchema = type('string.uuid')
export const StandardWebhooksTimestampParamsSchema = type('string').and(/^[0-9]+$/)
export const StandardWebhooksSignatureParamsSchema = type('string').and(/^v1,/)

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
  response: {
    '~standard': type({ billing_entities: type(BillingEntityObjectSchema).array() })['~standard'],
  },
})

export const postBillingEntitiesHandler = defineHandler({
  json: { '~standard': BillingEntityCreateInputSchema['~standard'] },
  response: { '~standard': type({ billing_entity: BillingEntityObjectSchema })['~standard'] },
})

export const getBillingEntitiesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: {
    '~standard': type({ billing_entity: BillingEntityObjectExtendedSchema })['~standard'],
  },
})

export const putBillingEntitiesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': BillingEntityUpdateInputSchema['~standard'] },
  response: {
    '~standard': type({ billing_entity: BillingEntityObjectExtendedSchema })['~standard'],
  },
})

export const getActivityLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'activity_types[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'activity_sources[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'api' | 'front' | 'system'").array(),
      ),
      'user_emails[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'external_customer_id?': 'string',
      'external_subscription_id?': 'string',
      'resource_ids[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'resource_types[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ActivityLogsPaginatedSchema['~standard'] },
})

export const getActivityLogsActivityIdHandler = defineHandler({
  param: { '~standard': type({ activity_id: 'string.uuid' })['~standard'] },
  response: { '~standard': ActivityLogSchema['~standard'] },
})

export const getAddOnsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AddOnsPaginatedSchema['~standard'] },
})

export const postAddOnsHandler = defineHandler({
  json: { '~standard': AddOnCreateInputSchema['~standard'] },
  response: { '~standard': AddOnSchema['~standard'] },
})

export const getAddOnsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': AddOnSchema['~standard'] },
})

export const putAddOnsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': AddOnUpdateInputSchema['~standard'] },
  response: { '~standard': AddOnSchema['~standard'] },
})

export const deleteAddOnsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': AddOnSchema['~standard'] },
})

export const getApiLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'http_methods[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'post' | 'put' | 'patch' | 'delete'").array(),
      ),
      'http_statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type("'succeeded' | 'failed'"),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 100 & number.integer <= 599'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
      ),
      'api_version?': 'string',
      'request_paths[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'clients[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ApiLogsPaginatedSchema['~standard'] },
})

export const getApiLogsRequestIdHandler = defineHandler({
  param: { '~standard': type({ request_id: 'string' })['~standard'] },
  response: { '~standard': ApiLogSchema['~standard'] },
})

export const getAnalyticsGrossRevenueHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': type(CurrencySchema).and('unknown'),
      'external_customer_id?': 'string',
      'billing_entity_code?': 'string',
      'months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GrossRevenuesSchema['~standard'] },
})

export const getAnalyticsInvoiceCollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': type(CurrencySchema).and('unknown'),
      'billing_entity_code?': 'string',
      'months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InvoiceCollectionsSchema['~standard'] },
})

export const getAnalyticsInvoicedUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': type(CurrencySchema).and('unknown'),
      'billing_entity_code?': 'string',
      'months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InvoicedUsagesSchema['~standard'] },
})

export const getAnalyticsMrrHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': type(CurrencySchema).and('unknown'),
      'billing_entity_code?': 'string',
      'months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': MrrsSchema['~standard'] },
})

export const getAnalyticsOverdueBalanceHandler = defineHandler({
  query: {
    '~standard': type({
      'currency?': type(CurrencySchema).and('unknown'),
      'external_customer_id?': 'string',
      'billing_entity_code?': 'string',
      'months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': OverdueBalancesSchema['~standard'] },
})

export const getAnalyticsUsageHandler = defineHandler({
  query: {
    '~standard': type({
      'time_granularity?': "'daily' | 'weekly' | 'monthly'",
      'currency?': type(CurrencySchema).and('unknown'),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'customer_type?': "'individual' | 'company'",
      'external_customer_id?': 'string',
      'customer_country?': type(CountrySchema).and('unknown'),
      'external_subscription_id?': 'string',
      'is_billable_metric_recurring?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'plan_code?': 'string',
      'billable_metric_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsagesSchema['~standard'] },
})

export const getAppliedCouponsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'active' | 'terminated'",
      'external_customer_id?': 'string',
      'coupon_code[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AppliedCouponsPaginatedSchema['~standard'] },
})

export const postAppliedCouponsHandler = defineHandler({
  json: { '~standard': AppliedCouponInputSchema['~standard'] },
  response: { '~standard': AppliedCouponSchema['~standard'] },
})

export const getBillableMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BillableMetricsPaginatedSchema['~standard'] },
})

export const postBillableMetricsHandler = defineHandler({
  json: { '~standard': BillableMetricCreateInputSchema['~standard'] },
  response: { '~standard': BillableMetricSchema['~standard'] },
})

export const postBillableMetricsEvaluateExpressionHandler = defineHandler({
  json: { '~standard': BillableMetricEvaluateExpressionInputSchema['~standard'] },
  response: { '~standard': BillableMetricEvaluateExpressionResultSchema['~standard'] },
})

export const getBillableMetricsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': BillableMetricSchema['~standard'] },
})

export const putBillableMetricsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': BillableMetricUpdateInputSchema['~standard'] },
  response: { '~standard': BillableMetricSchema['~standard'] },
})

export const deleteBillableMetricsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': BillableMetricSchema['~standard'] },
})

export const getFeaturesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search_term?': 'string',
    })['~standard'],
  },
  response: { '~standard': FeaturesPaginatedSchema['~standard'] },
})

export const postFeaturesHandler = defineHandler({
  json: { '~standard': FeatureCreateInputSchema['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const getFeaturesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const putFeaturesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': FeatureUpdateInputSchema['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const deleteFeaturesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const deleteFeaturesCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', privilege_code: 'string' })['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const getCouponsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CouponsPaginatedSchema['~standard'] },
})

export const postCouponsHandler = defineHandler({
  json: { '~standard': CouponCreateInputSchema['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const getCouponsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const putCouponsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': CouponUpdateInputSchema['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const deleteCouponsCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': CouponSchema['~standard'] },
})

export const getCreditNotesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': 'string',
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'search_term?': 'string',
      'currency?': 'string',
      'reason?':
        "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
      'credit_status?': "'available' | 'consumed' | 'voided'",
      'refund_status?': "'pending' | 'succeeded' | 'failed'",
      'invoice_number?': 'string',
      'purchase_order_number?': 'string',
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'types[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'credit' | 'refund' | 'offset'").array(),
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CreditNotesPaginatedSchema['~standard'] },
})

export const postCreditNotesHandler = defineHandler({
  json: { '~standard': CreditNoteCreateInputSchema['~standard'] },
  response: { '~standard': CreditNoteExtendedSchema['~standard'] },
})

export const getCreditNotesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CreditNoteExtendedSchema['~standard'] },
})

export const putCreditNotesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreditNoteUpdateInputSchema['~standard'] },
  response: { '~standard': CreditNoteExtendedSchema['~standard'] },
})

export const postCreditNotesLagoIdDownloadHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CreditNoteSchema['~standard'] },
})

export const postCreditNotesLagoIdDownloadXmlHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CreditNoteSchema['~standard'] },
})

export const postCreditNotesEstimateHandler = defineHandler({
  json: { '~standard': CreditNoteEstimateInputSchema['~standard'] },
  response: { '~standard': CreditNoteEstimatedSchema['~standard'] },
})

export const putCreditNotesLagoIdVoidHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CreditNoteExtendedSchema['~standard'] },
})

export const postCreditNotesLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreditNoteMetadataRequestSchema['~standard'] },
  response: { '~standard': CreditNoteMetadataResponseSchema['~standard'] },
})

export const deleteCreditNotesLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': CreditNoteMetadataResponseSchema['~standard'] },
})

export const patchCreditNotesLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': CreditNoteMetadataRequestSchema['~standard'] },
  response: { '~standard': CreditNoteMetadataResponseSchema['~standard'] },
})

export const deleteCreditNotesLagoIdMetadataKeyHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid', key: 'string' })['~standard'] },
  response: { '~standard': CreditNoteMetadataResponseSchema['~standard'] },
})

export const getCustomersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': 'string',
      'account_type[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'customer' | 'partner'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search_term?': 'string',
      'countries[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CountrySchema).array(),
      ),
      'states[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'zipcodes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'currencies[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(CurrencySchema).array(),
      ),
      'has_tax_identification_number?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'metadata[key]?': 'string',
      'customer_type?': "'company' | 'individual'",
      'has_customer_type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CustomersPaginatedSchema['~standard'] },
})

export const postCustomersHandler = defineHandler({
  json: { '~standard': CustomerCreateInputSchema['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getCustomersExternalCustomerIdHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  response: { '~standard': CustomerSchema['~standard'] },
})

export const getCustomersExternalCustomerIdAppliedCouponsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'active' | 'terminated'",
      'coupon_code[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AppliedCouponsPaginatedSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', applied_coupon_id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': AppliedCouponSchema['~standard'] },
})

export const getCustomersExternalCustomerIdCreditNotesHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'search_term?': 'string',
      'currency?': 'string',
      'reason?':
        "'product_unsatisfactory' | 'order_change' | 'order_cancellation' | 'fraudulent_charge' | 'duplicated_charge' | 'other'",
      'credit_status?': "'available' | 'consumed' | 'voided'",
      'refund_status?': "'pending' | 'succeeded' | 'failed'",
      'invoice_number?': 'string',
      'purchase_order_number?': 'string',
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'types[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'credit' | 'refund' | 'offset'").array(),
      ),
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CreditNotesPaginatedSchema['~standard'] },
})

export const getCustomersExternalCustomerIdInvoicesHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
      'statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
      ),
      'payment_status?': "'pending' | 'failed' | 'succeeded'",
      'payment_statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'failed' | 'succeeded'").array(),
      ),
      'payment_overdue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_term?': 'string',
      'payment_dispute_lost?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'invoice_type?':
        "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'currency?': 'string',
      'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'settlements[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'payment' | 'credit_note'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata[key]?': 'string',
      'purchase_order_number?': 'string',
    })['~standard'],
  },
  response: { '~standard': InvoicesPaginatedSchema['~standard'] },
})

export const getCustomersExternalCustomerIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'invoice_id?': 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': PaymentsPaginatedSchema['~standard'] },
})

export const getCustomersExternalCustomerIdPaymentRequestsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'payment_status?': "'pending' | 'failed' | 'succeeded'",
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestsPaginatedSchema['~standard'] },
})

export const getCustomersExternalCustomerIdPortalUrlHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      customer: type({
        portal_url: type('string').describe('An embeddable link for displaying a customer portal'),
      }),
    })['~standard'],
  },
})

export const getCustomersExternalCustomerIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'external_id?': 'string',
      'plan_code?': 'string',
      'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'canceled' | 'terminated' | 'active' | 'incomplete'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SubscriptionsPaginatedSchema['~standard'] },
})

export const getCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': WalletsPaginatedSchema['~standard'] },
})

export const postCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  json: { '~standard': CustomerWalletCreateInputSchema['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const getCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string', code: 'string' })['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const putCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string', code: 'string' })['~standard'] },
  json: { '~standard': WalletUpdateInputSchema['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string', code: 'string' })['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const postCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
  json: { '~standard': WalletMetadataResponseSchema['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const patchCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
  json: { '~standard': WalletMetadataResponseSchema['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string', key: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WalletAlertsSchema['~standard'] },
})

export const postCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
  json: {
    '~standard': type(WalletAlertCreateInputSchema).or(WalletAlertBatchCreateInputSchema)[
      '~standard'
    ],
  },
  response: { '~standard': type(WalletAlertSchema).or(WalletAlertsSchema)['~standard'] },
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string' })['~standard'],
  },
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': WalletAlertSchema['~standard'] },
})

export const putCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': WalletAlertUpdateInputSchema['~standard'] },
  response: { '~standard': WalletAlertSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: {
    '~standard': type({ external_customer_id: 'string', wallet_code: 'string', code: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': WalletAlertSchema['~standard'] },
})

export const getCustomersExternalCustomerIdCurrentUsageHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      external_subscription_id: 'string',
      'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'charge_id?': 'string.uuid',
      'charge_code?': 'string',
      'billable_metric_code?': 'string',
      'group?': type({ '[string]': 'string' }),
      'filter_by_charge_id?': 'string.uuid',
      'filter_by_charge_code?': 'string',
      'filter_by_group?': type({ '[string]': 'string' }),
      'full_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter_by_presentation?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerUsageSchema['~standard'] },
})

export const getCustomersExternalCustomerIdProjectedUsageHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      external_subscription_id: 'string',
      'apply_taxes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'charge_id?': 'string.uuid',
      'charge_code?': 'string',
      'billable_metric_code?': 'string',
      'group?': type({ '[string]': 'string' }),
      'filter_by_presentation?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomerProjectedUsageSchema['~standard'] },
})

export const getCustomersExternalCustomerIdPastUsageHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      external_subscription_id: 'string',
      'billable_metric_code?': 'string',
      'periods_count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomerPastUsageSchema['~standard'] },
})

export const getCustomersExternalCustomerIdAttributedUsageHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      external_subscription_id: 'string',
      group_by: 'string',
      'filters?': type({
        '[string]': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
      'from_datetime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'to_datetime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'charge_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'split_charge_code?': 'string',
      'split_filters_offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 20000'),
      'search_term?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'basis?': "'units' | 'amount'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': AttributedUsageSchema['~standard'] },
})

export const postCustomersExternalCustomerIdCheckoutUrlHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  response: { '~standard': type({ customer: CustomerCheckoutUrlSchema })['~standard'] },
})

export const getCustomersExternalCustomerIdPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ external_customer_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaymentMethodsPaginatedSchema['~standard'] },
})

export const putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultHandler = defineHandler({
  param: {
    '~standard': type({ lago_id: 'string.uuid', external_customer_id: 'string' })['~standard'],
  },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const deleteCustomersExternalCustomerIdPaymentMethodsLagoIdHandler = defineHandler({
  param: {
    '~standard': type({ lago_id: 'string.uuid', external_customer_id: 'string' })['~standard'],
  },
  response: { '~standard': PaymentMethodSchema['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_subscription_id?': 'string',
      'code?': 'string',
      'timestamp_from_started_at?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'timestamp_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'timestamp_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': EventsPaginatedSchema['~standard'] },
})

export const postEventsHandler = defineHandler({
  json: { '~standard': EventInputSchema['~standard'] },
  response: { '~standard': EventCreatedSchema['~standard'] },
})

export const postEventsBatchHandler = defineHandler({
  json: { '~standard': EventBatchInputSchema['~standard'] },
  response: { '~standard': EventsCreatedSchema['~standard'] },
})

export const postEventsEstimateFeesHandler = defineHandler({
  json: { '~standard': EventEstimateFeesInputSchema['~standard'] },
  response: { '~standard': FeesSchema['~standard'] },
})

export const postEventsEstimateInstantFeesHandler = defineHandler({
  json: { '~standard': EventEstimateInstantFeesInputSchema['~standard'] },
  response: { '~standard': FeesEstimateSchema['~standard'] },
})

export const postEventsBatchEstimateInstantFeesHandler = defineHandler({
  json: { '~standard': EventBatchEstimateInstantFeesInputSchema['~standard'] },
  response: { '~standard': FeesEstimateSchema['~standard'] },
})

export const getEventsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transaction_id: 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getFeesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': 'string',
      'external_subscription_id?': 'string',
      'event_transaction_id?': 'string',
      'currency?': type(CurrencySchema).and('unknown'),
      'fee_type?':
        "'charge' | 'fixed_charge' | 'add_on' | 'subscription' | 'credit' | 'commitment'",
      'billable_metric_code?': 'string',
      'payment_status?': "'pending' | 'succeeded' | 'failed' | 'refunded'",
      'created_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'succeeded_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'succeeded_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'failed_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'failed_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'refunded_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'refunded_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': FeesPaginatedSchema['~standard'] },
})

export const getFeesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': FeeSchema['~standard'] },
})

export const putFeesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': FeeUpdateInputSchema['~standard'] },
  response: { '~standard': FeeSchema['~standard'] },
})

export const deleteFeesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': FeeSchema['~standard'] },
})

export const getInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': 'string',
      'amount_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'issuing_date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'issuing_date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'status?': "'draft' | 'finalized' | 'failed' | 'pending' | 'voided'",
      'statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'draft' | 'finalized' | 'failed' | 'pending' | 'voided'").array(),
      ),
      'payment_status?': "'pending' | 'failed' | 'succeeded'",
      'payment_statuses[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'pending' | 'failed' | 'succeeded'").array(),
      ),
      'payment_overdue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'search_term?': 'string',
      'currency?': 'string',
      'payment_dispute_lost?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'partially_paid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'settlements[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'payment' | 'credit_note'").array(),
      ),
      'invoice_type?':
        "'subscription' | 'add_on' | 'credit' | 'one_off' | 'advance_charges' | 'progressive_billing'",
      'self_billed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata[key]?': 'string',
      'purchase_order_number?': 'string',
    })['~standard'],
  },
  response: { '~standard': InvoicesPaginatedSchema['~standard'] },
})

export const postInvoicesHandler = defineHandler({
  json: { '~standard': InvoiceOneOffCreateInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getInvoicesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putInvoicesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': InvoiceUpdateInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const deleteInvoicesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdDownloadHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdDownloadXmlHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putInvoicesLagoIdFinalizeHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdLoseDisputeHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putInvoicesLagoIdRefreshHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdRetryHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdPaymentUrlHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': InvoicePaymentUrlSchema['~standard'] },
})

export const postInvoicesPreviewHandler = defineHandler({
  json: { '~standard': InvoicePreviewInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postInvoicesLagoIdRetryPaymentHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'payment_method?': PaymentMethodReferenceSchema })['~standard'] },
})

export const postInvoicesLagoIdVoidHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': InvoiceVoidInputSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const getOrderFormsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'generated' | 'signed' | 'expired' | 'voided'").array(),
      ),
      'customer_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'number[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'quote_number[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'owner_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search_term?': 'string',
      'created_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'expires_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'expires_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': OrderFormsPaginatedSchema['~standard'] },
})

export const getOrderFormsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': OrderFormSchema['~standard'] },
})

export const postOrderFormsLagoIdMarkAsSignedHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': OrderFormMarkAsSignedInputSchema['~standard'] },
  response: { '~standard': OrderFormSchema['~standard'] },
})

export const postOrderFormsLagoIdVoidHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': OrderFormSchema['~standard'] },
})

export const getOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'created' | 'executed' | 'failed'").array(),
      ),
      'order_type[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'subscription_creation' | 'subscription_amendment' | 'one_off'").array(),
      ),
      'execution_mode[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'execute_in_lago' | 'order_only'").array(),
      ),
      'customer_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'number[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'order_form_number[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'quote_number[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'owner_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'search_term?': 'string',
      'executed_at_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'executed_at_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': OrdersPaginatedSchema['~standard'] },
})

export const getOrdersLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postOrdersLagoIdExecuteHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': OrderExecuteInputSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const getOrganizationsHandler = defineHandler({
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const putOrganizationsHandler = defineHandler({
  json: { '~standard': OrganizationUpdateInputSchema['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getPaymentReceiptsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'invoice_id?': 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': PaymentReceiptsPaginatedSchema['~standard'] },
})

export const getPaymentReceiptsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': PaymentReceiptSchema['~standard'] },
})

export const getPaymentRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'external_customer_id?': 'string',
      'payment_status?': "'pending' | 'failed' | 'succeeded'",
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PaymentRequestsPaginatedSchema['~standard'] },
})

export const postPaymentRequestsHandler = defineHandler({
  json: { '~standard': PaymentRequestCreateInputSchema['~standard'] },
  response: { '~standard': PaymentRequestSchema['~standard'] },
})

export const getPaymentRequestsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': PaymentRequestSchema['~standard'] },
})

export const getPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_customer_id?': 'string',
      'invoice_id?': 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': PaymentsPaginatedSchema['~standard'] },
})

export const postPaymentsHandler = defineHandler({
  json: { '~standard': PaymentCreateInputSchema['~standard'] },
  response: { '~standard': PaymentSchema['~standard'] },
})

export const getPaymentsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': PaymentSchema['~standard'] },
})

export const getPlansHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PlansPaginatedSchema['~standard'] },
})

export const postPlansHandler = defineHandler({
  json: { '~standard': PlanCreateInputSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const getPlansCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const putPlansCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': PlanUpdateInputSchema['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const deletePlansCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': PlanSchema['~standard'] },
})

export const getPlansCodeEntitlementsHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': PlanEntitlementsSchema['~standard'] },
})

export const postPlansCodeEntitlementsHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': EntitlementUpdateInputSchema['~standard'] },
  response: { '~standard': PlanEntitlementsSchema['~standard'] },
})

export const patchPlansCodeEntitlementsHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': EntitlementUpdateInputSchema['~standard'] },
  response: { '~standard': PlanEntitlementsSchema['~standard'] },
})

export const getPlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', feature_code: 'string' })['~standard'] },
  response: { '~standard': PlanEntitlementSchema['~standard'] },
})

export const deletePlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', feature_code: 'string' })['~standard'] },
  response: { '~standard': PlanEntitlementSchema['~standard'] },
})

export const deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: {
    '~standard': type({ code: 'string', feature_code: 'string', privilege_code: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlanEntitlementSchema['~standard'] },
})

export const postPlansCodeMetadataHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': PlanMetadataResponseSchema['~standard'] },
  response: { '~standard': PlanMetadataResponseSchema['~standard'] },
})

export const deletePlansCodeMetadataHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': PlanMetadataResponseSchema['~standard'] },
})

export const patchPlansCodeMetadataHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': PlanMetadataResponseSchema['~standard'] },
  response: { '~standard': PlanMetadataResponseSchema['~standard'] },
})

export const deletePlansCodeMetadataKeyHandler = defineHandler({
  param: { '~standard': type({ code: 'string', key: 'string' })['~standard'] },
  response: { '~standard': PlanMetadataResponseSchema['~standard'] },
})

export const getPlansCodeChargesHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ChargesPaginatedSchema['~standard'] },
})

export const postPlansCodeChargesHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': ChargeCreateInputSchema['~standard'] },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const getPlansCodeChargesChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', charge_code: 'string' })['~standard'] },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const putPlansCodeChargesChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', charge_code: 'string' })['~standard'] },
  json: { '~standard': ChargeUpdateInputSchema['~standard'] },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const deletePlansCodeChargesChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', charge_code: 'string' })['~standard'] },
  json: { '~standard': ChargeDeleteInputSchema['~standard'] },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const getPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: { '~standard': type({ code: 'string', charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ChargeFiltersPaginatedSchema['~standard'] },
})

export const postPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: { '~standard': type({ code: 'string', charge_code: 'string' })['~standard'] },
  json: { '~standard': ChargeFilterCreateInputSchema['~standard'] },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const getPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const putPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  json: { '~standard': ChargeFilterUpdateInputSchema['~standard'] },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const deletePlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ code: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  json: { '~standard': ChargeFilterDeleteInputSchema['~standard'] },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const getPlansCodeFixedChargesHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': FixedChargesPaginatedSchema['~standard'] },
})

export const postPlansCodeFixedChargesHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': FixedChargeCreateInputSchema['~standard'] },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const getPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', fixed_charge_code: 'string' })['~standard'] },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const putPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', fixed_charge_code: 'string' })['~standard'] },
  json: { '~standard': FixedChargeUpdateInputSchema['~standard'] },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const deletePlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string', fixed_charge_code: 'string' })['~standard'] },
  json: { '~standard': FixedChargeDeleteInputSchema['~standard'] },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const getQuotesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'draft' | 'approved' | 'voided'").array(),
      ),
      'order_type[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'subscription_creation' | 'subscription_amendment' | 'one_off'").array(),
      ),
      'number[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^QT-\d{4}-\d{4,}$/)).array(),
      ),
      'owner_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'external_customer_id[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'to_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': QuotesPaginatedSchema['~standard'] },
})

export const getQuotesLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': QuoteSchema['~standard'] },
})

export const getQuotesLagoIdVersionsHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': QuoteVersionsPaginatedSchema['~standard'] },
})

export const getQuoteVersionsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': QuoteVersionSchema['~standard'] },
})

export const postQuoteVersionsLagoIdApproveHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': QuoteVersionApproveInputSchema['~standard'] },
  response: { '~standard': QuoteVersionSchema['~standard'] },
})

export const postQuoteVersionsLagoIdVoidHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': QuoteVersionSchema['~standard'] },
})

export const postQuoteVersionsLagoIdCloneHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': QuoteVersionSchema['~standard'] },
})

export const getSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'external_customer_id?': 'string',
      'external_id?': 'string',
      'plan_code?': 'string',
      'overridden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'active' | 'canceled' | 'incomplete' | 'pending' | 'terminated'").array(),
      ),
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SubscriptionsPaginatedSchema['~standard'] },
})

export const postSubscriptionsHandler = defineHandler({
  json: { '~standard': SubscriptionCreateInputSchema['~standard'] },
  response: { '~standard': SubscriptionExtendedSchema['~standard'] },
})

export const getSubscriptionsExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': "'active' | 'terminated' | 'pending' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': SubscriptionExtendedSchema['~standard'] },
})

export const putSubscriptionsExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'status?': "'active' | 'pending'" })['~standard'] },
  json: { '~standard': SubscriptionUpdateInputSchema['~standard'] },
  response: { '~standard': SubscriptionExtendedSchema['~standard'] },
})

export const deleteSubscriptionsExternalIdHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': 'string',
      'on_termination_credit_note?': "'credit' | 'refund' | 'offset' | 'skip'",
      'on_termination_invoice?': "'generate' | 'skip'",
    })['~standard'],
  },
  response: { '~standard': SubscriptionExtendedSchema['~standard'] },
})

export const getSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  response: { '~standard': LifetimeUsageSchema['~standard'] },
})

export const putSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  json: { '~standard': LifetimeUsageInputSchema['~standard'] },
  response: { '~standard': LifetimeUsageSchema['~standard'] },
})

export const getSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AlertsSchema['~standard'] },
})

export const postSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': type(AlertCreateInputSchema).or(AlertBatchCreateInputSchema)['~standard'] },
  response: { '~standard': type(AlertSchema).or(AlertsSchema)['~standard'] },
})

export const deleteSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
})

export const getSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': AlertSchema['~standard'] },
})

export const putSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': AlertUpdateInputSchema['~standard'] },
  response: { '~standard': AlertSchema['~standard'] },
})

export const deleteSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': AlertSchema['~standard'] },
})

export const getSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': SubscriptionEntitlementsSchema['~standard'] },
})

export const patchSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': EntitlementUpdateInputSchema['~standard'] },
  response: { '~standard': SubscriptionEntitlementsSchema['~standard'] },
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', feature_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': SubscriptionEntitlementsSchema['~standard'] },
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler =
  defineHandler({
    param: {
      '~standard': type({
        external_id: 'string',
        feature_code: 'string',
        privilege_code: 'string',
      })['~standard'],
    },
    query: {
      '~standard': type({
        'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
      })['~standard'],
    },
    response: { '~standard': SubscriptionEntitlementsSchema['~standard'] },
  })

export const getSubscriptionsExternalIdFixedChargesHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': FixedChargesPaginatedSchema['~standard'] },
})

export const getSubscriptionsExternalIdChargesHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': ChargesPaginatedSchema['~standard'] },
})

export const getSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const putSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': SubscriptionChargeOverrideSchema['~standard'] },
  response: { '~standard': ChargeSchema['~standard'] },
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': ChargeFiltersPaginatedSchema['~standard'] },
})

export const postSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': ChargeFilterCreateInputSchema['~standard'] },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const putSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': ChargeFilterUpdateInputSchema['~standard'] },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: {
    '~standard': type({ external_id: 'string', charge_code: 'string', filter_id: 'string.uuid' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': ChargeFilterResponseSchema['~standard'] },
})

export const getSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', fixed_charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const putSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: { '~standard': type({ external_id: 'string', fixed_charge_code: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'subscription_status?': "'pending' | 'active' | 'terminated' | 'canceled' | 'incomplete'",
    })['~standard'],
  },
  json: { '~standard': SubscriptionFixedChargeOverrideSchema['~standard'] },
  response: { '~standard': FixedChargeSchema['~standard'] },
})

export const getTaxesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TaxesPaginatedSchema['~standard'] },
})

export const postTaxesHandler = defineHandler({
  json: { '~standard': TaxCreateInputSchema['~standard'] },
  response: { '~standard': TaxSchema['~standard'] },
})

export const getTaxesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': TaxSchema['~standard'] },
})

export const putTaxesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': TaxUpdateInputSchema['~standard'] },
  response: { '~standard': TaxSchema['~standard'] },
})

export const deleteTaxesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': TaxSchema['~standard'] },
})

export const getUsageAttributionTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': UsageAttributionTypeRoleEnumSchema,
      'search_term?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsageAttributionTypesPaginatedSchema['~standard'] },
})

export const postUsageAttributionTypesHandler = defineHandler({
  json: { '~standard': UsageAttributionTypeCreateInputSchema['~standard'] },
  response: { '~standard': UsageAttributionTypeSchema['~standard'] },
})

export const getUsageAttributionTypesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': UsageAttributionTypeSchema['~standard'] },
})

export const putUsageAttributionTypesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  json: { '~standard': UsageAttributionTypeUpdateInputSchema['~standard'] },
  response: { '~standard': UsageAttributionTypeSchema['~standard'] },
})

export const deleteUsageAttributionTypesCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: { '~standard': UsageAttributionTypeSchema['~standard'] },
})

export const getWalletsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'currency?': 'string',
      'external_customer_id?': 'string',
      'billing_entity_codes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': WalletsPaginatedSchema['~standard'] },
})

export const postWalletsHandler = defineHandler({
  json: { '~standard': WalletCreateInputSchema['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const getWalletsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const putWalletsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': WalletUpdateInputSchema['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const deleteWalletsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WalletSchema['~standard'] },
})

export const postWalletsLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': WalletMetadataResponseSchema['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const deleteWalletsLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const patchWalletsLagoIdMetadataHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': WalletMetadataResponseSchema['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const deleteWalletsLagoIdMetadataKeyHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid', key: 'string' })['~standard'] },
  response: { '~standard': WalletMetadataResponseSchema['~standard'] },
})

export const getWalletsLagoIdWalletTransactionsHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': 'string',
      'transaction_status?': 'string',
      'transaction_type?': 'string',
      'metadata[key]?': 'string',
    })['~standard'],
  },
  response: { '~standard': WalletTransactionsPaginatedSchema['~standard'] },
})

export const postWalletTransactionsHandler = defineHandler({
  json: { '~standard': WalletTransactionCreateInputSchema['~standard'] },
  response: { '~standard': WalletTransactionsSchema['~standard'] },
})

export const getWalletTransactionsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WalletTransactionSchema['~standard'] },
})

export const postWalletTransactionsLagoIdPaymentUrlHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WalletTransactionPaymentUrlSchema['~standard'] },
})

export const getWalletTransactionsLagoIdConsumptionsHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WalletTransactionConsumptionsPaginatedSchema['~standard'] },
})

export const getWalletTransactionsLagoIdFundingsHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WalletTransactionFundingsPaginatedSchema['~standard'] },
})

export const getWebhooksPublicKeyHandler = defineHandler({})

export const getWebhooksJsonPublicKeyHandler = defineHandler({
  response: { '~standard': WebhookPublicKeySchema['~standard'] },
})

export const getWebhookEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': WebhookEndpointsPaginatedSchema['~standard'] },
})

export const postWebhookEndpointsHandler = defineHandler({
  json: { '~standard': WebhookEndpointCreateInputSchema['~standard'] },
  response: { '~standard': WebhookEndpointSchema['~standard'] },
})

export const getWebhookEndpointsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WebhookEndpointSchema['~standard'] },
})

export const putWebhookEndpointsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  json: { '~standard': WebhookEndpointUpdateInputSchema['~standard'] },
  response: { '~standard': WebhookEndpointSchema['~standard'] },
})

export const deleteWebhookEndpointsLagoIdHandler = defineHandler({
  param: { '~standard': type({ lago_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WebhookEndpointSchema['~standard'] },
})
