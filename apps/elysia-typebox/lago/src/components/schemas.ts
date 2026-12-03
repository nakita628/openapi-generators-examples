import { t } from 'elysia'

export const CurrencySchema = t.UnionEnum(
  [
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
  ],
  { example: 'USD', default: undefined },
)

export const PaymentTermObjectSchema = t.Object(
  {
    term_type: t.UnionEnum(
      [
        'due_on_receipt',
        'net',
        'end_of_month',
        'net_end_of_month',
        'days_end_of_month',
        'day_of_month',
      ],
      {
        example: 'net',
        description:
          'The type of payment term. It decides which other fields are accepted and returned.',
        default: undefined,
      },
    ),
    days: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 365,
        example: 30,
        description:
          'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
      }),
    ),
    day_of_month: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 31,
        example: 15,
        description:
          'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
      }),
    ),
    month_offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 12,
        example: 1,
        description:
          'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
        default: 1,
      }),
    ),
  },
  {
    description:
      'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
  },
)

export const CountryOrNullSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('AD'),
      t.Literal('AE'),
      t.Literal('AF'),
      t.Literal('AG'),
      t.Literal('AI'),
      t.Literal('AL'),
      t.Literal('AM'),
      t.Literal('AO'),
      t.Literal('AQ'),
      t.Literal('AR'),
      t.Literal('AS'),
      t.Literal('AT'),
      t.Literal('AU'),
      t.Literal('AW'),
      t.Literal('AX'),
      t.Literal('AZ'),
      t.Literal('BA'),
      t.Literal('BB'),
      t.Literal('BD'),
      t.Literal('BE'),
      t.Literal('BF'),
      t.Literal('BG'),
      t.Literal('BH'),
      t.Literal('BI'),
      t.Literal('BJ'),
      t.Literal('BL'),
      t.Literal('BM'),
      t.Literal('BN'),
      t.Literal('BO'),
      t.Literal('BQ'),
      t.Literal('BR'),
      t.Literal('BS'),
      t.Literal('BT'),
      t.Literal('BV'),
      t.Literal('BW'),
      t.Literal('BY'),
      t.Literal('BZ'),
      t.Literal('CA'),
      t.Literal('CC'),
      t.Literal('CD'),
      t.Literal('CF'),
      t.Literal('CG'),
      t.Literal('CH'),
      t.Literal('CI'),
      t.Literal('CK'),
      t.Literal('CL'),
      t.Literal('CM'),
      t.Literal('CN'),
      t.Literal('CO'),
      t.Literal('CR'),
      t.Literal('CU'),
      t.Literal('CV'),
      t.Literal('CW'),
      t.Literal('CX'),
      t.Literal('CY'),
      t.Literal('CZ'),
      t.Literal('DE'),
      t.Literal('DJ'),
      t.Literal('DK'),
      t.Literal('DM'),
      t.Literal('DO'),
      t.Literal('DZ'),
      t.Literal('EC'),
      t.Literal('EE'),
      t.Literal('EG'),
      t.Literal('EH'),
      t.Literal('ER'),
      t.Literal('ES'),
      t.Literal('ET'),
      t.Literal('FI'),
      t.Literal('FJ'),
      t.Literal('FK'),
      t.Literal('FM'),
      t.Literal('FO'),
      t.Literal('FR'),
      t.Literal('GA'),
      t.Literal('GB'),
      t.Literal('GD'),
      t.Literal('GE'),
      t.Literal('GF'),
      t.Literal('GG'),
      t.Literal('GH'),
      t.Literal('GI'),
      t.Literal('GL'),
      t.Literal('GM'),
      t.Literal('GN'),
      t.Literal('GP'),
      t.Literal('GQ'),
      t.Literal('GR'),
      t.Literal('GS'),
      t.Literal('GT'),
      t.Literal('GU'),
      t.Literal('GW'),
      t.Literal('GY'),
      t.Literal('HK'),
      t.Literal('HM'),
      t.Literal('HN'),
      t.Literal('HR'),
      t.Literal('HT'),
      t.Literal('HU'),
      t.Literal('ID'),
      t.Literal('IE'),
      t.Literal('IL'),
      t.Literal('IM'),
      t.Literal('IN'),
      t.Literal('IO'),
      t.Literal('IQ'),
      t.Literal('IR'),
      t.Literal('IS'),
      t.Literal('IT'),
      t.Literal('JE'),
      t.Literal('JM'),
      t.Literal('JO'),
      t.Literal('JP'),
      t.Literal('KE'),
      t.Literal('KG'),
      t.Literal('KH'),
      t.Literal('KI'),
      t.Literal('KM'),
      t.Literal('KN'),
      t.Literal('KP'),
      t.Literal('KR'),
      t.Literal('KW'),
      t.Literal('KY'),
      t.Literal('KZ'),
      t.Literal('LA'),
      t.Literal('LB'),
      t.Literal('LC'),
      t.Literal('LI'),
      t.Literal('LK'),
      t.Literal('LR'),
      t.Literal('LS'),
      t.Literal('LT'),
      t.Literal('LU'),
      t.Literal('LV'),
      t.Literal('LY'),
      t.Literal('MA'),
      t.Literal('MC'),
      t.Literal('MD'),
      t.Literal('ME'),
      t.Literal('MF'),
      t.Literal('MG'),
      t.Literal('MH'),
      t.Literal('MK'),
      t.Literal('ML'),
      t.Literal('MM'),
      t.Literal('MN'),
      t.Literal('MO'),
      t.Literal('MP'),
      t.Literal('MQ'),
      t.Literal('MR'),
      t.Literal('MS'),
      t.Literal('MT'),
      t.Literal('MU'),
      t.Literal('MV'),
      t.Literal('MW'),
      t.Literal('MX'),
      t.Literal('MY'),
      t.Literal('MZ'),
      t.Literal('NA'),
      t.Literal('NC'),
      t.Literal('NE'),
      t.Literal('NF'),
      t.Literal('NG'),
      t.Literal('NI'),
      t.Literal('NL'),
      t.Literal('NO'),
      t.Literal('NP'),
      t.Literal('NR'),
      t.Literal('NU'),
      t.Literal('NZ'),
      t.Literal('OM'),
      t.Literal('PA'),
      t.Literal('PE'),
      t.Literal('PF'),
      t.Literal('PG'),
      t.Literal('PH'),
      t.Literal('PK'),
      t.Literal('PL'),
      t.Literal('PM'),
      t.Literal('PN'),
      t.Literal('PR'),
      t.Literal('PS'),
      t.Literal('PT'),
      t.Literal('PW'),
      t.Literal('PY'),
      t.Literal('QA'),
      t.Literal('RE'),
      t.Literal('RO'),
      t.Literal('RS'),
      t.Literal('RU'),
      t.Literal('RW'),
      t.Literal('SA'),
      t.Literal('SB'),
      t.Literal('SC'),
      t.Literal('SD'),
      t.Literal('SE'),
      t.Literal('SG'),
      t.Literal('SH'),
      t.Literal('SI'),
      t.Literal('SJ'),
      t.Literal('SK'),
      t.Literal('SL'),
      t.Literal('SM'),
      t.Literal('SN'),
      t.Literal('SO'),
      t.Literal('SR'),
      t.Literal('SS'),
      t.Literal('ST'),
      t.Literal('SV'),
      t.Literal('SX'),
      t.Literal('SY'),
      t.Literal('SZ'),
      t.Literal('TC'),
      t.Literal('TD'),
      t.Literal('TF'),
      t.Literal('TG'),
      t.Literal('TH'),
      t.Literal('TJ'),
      t.Literal('TK'),
      t.Literal('TL'),
      t.Literal('TM'),
      t.Literal('TN'),
      t.Literal('TO'),
      t.Literal('TR'),
      t.Literal('TT'),
      t.Literal('TV'),
      t.Literal('TW'),
      t.Literal('TZ'),
      t.Literal('UA'),
      t.Literal('UG'),
      t.Literal('UM'),
      t.Literal('US'),
      t.Literal('UY'),
      t.Literal('UZ'),
      t.Literal('VA'),
      t.Literal('VC'),
      t.Literal('VE'),
      t.Literal('VG'),
      t.Literal('VI'),
      t.Literal('VN'),
      t.Literal('VU'),
      t.Literal('WF'),
      t.Literal('WS'),
      t.Literal('YE'),
      t.Literal('YT'),
      t.Literal('ZA'),
      t.Literal('ZM'),
      t.Literal('ZW'),
    ],
    { example: 'US' },
  ),
  t.Null(),
])

export const TimezoneSchema = t.UnionEnum(
  [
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
  ],
  { example: 'America/Los_Angeles', default: undefined },
)

export const BillingEntityObjectSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'A unique identifier for the billing entity in the Lago application',
    }),
    code: t.String({ example: 'acme_corp', description: 'The unique code of the billing entity' }),
    name: t.String({ example: 'Acme Corp', description: 'The name of the billing entity' }),
    default_currency: CurrencySchema,
    document_locale: t.String({
      example: 'en',
      description:
        'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
    }),
    document_numbering: t.UnionEnum(['per_customer', 'per_billing_entity'], {
      example: 'per_customer',
      description:
        'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
      default: undefined,
    }),
    document_number_prefix: t.Union([
      t.String({
        example: 'ABC-123',
        description:
          'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
      }),
      t.Null(),
    ]),
    finalize_zero_amount_invoice: t.Boolean({
      example: true,
      description: 'Whether to finalize invoices with zero amount for this billing entity',
    }),
    invoice_footer: t.Union([
      t.String({
        example: 'Thank you for your business',
        description: 'The footer text to be displayed on invoices for this billing entity',
      }),
      t.Null(),
    ]),
    invoice_grace_period: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The grace period (in days) for invoice finalization',
    }),
    subscription_invoice_issuing_date_anchor: t.UnionEnum(
      ['current_period_end', 'next_period_start'],
      {
        description:
          "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
        default: 'next_period_start',
      },
    ),
    subscription_invoice_issuing_date_adjustment: t.UnionEnum(
      ['align_with_finalization_date', 'keep_anchor'],
      {
        description:
          'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
        default: 'align_with_finalization_date',
      },
    ),
    is_default: t.Boolean({
      example: false,
      description:
        "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
    }),
    payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
      description:
        'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
    }),
    net_payment_term: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
        deprecated: true,
      }),
      t.Null(),
    ]),
    address_line1: t.Union([
      t.String({
        example: '5230 Penfield Ave',
        description: 'The first line of the billing address',
      }),
      t.Null(),
    ]),
    address_line2: t.Union([
      t.String({ example: 'Suite 100', description: 'The second line of the billing address' }),
      t.Null(),
    ]),
    phone: t.Union([
      t.String({
        example: '1-171-883-3711 x245',
        description: 'The phone number of the billing entity',
      }),
      t.Null(),
    ]),
    city: t.Union([
      t.String({ example: 'Woodland Hills', description: 'The city of the billing address' }),
      t.Null(),
    ]),
    state: t.Union([
      t.String({ example: 'CA', description: 'The state of the billing address' }),
      t.Null(),
    ]),
    country: CountryOrNullSchema,
    zipcode: t.Union([
      t.String({ example: '91364', description: 'The zipcode of the billing address' }),
      t.Null(),
    ]),
    email: t.Union([
      t.String({
        format: 'email',
        example: 'billing@acme.com',
        description: 'The email address of the billing entity',
      }),
      t.Null(),
    ]),
    legal_name: t.Union([
      t.String({
        example: 'Acme Corporation',
        description: 'The legal name of the billing entity',
      }),
      t.Null(),
    ]),
    legal_number: t.Union([
      t.String({
        example: 'US123456789',
        description: 'The legal registration number of the billing entity',
      }),
      t.Null(),
    ]),
    tax_identification_number: t.Union([
      t.String({
        example: 'EU123456789',
        description: 'The tax identification number of the billing entity',
      }),
      t.Null(),
    ]),
    timezone: TimezoneSchema,
    email_settings: t.Array(
      t.UnionEnum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'], {
        default: undefined,
      }),
      { description: 'The email notification settings for this billing entity' },
    ),
    eu_tax_management: t.Union([
      t.Boolean({
        example: false,
        description:
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
      }),
      t.Null(),
    ]),
    einvoicing: t.Boolean({
      example: false,
      description:
        'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
    }),
    logo_url: t.Union([
      t.String({
        format: 'uri',
        example: 'https://getlago.com/logo.png',
        description: "The URL of the billing entity's logo",
      }),
      t.Null(),
    ]),
    created_at: t.Date({
      example: '2022-04-29T08:59:51Z',
      description: 'The date and time when the billing entity was created',
    }),
    updated_at: t.Date({
      example: '2022-04-29T08:59:51Z',
      description: 'The date and time when the billing entity was last updated',
    }),
  },
  { description: 'Billing entity object' },
)

export const ApiErrorUnauthorizedSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 401 }),
  error: t.String({ example: 'Unauthorized' }),
})

export const ApiErrorForbiddenSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 403 }),
  error: t.String({ example: 'Forbidden' }),
  code: t.String({ example: 'feature_unavailable' }),
})

export const BillingEntityCreateInputSchema = t.Object(
  {
    billing_entity: t.Object({
      code: t.String({
        example: 'acme_corp',
        description: 'The unique code of the billing entity',
      }),
      name: t.String({ example: 'Acme Corp', description: 'The name of the billing entity' }),
      default_currency: t.Optional(CurrencySchema),
      document_numbering: t.Optional(
        t.UnionEnum(['per_customer', 'per_billing_entity'], {
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
          default: undefined,
        }),
      ),
      document_number_prefix: t.Optional(
        t.Union([
          t.String({
            minLength: 1,
            maxLength: 10,
            example: 'ABC-123',
            description:
              'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
          }),
          t.Null(),
        ]),
      ),
      finalize_zero_amount_invoice: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether to finalize invoices with zero amount for this billing entity',
        }),
      ),
      billing_configuration: t.Optional(
        t.Object({
          invoice_footer: t.Optional(
            t.String({
              maxLength: 600,
              example: 'Thank you for your business',
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
            }),
          ),
          document_locale: t.Optional(
            t.String({
              example: 'en',
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
            }),
          ),
          invoice_grace_period: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
            }),
          ),
          subscription_invoice_issuing_date_anchor: t.Optional(
            t.UnionEnum(['current_period_end', 'next_period_start'], {
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              default: 'next_period_start',
            }),
          ),
          subscription_invoice_issuing_date_adjustment: t.Optional(
            t.UnionEnum(['align_with_finalization_date', 'keep_anchor'], {
              description:
                'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
              default: 'align_with_finalization_date',
            }),
          ),
        }),
      ),
      payment_term: t.Optional(
        t.Union([PaymentTermObjectSchema, t.Null()], {
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        }),
      ),
      net_payment_term: t.Optional(
        t.Union([
          t.Integer({
            minimum: 0,
            maximum: 365,
            example: 0,
            description:
              '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      address_line1: t.Optional(
        t.Union([
          t.String({
            example: '5230 Penfield Ave',
            description: 'The first line of the billing address',
          }),
          t.Null(),
        ]),
      ),
      address_line2: t.Optional(
        t.Union([
          t.String({ example: 'Suite 100', description: 'The second line of the billing address' }),
          t.Null(),
        ]),
      ),
      phone: t.Optional(
        t.Union([
          t.String({
            example: '1-171-883-3711 x245',
            description: 'The phone number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      city: t.Optional(
        t.Union([
          t.String({ example: 'Woodland Hills', description: 'The city of the billing address' }),
          t.Null(),
        ]),
      ),
      state: t.Optional(
        t.Union([
          t.String({ example: 'CA', description: 'The state of the billing address' }),
          t.Null(),
        ]),
      ),
      country: t.Optional(CountryOrNullSchema),
      zipcode: t.Optional(
        t.Union([
          t.String({ example: '91364', description: 'The zipcode of the billing address' }),
          t.Null(),
        ]),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            format: 'email',
            example: 'billing@acme.com',
            description: 'The email address of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      legal_name: t.Optional(
        t.Union([
          t.String({
            example: 'Acme Corporation',
            description: 'The legal name of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      legal_number: t.Optional(
        t.Union([
          t.String({
            example: 'US123456789',
            description: 'The legal registration number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      tax_identification_number: t.Optional(
        t.Union([
          t.String({
            example: 'EU123456789',
            description: 'The tax identification number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      timezone: t.Optional(TimezoneSchema),
      email_settings: t.Optional(
        t.Array(
          t.UnionEnum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'], {
            default: undefined,
          }),
          {
            description:
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          },
        ),
      ),
      eu_tax_management: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        }),
      ),
      einvoicing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        }),
      ),
      logo: t.Optional(
        t.Union([
          t.String({
            format: 'uri',
            example: 'data:image/png;base64,...',
            description:
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
          }),
          t.Null(),
        ]),
      ),
    }),
  },
  { description: 'Billing entity create input' },
)

export const ApiErrorBadRequestSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 400 }),
  error: t.String({ example: 'Bad request' }),
})

export const ApiErrorUnprocessableEntitySchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 422 }),
  error: t.String({ example: 'Unprocessable entity' }),
  code: t.String({ example: 'validation_errors' }),
  error_details: t.Object({}),
})

export const TaxObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the tax, created by Lago.',
  }),
  name: t.String({ example: 'TVA', description: 'Name of the tax.' }),
  code: t.String({
    example: 'french_standard_vat',
    description: 'Unique code used to identify the tax associated with the API request.',
  }),
  description: t.Union([
    t.String({ example: 'French standard VAT', description: 'Internal description of the tax.' }),
    t.Null(),
  ]),
  rate: t.Number({ example: 20, description: 'The percentage rate of the tax.' }),
  applied_to_organization: t.Boolean({
    example: true,
    description:
      "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
    deprecated: true,
  }),
  applied_to_billing_entities_codes: t.Optional(
    t.Array(t.String(), {
      example: ['acme_corp', 'foo_bar'],
      description:
        'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
    }),
  ),
  created_at: t.Date({ example: '2023-07-06T14:35:58Z', description: 'Creation date of the tax.' }),
})

export const InvoiceCustomSectionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
  }),
  name: t.String({
    example: 'EU Bank Details',
    description: 'Name of the invoice custom section.',
  }),
  code: t.String({
    example: 'eu_bank_details',
    description: 'Unique code identifying the invoice custom section for the API request.',
  }),
  description: t.Optional(
    t.String({
      example: 'This section contains the bank details for EU customers.',
      description: 'Internal description of the invoice custom section.',
    }),
  ),
  details: t.Optional(
    t.String({
      example: 'Bank Name: Lago Bank, IBAN: FR7630004000031234567890143',
      description: 'The value shown on the invoice PDF.',
    }),
  ),
  display_name: t.Optional(
    t.String({
      example: 'Bank Details:',
      description: 'The name of the invoice custom section displayed on the invoice.',
    }),
  ),
  applied_to_organization: t.Optional(
    t.Boolean({
      example: true,
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      deprecated: true,
    }),
  ),
  organization_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier for the organization associated with the invoice custom section.',
    }),
  ),
  created_at: t.Optional(
    t.Date({ example: '2023-07-06T14:35:58Z', description: 'Creation date of the tax.' }),
  ),
})

export const BillingEntityObjectExtendedSchema = t.Intersect([
  BillingEntityObjectSchema,
  t.Object({
    taxes: t.Optional(t.Array(TaxObjectSchema)),
    selected_invoice_custom_sections: t.Optional(t.Array(InvoiceCustomSectionObjectSchema)),
  }),
])

export const ApiErrorNotFoundSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 404 }),
  error: t.String({ example: 'Not Found' }),
  code: t.String({ example: 'object_not_found' }),
})

export const TaxCodesSchema = t.Array(t.String(), {
  example: ['french_standard_vat'],
  description: 'List of unique code used to identify the taxes.',
})

export const BillingEntityUpdateInputSchema = t.Object(
  {
    billing_entity: t.Object({
      name: t.Optional(
        t.String({ example: 'Acme Corp', description: 'The name of the billing entity' }),
      ),
      default_currency: t.Optional(CurrencySchema),
      document_numbering: t.Optional(
        t.UnionEnum(['per_customer', 'per_billing_entity'], {
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
          default: undefined,
        }),
      ),
      document_number_prefix: t.Optional(
        t.String({
          minLength: 1,
          maxLength: 10,
          example: 'ABC-123',
          description:
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
        }),
      ),
      finalize_zero_amount_invoice: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether to finalize invoices with zero amount for this billing entity',
        }),
      ),
      billing_configuration: t.Optional(
        t.Object({
          invoice_footer: t.Optional(
            t.String({
              maxLength: 600,
              example: 'Thank you for your business',
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
            }),
          ),
          document_locale: t.Optional(
            t.String({
              example: 'en',
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
            }),
          ),
          invoice_grace_period: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
            }),
          ),
          subscription_invoice_issuing_date_anchor: t.Optional(
            t.UnionEnum(['current_period_end', 'next_period_start'], {
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              default: 'next_period_start',
            }),
          ),
          subscription_invoice_issuing_date_adjustment: t.Optional(
            t.UnionEnum(['align_with_finalization_date', 'keep_anchor'], {
              description:
                'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
              default: 'align_with_finalization_date',
            }),
          ),
        }),
      ),
      payment_term: t.Optional(
        t.Union([PaymentTermObjectSchema, t.Null()], {
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        }),
      ),
      net_payment_term: t.Optional(
        t.Union([
          t.Integer({
            minimum: 0,
            maximum: 365,
            example: 0,
            description:
              "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      address_line1: t.Optional(
        t.Union([
          t.String({
            example: '5230 Penfield Ave',
            description: 'The first line of the billing address',
          }),
          t.Null(),
        ]),
      ),
      address_line2: t.Optional(
        t.Union([
          t.String({ example: 'Suite 100', description: 'The second line of the billing address' }),
          t.Null(),
        ]),
      ),
      phone: t.Optional(
        t.Union([
          t.String({
            example: '1-171-883-3711 x245',
            description: 'The phone number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      city: t.Optional(
        t.Union([
          t.String({ example: 'Woodland Hills', description: 'The city of the billing address' }),
          t.Null(),
        ]),
      ),
      state: t.Optional(
        t.Union([
          t.String({ example: 'CA', description: 'The state of the billing address' }),
          t.Null(),
        ]),
      ),
      country: t.Optional(CountryOrNullSchema),
      zipcode: t.Optional(
        t.Union([
          t.String({ example: '91364', description: 'The zipcode of the billing address' }),
          t.Null(),
        ]),
      ),
      email: t.Optional(
        t.Union([
          t.String({
            format: 'email',
            example: 'billing@acme.com',
            description: 'The email address of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      legal_name: t.Optional(
        t.Union([
          t.String({
            example: 'Acme Corporation',
            description: 'The legal name of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      legal_number: t.Optional(
        t.Union([
          t.String({
            example: 'US123456789',
            description: 'The legal registration number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      tax_identification_number: t.Optional(
        t.Union([
          t.String({
            example: 'EU123456789',
            description: 'The tax identification number of the billing entity',
          }),
          t.Null(),
        ]),
      ),
      timezone: t.Optional(TimezoneSchema),
      tax_codes: t.Optional(TaxCodesSchema),
      email_settings: t.Optional(
        t.Array(
          t.UnionEnum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'], {
            default: undefined,
          }),
          {
            description:
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          },
        ),
      ),
      eu_tax_management: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        }),
      ),
      einvoicing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        }),
      ),
      logo: t.Optional(
        t.Union([
          t.String({
            format: 'uri',
            example: 'data:image/png;base64,...',
            description:
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
          }),
          t.Null(),
        ]),
      ),
      invoice_custom_section_codes: t.Optional(
        t.Array(t.String(), {
          example: ['custom_section_1', 'custom_section_2'],
          description:
            'The codes of the invoice custom section that should be associated with this billing entity',
        }),
      ),
    }),
  },
  { description: 'Billing entity update input' },
)

export const ActivityLogObjectSchema = t.Object({
  activity_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
  }),
  user_email: t.Union([
    t.String({
      format: 'email',
      example: 'dinesh@piedpiper.example',
      description:
        'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
    }),
    t.Null(),
  ]),
  activity_type: t.String({
    example: 'billable_metric.created',
    description: 'The action that was performed on the resource.',
  }),
  activity_source: t.UnionEnum(['api', 'front', 'system'], {
    example: 'api',
    description: 'The source that triggered the action.',
    default: undefined,
  }),
  activity_object: t.Object(
    {},
    {
      example: {
        lago_id: 'dad68bc7-c01a-4ad8-a87b-13e78693a5bc',
        plan_id: 'b9155544-e261-4e92-b54e-f65d7609294c',
      },
      description:
        'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
    },
  ),
  activity_object_changes: t.Object(
    {},
    {
      example: { plan_id: '[null,"b9155544-e261-4e92-b54e-f65d7609294c"]' },
      description:
        'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
    },
  ),
  external_customer_id: t.Union([
    t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'The customer external unique identifier (provided by your own application).',
    }),
    t.Null(),
  ]),
  external_subscription_id: t.Union([
    t.String({
      example: 'external_id',
      description: 'Unique identifier assigned to the subscription in your application.',
    }),
    t.Null(),
  ]),
  resource_id: t.String({
    format: 'uuid',
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The unique identifier of the resource the action was applied to.',
  }),
  resource_type: t.String({
    example: 'BillableMetric',
    description: 'The type of the resource the action was applied to.',
  }),
  logged_at: t.Date({
    example: '2025-03-31T12:31:44Z',
    description:
      'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  }),
})

export const PaginationMetaSchema = t.Object({
  current_page: t.Integer({ maximum: 9007199254740991, example: 2, description: 'Current page.' }),
  next_page: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, example: 3, description: 'Next page.' }),
      t.Null(),
    ]),
  ),
  prev_page: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'Previous page.' }),
      t.Null(),
    ]),
  ),
  total_pages: t.Integer({
    maximum: 9007199254740991,
    example: 4,
    description: 'Total number of pages.',
  }),
  total_count: t.Integer({
    maximum: 9007199254740991,
    example: 70,
    description: 'Total number of records.',
  }),
})

export const ActivityLogsPaginatedSchema = t.Object({
  activity_logs: t.Array(ActivityLogObjectSchema),
  meta: PaginationMetaSchema,
})

export const ActivityLogSchema = t.Object({ activity_log: ActivityLogObjectSchema })

export const AddOnObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the add-on, created by Lago.',
  }),
  name: t.String({ example: 'Setup Fee', description: 'The name of the add-on.' }),
  invoice_display_name: t.Union([
    t.String({
      example: 'Setup Fee (SF1)',
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
    }),
    t.Null(),
  ]),
  code: t.String({ example: 'setup_fee', description: 'Unique code used to identify the add-on.' }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description:
      'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
  }),
  amount_currency: CurrencySchema,
  description: t.Union([
    t.String({
      example: 'Implementation fee for new customers.',
      description: 'The description of the add-on.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
  }),
  taxes: t.Array(TaxObjectSchema, { description: 'All taxes applied to the add-on.' }),
})

export const AddOnsPaginatedSchema = t.Object({
  add_ons: t.Array(AddOnObjectSchema),
  meta: PaginationMetaSchema,
})

export const AddOnBaseInputSchema = t.Object({
  name: t.Optional(t.String({ example: 'Setup Fee', description: 'The name of the add-on.' })),
  invoice_display_name: t.Optional(
    t.Union([
      t.String({
        example: 'Setup Fee (SF1)',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      }),
      t.Null(),
    ]),
  ),
  code: t.Optional(
    t.String({ example: 'setup_fee', description: 'Unique code used to identify the add-on.' }),
  ),
  amount_cents: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 50000,
      description:
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
    }),
  ),
  amount_currency: t.Optional(CurrencySchema),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Implementation fee for new customers.',
        description: 'The description of the add-on.',
      }),
      t.Null(),
    ]),
  ),
  tax_codes: t.Optional(TaxCodesSchema),
})

export const AddOnCreateInputSchema = t.Object({ add_on: AddOnBaseInputSchema })

export const AddOnSchema = t.Object({ add_on: AddOnObjectSchema })

export const AddOnUpdateInputSchema = t.Object({ add_on: AddOnBaseInputSchema })

export const ApiLogObjectSchema = t.Object({
  api_version: t.String({ example: 'v1', description: 'Lago API version used in the request.' }),
  client: t.String({
    example: 'Lago Ruby v1.26.0',
    description: 'The client that made the request, as reported by its user agent.',
  }),
  http_method: t.UnionEnum(['post', 'put', 'patch', 'delete'], {
    example: 'post',
    description:
      'The HTTP method of the request. Requests made with the GET method are not logged.',
    default: undefined,
  }),
  http_status: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'The HTTP status Lago returned for the request.',
  }),
  logged_at: t.Date({
    example: '2025-03-31T12:31:44Z',
    description:
      'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  }),
  request_body: t.Object(
    {},
    {
      example: { billable_metric: '{"name":"Storage","code":"storage"}' },
      description:
        'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    },
  ),
  request_origin: t.String({
    example: 'https://api.getlago.com',
    description: 'The base URL the request was sent to.',
  }),
  request_path: t.String({
    example: '/api/v1/billable_metrics',
    description: 'The path of the request.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
  }),
  request_id: t.String({
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
  }),
  request_response: t.Object(
    {},
    {
      example: { billable_metric: '{"lago_id":"b9155544-e261-4e92-b54e-f65d7609294c"}' },
      description:
        'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
    },
  ),
})

export const ApiLogsPaginatedSchema = t.Object({
  api_logs: t.Array(ApiLogObjectSchema),
  meta: PaginationMetaSchema,
})

export const ApiLogSchema = t.Object({ api_log: ApiLogObjectSchema })

export const GrossRevenueObjectSchema = t.Object({
  month: t.Date({
    example: '2023-11-01T00:00:00.000Z',
    description:
      'The month the revenue is reported for, returned as the first instant of that month in UTC.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description: 'The total amount of revenue for a period, expressed in cents.',
  }),
  currency: CurrencySchema,
  invoices_count: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
  }),
  billing_entity_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
  }),
})

export const GrossRevenuesSchema = t.Object({ gross_revenues: t.Array(GrossRevenueObjectSchema) })

export const InvoiceCollectionObjectSchema = t.Object({
  month: t.String({
    example: '2023-11-01T00:00:00.000Z',
    description: 'Identifies the month of the invoice issuing date.',
  }),
  payment_status: t.Union([
    t.Union([t.Literal('pending'), t.Literal('succeeded'), t.Literal('failed'), t.Null()], {
      example: 'succeeded',
      description:
        'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
    }),
    t.Null(),
  ]),
  invoices_count: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The number of finalized invoices issued during the month with this payment status.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description:
      'The total amount of the finalized invoices counted in this row, expressed in cents.',
  }),
  currency: t.Union([CurrencySchema, t.Null()], {
    example: 'USD',
    description:
      'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
  }),
})

export const InvoiceCollectionsSchema = t.Object({
  invoice_collections: t.Array(InvoiceCollectionObjectSchema),
})

export const InvoicedUsageObjectSchema = t.Object({
  month: t.Date({
    example: '2023-11-01T00:00:00.000Z',
    description:
      'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
  }),
  code: t.String({
    example: 'code1',
    description: 'The code of the billable metric the usage fees were charged for.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description:
      'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
  }),
  currency: CurrencySchema,
})

export const InvoicedUsagesSchema = t.Object({
  invoiced_usages: t.Array(InvoicedUsageObjectSchema),
})

export const MrrObjectSchema = t.Object({
  month: t.Date({
    example: '2023-11-01T00:00:00.000Z',
    description:
      'The month the MRR is reported for, returned as the first instant of that month in UTC.',
  }),
  amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 50000,
      description:
        'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
    }),
    t.Null(),
  ]),
  currency: t.Union([CurrencySchema, t.Null()], {
    example: 'USD',
    description:
      'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
  }),
})

export const MrrsSchema = t.Object({ mrrs: t.Array(MrrObjectSchema) })

export const OverdueBalanceObjectSchema = t.Object({
  month: t.String({
    example: '2023-11-01T00:00:00.000Z',
    description: 'Identifies the month of the payment due date of the overdue invoices.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description:
      'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
  }),
  currency: CurrencySchema,
  lago_invoice_ids: t.Array(t.String({ format: 'uuid' }), {
    example: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    description:
      'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
  }),
  billing_entity_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
  }),
})

export const OverdueBalancesSchema = t.Object({
  overdue_balances: t.Array(OverdueBalanceObjectSchema),
})

export const CountrySchema = t.UnionEnum(
  [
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
  ],
  { example: 'US', default: undefined },
)

export const UsageObjectSchema = t.Object({
  organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'The unique identifier of the organization for which the usage analytics is calculated.',
  }),
  start_of_period_dt: t.Date({
    example: '2023-11-01',
    description: 'The start date of the period for which the usage analytics is calculated.',
  }),
  end_of_period_dt: t.Date({
    example: '2023-11-30',
    description: 'The end date of the period for which the usage analytics is calculated.',
  }),
  amount_currency: CurrencySchema,
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50000,
    description: 'The total amount for usages for a period, expressed in cents.',
  }),
  billable_metric_code: t.String({
    example: 'code1',
    description: 'The code of the usage-based billable metrics.',
  }),
  units: t.Number({
    example: 1,
    description: 'The total number of units for the usage-based billable metrics.',
  }),
  is_billable_metric_deleted: t.Boolean({
    example: false,
    description:
      'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
  }),
})

export const UsagesSchema = t.Object({ usages: t.Array(UsageObjectSchema) })

export const CurrencyOrNullSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('AED'),
      t.Literal('AFN'),
      t.Literal('ALL'),
      t.Literal('AMD'),
      t.Literal('ANG'),
      t.Literal('AOA'),
      t.Literal('ARS'),
      t.Literal('AUD'),
      t.Literal('AWG'),
      t.Literal('AZN'),
      t.Literal('BAM'),
      t.Literal('BBD'),
      t.Literal('BDT'),
      t.Literal('BGN'),
      t.Literal('BIF'),
      t.Literal('BMD'),
      t.Literal('BND'),
      t.Literal('BOB'),
      t.Literal('BRL'),
      t.Literal('BSD'),
      t.Literal('BWP'),
      t.Literal('BYN'),
      t.Literal('BZD'),
      t.Literal('CAD'),
      t.Literal('CDF'),
      t.Literal('CHF'),
      t.Literal('CLF'),
      t.Literal('CLP'),
      t.Literal('CNY'),
      t.Literal('COP'),
      t.Literal('CRC'),
      t.Literal('CVE'),
      t.Literal('CZK'),
      t.Literal('DJF'),
      t.Literal('DKK'),
      t.Literal('DOP'),
      t.Literal('DZD'),
      t.Literal('EGP'),
      t.Literal('ETB'),
      t.Literal('EUR'),
      t.Literal('FJD'),
      t.Literal('FKP'),
      t.Literal('GBP'),
      t.Literal('GEL'),
      t.Literal('GIP'),
      t.Literal('GMD'),
      t.Literal('GNF'),
      t.Literal('GTQ'),
      t.Literal('GYD'),
      t.Literal('HKD'),
      t.Literal('HNL'),
      t.Literal('HRK'),
      t.Literal('HTG'),
      t.Literal('HUF'),
      t.Literal('IDR'),
      t.Literal('ILS'),
      t.Literal('INR'),
      t.Literal('ISK'),
      t.Literal('JMD'),
      t.Literal('JPY'),
      t.Literal('KES'),
      t.Literal('KGS'),
      t.Literal('KHR'),
      t.Literal('KMF'),
      t.Literal('KRW'),
      t.Literal('KYD'),
      t.Literal('KZT'),
      t.Literal('LAK'),
      t.Literal('LBP'),
      t.Literal('LKR'),
      t.Literal('LRD'),
      t.Literal('LSL'),
      t.Literal('MAD'),
      t.Literal('MDL'),
      t.Literal('MGA'),
      t.Literal('MKD'),
      t.Literal('MMK'),
      t.Literal('MNT'),
      t.Literal('MOP'),
      t.Literal('MRO'),
      t.Literal('MUR'),
      t.Literal('MVR'),
      t.Literal('MWK'),
      t.Literal('MXN'),
      t.Literal('MYR'),
      t.Literal('MZN'),
      t.Literal('NAD'),
      t.Literal('NGN'),
      t.Literal('NIO'),
      t.Literal('NOK'),
      t.Literal('NPR'),
      t.Literal('NZD'),
      t.Literal('PAB'),
      t.Literal('PEN'),
      t.Literal('PGK'),
      t.Literal('PHP'),
      t.Literal('PKR'),
      t.Literal('PLN'),
      t.Literal('PYG'),
      t.Literal('QAR'),
      t.Literal('RON'),
      t.Literal('RSD'),
      t.Literal('RUB'),
      t.Literal('RWF'),
      t.Literal('SAR'),
      t.Literal('SBD'),
      t.Literal('SCR'),
      t.Literal('SEK'),
      t.Literal('SGD'),
      t.Literal('SHP'),
      t.Literal('SLL'),
      t.Literal('SOS'),
      t.Literal('SRD'),
      t.Literal('STD'),
      t.Literal('SYP'),
      t.Literal('SZL'),
      t.Literal('THB'),
      t.Literal('TJS'),
      t.Literal('TND'),
      t.Literal('TOP'),
      t.Literal('TRY'),
      t.Literal('TTD'),
      t.Literal('TWD'),
      t.Literal('TZS'),
      t.Literal('UAH'),
      t.Literal('UGX'),
      t.Literal('USD'),
      t.Literal('UYU'),
      t.Literal('UZS'),
      t.Literal('VND'),
      t.Literal('VUV'),
      t.Literal('WST'),
      t.Literal('XAF'),
      t.Literal('XCD'),
      t.Literal('XOF'),
      t.Literal('XPF'),
      t.Literal('YER'),
      t.Literal('ZAR'),
      t.Literal('ZMW'),
    ],
    { example: 'USD' },
  ),
  t.Null(),
])

export const AppliedCouponObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the applied coupon, created by Lago.',
  }),
  lago_coupon_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the coupon, created by Lago.',
  }),
  coupon_code: t.String({
    example: 'startup_deal',
    description: 'Unique code used to identify the coupon.',
  }),
  coupon_name: t.String({ example: 'Startup Deal', description: 'The name of the coupon.' }),
  coupon_description: t.Optional(
    t.Union([
      t.String({
        example: 'I am a coupon description',
        description: 'The description of the parent coupon.',
      }),
      t.Null(),
    ]),
  ),
  coupon_status: t.UnionEnum(['active', 'terminated'], {
    example: 'active',
    description: 'The status of the parent coupon. Can be either `active` or `terminated`.',
    default: undefined,
  }),
  coupon_deleted_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      }),
      t.Null(),
    ]),
  ),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the customer, created by Lago.',
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  status: t.UnionEnum(['active', 'terminated'], {
    example: 'active',
    description: 'The status of the coupon. Can be either `active` or `terminated`.',
    default: undefined,
  }),
  amount_cents: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2000,
        description:
          'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
      }),
      t.Null(),
    ]),
  ),
  amount_cents_remaining: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description:
          'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
      }),
      t.Null(),
    ]),
  ),
  amount_currency: t.Optional(CurrencyOrNullSchema),
  percentage_rate: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: null,
        description:
          'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
      }),
      t.Null(),
    ]),
  ),
  frequency: t.UnionEnum(['once', 'recurring', 'forever'], {
    example: 'recurring',
    description:
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    default: undefined,
  }),
  frequency_duration: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
      }),
      t.Null(),
    ]),
  ),
  frequency_duration_remaining: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
      }),
      t.Null(),
    ]),
  ),
  expiration_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
  terminated_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
      }),
      t.Null(),
    ]),
  ),
})

export const CreditObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 1200,
    description: 'The amount of credit associated with the invoice, expressed in cents.',
  }),
  amount_currency: CurrencySchema,
  before_taxes: t.Boolean({
    example: false,
    description:
      'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
  }),
  item: t.Object(
    {
      lago_item_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the credit item within the Lago application.',
      }),
      type: t.UnionEnum(['coupon', 'credit_note', 'invoice'], {
        example: 'coupon',
        description:
          'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
        default: undefined,
      }),
      code: t.String({
        example: 'startup_deal',
        description:
          "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
      }),
      name: t.String({
        example: 'Startup Deal',
        description:
          "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
      }),
      description: t.Union([
        t.String({
          example: 'I am a coupon description',
          description:
            'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
        }),
        t.Null(),
      ]),
    },
    { description: 'The item attached to the credit.' },
  ),
  invoice: t.Object({
    lago_id: t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    payment_status: t.UnionEnum(['pending', 'succeeded', 'failed'], {
      example: 'succeeded',
      default: undefined,
    }),
  }),
})

export const AppliedCouponObjectExtendedSchema = t.Intersect([
  AppliedCouponObjectSchema,
  t.Object({ credits: t.Array(CreditObjectSchema) }),
])

export const AppliedCouponsPaginatedSchema = t.Object({
  applied_coupons: t.Array(AppliedCouponObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export const AppliedCouponInputSchema = t.Object({
  applied_coupon: t.Object({
    external_customer_id: t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'The customer external unique identifier (provided by your own application)',
    }),
    coupon_code: t.String({
      example: 'startup_deal',
      description: 'Unique code used to identify the coupon.',
    }),
    frequency: t.Optional(
      t.Union([
        t.Union([t.Literal('once'), t.Literal('recurring'), t.Literal('forever'), t.Null()], {
          example: 'recurring',
          description:
            'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
        }),
        t.Null(),
      ]),
    ),
    frequency_duration: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description:
            'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
        }),
        t.Null(),
      ]),
    ),
    amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2000,
          description:
            'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
        }),
        t.Null(),
      ]),
    ),
    amount_currency: t.Optional(CurrencyOrNullSchema),
    percentage_rate: t.Optional(
      t.Union([
        t.Union([
          t.String({
            pattern: '^[0-9]+.?[0-9]*$',
            example: null,
            description:
              'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
          }),
          t.Number({
            example: null,
            description:
              'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
          }),
        ]),
        t.Null(),
      ]),
    ),
  }),
})

export const AppliedCouponSchema = t.Object({ applied_coupon: AppliedCouponObjectSchema })

export const ApiErrorNotAllowedSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 405 }),
  error: t.String({ example: 'Method Not Allowed' }),
  code: t.String({ example: 'not_allowed' }),
})

export const BillableMetricFilterObjectSchema = t.Object(
  {
    key: t.String({
      example: 'region',
      description: 'Filter key to add to the event properties payload',
    }),
    values: t.Array(t.String({ example: 'us-east-1' }), {
      description: 'List of possible filter values',
    }),
  },
  {
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export const BillableMetricObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the billable metric created by Lago.',
  }),
  name: t.String({ example: 'Storage', description: 'Name of the billable metric.' }),
  code: t.String({
    example: 'storage',
    description:
      'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
  }),
  description: t.Union([
    t.String({
      example: 'GB of storage used in my application',
      description: 'Internal description of the billable metric.',
    }),
    t.Null(),
  ]),
  recurring: t.Boolean({
    example: false,
    description:
      'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
  }),
  rounding_function: t.Union([
    t.Union([t.Literal('ceil'), t.Literal('floor'), t.Literal('round'), t.Null()], {
      example: 'round',
      description:
        'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
    }),
    t.Null(),
  ]),
  rounding_precision: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-09-14T16:35:31Z',
    description: 'Creation date of the billable metric.',
  }),
  expression: t.Union([
    t.String({
      example:
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
    }),
    t.Null(),
  ]),
  field_name: t.Union([
    t.String({
      example: 'gb',
      description:
        'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
    }),
    t.Null(),
  ]),
  aggregation_type: t.UnionEnum(
    ['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'],
    {
      example: 'sum_agg',
      description: 'Aggregation method used to compute usage for this billable metric.',
      default: undefined,
    },
  ),
  weighted_interval: t.Union([
    t.Union([t.Literal('seconds'), t.Null()], {
      example: 'seconds',
      description:
        'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
    }),
    t.Null(),
  ]),
  filters: t.Array(BillableMetricFilterObjectSchema),
})

export const BillableMetricsPaginatedSchema = t.Object({
  billable_metrics: t.Array(BillableMetricObjectSchema),
  meta: PaginationMetaSchema,
})

export const BillableMetricFilterInputSchema = t.Object(
  {
    key: t.String({
      example: 'region',
      description: 'Filter key to add to the event properties payload',
    }),
    values: t.Array(t.String({ example: 'us-east-1' }), {
      description: 'List of possible filter values. It must hold at least one value.',
    }),
  },
  {
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export const BillableMetricBaseInputSchema = t.Object({
  name: t.Optional(t.String({ example: 'Storage', description: 'Name of the billable metric.' })),
  code: t.Optional(
    t.String({
      example: 'storage',
      description:
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
    }),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'GB of storage used in my application',
        description: 'Internal description of the billable metric.',
      }),
      t.Null(),
    ]),
  ),
  recurring: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
    }),
  ),
  expression: t.Optional(
    t.Union([
      t.String({
        example:
          'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
        description:
          'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      }),
      t.Null(),
    ]),
  ),
  rounding_function: t.Optional(
    t.Union([
      t.Union([t.Literal('ceil'), t.Literal('floor'), t.Literal('round'), t.Null()], {
        example: 'round',
        description:
          'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
      }),
      t.Null(),
    ]),
  ),
  rounding_precision: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description:
          'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
      }),
      t.Null(),
    ]),
  ),
  field_name: t.Optional(
    t.Union([
      t.String({
        example: 'gb',
        description:
          'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
      }),
      t.Null(),
    ]),
  ),
  aggregation_type: t.Optional(
    t.UnionEnum(
      ['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'],
      {
        example: 'sum_agg',
        description: 'Aggregation method used to compute usage for this billable metric.',
        default: undefined,
      },
    ),
  ),
  weighted_interval: t.Optional(
    t.Union([
      t.Union([t.Literal('seconds'), t.Null()], {
        example: 'seconds',
        description:
          'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
      }),
      t.Null(),
    ]),
  ),
  filters: t.Optional(
    t.Array(BillableMetricFilterInputSchema, {
      description:
        'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
    }),
  ),
})

export const BillableMetricCreateInputSchema = t.Object({
  billable_metric: BillableMetricBaseInputSchema,
})

export const BillableMetricSchema = t.Object({ billable_metric: BillableMetricObjectSchema })

export const BillableMetricEvaluateExpressionInputSchema = t.Object({
  expression: t.String({
    example:
      'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
    description:
      'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
  }),
  event: t.Object({
    code: t.Optional(
      t.String({
        example: 'storage',
        description: 'The code that identifies a targeted billable metric.',
      }),
    ),
    timestamp: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
        example: '1651240791',
        description:
          'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
      }),
    ),
    properties: t.Optional(
      t.Record(
        t.String(),
        t.Union([t.String(), t.Integer({ maximum: 9007199254740991 }), t.Number()]),
        {
          example: { gb: 10 },
          description:
            'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
        },
      ),
    ),
  }),
})

export const BillableMetricEvaluateExpressionResultSchema = t.Object({
  expression_result: t.Object({
    value: t.String({
      example: '2.0',
      description:
        'Result of evaluating the expression. A numeric result is returned as a decimal string.',
    }),
  }),
})

export const BillableMetricUpdateInputSchema = t.Object({
  billable_metric: BillableMetricBaseInputSchema,
})

export const FeaturePrivilegeObjectSchema = t.Object({
  code: t.String({ example: 'max', description: 'Unique code for the privilege.' }),
  name: t.Union([
    t.String({ example: 'Maximum', description: 'Display name for the privilege.' }),
    t.Null(),
  ]),
  value_type: t.UnionEnum(['integer', 'boolean', 'string', 'select'], {
    example: 'integer',
    description: 'Data type of the privilege value. It defaults to `string`.',
    default: undefined,
  }),
  config: t.Object(
    {
      select_options: t.Optional(
        t.Array(t.String(), {
          example: ['google', 'okta'],
          description:
            'The values the privilege accepts. It is only sent when the value type is `select`.',
        }),
      ),
    },
    {
      description:
        'Extra configuration of the privilege. It is empty unless the value type is `select`.',
    },
  ),
})

export const FeatureObjectSchema = t.Object({
  code: t.String({
    example: 'seats',
    description: 'Unique code used to identify the feature. Max 255 characters.',
  }),
  name: t.Union([
    t.String({
      example: 'Number of seats',
      description: 'Name of the feature. Max 255 characters.',
    }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({
      example: 'Number of users of the account',
      description: 'Description of the feature. Max 600 characters.',
    }),
    t.Null(),
  ]),
  privileges: t.Array(FeaturePrivilegeObjectSchema, {
    example: [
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
    description: 'Privileges associated with this feature. Can be empty.',
  }),
  created_at: t.Date({
    example: '2025-07-17T12:34:35Z',
    description: 'Creation date of the feature.',
  }),
})

export const FeaturesPaginatedSchema = t.Object({
  features: t.Array(FeatureObjectSchema),
  meta: PaginationMetaSchema,
})

export const FeatureBaseInputSchema = t.Object({
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'Number of seats',
        description: 'Name of the feature. Max 255 characters.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        maxLength: 600,
        example: 'Number of users of the account',
        description: 'Internal description of the feature. Max 600 characters.',
      }),
      t.Null(),
    ]),
  ),
  privileges: t.Optional(
    t.Array(
      t.Object({
        code: t.String({
          maxLength: 255,
          example: 'max',
          description: 'Unique code for the privilege. Max 255 characters.',
        }),
        name: t.Optional(
          t.Union([
            t.String({
              maxLength: 255,
              example: 'Maximum',
              description: 'Display name for the privilege. Max 255 characters.',
            }),
            t.Null(),
          ]),
        ),
        value_type: t.Optional(
          t.UnionEnum(['integer', 'boolean', 'string', 'select'], {
            example: 'integer',
            description:
              'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
            default: undefined,
          }),
        ),
        config: t.Optional(
          t.Object(
            {
              select_options: t.Optional(
                t.Array(t.String(), {
                  example: ['google', 'okta'],
                  description:
                    'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
                }),
              ),
            },
            {
              description:
                'Extra configuration of the privilege. It must be left out unless the value type is `select`.',
            },
          ),
        ),
      }),
      {
        example: [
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
        description:
          'Privileges associated with this feature. Can be empty. Each privilege code must appear only once in the list.',
      },
    ),
  ),
})

export const FeatureCreateInputSchema = t.Object({
  feature: t.Intersect([
    FeatureBaseInputSchema,
    t.Object({
      code: t.String({
        maxLength: 255,
        example: 'seats',
        description: 'Unique code used to identify the feature. Max 255 characters.',
      }),
    }),
  ]),
})

export const FeatureSchema = t.Object({ feature: FeatureObjectSchema })

export const FeatureUpdateInputSchema = t.Object({ feature: FeatureBaseInputSchema })

export const CouponObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the coupon, created by Lago.',
  }),
  name: t.String({ example: 'Startup Deal', description: 'The name of the coupon.' }),
  code: t.String({
    example: 'startup_deal',
    description: 'Unique code used to identify the coupon.',
  }),
  description: t.Optional(
    t.Union([
      t.String({ example: 'I am a coupon description', description: 'Description of the coupon.' }),
      t.Null(),
    ]),
  ),
  coupon_type: t.UnionEnum(['fixed_amount', 'percentage'], {
    example: 'fixed_amount',
    description:
      'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
    default: undefined,
  }),
  amount_cents: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5000,
        description:
          'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      }),
      t.Null(),
    ]),
  ),
  amount_currency: t.Optional(CurrencyOrNullSchema),
  reusable: t.Boolean({
    example: true,
    description:
      'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
  }),
  limited_plans: t.Boolean({
    example: true,
    description:
      'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
  }),
  plan_codes: t.Optional(
    t.Array(t.String(), {
      example: ['startup_plan'],
      description:
        "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
    }),
  ),
  limited_billable_metrics: t.Boolean({
    example: false,
    description:
      'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
  }),
  billable_metric_codes: t.Optional(
    t.Array(t.String(), {
      example: [],
      description:
        "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
    }),
  ),
  percentage_rate: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: null,
        description:
          'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
      }),
      t.Null(),
    ]),
  ),
  frequency: t.UnionEnum(['once', 'recurring', 'forever'], {
    example: 'recurring',
    description:
      'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
    default: undefined,
  }),
  frequency_duration: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      }),
      t.Null(),
    ]),
  ),
  expiration: t.UnionEnum(['no_expiration', 'time_limit'], {
    example: 'time_limit',
    description:
      'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
    default: undefined,
  }),
  expiration_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-08T23:59:59Z',
        description:
          'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
  }),
  terminated_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-08T23:59:59Z',
        description:
          "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
      }),
      t.Null(),
    ]),
  ),
})

export const CouponsPaginatedSchema = t.Object({
  coupons: t.Array(CouponObjectSchema),
  meta: PaginationMetaSchema,
})

export const CouponBaseInputSchema = t.Object({
  name: t.Optional(t.String({ example: 'Startup Deal', description: 'The name of the coupon.' })),
  code: t.Optional(
    t.String({ example: 'startup_deal', description: 'Unique code used to identify the coupon.' }),
  ),
  description: t.Optional(
    t.Union([
      t.String({ example: 'I am a coupon description', description: 'Description of the coupon.' }),
      t.Null(),
    ]),
  ),
  coupon_type: t.Optional(
    t.UnionEnum(['fixed_amount', 'percentage'], {
      example: 'fixed_amount',
      description:
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      default: undefined,
    }),
  ),
  amount_cents: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5000,
        description:
          'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      }),
      t.Null(),
    ]),
  ),
  amount_currency: t.Optional(CurrencyOrNullSchema),
  reusable: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
    }),
  ),
  percentage_rate: t.Optional(
    t.Union([
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: null,
          description:
            'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
        }),
        t.Number({
          example: null,
          description:
            'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
        }),
      ]),
      t.Null(),
    ]),
  ),
  frequency: t.Optional(
    t.UnionEnum(['once', 'recurring', 'forever'], {
      example: 'recurring',
      description:
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      default: undefined,
    }),
  ),
  frequency_duration: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      }),
      t.Null(),
    ]),
  ),
  expiration: t.Optional(
    t.UnionEnum(['no_expiration', 'time_limit'], {
      example: 'time_limit',
      description:
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      default: undefined,
    }),
  ),
  expiration_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-08T23:59:59Z',
        description:
          'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      }),
      t.Null(),
    ]),
  ),
  applies_to: t.Optional(
    t.Union([
      t.Object(
        {
          plan_codes: t.Optional(
            t.Union([
              t.Array(t.String(), {
                example: ['startup_plan'],
                description:
                  "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
              }),
              t.Null(),
            ]),
          ),
          billable_metric_codes: t.Optional(
            t.Union([
              t.Array(t.String(), {
                example: [],
                description:
                  "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Set coupon limitations to plans or specific metrics.' },
      ),
      t.Null(),
    ]),
  ),
})

export const CouponCreateInputSchema = t.Object({ coupon: CouponBaseInputSchema })

export const CouponSchema = t.Object({ coupon: CouponObjectSchema })

export const CouponUpdateInputSchema = t.Object({ coupon: CouponBaseInputSchema })

export const FeeAmountDetailsSchema = t.Object({
  plan_amount_cents: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    }),
  ),
  graduated_ranges: t.Optional(
    t.Array(
      t.Object({
        units: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10.0',
          description: 'Total units received in Lago.',
        }),
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
          }),
          t.Null(),
        ]),
        flat_unit_amount: t.String({
          example: '1.0',
          description: 'Flat unit amount within a specified tier.',
        }),
        per_unit_amount: t.String({
          example: '1.0',
          description: 'Amount per unit within a specified tier.',
        }),
        per_unit_total_amount: t.String({
          example: '10.0',
          description: 'Total amount of received units to be charged within a specified tier.',
        }),
        total_with_flat_amount: t.String({
          example: '11.0',
          description:
            'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
        }),
      }),
      { description: 'Graduated ranges, used for a `graduated` charge model.' },
    ),
  ),
  graduated_percentage_ranges: t.Optional(
    t.Array(
      t.Object({
        units: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10.0',
          description: 'Total units received in Lago.',
        }),
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
          }),
          t.Null(),
        ]),
        flat_unit_amount: t.String({
          example: '1.0',
          description: 'Flat unit amount within a specified tier.',
        }),
        rate: t.String({
          example: '1.0',
          description: 'Percentage rate applied within a specified tier.',
        }),
        per_unit_total_amount: t.String({
          example: '10.0',
          description: 'Total amount of received units to be charged within a specified tier.',
        }),
        total_with_flat_amount: t.String({
          example: '11.0',
          description:
            'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
        }),
      }),
      {
        description: 'Graduated percentage ranges, used for a `graduated_percentage` charge model.',
      },
    ),
  ),
  free_units: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '10.0',
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
    }),
  ),
  paid_units: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '40.0',
      description:
        'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
    }),
  ),
  per_package_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The quantity of units included, defined for Package or Percentage charge model.',
    }),
  ),
  per_package_unit_amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.5',
      description:
        'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
    }),
  ),
  per_unit_total_amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '10.0',
      description:
        'Total amount of received units to be charged for the Volume or Percentage charge model.',
    }),
  ),
  units: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '20.0',
      description: 'The total units received in Lago for the Percentage charge model.',
    }),
  ),
  free_events: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Total number of free events allowed for the Percentage charge model.',
    }),
  ),
  rate: t.Optional(
    t.String({
      example: '1.0',
      description: 'Percentage rate applied for the Percentage charge model.',
    }),
  ),
  paid_events: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'Total number of paid events for the Percentage charge model.',
    }),
  ),
  fixed_fee_unit_amount: t.Optional(
    t.String({
      example: '1.0',
      description: 'Fixed fee unit price per received paid_event for the Percentage charge model.',
    }),
  ),
  fixed_fee_total_amount: t.Optional(
    t.String({
      example: '20.0',
      description:
        'Total amount to charge for received paid_events for the Percentage charge model.',
    }),
  ),
  min_max_adjustment_total_amount: t.Optional(
    t.String({
      example: '20.0',
      description:
        'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
    }),
  ),
  per_unit_amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.5',
      description: 'The flat amount for a whole tier, excluding tax, for a `volume` charge model.',
    }),
  ),
  flat_unit_amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '10.0',
      description: 'The unit price, excluding tax, for a specific tier of a `volume` charge model.',
    }),
  ),
})

export const BaseAppliedTaxSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the applied tax, created by Lago.',
  }),
  lago_tax_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the tax, created by Lago.',
    }),
    t.Null(),
  ]),
  tax_name: t.String({ example: 'TVA', description: 'Name of the tax.' }),
  tax_code: t.String({
    example: 'french_standard_vat',
    description: 'Unique code used to identify the tax associated with the API request.',
  }),
  tax_rate: t.Number({ example: 20, description: 'The percentage rate of the tax' }),
  tax_description: t.Union([
    t.String({ example: 'French standard VAT', description: 'Internal description of the tax' }),
    t.Null(),
  ]),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 2000,
    description: 'Amount of the tax',
  }),
  amount_currency: CurrencySchema,
  created_at: t.Date({
    example: '2022-09-14T16:35:31Z',
    description:
      'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
  }),
})

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export const PricingUnitDetailsObjectSchema = t.Object({
  lago_pricing_unit_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the pricing unit, created by Lago.',
  }),
  pricing_unit_code: t.String({ example: 'credits', description: 'The code of the pricing unit.' }),
  short_name: t.String({
    example: 'CR',
    description:
      'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'The amount in cents in the pricing unit.',
  }),
  precise_amount_cents: t.String({
    example: '200.0',
    description: 'The precise amount in cents in the pricing unit.',
  }),
  unit_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The unit amount in cents in the pricing unit.',
  }),
  precise_unit_amount: t.String({
    example: '100.0',
    description: 'The precise unit amount in the pricing unit.',
  }),
  conversion_rate: t.String({
    example: '0.5',
    description: "The conversion rate from pricing units to the plan's currency.",
  }),
})

export const PresentationBreakdownsObjectSchema = t.Array(
  t.Object({
    presentation_by: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Key value list of event properties used for presentation grouping.',
      }),
    ),
    units: t.Optional(
      t.String({
        example: '9.0',
        description: 'The number of units consumed for a specific presentation group.',
      }),
    ),
  }),
  {
    description:
      'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  },
)

export const FeeObjectSchema = t.Object({
  lago_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
      }),
      t.Null(),
    ]),
  ),
  lago_charge_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the charge that the fee belongs to',
      }),
      t.Null(),
    ]),
  ),
  lago_charge_filter_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      }),
      t.Null(),
    ]),
  ),
  lago_fixed_charge_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the fixed charge that the fee belongs to',
      }),
      t.Null(),
    ]),
  ),
  lago_invoice_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the invoice that the fee belongs to',
      }),
      t.Null(),
    ]),
  ),
  lago_true_up_fee_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
      }),
      t.Null(),
    ]),
  ),
  lago_true_up_parent_fee_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
      }),
      t.Null(),
    ]),
  ),
  lago_original_fee_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
      }),
      t.Null(),
    ]),
  ),
  lago_subscription_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      }),
      t.Null(),
    ]),
  ),
  lago_customer_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      }),
      t.Null(),
    ]),
  ),
  external_customer_id: t.Optional(
    t.Union([
      t.String({
        example: 'external_id',
        description:
          'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      }),
      t.Null(),
    ]),
  ),
  external_subscription_id: t.Optional(
    t.Union([
      t.String({
        example: 'external_id',
        description:
          'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      }),
      t.Null(),
    ]),
  ),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The cost of this specific fee, excluding any applicable taxes.',
  }),
  precise_amount: t.Optional(
    t.String({
      example: '1.0001',
      description: 'The cost of this specific fee, excluding any applicable taxes, with precision.',
    }),
  ),
  precise_total_amount: t.Optional(
    t.String({
      example: '1.0212',
      description: 'The cost of this specific fee, including any applicable taxes, with precision.',
    }),
  ),
  amount_currency: CurrencySchema,
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 20,
    description: 'The cost of the tax associated with this specific fee.',
  }),
  taxes_precise_amount: t.Optional(
    t.String({
      example: '0.20123',
      description: 'The cost of the tax associated with this specific fee, with precision.',
    }),
  ),
  taxes_rate: t.Number({
    example: 20,
    description: 'The tax rate associated with this specific fee.',
  }),
  units: t.String({
    example: '0.32',
    description:
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
  }),
  precise_unit_amount: t.String({
    example: '312.5',
    description: 'The unit amount of the fee per unit, with precision.',
  }),
  total_aggregated_units: t.Union([
    t.String({
      example: '0.32',
      description:
        'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
    }),
    t.Null(),
  ]),
  total_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 120,
    description: 'The cost of this specific fee, including any applicable taxes.',
  }),
  total_amount_currency: CurrencySchema,
  events_count: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 23,
        description:
          'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      }),
      t.Null(),
    ]),
  ),
  pay_in_advance: t.Boolean({
    example: true,
    description:
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
  }),
  invoiceable: t.Boolean({
    example: true,
    description:
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
  }),
  from_date: t.Optional(
    t.Union([
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
      }),
      t.Null(),
    ]),
  ),
  to_date: t.Optional(
    t.Union([
      t.Date({
        example: '2022-05-29T08:59:51Z',
        description:
          'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
      }),
      t.Null(),
    ]),
  ),
  payment_status: t.UnionEnum(['pending', 'succeeded', 'failed', 'refunded'], {
    example: 'pending',
    description:
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
    default: undefined,
  }),
  created_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-24T14:58:59Z',
        description:
          'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
      }),
      t.Null(),
    ]),
  ),
  succeeded_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-24T14:58:59Z',
        description:
          'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
      }),
      t.Null(),
    ]),
  ),
  failed_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-24T14:58:59Z',
        description:
          'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
      }),
      t.Null(),
    ]),
  ),
  refunded_at: t.Optional(
    t.Union([
      t.Date({
        example: '2022-08-24T14:58:59Z',
        description:
          'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
      }),
      t.Null(),
    ]),
  ),
  event_transaction_id: t.Optional(
    t.Union([
      t.String({
        example: 'transaction_1234567890',
        description:
          'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ example: 'Fee description', description: 'The description of the fee.' }),
      t.Null(),
    ]),
  ),
  precise_coupons_amount_cents: t.Optional(
    t.String({
      example: '0.0',
      description: 'The coupon amount applied to the fee, with precision.',
    }),
  ),
  sub_total_excluding_taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The sub total of the fee excluding taxes, in cents.',
  }),
  sub_total_excluding_taxes_precise_amount_cents: t.String({
    example: '100.0',
    description: 'The sub total of the fee excluding taxes, with precision.',
  }),
  amount_details: t.Optional(FeeAmountDetailsSchema),
  self_billed: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
    }),
  ),
  item: t.Object(
    {
      type: t.UnionEnum(
        ['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'],
        {
          example: 'subscription',
          description:
            'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
          default: undefined,
        },
      ),
      code: t.String({
        example: 'startup',
        description:
          'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
      }),
      name: t.String({
        example: 'Startup',
        description:
          'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
      }),
      description: t.Union([
        t.String({
          example: 'Startup',
          description:
            'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
        }),
        t.Null(),
      ]),
      invoice_display_name: t.String({
        example: 'Setup Fee (SF1)',
        description:
          "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
      }),
      filter_invoice_display_name: t.Union([
        t.String({
          example: 'AWS eu-east-1',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
        }),
        t.Null(),
      ]),
      filters: t.Union([
        t.Record(t.String(), t.Array(t.String()), {
          description: 'Key value list of event properties',
        }),
        t.Null(),
      ]),
      lago_item_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
      }),
      item_type: t.UnionEnum(['AddOn', 'BillableMetric', 'Subscription', 'WalletTransaction'], {
        example: 'Subscription',
        description:
          'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
        default: undefined,
      }),
      grouped_by: t.Record(t.String(), t.String(), {
        description: 'Key value list of event properties aggregated by the charge model',
      }),
    },
    { description: 'Item attached to the fee' },
  ),
  applied_taxes: t.Optional(
    t.Array(FeeAppliedTaxObjectSchema, { description: 'List of fee applied taxes' }),
  ),
  pricing_unit_details: t.Optional(
    t.Union([PricingUnitDetailsObjectSchema, t.Null()], {
      description:
        'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
    }),
  ),
  presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
})

export const CreditNoteItemObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: "The credit note's item unique identifier, created by Lago.",
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: "The credit note's item amount, expressed in cents.",
  }),
  precise_amount_cents: t.String({
    example: '100.0001',
    description: "The credit note's item amount, expressed in cents, with precision.",
  }),
  amount_currency: CurrencySchema,
  fee: FeeObjectSchema,
})

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export const TimezoneOrNullSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('UTC'),
      t.Literal('Africa/Algiers'),
      t.Literal('Africa/Cairo'),
      t.Literal('Africa/Casablanca'),
      t.Literal('Africa/Harare'),
      t.Literal('Africa/Johannesburg'),
      t.Literal('Africa/Monrovia'),
      t.Literal('Africa/Nairobi'),
      t.Literal('America/Argentina/Buenos_Aires'),
      t.Literal('America/Bogota'),
      t.Literal('America/Caracas'),
      t.Literal('America/Chicago'),
      t.Literal('America/Chihuahua'),
      t.Literal('America/Denver'),
      t.Literal('America/Godthab'),
      t.Literal('America/Guatemala'),
      t.Literal('America/Guyana'),
      t.Literal('America/Halifax'),
      t.Literal('America/Indiana/Indianapolis'),
      t.Literal('America/Juneau'),
      t.Literal('America/La_Paz'),
      t.Literal('America/Lima'),
      t.Literal('America/Los_Angeles'),
      t.Literal('America/Mazatlan'),
      t.Literal('America/Mexico_City'),
      t.Literal('America/Monterrey'),
      t.Literal('America/Montevideo'),
      t.Literal('America/New_York'),
      t.Literal('America/Phoenix'),
      t.Literal('America/Puerto_Rico'),
      t.Literal('America/Regina'),
      t.Literal('America/Santiago'),
      t.Literal('America/Sao_Paulo'),
      t.Literal('America/St_Johns'),
      t.Literal('America/Tijuana'),
      t.Literal('Asia/Almaty'),
      t.Literal('Asia/Baghdad'),
      t.Literal('Asia/Baku'),
      t.Literal('Asia/Bangkok'),
      t.Literal('Asia/Chongqing'),
      t.Literal('Asia/Colombo'),
      t.Literal('Asia/Dhaka'),
      t.Literal('Asia/Hong_Kong'),
      t.Literal('Asia/Irkutsk'),
      t.Literal('Asia/Jakarta'),
      t.Literal('Asia/Jerusalem'),
      t.Literal('Asia/Kabul'),
      t.Literal('Asia/Kamchatka'),
      t.Literal('Asia/Karachi'),
      t.Literal('Asia/Kathmandu'),
      t.Literal('Asia/Kolkata'),
      t.Literal('Asia/Krasnoyarsk'),
      t.Literal('Asia/Kuala_Lumpur'),
      t.Literal('Asia/Kuwait'),
      t.Literal('Asia/Magadan'),
      t.Literal('Asia/Muscat'),
      t.Literal('Asia/Novosibirsk'),
      t.Literal('Asia/Rangoon'),
      t.Literal('Asia/Riyadh'),
      t.Literal('Asia/Seoul'),
      t.Literal('Asia/Shanghai'),
      t.Literal('Asia/Singapore'),
      t.Literal('Asia/Srednekolymsk'),
      t.Literal('Asia/Taipei'),
      t.Literal('Asia/Tashkent'),
      t.Literal('Asia/Tbilisi'),
      t.Literal('Asia/Tehran'),
      t.Literal('Asia/Tokyo'),
      t.Literal('Asia/Ulaanbaatar'),
      t.Literal('Asia/Urumqi'),
      t.Literal('Asia/Vladivostok'),
      t.Literal('Asia/Yakutsk'),
      t.Literal('Asia/Yekaterinburg'),
      t.Literal('Asia/Yerevan'),
      t.Literal('Atlantic/Azores'),
      t.Literal('Atlantic/Cape_Verde'),
      t.Literal('Atlantic/South_Georgia'),
      t.Literal('Australia/Adelaide'),
      t.Literal('Australia/Brisbane'),
      t.Literal('Australia/Darwin'),
      t.Literal('Australia/Hobart'),
      t.Literal('Australia/Melbourne'),
      t.Literal('Australia/Perth'),
      t.Literal('Australia/Sydney'),
      t.Literal('Europe/Amsterdam'),
      t.Literal('Europe/Athens'),
      t.Literal('Europe/Belgrade'),
      t.Literal('Europe/Berlin'),
      t.Literal('Europe/Bratislava'),
      t.Literal('Europe/Brussels'),
      t.Literal('Europe/Bucharest'),
      t.Literal('Europe/Budapest'),
      t.Literal('Europe/Copenhagen'),
      t.Literal('Europe/Dublin'),
      t.Literal('Europe/Helsinki'),
      t.Literal('Europe/Istanbul'),
      t.Literal('Europe/Kaliningrad'),
      t.Literal('Europe/Kiev'),
      t.Literal('Europe/Lisbon'),
      t.Literal('Europe/Ljubljana'),
      t.Literal('Europe/London'),
      t.Literal('Europe/Madrid'),
      t.Literal('Europe/Minsk'),
      t.Literal('Europe/Moscow'),
      t.Literal('Europe/Paris'),
      t.Literal('Europe/Prague'),
      t.Literal('Europe/Riga'),
      t.Literal('Europe/Rome'),
      t.Literal('Europe/Samara'),
      t.Literal('Europe/Sarajevo'),
      t.Literal('Europe/Skopje'),
      t.Literal('Europe/Sofia'),
      t.Literal('Europe/Stockholm'),
      t.Literal('Europe/Tallinn'),
      t.Literal('Europe/Vienna'),
      t.Literal('Europe/Vilnius'),
      t.Literal('Europe/Volgograd'),
      t.Literal('Europe/Warsaw'),
      t.Literal('Europe/Zagreb'),
      t.Literal('Europe/Zurich'),
      t.Literal('GMT+12'),
      t.Literal('Pacific/Apia'),
      t.Literal('Pacific/Auckland'),
      t.Literal('Pacific/Chatham'),
      t.Literal('Pacific/Fakaofo'),
      t.Literal('Pacific/Fiji'),
      t.Literal('Pacific/Guadalcanal'),
      t.Literal('Pacific/Guam'),
      t.Literal('Pacific/Honolulu'),
      t.Literal('Pacific/Majuro'),
      t.Literal('Pacific/Midway'),
      t.Literal('Pacific/Noumea'),
      t.Literal('Pacific/Pago_Pago'),
      t.Literal('Pacific/Port_Moresby'),
      t.Literal('Pacific/Tongatapu'),
    ],
    { example: 'America/Los_Angeles' },
  ),
  t.Null(),
])

export const CustomerBillingConfigurationSchema = t.Object(
  {
    invoice_grace_period: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description:
            'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
        }),
        t.Null(),
      ]),
    ),
    subscription_invoice_issuing_date_anchor: t.Optional(
      t.Union([
        t.Union([t.Literal('current_period_end'), t.Literal('next_period_start'), t.Null()], {
          example: 'next_period_start',
          description:
            "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
          default: null,
        }),
        t.Null(),
      ]),
    ),
    subscription_invoice_issuing_date_adjustment: t.Optional(
      t.Union([
        t.Union([t.Literal('align_with_finalization_date'), t.Literal('keep_anchor'), t.Null()], {
          example: 'keep_anchor',
          description:
            'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    payment_provider: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('stripe'),
            t.Literal('adyen'),
            t.Literal('cashfree'),
            t.Literal('flutterwave'),
            t.Literal('gocardless'),
            t.Literal('moneyhash'),
            t.Null(),
          ],
          {
            example: 'stripe',
            description:
              'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
          },
        ),
        t.Null(),
      ]),
    ),
    payment_provider_code: t.Optional(
      t.Union([
        t.String({
          example: 'stripe-eu-1',
          description: 'Unique code used to identify a payment provider connection.',
        }),
        t.Null(),
      ]),
    ),
    document_locale: t.Optional(
      t.Union([
        t.String({
          example: 'fr',
          description:
            'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
        }),
        t.Null(),
      ]),
    ),
    provider_payment_methods: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: [
            'card',
            'sepa_debit',
            'us_bank_account',
            'bacs_debit',
            'link',
            'boleto',
            'crypto',
            'customer_balance',
          ],
          description:
            'Specifies the available payment methods that can be used for this customer when `payment_provider` is set to `stripe`. The `provider_payment_methods` field is an array that allows multiple payment options to be defined. If this field is not explicitly set, the payment methods will be set to `card`. For now, possible values are `card`, `sepa_debit`, `us_bank_account`, `bacs_debit`, `boleto`, `link`, `crypto` and `customer_balance`. Note that when `link` is selected, `card` should also be provided in the array. When `customer_balance` is selected, no other payment can be selected.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
  },
)

export const CustomerBillingConfigurationObjectSchema = t.Intersect([
  CustomerBillingConfigurationSchema,
  t.Object(
    {
      provider_customer_id: t.Optional(
        t.Union([
          t.String({
            example: 'cus_12345',
            description:
              "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
    },
  ),
])

export const AddressSchema = t.Object(
  {
    address_line1: t.Optional(
      t.Union([
        t.String({
          example: '5230 Penfield Ave',
          description: 'The first line of the shipping address',
        }),
        t.Null(),
      ]),
    ),
    address_line2: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The second line of the shipping address' }),
        t.Null(),
      ]),
    ),
    city: t.Optional(
      t.Union([
        t.String({
          example: 'Woodland Hills',
          description: "The city of the customer's shipping address",
        }),
        t.Null(),
      ]),
    ),
    country: t.Optional(CountryOrNullSchema),
    state: t.Optional(
      t.Union([
        t.String({ example: 'CA', description: "The state of the customer's shipping address" }),
        t.Null(),
      ]),
    ),
    zipcode: t.Optional(
      t.Union([
        t.String({
          example: '91364',
          description: "The zipcode of the customer's shipping address",
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The shipping address of the customer.' },
)

export const CustomerMetadataSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
    }),
    key: t.String({ example: 'Purchase Order', description: 'The metadata object key' }),
    value: t.String({ example: '123456789', description: 'The metadata object value' }),
    display_in_invoice: t.Boolean({
      example: true,
      description:
        'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
    }),
    created_at: t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
    }),
  },
  {
    description:
      'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
  },
)

export const CustomerBaseObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  }),
  sequential_id: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
  }),
  slug: t.String({
    example: 'LAG-1234-001',
    description:
      "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
  }),
  external_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  billing_entity_code: t.String({
    example: 'acme_corp',
    description: 'The unique code of the billing entity associated with the customer.',
  }),
  address_line1: t.Union([
    t.String({
      example: '5230 Penfield Ave',
      description: 'The first line of the billing address',
    }),
    t.Null(),
  ]),
  address_line2: t.Union([
    t.String({ example: null, description: 'The second line of the billing address' }),
    t.Null(),
  ]),
  applicable_timezone: TimezoneSchema,
  city: t.Union([
    t.String({
      example: 'Woodland Hills',
      description: "The city of the customer's billing address",
    }),
    t.Null(),
  ]),
  country: CountryOrNullSchema,
  currency: CurrencyOrNullSchema,
  email: t.Union([
    t.String({
      format: 'email',
      example: 'dinesh@piedpiper.example',
      description: 'The email of the customer',
    }),
    t.Null(),
  ]),
  legal_name: t.Union([
    t.String({ example: 'Coleman-Blair', description: 'The legal company name of the customer' }),
    t.Null(),
  ]),
  legal_number: t.Union([
    t.String({ example: '49-008-2965', description: 'The legal company number of the customer' }),
    t.Null(),
  ]),
  logo_url: t.Union([
    t.String({ example: 'http://hooli.com/logo.png', description: 'The logo URL of the customer' }),
    t.Null(),
  ]),
  name: t.Union([
    t.String({ example: 'Gavin Belson', description: 'The full name of the customer' }),
    t.Null(),
  ]),
  firstname: t.Union([
    t.String({ example: 'Gavin', description: 'First name of the customer' }),
    t.Null(),
  ]),
  lastname: t.Union([
    t.String({ example: 'Belson', description: 'Last name of the customer' }),
    t.Null(),
  ]),
  account_type: t.UnionEnum(['customer', 'partner'], {
    example: 'customer',
    description:
      'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
    default: undefined,
  }),
  customer_type: t.Union([
    t.Union([t.Literal('company'), t.Literal('individual'), t.Null()], {
      example: 'company',
      description:
        'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
    }),
    t.Null(),
  ]),
  phone: t.Union([
    t.String({ example: '1-171-883-3711 x245', description: 'The phone number of the customer' }),
    t.Null(),
  ]),
  state: t.Union([
    t.String({ example: 'CA', description: "The state of the customer's billing address" }),
    t.Null(),
  ]),
  tax_identification_number: t.Union([
    t.String({
      example: 'EU123456789',
      description: 'The tax identification number of the customer',
    }),
    t.Null(),
  ]),
  timezone: TimezoneOrNullSchema,
  url: t.Union([
    t.String({
      example: 'http://hooli.com',
      description: 'The custom website URL of the customer',
    }),
    t.Null(),
  ]),
  zipcode: t.Union([
    t.String({ example: '91364', description: "The zipcode of the customer's billing address" }),
    t.Null(),
  ]),
  payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
    description:
      'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
  }),
  net_payment_term: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description:
        '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
      deprecated: true,
    }),
    t.Null(),
  ]),
  external_salesforce_id: t.Union([
    t.String({
      example: '0015p00001JQx1QAAT',
      description: 'The customer ID within the Salesforce system',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
  }),
  updated_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
  }),
  finalize_zero_amount_invoice: t.UnionEnum(['inherit', 'skip', 'finalize'], {
    example: 'inherit',
    description:
      'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
    default: undefined,
  }),
  skip_invoice_custom_sections: t.Boolean({
    example: false,
    description:
      'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
  }),
  billing_configuration: CustomerBillingConfigurationObjectSchema,
  shipping_address: AddressSchema,
  metadata: t.Array(CustomerMetadataSchema),
})

export const IntegrationCustomerSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'A unique identifier for the integration customer object in the Lago application.',
    }),
    type: t.UnionEnum(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce'], {
      example: 'netsuite',
      description:
        'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
      default: undefined,
    }),
    integration_code: t.String({
      example: 'netsuite-eu-1',
      description: 'Unique code used to identify an integration connection.',
    }),
    code: t.Union([
      t.String({
        example: 'netsuite-eu-1',
        description:
          'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
      }),
      t.Null(),
    ]),
    is_default: t.Boolean({
      example: true,
      description:
        'Whether this integration customer is the default one of its category for the customer.',
    }),
    category: t.Union([
      t.Union(
        [
          t.Literal('payment'),
          t.Literal('tax'),
          t.Literal('accounting'),
          t.Literal('crm'),
          t.Null(),
        ],
        {
          example: 'accounting',
          description:
            'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
        },
      ),
      t.Null(),
    ]),
    external_customer_id: t.Union([
      t.String({
        example: 'cus_12345',
        description:
          "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
      }),
      t.Null(),
    ]),
    sync_with_provider: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        }),
        t.Null(),
      ]),
    ),
    subsidiary_id: t.Optional(
      t.String({
        example: '2',
        description: 'This optional field is needed only when working with `netsuite` connection.',
      }),
    ),
    targeted_object: t.Optional(
      t.Union([
        t.String({
          example: 'contacts',
          description:
            'This optional field is present only when working with `hubspot` connection.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'dinesh@piedpiper.example',
          description:
            'This optional field is present only when working with `hubspot` connection.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
  },
)

export const CustomerObjectSchema = t.Intersect([
  CustomerBaseObjectSchema,
  t.Object({ integration_customers: t.Optional(t.Array(IntegrationCustomerSchema)) }),
])

export const MetadataObjectSchema = t.Union([
  t.Record(t.String(), t.Union([t.String(), t.Null()]), {
    example: { external_id: 'ext-123', synced_at: '2024-01-15', source: null },
    description:
      'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
  }),
  t.Null(),
])

export const CreditNoteErrorDetailsObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'The credit note error details unique identifier, created by Lago.',
  }),
  error_code: t.UnionEnum(
    ['not_provided', 'tax_error', 'tax_voiding_error', 'invoice_generation_error'],
    { example: 'tax_error', description: 'The type of the error.', default: undefined },
  ),
  details: t.Object({}, { description: 'The details of the error.' }),
})

export const CreditNoteObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'The credit note unique identifier, created by Lago.',
  }),
  billing_entity_code: t.String({
    example: 'acme_corp',
    description: 'The unique code of the billing entity associated with the credit note.',
  }),
  sequential_id: t.Integer({
    maximum: 9007199254740991,
    example: 2,
    description:
      'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
  }),
  number: t.String({ example: 'LAG-1234-CN2', description: 'The credit note unique number.' }),
  lago_invoice_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier assigned to the invoice that the credit note belongs to',
  }),
  invoice_number: t.String({
    example: 'LAG-1234',
    description: 'The invoice unique number, related to the credit note.',
  }),
  purchase_order_number: t.Union([
    t.String({
      example: 'PO-123',
      description: 'The purchase order number of the invoice the credit note belongs to.',
    }),
    t.Null(),
  ]),
  issuing_date: t.Date({
    example: '2022-12-06',
    description:
      'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
  }),
  credit_status: t.Union([
    t.Union([t.Literal('available'), t.Literal('consumed'), t.Literal('voided'), t.Null()], {
      example: 'available',
      description:
        'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
    }),
    t.Null(),
  ]),
  refund_status: t.Union([
    t.Union([t.Literal('pending'), t.Literal('succeeded'), t.Literal('failed'), t.Null()], {
      example: 'pending',
      description:
        'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
    }),
    t.Null(),
  ]),
  reason: t.UnionEnum(
    [
      'duplicated_charge',
      'product_unsatisfactory',
      'order_change',
      'order_cancellation',
      'fraudulent_charge',
      'other',
    ],
    {
      example: 'other',
      description:
        'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
      default: undefined,
    },
  ),
  description: t.Union([
    t.String({ example: 'Free text', description: 'The description of the credit note.' }),
    t.Null(),
  ]),
  currency: CurrencySchema,
  total_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 120,
    description: 'The total amount of the credit note, expressed in cents.',
  }),
  precise_total_amount_cents: t.String({
    example: '120.0001',
    description: 'The total amount of the credit note, expressed in cents, with precision.',
  }),
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 20,
    description: 'The tax amount of the credit note, expressed in cents.',
  }),
  precise_taxes_amount_cents: t.String({
    example: '20.0001',
    description: 'The tax amount of the credit note, expressed in cents, with precision.',
  }),
  taxes_rate: t.Number({
    example: 20,
    description: 'The tax rate associated with this specific credit note.',
  }),
  sub_total_excluding_taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
  }),
  balance_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The remaining credit note amount, expressed in cents.',
  }),
  credit_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The credited amount of the credit note, expressed in cents.',
  }),
  refund_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description: 'The refunded amount of the credit note, expressed in cents.',
  }),
  offset_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
  }),
  coupons_adjustment_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 20,
    description: 'The pro-rated amount of the coupons applied to the source invoice.',
  }),
  created_at: t.Date({
    example: '2022-09-14T16:35:31Z',
    description:
      'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
  }),
  updated_at: t.Date({
    example: '2022-09-14T16:35:31Z',
    description:
      'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
  }),
  file_url: t.Union([
    t.String({
      example: 'https://getlago.com/credit_note/file',
      description: 'The PDF file of the credit note. It is `null` while no PDF has been generated.',
    }),
    t.Null(),
  ]),
  xml_url: t.Union([
    t.String({
      example: 'https://getlago.com/credit_note/xml',
      description:
        'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
    }),
    t.Null(),
  ]),
  items: t.Optional(
    t.Array(CreditNoteItemObjectSchema, { description: "Array of credit note's items." }),
  ),
  applied_taxes: t.Optional(t.Array(CreditNoteAppliedTaxObjectSchema)),
  self_billed: t.Boolean({
    example: false,
    description:
      'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
  }),
  customer: t.Optional(CustomerObjectSchema),
  metadata: t.Optional(MetadataObjectSchema),
  error_details: t.Optional(
    t.Array(CreditNoteErrorDetailsObjectSchema, {
      description:
        'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
    }),
  ),
})

export const CreditNotesPaginatedSchema = t.Object({
  credit_notes: t.Array(CreditNoteObjectSchema),
  meta: PaginationMetaSchema,
})

export const MetadataInputSchema = t.Record(t.String(), t.Union([t.String(), t.Null()]), {
  example: { external_id: 'ext-123', synced_at: '2024-01-15' },
  description:
    'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
})

export const CreditNoteCreateInputSchema = t.Object({
  credit_note: t.Object({
    invoice_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'The invoice unique identifier, created by Lago.',
    }),
    reason: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('duplicated_charge'),
            t.Literal('product_unsatisfactory'),
            t.Literal('order_change'),
            t.Literal('order_cancellation'),
            t.Literal('fraudulent_charge'),
            t.Literal('other'),
            t.Null(),
          ],
          {
            example: 'duplicated_charge',
            description:
              'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
          },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({ example: 'description', description: 'The description of the credit note.' }),
    ),
    credit_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description:
            "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        }),
        t.Null(),
      ]),
    ),
    refund_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 500,
          description:
            "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        }),
        t.Null(),
      ]),
    ),
    offset_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 200,
          description:
            "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        }),
        t.Null(),
      ]),
    ),
    items: t.Array(
      t.Object({
        fee_id: t.String({
          format: 'uuid',
          example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
          description: 'The fee unique identifier, created by Lago.',
        }),
        amount_cents: t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description:
            'This is the amount of the credit note item excluding taxes, expressed in cents.',
        }),
      }),
      {
        example: [
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 100 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 500 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a92', amount_cents: 200 },
        ],
        description: "The list of credit note's items.",
      },
    ),
    metadata: t.Optional(MetadataInputSchema),
  }),
})

export const CreditNoteExtendedObjectSchema = t.Intersect([
  CreditNoteObjectSchema,
  t.Object({ customer: t.Optional(CustomerObjectSchema) }),
])

export const CreditNoteExtendedSchema = t.Object({ credit_note: CreditNoteExtendedObjectSchema })

export const CreditNoteUpdateInputSchema = t.Object({
  credit_note: t.Object({
    refund_status: t.Optional(
      t.UnionEnum(['pending', 'succeeded', 'failed'], {
        example: 'succeeded',
        description:
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        default: undefined,
      }),
    ),
    metadata: t.Optional(MetadataInputSchema),
  }),
})

export const CreditNoteSchema = t.Object({ credit_note: CreditNoteObjectSchema })

export const CreditNoteEstimateInputSchema = t.Object({
  credit_note: t.Object({
    invoice_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'The invoice unique identifier, created by Lago.',
    }),
    items: t.Array(
      t.Object({
        fee_id: t.String({
          format: 'uuid',
          example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
          description: 'The fee unique identifier, created by Lago.',
        }),
        amount_cents: t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The amount of the credit note item, expressed in cents.',
        }),
      }),
      {
        example: [
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 10 },
          { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 5 },
        ],
        description: "The list of credit note's items.",
      },
    ),
  }),
})

export const CreditNoteEstimatedSchema = t.Object({
  estimated_credit_note: t.Object({
    lago_invoice_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier assigned to the invoice that the credit note belongs to',
    }),
    invoice_number: t.String({
      example: 'LAG-1234',
      description: 'The invoice unique number, related to the credit note.',
    }),
    currency: CurrencySchema,
    taxes_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'The tax amount of the credit note, expressed in cents.',
    }),
    precise_taxes_amount_cents: t.String({
      example: '20.1',
      description:
        'The precise tax amount of the credit note, expressed in cents with decimal precision.',
    }),
    taxes_rate: t.Number({
      example: 20,
      description: 'The tax rate associated with this specific credit note.',
    }),
    sub_total_excluding_taxes_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
    }),
    max_creditable_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
    }),
    max_refundable_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
    }),
    max_offsettable_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
    }),
    coupons_adjustment_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'The pro-rated amount of the coupons applied to the source invoice.',
    }),
    precise_coupons_adjustment_amount_cents: t.String({
      example: '20.1',
      description:
        'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
    }),
    items: t.Array(
      t.Object({
        amount_cents: t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: "The credit note's item amount, expressed in cents.",
        }),
        lago_fee_id: t.Union([
          t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description:
              "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
          }),
          t.Null(),
        ]),
      }),
      { description: "Array of credit note's items." },
    ),
    applied_taxes: t.Array(
      t.Object({
        lago_tax_id: t.Optional(
          t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description: 'Unique identifier of the tax, created by Lago.',
          }),
        ),
        tax_name: t.Optional(t.String({ example: 'TVA', description: 'Name of the tax.' })),
        tax_code: t.Optional(
          t.String({
            example: 'french_standard_vat',
            description: 'Unique code used to identify the tax associated with the API request.',
          }),
        ),
        tax_rate: t.Optional(
          t.Number({ example: 20, description: 'The percentage rate of the tax' }),
        ),
        tax_description: t.Optional(
          t.String({
            example: 'French standard VAT',
            description: 'Internal description of the tax',
          }),
        ),
        base_amount_cents: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100 })),
        amount_cents: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 2000, description: 'Amount of the tax' }),
        ),
        amount_currency: t.Optional(CurrencySchema),
      }),
    ),
  }),
})

export const CreditNoteMetadataRequestSchema = t.Object({
  metadata: t.Optional(MetadataInputSchema),
})

export const CreditNoteMetadataResponseSchema = t.Object({ metadata: MetadataObjectSchema })

export const ErrorDetailObjectSchema = t.Object({
  lago_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
    }),
    t.Null(),
  ]),
  error_code: t.String({
    example: 'tax_error',
    description:
      'Code that specifies part of the application / connection, where the error originally happened',
  }),
  details: t.Record(t.String(), t.String(), {
    example: { tax_error: 'taxDateTooFarInFuture' },
    description:
      'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
  }),
})

export const CustomerObjectExtendedSchema = t.Intersect([
  CustomerObjectSchema,
  t.Object({
    metadata: t.Optional(t.Array(CustomerMetadataSchema)),
    taxes: t.Optional(t.Array(TaxObjectSchema, { description: 'List of customer taxes' })),
    applicable_invoice_custom_sections: t.Optional(
      t.Array(InvoiceCustomSectionObjectSchema, {
        description: "The customer's invoice custom sections used for generating invoices.",
      }),
    ),
    error_details: t.Optional(
      t.Array(ErrorDetailObjectSchema, {
        description:
          'List of errors with details that might have been raised while processing background actions for the customer',
      }),
    ),
  }),
])

export const CustomersPaginatedSchema = t.Object({
  customers: t.Array(CustomerObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export const CustomerBillingConfigurationInputSchema = t.Intersect([
  CustomerBillingConfigurationSchema,
  t.Object(
    {
      provider_customer_id: t.Optional(
        t.String({
          example: 'cus_12345',
          description:
            "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
        }),
      ),
      sync: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
        }),
      ),
      sync_with_provider: t.Optional(
        t.Boolean({
          example: true,
          description:
            "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        }),
      ),
    },
    {
      description:
        'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
    },
  ),
])

export const CustomerCreateInputSchema = t.Object({
  customer: t.Object({
    external_id: t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'The customer external unique identifier (provided by your own application)',
    }),
    billing_entity_code: t.Optional(
      t.Union([
        t.String({
          example: 'acme_corp',
          description:
            'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
        }),
        t.Null(),
      ]),
    ),
    address_line1: t.Optional(
      t.Union([
        t.String({
          maxLength: 500,
          example: '5230 Penfield Ave',
          description: 'The first line of the billing address (500 characters max).',
        }),
        t.Null(),
      ]),
    ),
    address_line2: t.Optional(
      t.Union([
        t.String({
          maxLength: 500,
          example: '',
          description: 'The second line of the billing address (500 characters max).',
        }),
        t.Null(),
      ]),
    ),
    city: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'Woodland Hills',
          description: "The city of the customer's billing address (255 characters max).",
        }),
        t.Null(),
      ]),
    ),
    country: t.Optional(CountryOrNullSchema),
    currency: t.Optional(CurrencyOrNullSchema),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'dinesh@piedpiper.example',
          description: 'The email of the customer',
        }),
        t.Null(),
      ]),
    ),
    legal_name: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'Coleman-Blair',
          description: 'The legal company name of the customer (255 characters max).',
        }),
        t.Null(),
      ]),
    ),
    legal_number: t.Optional(
      t.Union([
        t.String({
          example: '49-008-2965',
          description: 'The legal company number of the customer',
        }),
        t.Null(),
      ]),
    ),
    logo_url: t.Optional(
      t.Union([
        t.String({
          example: 'http://hooli.com/logo.png',
          description: 'The logo URL of the customer',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'Gavin Belson',
          description: 'The full name of the customer (255 characters max).',
        }),
        t.Null(),
      ]),
    ),
    firstname: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'Gavin',
          description: 'First name of the customer (255 characters max).',
        }),
        t.Null(),
      ]),
    ),
    lastname: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'Belson',
          description: 'Last name of the customer (255 characters max).',
        }),
        t.Null(),
      ]),
    ),
    account_type: t.Optional(
      t.UnionEnum(['customer', 'partner'], {
        example: 'customer',
        description:
          'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
        default: undefined,
      }),
    ),
    customer_type: t.Optional(
      t.Union([
        t.Union([t.Literal('company'), t.Literal('individual'), t.Null()], {
          example: 'company',
          description:
            'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
        }),
        t.Null(),
      ]),
    ),
    phone: t.Optional(
      t.Union([
        t.String({
          example: '1-171-883-3711 x245',
          description: 'The phone number of the customer',
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'CA',
          description: "The state of the customer's billing address (255 characters max).",
        }),
        t.Null(),
      ]),
    ),
    tax_codes: t.Optional(TaxCodesSchema),
    tax_identification_number: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: 'EU123456789',
          description: 'The tax identification number of the customer (255 characters max).',
        }),
        t.Null(),
      ]),
    ),
    timezone: t.Optional(TimezoneOrNullSchema),
    url: t.Optional(
      t.Union([
        t.String({
          example: 'http://hooli.com',
          description: 'The custom website URL of the customer',
        }),
        t.Null(),
      ]),
    ),
    zipcode: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          example: '91364',
          description: "The zipcode of the customer's billing address (255 characters max).",
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
      }),
    ),
    net_payment_term: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 365,
          example: 30,
          description:
            "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    external_salesforce_id: t.Optional(
      t.Union([
        t.String({
          example: '0015p00001JQx1QAAT',
          description: 'The customer ID within the Salesforce system',
        }),
        t.Null(),
      ]),
    ),
    finalize_zero_amount_invoice: t.Optional(
      t.UnionEnum(['inherit', 'skip', 'finalize'], {
        example: 'inherit',
        description:
          'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
        default: undefined,
      }),
    ),
    billing_configuration: t.Optional(CustomerBillingConfigurationInputSchema),
    shipping_address: t.Optional(
      t.Intersect(
        [
          AddressSchema,
          t.Object({
            address_line1: t.Optional(t.Unknown()),
            address_line2: t.Optional(t.Unknown()),
            city: t.Optional(t.Unknown()),
            state: t.Optional(t.Unknown()),
            zipcode: t.Optional(t.Unknown()),
          }),
        ],
        {
          description:
            'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
        },
      ),
    ),
    integration_customers: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description:
                'A unique identifier for the integration customer object in the Lago application.',
            }),
          ),
          integration_type: t.Optional(
            t.UnionEnum(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce'], {
              example: 'netsuite',
              description:
                'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
              default: undefined,
            }),
          ),
          integration_code: t.Optional(
            t.String({
              example: 'netsuite-eu-1',
              description: 'Unique code used to identify an integration connection.',
            }),
          ),
          code: t.Optional(
            t.String({
              example: 'netsuite-eu-1',
              description:
                'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
            }),
          ),
          external_customer_id: t.Optional(
            t.String({
              example: 'cus_12345',
              description:
                "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
            }),
          ),
          sync_with_provider: t.Optional(
            t.Boolean({
              example: true,
              description:
                "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
            }),
          ),
          subsidiary_id: t.Optional(
            t.String({
              example: '2',
              description:
                'This optional field is needed only when working with `netsuite` connection.',
            }),
          ),
          targeted_object: t.Optional(
            t.Union([
              t.String({
                example: 'contacts',
                description:
                  'This optional field is needed only when working with `hubspot` connection.',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          description:
            'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
        },
      ),
    ),
    metadata: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description:
                'Identifier for the metadata object, only required when updating a key-value pair',
            }),
          ),
          key: t.String({
            maxLength: 20,
            example: 'Purchase Order',
            description:
              'The metadata object key (20 characters max). It must be unique for the customer.',
          }),
          value: t.String({
            maxLength: 100,
            example: '123456789',
            description: 'The metadata object value (100 characters max).',
          }),
          display_in_invoice: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
            }),
          ),
        }),
        {
          maxItems: 5,
          description:
            'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format. A customer can hold up to 5 key-value pairs.',
        },
      ),
    ),
    skip_invoice_custom_sections: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
      }),
    ),
    invoice_custom_section_codes: t.Optional(
      t.Array(t.String(), {
        example: ['eu_bank_details'],
        description: 'List of unique codes identifying the invoice custom sections.',
      }),
    ),
  }),
})

export const CustomerSchema = t.Object({ customer: CustomerObjectExtendedSchema })

export const InvoiceBaseObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  }),
  billing_entity_code: t.String({
    example: 'acme_corp',
    description: 'The unique code of the billing entity the invoice was issued from.',
  }),
  sequential_id: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
    }),
    t.Null(),
  ]),
  number: t.String({
    example: 'LAG-1234-001-002',
    description:
      'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
  }),
  purchase_order_number: t.Union([
    t.String({
      example: 'PO-123',
      description:
        'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
    }),
    t.Null(),
  ]),
  issuing_date: t.Date({
    example: '2022-04-30',
    description:
      'The date when the invoice was issued. It is provided in the ISO 8601 date format.',
  }),
  payment_dispute_lost_at: t.Union([
    t.Date({
      example: '2022-09-14T16:35:31Z',
      description:
        'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
    }),
    t.Null(),
  ]),
  payment_due_date: t.Union([
    t.Date({
      example: '2022-04-30',
      description: 'The payment due date for the invoice, specified in the ISO 8601 date format.',
    }),
    t.Null(),
  ]),
  payment_overdue: t.Boolean({
    example: true,
    description: 'Specifies if the payment is considered as overdue.',
  }),
  payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
    description:
      'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
  }),
  net_payment_term: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description:
        '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
      deprecated: true,
    }),
    t.Null(),
  ]),
  invoice_type: t.UnionEnum(
    ['subscription', 'add_on', 'credit', 'one_off', 'advance_charges', 'progressive_billing'],
    {
      example: 'subscription',
      description:
        'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
      default: undefined,
    },
  ),
  status: t.UnionEnum(['draft', 'finalized', 'voided', 'failed', 'pending', 'deleted'], {
    example: 'finalized',
    description:
      "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
    default: undefined,
  }),
  payment_status: t.UnionEnum(['pending', 'succeeded', 'failed'], {
    example: 'succeeded',
    description:
      'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
    default: undefined,
  }),
  currency: CurrencySchema,
  fees_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
  }),
  coupons_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
  }),
  credit_notes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
  }),
  sub_total_excluding_taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
  }),
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 20,
    description: 'The sum of tax amount associated with the invoice, expressed in cents.',
  }),
  sub_total_including_taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 120,
    description:
      'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
  }),
  prepaid_credit_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
  }),
  prepaid_granted_credit_amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    }),
    t.Null(),
  ]),
  prepaid_purchased_credit_amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
    }),
    t.Null(),
  ]),
  progressive_billing_credit_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
  }),
  progressive_billing_trigger: t.Union([
    t.Union([t.Literal('usage_threshold'), t.Literal('wallet_expiration'), t.Null()], {
      example: 'usage_threshold',
      description:
        'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
    }),
    t.Null(),
  ]),
  total_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
  }),
  total_paid_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 40,
    description: 'The amount already paid on the invoice, expressed in cents.',
  }),
  total_offsetted_credit_note_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description: 'The amount of the invoice settled by finalized credit notes, expressed in cents.',
  }),
  total_due_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 50,
    description:
      'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
  }),
  version_number: t.Integer({
    maximum: 9007199254740991,
    example: 3,
    description:
      'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
  }),
  self_billed: t.Boolean({
    example: false,
    description:
      'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
  }),
  file_url: t.Union([
    t.String({
      format: 'uri',
      example: 'https://getlago.com/invoice/file',
      description:
        'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
    }),
    t.Null(),
  ]),
  xml_url: t.Union([
    t.String({
      format: 'uri',
      example: 'https://getlago.com/invoice/xml',
      description:
        'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
    }),
    t.Null(),
  ]),
  web_url: t.Union([
    t.String({
      format: 'uri',
      example:
        'https://app.getlago.com/acme/customer/1a901a90-1a90-1a90-1a90-1a901a901a90/invoice/2b012b01-2b01-2b01-2b01-2b012b012b01/overview',
      description:
        'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
  }),
  updated_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
  }),
  voided_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
    }),
    t.Null(),
  ]),
})

export const InvoiceMetadataObjectSchema = t.Object({
  lago_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier assigned to the invoice metadata within the Lago application.',
    }),
  ),
  key: t.Optional(
    t.String({
      example: 'digital_ref_id',
      description: "Represents the key of the metadata's key-value pair.",
    }),
  ),
  value: t.Optional(
    t.String({
      maxLength: 140,
      example: 'INV-0123456-98765',
      description: "Represents the value of the metadata's key-value pair (140 characters max).",
    }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    }),
  ),
})

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the applied invoice custom section in the Lago application.',
  }),
  lago_invoice_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the invoice this custom section is applied to.',
  }),
  code: t.String({
    example: 'eu_bank_details',
    description: 'Unique code identifying the invoice custom section.',
  }),
  details: t.String({
    example: 'Bank Name: Lago Bank, IBAN: FR7630004000031234567890143',
    description: 'The value shown on the invoice PDF.',
  }),
  display_name: t.String({
    example: 'Bank Details:',
    description: 'The name of the invoice custom section displayed on the invoice.',
  }),
  created_at: t.Date({
    example: '2023-07-06T14:35:58Z',
    description:
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
})

export const UsageThresholdObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the usage threshold created by Lago.',
  }),
  threshold_display_name: t.Union([
    t.String({ example: 'Threshold 1', description: 'The display name of the usage threshold.' }),
    t.Null(),
  ]),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10000,
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
  }),
  recurring: t.Boolean({
    example: true,
    description:
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
  }),
  created_at: t.Date({
    example: '2023-06-27T19:43:42Z',
    description:
      'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
  updated_at: t.Date({
    example: '2023-06-27T19:43:42Z',
    description:
      'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
})

export const AppliedUsageThresholdObjectSchema = t.Object({
  lifetime_usage_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 2000,
    description:
      'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
  }),
  created_at: t.Date({
    example: '2025-03-31T12:31:44Z',
    description:
      'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
  usage_threshold: UsageThresholdObjectSchema,
})

export const InvoiceObjectSchema = t.Intersect([
  InvoiceBaseObjectSchema,
  t.Object({
    customer: t.Optional(CustomerObjectSchema),
    metadata: t.Optional(t.Array(InvoiceMetadataObjectSchema)),
    applied_taxes: t.Optional(t.Array(InvoiceAppliedTaxObjectSchema)),
    applied_invoice_custom_sections: t.Optional(
      t.Array(InvoiceAppliedInvoiceCustomSectionObjectSchema, {
        description: 'The invoice custom sections applied to this invoice for PDF generation.',
      }),
    ),
    applied_usage_thresholds: t.Optional(t.Array(AppliedUsageThresholdObjectSchema)),
  }),
])

export const InvoicesPaginatedSchema = t.Object({
  invoices: t.Array(InvoiceObjectSchema),
  meta: PaginationMetaSchema,
})

export const PaymentMethodObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '4cf085a7-c196-4f07-a543-97c50ec6e8b2',
    description: 'The unique identifier of the payment method, created by Lago.',
  }),
  is_default: t.Boolean({
    example: true,
    description: 'Indicates whether this payment method is the default one for the customer.',
  }),
  payment_provider_code: t.Union([
    t.String({
      example: 'stripe_prod',
      description: 'Code of the payment provider associated with this payment method.',
    }),
    t.Null(),
  ]),
  payment_provider_name: t.Union([
    t.String({ example: 'Stripe', description: 'Human-readable name of the payment provider.' }),
    t.Null(),
  ]),
  payment_provider_type: t.Union([
    t.Union(
      [
        t.Null(),
        t.Literal('adyen'),
        t.Literal('cashfree'),
        t.Literal('gocardless'),
        t.Literal('stripe'),
        t.Literal('flutterwave'),
        t.Literal('moneyhash'),
      ],
      {
        example: 'stripe',
        description:
          'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
      },
    ),
    t.Null(),
  ]),
  provider_method_id: t.String({
    example: 'pm_1N8ZQX2eZvKYlo2CkL9Y8XYZ',
    description: 'Unique identifier of the payment method within the payment provider.',
  }),
  created_at: t.Date({
    example: '2025-01-21T00:10:29Z',
    description: "Timestamp when the payment method was created in Lago's database.",
  }),
})

export const PaymentObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '4cf085a7-c196-4f07-a543-97c50ec6e8b2',
    description: 'The unique identifier of the payment, created by Lago.',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the customer, created by Lago.',
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  invoice_ids: t.Array(
    t.String({ format: 'uuid', example: '486b147a-02a1-4ccf-8603-f3541fc25e7a' }),
    { description: 'List of invoice IDs associated with the payment.' },
  ),
  invoice_numbers: t.Array(t.String({ example: 'HOO-202D-005-001' }), {
    description: 'List of invoice numbers associated with the payment.',
  }),
  lago_payable_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'The unique identifier of the paid resource, created by Lago.',
  }),
  payable_type: t.UnionEnum(['Invoice', 'PaymentRequest'], {
    example: 'Invoice',
    description: 'The type of the paid resource, associated with the `lago_payable_id`.',
    default: undefined,
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 1099,
    description: 'The amount of the payment in cents.',
  }),
  amount_currency: CurrencySchema,
  status: t.String({
    example: 'Completed',
    description:
      'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
  }),
  payment_status: t.Union([
    t.Union(
      [
        t.Null(),
        t.Literal('succeeded'),
        t.Literal('failed'),
        t.Literal('pending'),
        t.Literal('processing'),
      ],
      {
        example: 'succeeded',
        description:
          'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
      },
    ),
    t.Null(),
  ]),
  type: t.UnionEnum(['manual', 'provider'], {
    example: 'manual',
    description: 'The type of payment.',
    default: undefined,
  }),
  reference: t.Union([
    t.String({
      example: 'ref1',
      description:
        'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
    }),
    t.Null(),
  ]),
  payment_provider_code: t.Union([
    t.String({
      example: 'stripe_prod',
      description:
        'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
    }),
    t.Null(),
  ]),
  payment_provider_type: t.Union([
    t.Union(
      [
        t.Null(),
        t.Literal('adyen'),
        t.Literal('cashfree'),
        t.Literal('gocardless'),
        t.Literal('stripe'),
        t.Literal('flutterwave'),
        t.Literal('moneyhash'),
      ],
      {
        example: 'stripe',
        description:
          'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
      },
    ),
    t.Null(),
  ]),
  external_payment_id: t.Union([
    t.String({
      example: 'pi_5eb0285741bc6ba',
      description: '**Deprecated.** Use `provider_payment_id` instead. It holds the same value.',
      deprecated: true,
    }),
    t.Null(),
  ]),
  provider_payment_id: t.Union([
    t.String({
      example: 'pi_5eb0285741bc6ba',
      description: 'Unique identifier of the payment within the payment provider (if applicable).',
    }),
    t.Null(),
  ]),
  provider_customer_id: t.Union([
    t.String({
      example: 'cus_5eb0285bcf941bc6ba',
      description:
        'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
    }),
    t.Null(),
  ]),
  next_action: t.Object(
    {},
    {
      example: {
        type: 'redirect_to_url',
        redirect_to_url: {
          url: 'https://hooks.stripe.com/3d_secure_2/hosted?merchant=acct_AAA&payment_intent=pi_BBB&payment_intent_client_secret=pi_BBB&publishable_key=pk_test_CCC',
          return_url: 'https://app.example.com',
        },
      },
      description:
        'The next action to be taken by the customer to complete the payment. Should usually be empty, except when receiving the `payment.requires_action` webhook.',
    },
  ),
  created_at: t.Date({
    example: '2025-01-21T00:10:29Z',
    description:
      "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
  }),
  payment_method: t.Optional(PaymentMethodObjectSchema),
})

export const PaymentsPaginatedSchema = t.Object({
  payments: t.Array(PaymentObjectSchema),
  meta: PaginationMetaSchema,
})

export const PaymentRequestObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the payment request, created by Lago.',
  }),
  email: t.Union([
    t.String({
      format: 'email',
      example: 'dinesh@piedpiper.example',
      description:
        "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
    }),
    t.Null(),
  ]),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
  }),
  amount_currency: CurrencySchema,
  payment_status: t.UnionEnum(['pending', 'succeeded', 'failed'], {
    example: 'succeeded',
    description:
      'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
    default: undefined,
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
  }),
  customer: CustomerBaseObjectSchema,
  invoices: t.Array(InvoiceBaseObjectSchema, {
    description: 'The overdue invoices the payment request collects the payment for.',
  }),
})

export const PaymentRequestsPaginatedSchema = t.Object({
  payment_requests: t.Array(PaymentRequestObjectSchema),
  meta: PaginationMetaSchema,
})

export const AppliedInvoiceCustomSectionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the applied invoice custom section in the Lago application.',
  }),
  created_at: t.Date({
    example: '2023-07-06T14:35:58Z',
    description:
      'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  invoice_custom_section_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
      deprecated: true,
    }),
  ),
  invoice_custom_section: InvoiceCustomSectionObjectSchema,
})

export const PaymentMethodReferenceSchema = t.Object(
  {
    payment_method_type: t.Optional(
      t.UnionEnum(['provider', 'manual'], {
        example: 'provider',
        description: 'The type of payment method to use.',
        default: undefined,
      }),
    ),
    payment_method_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'The unique identifier of the payment method (required when using a specific provider payment method).',
      }),
    ),
  },
  { description: 'Reference to a specific payment method for processing the payment.' },
)

export const SubscriptionActivationRuleObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
  }),
  type: t.Literal('payment', {
    example: 'payment',
    description:
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
  }),
  timeout_hours: t.Integer({
    maximum: 9007199254740991,
    example: 48,
    description:
      'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
  }),
  status: t.UnionEnum(
    ['inactive', 'pending', 'satisfied', 'declined', 'failed', 'expired', 'not_applicable'],
    {
      example: 'pending',
      description:
        'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
      default: undefined,
    },
  ),
  expires_at: t.Union([
    t.Date({
      example: '2022-08-10T00:00:00Z',
      description:
        'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-08-08T00:00:00Z',
    description:
      'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  updated_at: t.Date({
    example: '2022-08-08T00:00:00Z',
    description:
      'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
})

export const SubscriptionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
  }),
  external_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The subscription external unique identifier (provided by your own application).',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  billing_entity_code: t.Optional(
    t.String({
      example: 'default',
      description: 'The code of the billing entity associated with the subscription.',
    }),
  ),
  billing_time: t.UnionEnum(['calendar', 'anniversary'], {
    example: 'anniversary',
    description:
      'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
    default: undefined,
  }),
  name: t.Union([
    t.String({
      example: 'Repository A',
      description:
        "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
    }),
    t.Null(),
  ]),
  plan_code: t.String({
    example: 'premium',
    description:
      'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
  }),
  plan_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10000,
    description:
      'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
  }),
  plan_amount_currency: CurrencySchema,
  status: t.UnionEnum(['active', 'canceled', 'incomplete', 'pending', 'terminated'], {
    example: 'active',
    description:
      'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
    default: undefined,
  }),
  created_at: t.Date({
    example: '2022-08-08T00:00:00Z',
    description:
      'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
  }),
  canceled_at: t.Union([
    t.Date({
      example: '2022-09-14T16:35:31Z',
      description:
        'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  started_at: t.Union([
    t.Date({
      example: '2022-08-08T00:00:00Z',
      description:
        'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  ending_at: t.Union([
    t.Date({
      example: '2022-10-08T00:00:00Z',
      description:
        'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  subscription_at: t.Date({
    example: '2022-08-08T00:00:00Z',
    description:
      'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  terminated_at: t.Union([
    t.Date({
      example: '2022-09-14T16:35:31Z',
      description:
        'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
    }),
    t.Null(),
  ]),
  previous_plan_code: t.Union([
    t.String({
      example: null,
      description: 'The code identifying the previous plan associated with this subscription.',
    }),
    t.Null(),
  ]),
  next_plan_code: t.Union([
    t.String({
      example: null,
      description: 'The code identifying the next plan in the case of a downgrade.',
    }),
    t.Null(),
  ]),
  downgrade_plan_date: t.Union([
    t.Date({
      example: '2022-04-30',
      description:
        'The date when the plan will be downgraded, represented in ISO 8601 date format.',
    }),
    t.Null(),
  ]),
  trial_ended_at: t.Union([
    t.Date({
      example: '2022-08-08T00:00:00Z',
      description: 'The date when the free trial is ended, represented in ISO 8601 date format.',
    }),
    t.Null(),
  ]),
  current_billing_period_started_at: t.Union([
    t.Date({
      example: '2022-08-08T00:00:00Z',
      description:
        'The date and time when the current billing period started, represented in ISO 8601 date format.',
    }),
    t.Null(),
  ]),
  current_billing_period_ending_at: t.Union([
    t.Date({
      example: '2022-09-08T00:00:00Z',
      description:
        'The date and time when the current billing period ends, represented in ISO 8601 date format.',
    }),
    t.Null(),
  ]),
  on_termination_credit_note: t.Union([
    t.UnionEnum(['credit', 'refund', 'offset', 'skip'], {
      example: 'credit',
      description:
        'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
      default: undefined,
    }),
    t.Null(),
  ]),
  on_termination_invoice: t.UnionEnum(['generate', 'skip'], {
    example: 'generate',
    description:
      'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
    default: 'generate',
  }),
  applied_invoice_custom_sections: t.Optional(
    t.Array(AppliedInvoiceCustomSectionObjectSchema, {
      description:
        'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema,
  consolidate_invoice: t.Boolean({
    example: true,
    description:
      "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
    default: true,
  }),
  progressive_billing_disabled: t.Boolean({
    example: false,
    description:
      'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
    default: false,
  }),
  cancellation_reason: t.Union([
    t.UnionEnum(['payment_failed', 'timeout', 'manual'], {
      example: 'payment_failed',
      description:
        'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
      default: undefined,
    }),
    t.Null(),
  ]),
  activated_at: t.Union([
    t.Date({
      example: '2022-08-08T00:00:00Z',
      description:
        'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
    }),
    t.Null(),
  ]),
  activation_rules: t.Array(SubscriptionActivationRuleObjectSchema, {
    description:
      'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
  }),
  purchase_order_number: t.Union([
    t.String({
      example: 'PO-123',
      description:
        'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
    }),
    t.Null(),
  ]),
  payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
    description:
      'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
  }),
})

export const SubscriptionsPaginatedSchema = t.Object({
  subscriptions: t.Array(SubscriptionObjectSchema),
  meta: PaginationMetaSchema,
})

export const WalletFeeTypeEnumSchema = t.UnionEnum(
  ['charge', 'subscription', 'commitment', 'fixed_charge', 'credit'],
  {
    description:
      'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
    default: undefined,
  },
)

export const WalletRecurringTransactionRuleSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
    }),
    trigger: t.UnionEnum(['interval', 'threshold'], {
      example: 'interval',
      description: 'The trigger. Possible values are `interval` or `threshold`.',
      default: undefined,
    }),
    method: t.UnionEnum(['fixed', 'target'], {
      example: 'target',
      description: 'The method used for recurring top-up. Possible values are `fixed` or `target`.',
      default: undefined,
    }),
    interval: t.Union([
      t.Union(
        [
          t.Literal('weekly'),
          t.Literal('monthly'),
          t.Literal('quarterly'),
          t.Literal('semiannual'),
          t.Literal('yearly'),
          t.Null(),
        ],
        {
          example: 'monthly',
          description:
            'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
        },
      ),
      t.Null(),
    ]),
    status: t.UnionEnum(['active', 'terminated'], {
      example: 'active',
      description:
        'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
      default: undefined,
    }),
    threshold_credits: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '20.0',
      description:
        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
    }),
    paid_credits: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '20.0',
      description: 'The number of paid credits. Required only if there is no granted credits.',
    }),
    granted_credits: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '10.0',
      description: 'The number of free granted credits. Required only if there is no paid credits.',
    }),
    grants_target_top_up: t.Union([
      t.Boolean({
        example: false,
        description:
          'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
      }),
      t.Null(),
    ]),
    started_at: t.Union([
      t.Date({
        example: '2022-08-08T00:00:00Z',
        description:
          'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      }),
      t.Null(),
    ]),
    target_ongoing_balance: t.Union([
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: '200.0',
        description:
          'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
      }),
      t.Null(),
    ]),
    created_at: t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
    expiration_at: t.Union([
      t.Date({
        example: '2023-09-30T23:59:59Z',
        description:
          'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      }),
      t.Null(),
    ]),
    invoice_requires_successful_payment: t.Boolean({
      example: false,
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
    }),
    transaction_metadata: t.Array(
      t.Object({
        key: t.Optional(t.String({ description: 'The unique identifier for the attribute.' })),
        value: t.Optional(t.String({ description: 'The value associated with the key.' })),
      }),
      {
        example: [
          { key: 'example_key', value: 'example_value' },
          { key: 'another_key', value: 'another_value' },
        ],
        description:
          'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
      },
    ),
    transaction_name: t.Union([
      t.String({
        example: "Tokens for models 'high-fidelity-boost'",
        description:
          'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
      }),
      t.Null(),
    ]),
    ignore_paid_top_up_limits: t.Boolean({
      example: false,
      description:
        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
    }),
    applied_invoice_custom_sections: t.Array(AppliedInvoiceCustomSectionObjectSchema, {
      description:
        'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
    }),
    payment_method: PaymentMethodReferenceSchema,
    purchase_order_number: t.Union([
      t.String({
        example: 'PO-123',
        description:
          "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
      }),
      t.Null(),
    ]),
  },
  { description: 'Object that represents rule for wallet recurring transactions.' },
)

export const WalletObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: 'hooli_1234',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  billing_entity_code: t.String({
    example: 'default',
    description: 'The code of the billing entity associated with the wallet.',
  }),
  status: t.UnionEnum(['active', 'terminated'], {
    example: 'active',
    description: 'The status of the wallet. Possible values are `active` or `terminated`.',
    default: undefined,
  }),
  currency: CurrencySchema,
  name: t.Union([
    t.String({ example: 'Prepaid', description: 'The name of the wallet.' }),
    t.Null(),
  ]),
  code: t.Union([
    t.String({ example: 'prepaid', description: 'The code of the wallet.' }),
    t.Null(),
  ]),
  priority: t.Integer({
    minimum: 1,
    maximum: 50,
    example: 50,
    description:
      'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
  }),
  rate_amount: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '1.5',
    description:
      'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
  }),
  credits_balance: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '28.0',
    description:
      'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
  }),
  balance_cents: t.Integer({
    maximum: 9007199254740991,
    example: 1000,
    description:
      'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
  }),
  consumed_credits: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '2.0',
    description: 'The number of consumed credits.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  expiration_at: t.Union([
    t.Date({
      example: null,
      description:
        'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  last_balance_sync_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  last_consumed_credit_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  terminated_at: t.Union([
    t.Date({
      example: '2022-09-14T16:35:31Z',
      description:
        'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  invoice_requires_successful_payment: t.Boolean({
    example: false,
    description:
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  }),
  invoice_usage_on_expiration: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
    }),
  ),
  applies_to: t.Optional(
    t.Object(
      {
        fee_types: t.Optional(
          t.Array(WalletFeeTypeEnumSchema, {
            example: ['charge'],
            description:
              "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
          }),
        ),
        billable_metric_codes: t.Optional(
          t.Array(t.String(), {
            example: ['bm1'],
            description:
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
          }),
        ),
      },
      {
        description:
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      },
    ),
  ),
  recurring_transaction_rules: t.Optional(
    t.Array(WalletRecurringTransactionRuleSchema, {
      description:
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
    }),
  ),
  ongoing_balance_cents: t.Integer({
    maximum: 9007199254740991,
    example: 800,
    description:
      'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
  }),
  ongoing_usage_balance_cents: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description:
      'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
  }),
  credits_ongoing_balance: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '8.0',
    description:
      'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
  }),
  credits_ongoing_usage_balance: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '2.0',
    description:
      'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
  }),
  paid_top_up_min_amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'The minimum amount, in cents, of a single paid top-up transaction.',
    }),
    t.Null(),
  ]),
  paid_top_up_max_amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: 'The maximum amount, in cents, of a single paid top-up transaction.',
    }),
    t.Null(),
  ]),
  applied_invoice_custom_sections: t.Optional(
    t.Array(AppliedInvoiceCustomSectionObjectSchema, {
      description: 'The invoice custom sections applied to invoices generated by this wallet.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema,
  purchase_order_number: t.Union([
    t.String({
      example: 'PO-123',
      description:
        'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
    }),
    t.Null(),
  ]),
  payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
    description:
      'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
  }),
  metadata: t.Optional(MetadataObjectSchema),
})

export const WalletsPaginatedSchema = t.Object({
  wallets: t.Array(WalletObjectSchema),
  meta: PaginationMetaSchema,
})

export const InvoiceCustomSectionInputSchema = t.Object(
  {
    skip_invoice_custom_sections: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
      }),
    ),
    invoice_custom_section_codes: t.Optional(
      t.Array(t.String(), {
        example: ['eu_bank_details'],
        description:
          'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
      }),
    ),
  },
  {
    description:
      'Configuration for invoice custom sections to apply to invoices generated by this resource.',
  },
)

export const WalletBaseInputSchema = t.Object(
  {
    name: t.Optional(
      t.Union([t.String({ example: 'Prepaid', description: 'The name of the wallet.' }), t.Null()]),
    ),
    code: t.Optional(
      t.Union([t.String({ example: 'prepaid', description: 'The code of the wallet.' }), t.Null()]),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
      }),
    ),
    rate_amount: t.Optional(
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: '1.5',
        description:
          'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
      }),
    ),
    currency: t.Optional(CurrencySchema),
    paid_credits: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '20.0',
          description: 'The number of paid credits. Required only if there is no granted credits.',
        }),
        t.Null(),
      ]),
    ),
    granted_credits: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10.0',
          description:
            'The number of free granted credits. Required only if there is no paid credits.',
        }),
        t.Null(),
      ]),
    ),
    billing_entity_code: t.Optional(
      t.String({
        example: 'default',
        description:
          "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
      }),
    ),
    expiration_at: t.Optional(
      t.Union([
        t.Date({
          example: '2022-07-07T23:59:59Z',
          description:
            'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        }),
        t.Null(),
      ]),
    ),
    invoice_requires_successful_payment: t.Optional(
      t.Boolean({
        example: false,
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      }),
    ),
    invoice_usage_on_expiration: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
      }),
    ),
    transaction_metadata: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            key: t.Optional(t.String({ description: 'The unique identifier for the attribute.' })),
            value: t.Optional(t.String({ description: 'The corresponding value for the key.' })),
          }),
          {
            example: [
              { key: 'example_key', value: 'example_value' },
              { key: 'another_key', value: 'another_value' },
            ],
            description:
              'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
          },
        ),
        t.Null(),
      ]),
    ),
    transaction_name: t.Optional(
      t.Union([
        t.String({
          example: "Tokens for models 'high-fidelity-boost'",
          description:
            'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        }),
        t.Null(),
      ]),
    ),
    transaction_priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
      }),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description:
            'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
      }),
    ),
    applies_to: t.Optional(
      t.Union([
        t.Object(
          {
            fee_types: t.Optional(
              t.Union([
                t.Array(WalletFeeTypeEnumSchema, {
                  example: ['charge'],
                  description:
                    "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                }),
                t.Null(),
              ]),
            ),
            billable_metric_codes: t.Optional(
              t.Union([
                t.Array(t.String(), {
                  example: [],
                  description:
                    "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          },
        ),
        t.Null(),
      ]),
    ),
    paid_top_up_min_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        }),
        t.Null(),
      ]),
    ),
    paid_top_up_max_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        }),
        t.Null(),
      ]),
    ),
    ignore_paid_top_up_limits_on_creation: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description: 'If set to true, the wallet will ignore paid top-up limits on creation.',
        }),
        t.Null(),
      ]),
    ),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    recurring_transaction_rules: t.Optional(
      t.Union([
        t.Array(
          t.Object(
            {
              paid_credits: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    example: '20.0',
                    description: 'The number of paid credits used for recurring top-up.',
                  }),
                  t.Null(),
                ]),
              ),
              granted_credits: t.Optional(
                t.Union([
                  t.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    example: '10.0',
                    description: 'The number of free granted credits used for recurring top-up.',
                  }),
                  t.Null(),
                ]),
              ),
              grants_target_top_up: t.Optional(
                t.Union([
                  t.Boolean({
                    example: false,
                    description:
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                  }),
                  t.Null(),
                ]),
              ),
              method: t.Optional(
                t.UnionEnum(['fixed', 'target'], {
                  example: 'target',
                  description:
                    'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                  default: undefined,
                }),
              ),
              trigger: t.UnionEnum(['interval', 'threshold'], {
                example: 'interval',
                description: 'The trigger. Possible values are `interval` or `threshold`.',
                default: undefined,
              }),
              interval: t.Optional(
                t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
                  example: 'monthly',
                  description:
                    'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
                  default: undefined,
                }),
              ),
              started_at: t.Optional(
                t.Union([
                  t.Date({
                    example: '2022-08-08T00:00:00Z',
                    description:
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                  }),
                  t.Null(),
                ]),
              ),
              expiration_at: t.Optional(
                t.Union([
                  t.Date({
                    example: '2023-09-30T23:59:59Z',
                    description:
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                  }),
                  t.Null(),
                ]),
              ),
              threshold_credits: t.Optional(
                t.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  example: '20.0',
                  description:
                    'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                }),
              ),
              target_ongoing_balance: t.Optional(
                t.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  example: '200.0',
                  description:
                    'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                }),
              ),
              invoice_requires_successful_payment: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                }),
              ),
              transaction_metadata: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(
                      t.String({ description: 'The unique identifier for the attribute.' }),
                    ),
                    value: t.Optional(
                      t.String({ description: 'The value associated with the key.' }),
                    ),
                  }),
                  {
                    example: [
                      { key: 'example_key', value: 'example_value' },
                      { key: 'another_key', value: 'another_value' },
                    ],
                    description:
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                  },
                ),
              ),
              transaction_name: t.Optional(
                t.Union([
                  t.String({
                    example: "Tokens for models 'high-fidelity-boost'",
                    description:
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                  }),
                  t.Null(),
                ]),
              ),
              purchase_order_number: t.Optional(
                t.Union([
                  t.String({
                    example: 'PO-123',
                    description:
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                  }),
                  t.Null(),
                ]),
              ),
              ignore_paid_top_up_limits: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                }),
              ),
              invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
              payment_method: t.Optional(PaymentMethodReferenceSchema),
            },
            { description: 'Object that represents rule for wallet recurring transactions.' },
          ),
          {
            description:
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          },
        ),
        t.Null(),
      ]),
    ),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
    metadata: t.Optional(MetadataInputSchema),
  },
  {
    description:
      'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
  },
)

export const CustomerWalletCreateInputSchema = t.Object({ wallet: WalletBaseInputSchema })

export const WalletSchema = t.Object({ wallet: WalletObjectSchema })

export const WalletUpdateInputSchema = t.Object({
  wallet: t.Object({
    name: t.Optional(
      t.Union([
        t.String({ example: 'new_name', description: 'The name of the wallet.' }),
        t.Null(),
      ]),
    ),
    code: t.Optional(
      t.Union([t.String({ example: 'prepaid', description: 'The code of the wallet.' }), t.Null()]),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
      }),
    ),
    expiration_at: t.Optional(
      t.Union([
        t.Date({
          example: '2022-07-07T23:59:59Z',
          description:
            'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
        }),
        t.Null(),
      ]),
    ),
    invoice_requires_successful_payment: t.Optional(
      t.Boolean({
        example: false,
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      }),
    ),
    invoice_usage_on_expiration: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
      }),
    ),
    paid_top_up_min_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        }),
        t.Null(),
      ]),
    ),
    paid_top_up_max_amount_cents: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        }),
        t.Null(),
      ]),
    ),
    billing_entity_code: t.Optional(
      t.String({
        example: 'default',
        description: 'The code of the billing entity associated with the wallet.',
      }),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description:
            'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
      }),
    ),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    recurring_transaction_rules: t.Optional(
      t.Array(
        t.Object(
          {
            lago_id: t.Optional(
              t.String({
                format: 'uuid',
                example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                description:
                  'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
              }),
            ),
            trigger: t.UnionEnum(['interval', 'threshold'], {
              example: 'interval',
              description: 'The trigger. Possible values are `interval` or `threshold`.',
              default: undefined,
            }),
            method: t.Optional(
              t.UnionEnum(['fixed', 'target'], {
                example: 'target',
                description:
                  'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                default: undefined,
              }),
            ),
            interval: t.Optional(
              t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
                example: 'monthly',
                description:
                  'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                default: undefined,
              }),
            ),
            threshold_credits: t.Optional(
              t.String({
                pattern: '^[0-9]+.?[0-9]*$',
                example: '20.0',
                description:
                  'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
              }),
            ),
            paid_credits: t.Optional(
              t.Union([
                t.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  example: '20.0',
                  description:
                    'The number of paid credits. Required only if there is no granted credits.',
                }),
                t.Null(),
              ]),
            ),
            granted_credits: t.Optional(
              t.Union([
                t.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  example: '10.0',
                  description:
                    'The number of free granted credits. Required only if there is no paid credits.',
                }),
                t.Null(),
              ]),
            ),
            grants_target_top_up: t.Optional(
              t.Union([
                t.Boolean({
                  example: false,
                  description:
                    'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                }),
                t.Null(),
              ]),
            ),
            started_at: t.Optional(
              t.Union([
                t.Date({
                  example: '2022-08-08T00:00:00Z',
                  description:
                    'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                }),
                t.Null(),
              ]),
            ),
            expiration_at: t.Optional(
              t.Union([
                t.Date({
                  example: '2023-09-30T23:59:59Z',
                  description:
                    'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                }),
                t.Null(),
              ]),
            ),
            target_ongoing_balance: t.Optional(
              t.String({
                pattern: '^[0-9]+.?[0-9]*$',
                example: '200.0',
                description:
                  'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
              }),
            ),
            invoice_requires_successful_payment: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
              }),
            ),
            transaction_metadata: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(
                    t.String({ description: 'The unique identifier for the attribute.' }),
                  ),
                  value: t.Optional(
                    t.String({ description: 'The value associated with the key.' }),
                  ),
                }),
                {
                  example: [
                    { key: 'example_key', value: 'example_value' },
                    { key: 'another_key', value: 'another_value' },
                  ],
                  description:
                    'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                },
              ),
            ),
            transaction_name: t.Optional(
              t.Union([
                t.String({
                  example: "Tokens for models 'high-fidelity-boost'",
                  description:
                    'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                }),
                t.Null(),
              ]),
            ),
            purchase_order_number: t.Optional(
              t.Union([
                t.String({
                  example: 'PO-123',
                  description:
                    "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                }),
                t.Null(),
              ]),
            ),
            ignore_paid_top_up_limits: t.Optional(
              t.Boolean({
                example: false,
                description:
                  'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
              }),
            ),
            invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
            payment_method: t.Optional(PaymentMethodReferenceSchema),
          },
          { description: 'Object that represents rule for wallet recurring transactions.' },
        ),
        {
          description:
            'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
        },
      ),
    ),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
    applies_to: t.Optional(
      t.Union([
        t.Object(
          {
            fee_types: t.Optional(
              t.Union([
                t.Array(WalletFeeTypeEnumSchema, {
                  example: ['charge'],
                  description:
                    "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                }),
                t.Null(),
              ]),
            ),
            billable_metric_codes: t.Optional(
              t.Union([
                t.Array(t.String(), {
                  example: [],
                  description:
                    "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          },
        ),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(MetadataInputSchema),
  }),
})

export const WalletMetadataResponseSchema = t.Object({ metadata: MetadataObjectSchema })

export const AlertThresholdBaseObjectSchema = t.Object({
  code: t.Optional(
    t.Union([
      t.String({
        example: 'warn',
        description:
          'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
      }),
      t.Null(),
    ]),
  ),
  notify_on: t.Optional(
    t.Array(t.UnionEnum(['triggered', 'resolved'], { default: undefined }), {
      example: ['triggered', 'resolved'],
      description:
        'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
      default: ['triggered'],
    }),
  ),
  recurring: t.Optional(
    t.Boolean({
      example: false,
      description:
        'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
      default: false,
    }),
  ),
})

export const AlertThresholdObjectSchema = t.Intersect([
  AlertThresholdBaseObjectSchema,
  t.Object({
    value: t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '99.0',
      description:
        'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    }),
  }),
])

export const WalletAlertObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the alert, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  external_subscription_id: t.Null(),
  lago_wallet_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the wallet, created by Lago.',
  }),
  wallet_code: t.String({
    example: 'wallet_code',
    description: 'The wallet external unique identifier (provided by your own application).',
  }),
  billable_metric: t.Null(),
  alert_type: t.UnionEnum(
    [
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ],
    { example: 'wallet_balance_amount', description: 'The type of alert.', default: undefined },
  ),
  code: t.String({
    example: 'wallet_balance_alert',
    description: 'Unique code used to identify the alert.',
  }),
  name: t.Union([
    t.String({ example: 'Wallet Balance Alert', description: 'The name of the alert.' }),
    t.Null(),
  ]),
  direction: t.UnionEnum(['increasing', 'decreasing'], {
    example: 'decreasing',
    description:
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
    default: undefined,
  }),
  previous_value: t.String({
    example: '1000.0',
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
  }),
  last_processed_at: t.Union([
    t.Date({
      example: '2025-05-19T10:04:21Z',
      description:
        "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    }),
    t.Null(),
  ]),
  thresholds: t.Array(AlertThresholdObjectSchema, {
    description: 'Array of thresholds associated with the alert.',
  }),
  created_at: t.Date({
    example: '2025-03-20T10:00:00Z',
    description: 'The date and time in UTC (ISO 8601) when the alert was created.',
  }),
})

export const WalletAlertsSchema = t.Object({
  alerts: t.Array(WalletAlertObjectSchema),
  meta: t.Optional(PaginationMetaSchema),
})

export const AlertThresholdInputSchema = t.Intersect([
  AlertThresholdBaseObjectSchema,
  t.Object({
    value: t.Union([t.Number(), t.String()], {
      example: 99,
      description:
        'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    }),
  }),
])

export const AlertBaseInputSchema = t.Object({
  code: t.Optional(
    t.String({
      example: 'storage_threshold_alert',
      description: 'Unique code used to identify the alert.',
    }),
  ),
  name: t.Optional(
    t.Union([
      t.String({ example: 'Storage Usage Alert', description: 'The name of the alert.' }),
      t.Null(),
    ]),
  ),
  thresholds: t.Optional(
    t.Array(AlertThresholdInputSchema, {
      maxItems: 20,
      description:
        'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
    }),
  ),
})

export const WalletAlertCreateInputSchema = t.Object({
  alert: t.Intersect([
    AlertBaseInputSchema,
    t.Object({
      alert_type: t.UnionEnum(
        [
          'wallet_balance_amount',
          'wallet_credits_balance',
          'wallet_ongoing_balance_amount',
          'wallet_credits_ongoing_balance',
        ],
        { example: 'wallet_balance_amount', description: 'The type of alert.', default: undefined },
      ),
      code: t.String({
        example: 'wallet_balance_alert',
        description: 'Unique code used to identify the alert.',
      }),
      name: t.Optional(
        t.Union([
          t.String({ example: 'Wallet Balance Alert', description: 'The name of the alert.' }),
          t.Null(),
        ]),
      ),
    }),
  ]),
})

export const WalletAlertBatchCreateInputSchema = t.Object({
  alerts: t.Array(
    t.Intersect([
      AlertBaseInputSchema,
      t.Object({
        alert_type: t.UnionEnum(
          [
            'wallet_balance_amount',
            'wallet_credits_balance',
            'wallet_ongoing_balance_amount',
            'wallet_credits_ongoing_balance',
          ],
          {
            example: 'wallet_balance_amount',
            description: 'The type of alert.',
            default: undefined,
          },
        ),
        code: t.String({
          example: 'wallet_balance_alert',
          description: 'Unique code used to identify the alert.',
        }),
        name: t.Optional(
          t.Union([
            t.String({ example: 'Wallet Balance Alert', description: 'The name of the alert.' }),
            t.Null(),
          ]),
        ),
      }),
    ]),
    {
      description:
        'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    },
  ),
})

export const WalletAlertSchema = t.Object({ alert: WalletAlertObjectSchema })

export const WalletAlertUpdateInputSchema = t.Object({
  alert: t.Intersect([
    AlertBaseInputSchema,
    t.Object({
      code: t.Optional(
        t.String({
          example: 'wallet_balance_alert',
          description: 'Unique code used to identify the alert.',
        }),
      ),
      name: t.Optional(
        t.Union([
          t.String({ example: 'Wallet Balance Alert', description: 'The name of the alert.' }),
          t.Null(),
        ]),
      ),
    }),
  ]),
})

export const UsagePricingUnitDetailsObjectSchema = t.Union([
  t.Object(
    {
      amount_cents: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The amount in cents in the pricing unit.',
      }),
      short_name: t.String({ example: 'CR', description: 'The short name of the pricing unit.' }),
      conversion_rate: t.String({
        example: '0.5',
        description: "The conversion rate from pricing units to the plan's currency.",
      }),
    },
    { description: 'Details about the pricing unit used for charge usage.' },
  ),
  t.Null(),
])

export const ChargeModelEnumSchema = t.UnionEnum(
  ['dynamic', 'graduated', 'graduated_percentage', 'package', 'percentage', 'standard', 'volume'],
  {
    description:
      'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
    default: undefined,
  },
)

export const CustomerChargeFiltersUsageObjectSchema = t.Array(
  t.Object({
    units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.9',
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
    }),
    total_aggregated_units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '1.0',
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
    }),
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
    }),
    events_count: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    }),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'AWS eu-east-1',
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        }),
        t.Null(),
      ]),
    ),
    pricing_unit_details: t.Optional(UsagePricingUnitDetailsObjectSchema),
    values: t.Union([
      t.Record(t.String(), t.Array(t.String()), {
        example: { region: ['us-east-1'] },
        description:
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      }),
      t.Null(),
    ]),
    presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
  }),
  { description: 'Array of filter objects, representing multiple dimensions for a charge item.' },
)

export const CustomerChargeGroupedUsageObjectSchema = t.Array(
  t.Object({
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
    }),
    events_count: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    }),
    units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.9',
      description: 'The number of units consumed for a specific group related to a charge item.',
    }),
    total_aggregated_units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '1.0',
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
    }),
    pricing_unit_details: t.Optional(UsagePricingUnitDetailsObjectSchema),
    grouped_by: t.Record(t.String(), t.String(), {
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: t.Optional(CustomerChargeFiltersUsageObjectSchema),
    presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  },
)

export const CustomerChargeUsageObjectSchema = t.Object({
  units: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '1.0',
    description: 'The number of units consumed by the customer for a specific charge item.',
  }),
  total_aggregated_units: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '1.0',
    description:
      'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
  }),
  events_count: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description:
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
  }),
  amount_currency: CurrencySchema,
  pricing_unit_details: t.Optional(UsagePricingUnitDetailsObjectSchema),
  charge: t.Object(
    {
      lago_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
      }),
      code: t.String({
        example: 'storage',
        description: 'The code of the charge, unique within the plan.',
      }),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: t.Optional(
        t.Union([
          t.String({
            example: 'Setup',
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Object listing all the properties for a specific charge item.' },
  ),
  billable_metric: t.Object(
    {
      lago_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
      }),
      name: t.String({
        example: 'Storage',
        description: 'The name of the billable metric used for this charge.',
      }),
      code: t.String({
        example: 'storage',
        description: 'The code of the billable metric used for this charge.',
      }),
      aggregation_type: t.UnionEnum(
        ['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'],
        {
          example: 'sum_agg',
          description: 'The aggregation type of the billable metric used for this charge.',
          default: undefined,
        },
      ),
    },
    { description: 'The related billable metric object.' },
  ),
  filters: t.Optional(CustomerChargeFiltersUsageObjectSchema),
  grouped_usage: t.Optional(CustomerChargeGroupedUsageObjectSchema),
  presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
})

export const CustomerUsageObjectSchema = t.Object({
  from_datetime: t.Date({
    example: '2022-07-01T00:00:00Z',
    description:
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  }),
  to_datetime: t.Date({
    example: '2022-07-31T23:59:59Z',
    description:
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  }),
  issuing_date: t.Date({
    example: '2022-08-01',
    description: 'The date of creation of the invoice.',
  }),
  lago_invoice_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
    }),
    t.Null(),
  ]),
  currency: CurrencySchema,
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description: 'The amount in cents, tax excluded.',
  }),
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'The tax amount in cents.',
  }),
  total_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description: 'The total amount in cents, tax included.',
  }),
  charges_usage: t.Array(CustomerChargeUsageObjectSchema, {
    description:
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
  }),
})

export const CustomerUsageSchema = t.Object({ customer_usage: CustomerUsageObjectSchema })

export const ProjectedUsagePricingUnitDetailsObjectSchema = t.Union([
  t.Object(
    {
      amount_cents: t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The amount in cents in the pricing unit.',
      }),
      projected_amount_cents: t.Integer({
        maximum: 9007199254740991,
        example: 400,
        description: 'The projected amount in cents in the pricing unit.',
      }),
      short_name: t.String({ example: 'CR', description: 'The short name of the pricing unit.' }),
      conversion_rate: t.String({
        example: '0.5',
        description: "The conversion rate from pricing units to the plan's currency.",
      }),
    },
    { description: 'Details about the pricing unit used for charge usage.' },
  ),
  t.Null(),
])

export const CustomerProjectedChargeFiltersUsageObjectSchema = t.Array(
  t.Object({
    units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.9',
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
    }),
    projected_units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '1.8',
      description:
        'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
    }),
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
    }),
    projected_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 2000,
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
    }),
    events_count: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    }),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'AWS eu-east-1',
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        }),
        t.Null(),
      ]),
    ),
    pricing_unit_details: t.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
    values: t.Union([
      t.Record(t.String(), t.Array(t.String()), {
        example: { region: ['us-east-1'] },
        description:
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
      }),
      t.Null(),
    ]),
    presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
  }),
  { description: 'Array of filter objects, representing multiple dimensions for a charge item.' },
)

export const CustomerProjectedChargeGroupedUsageObjectSchema = t.Array(
  t.Object({
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
    }),
    projected_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 2000,
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
    }),
    events_count: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
    }),
    units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.9',
      description: 'The number of units consumed for a specific group related to a charge item.',
    }),
    projected_units: t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '1.8',
      description:
        'The projected number of units that can be consumed for a specific group related to a charge item.',
    }),
    pricing_unit_details: t.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
    grouped_by: t.Record(t.String(), t.String(), {
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: t.Optional(CustomerProjectedChargeFiltersUsageObjectSchema),
    presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  },
)

export const CustomerProjectedChargeUsageObjectSchema = t.Object({
  units: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '1.0',
    description: 'The number of units consumed by the customer for a specific charge item.',
  }),
  projected_units: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '2.0',
    description:
      'The projected number of units that can be consumed by the customer for a specific charge item.',
  }),
  events_count: t.Integer({
    maximum: 9007199254740991,
    example: 10,
    description:
      'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description:
      'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
  }),
  projected_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 256,
    description:
      'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
  }),
  amount_currency: CurrencySchema,
  pricing_unit_details: t.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
  charge: t.Object(
    {
      lago_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
      }),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: t.Optional(
        t.Union([
          t.String({
            example: 'Setup',
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Object listing all the properties for a specific charge item.' },
  ),
  billable_metric: t.Object(
    {
      lago_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
      }),
      name: t.String({
        example: 'Storage',
        description: 'The name of the billable metric used for this charge.',
      }),
      code: t.String({
        example: 'storage',
        description: 'The code of the billable metric used for this charge.',
      }),
      aggregation_type: t.UnionEnum(
        ['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'],
        {
          example: 'sum_agg',
          description: 'The aggregation type of the billable metric used for this charge.',
          default: undefined,
        },
      ),
    },
    { description: 'The related billable metric object.' },
  ),
  filters: t.Optional(CustomerProjectedChargeFiltersUsageObjectSchema),
  grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
  presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
  projected_presentation_breakdowns: t.Optional(PresentationBreakdownsObjectSchema),
})

export const CustomerProjectedUsageObjectSchema = t.Object({
  from_datetime: t.Date({
    example: '2022-07-01T00:00:00Z',
    description:
      'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  }),
  to_datetime: t.Date({
    example: '2022-07-31T23:59:59Z',
    description:
      'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
  }),
  issuing_date: t.Date({
    example: '2022-08-01',
    description: 'The date of creation of the invoice.',
  }),
  lago_invoice_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
    }),
    t.Null(),
  ]),
  currency: CurrencySchema,
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description: 'The amount in cents, tax excluded.',
  }),
  projected_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 256,
    description: 'The projected amount in cents, tax excluded.',
  }),
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'The tax amount in cents.',
  }),
  total_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 123,
    description: 'The total amount in cents, tax included.',
  }),
  charges_usage: t.Array(CustomerProjectedChargeUsageObjectSchema, {
    description:
      'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
  }),
})

export const CustomerProjectedUsageSchema = t.Object({
  customer_projected_usage: CustomerProjectedUsageObjectSchema,
})

export const CustomerPastUsageSchema = t.Object({
  usage_periods: t.Array(CustomerUsageObjectSchema),
  meta: PaginationMetaSchema,
})

export const AttributedUsageChargeUsageObjectSchema = t.Object({
  lago_charge_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the charge, created by Lago.',
  }),
  charge_code: t.String({ example: 'tokens', description: 'Code of the charge.' }),
  billable_metric_code: t.String({
    example: 'tokens',
    description: 'Code of the billable metric of the charge.',
  }),
  lago_charge_filter_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
    }),
    t.Null(),
  ]),
  charge_filter_values: t.Union([
    t.Record(t.String(), t.Array(t.String()), {
      example: { model: ['opus'] },
      description:
        'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
    }),
    t.Null(),
  ]),
  charge_filter_invoice_display_name: t.Union([
    t.String({
      example: 'Opus tokens',
      description:
        'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
    }),
    t.Null(),
  ]),
  units: t.String({
    pattern: '^-?[0-9]+(\\.[0-9]+)?$',
    example: '1250.5',
    description: 'Number of units consumed, sent as a decimal string.',
  }),
  amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1200,
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
    }),
    t.Null(),
  ]),
  precise_amount_cents: t.Union([
    t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '1200.4567',
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
    }),
    t.Null(),
  ]),
  events_count: t.Integer({
    maximum: 9007199254740991,
    example: 42,
    description: 'Number of events.',
  }),
})

export const AttributedUsageRowObjectSchema = t.Object({
  value: t.String({
    example: 'engineering',
    description:
      'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
  }),
  rank: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
  }),
  amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1200,
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    }),
    t.Null(),
  ]),
  precise_amount_cents: t.Union([
    t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '1200.4567',
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    }),
    t.Null(),
  ]),
  events_count: t.Integer({
    maximum: 9007199254740991,
    example: 42,
    description: 'Number of events.',
  }),
  split_charge_units: t.Union([
    t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '15000.5',
      description:
        'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    }),
    t.Null(),
  ]),
  charges_usage: t.Array(AttributedUsageChargeUsageObjectSchema, {
    description:
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
  }),
})

export const AttributedUsageTotalsObjectSchema = t.Object({
  amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 1200,
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
    }),
    t.Null(),
  ]),
  precise_amount_cents: t.Union([
    t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '1200.4567',
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
    }),
    t.Null(),
  ]),
  events_count: t.Integer({
    maximum: 9007199254740991,
    example: 42,
    description: 'Number of events.',
  }),
  split_charge_units: t.Union([
    t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '15000.5',
      description:
        'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
    }),
    t.Null(),
  ]),
  charges_usage: t.Array(AttributedUsageChargeUsageObjectSchema, {
    description:
      'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
  }),
})

export const AttributedUsageObjectSchema = t.Object({
  lago_subscription_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the subscription, created by Lago.',
  }),
  external_subscription_id: t.String({
    example: 'sub_1234567890',
    description: 'Unique identifier of the subscription in your application.',
  }),
  group_by: t.String({
    example: 'team',
    description: 'Code of the usage attribution type the usage is grouped by.',
  }),
  basis: t.UnionEnum(['units', 'amount'], {
    example: 'amount',
    description:
      'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
    default: undefined,
  }),
  from_datetime: t.Date({
    example: '2022-04-01T00:00:00Z',
    description: 'Start of the period of the usage, in UTC.',
  }),
  to_datetime: t.Date({
    example: '2022-04-30T23:59:59Z',
    description: 'End of the period of the usage, in UTC.',
  }),
  currency: CurrencySchema,
  split_filters_count: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description:
        'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
    }),
    t.Null(),
  ]),
  rows: t.Array(AttributedUsageRowObjectSchema, {
    description: 'Usage of each attribution value of the page, ordered by rank.',
  }),
  unattributed: AttributedUsageTotalsObjectSchema,
  totals: AttributedUsageTotalsObjectSchema,
})

export const AttributedUsageSchema = t.Object({
  attributed_usage: AttributedUsageObjectSchema,
  meta: PaginationMetaSchema,
})

export const ApiErrorAttributedUsageQueryLimitSchema = t.Object({
  status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 422 }),
  error: t.String({ example: 'Unprocessable Entity' }),
  code: t.UnionEnum(['too_many_groups', 'query_timeout', 'memory_limit_exceeded'], {
    example: 'too_many_groups',
    description:
      'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
    default: undefined,
  }),
})

export const CustomerCheckoutUrlSchema = t.Object({
  lago_customer_id: t.String({
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  payment_provider: t.String({
    example: 'stripe',
    description: 'The Payment Provider name linked to the Customer.',
  }),
  payment_provider_code: t.Optional(
    t.String({ example: 'Stripe Prod', description: 'Code of the payment provider' }),
  ),
  checkout_url: t.Optional(
    t.String({
      example: 'https://foo.bar',
      description: 'The new generated Payment Provider Checkout URL for the Customer.',
    }),
  ),
})

export const PaymentMethodsPaginatedSchema = t.Object({
  payment_methods: t.Array(PaymentMethodObjectSchema),
  meta: PaginationMetaSchema,
})

export const PaymentMethodSchema = t.Object({ payment_method: PaymentMethodObjectSchema })

export const EventObjectSchema = t.Object({
  lago_id: t.Union([
    t.String({
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
    }),
    t.Null(),
  ]),
  transaction_id: t.String({
    example: 'transaction_1234567890',
    description:
      'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
  }),
  lago_customer_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
    }),
    t.Null(),
  ]),
  code: t.String({
    example: 'storage',
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  }),
  timestamp: t.Date({
    example: '2022-04-29T08:59:51.123Z',
    description:
      'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
  }),
  precise_total_amount_cents: t.Union([
    t.String({
      example: '1234.56',
      description:
        'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
    }),
    t.Null(),
  ]),
  properties: t.Object(
    {
      operation_type: t.Optional(
        t.Union([
          t.UnionEnum(['add', 'remove'], {
            description:
              'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: t.Union([
        t.String(),
        t.Integer({ maximum: 9007199254740991 }),
        t.Number(),
      ]),
      example: { gb: 10 },
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    },
  ),
  lago_subscription_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
    }),
    t.Null(),
  ]),
  external_subscription_id: t.String({
    example: 'sub_1234567890',
    description:
      'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
  }),
  created_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
    }),
    t.Null(),
  ]),
})

export const EventsPaginatedSchema = t.Object({
  events: t.Array(EventObjectSchema),
  meta: PaginationMetaSchema,
})

export const EventInputObjectSchema = t.Object({
  transaction_id: t.String({
    example: 'transaction_1234567890',
    description:
      'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
  }),
  external_subscription_id: t.String({
    example: 'sub_1234567890',
    description:
      'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
  }),
  code: t.String({
    example: 'storage',
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  }),
  timestamp: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      example: '1651240791.123',
      description:
        'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
    }),
  ),
  precise_total_amount_cents: t.Optional(
    t.Union([
      t.String({
        example: '1234.56',
        description:
          'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
      }),
      t.Null(),
    ]),
  ),
  properties: t.Optional(
    t.Union([
      t.Object(
        {
          operation_type: t.Optional(
            t.Union([
              t.UnionEnum(['add', 'remove'], {
                description:
                  'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
                default: undefined,
              }),
              t.Null(),
            ]),
          ),
          target_wallet_code: t.Optional(
            t.Union([
              t.String({
                example: 'main_wallet',
                description:
                  'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          additionalProperties: t.Union([
            t.String(),
            t.Integer({ maximum: 9007199254740991 }),
            t.Number(),
          ]),
          example: { gb: 10 },
          description:
            'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const EventInputSchema = t.Object({ event: EventInputObjectSchema })

export const EventCreatedSchema = t.Object({
  event: t.Intersect([
    EventObjectSchema,
    t.Object({
      lago_customer_id: t.Optional(t.Null()),
      lago_subscription_id: t.Optional(t.Null()),
    }),
  ]),
})

export const EventBatchInputSchema = t.Object({
  events: t.Array(EventInputObjectSchema, {
    minItems: 1,
    maxItems: 100,
    description:
      'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
  }),
})

export const EventsCreatedSchema = t.Object({
  events: t.Array(
    t.Intersect([
      EventObjectSchema,
      t.Object({
        lago_customer_id: t.Optional(t.Null()),
        lago_subscription_id: t.Optional(t.Null()),
      }),
    ]),
  ),
})

export const EventEstimateFeesInputSchema = t.Object({
  event: t.Object({
    code: t.String({
      example: 'storage',
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
    }),
    external_subscription_id: t.String({
      example: 'sub_1234567890',
      description: 'The unique identifier of the subscription within your application.',
    }),
    precise_total_amount_cents: t.Optional(
      t.Union([
        t.String({
          example: '1234.56',
          description:
            'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
        }),
        t.Null(),
      ]),
    ),
    properties: t.Optional(
      t.Object(
        {
          target_wallet_code: t.Optional(
            t.Union([
              t.String({
                example: 'main_wallet',
                description:
                  'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required. Any property of the targeted billable metric can be sent here, in addition to the documented fields below.',
        },
      ),
    ),
  }),
})

export const FeesSchema = t.Object({ fees: t.Array(FeeObjectSchema) })

export const EventEstimateInstantFeesInputObjectSchema = t.Object({
  code: t.String({
    example: 'storage',
    description:
      'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
  }),
  external_subscription_id: t.String({
    example: 'sub_1234567890',
    description: 'The unique identifier of the subscription within your application.',
  }),
  properties: t.Optional(
    t.Object(
      {},
      {
        description:
          'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      },
    ),
  ),
  transaction_id: t.Optional(
    t.Union([
      t.String({
        example: 'transaction_1234567890',
        description: 'This field represents a unique identifier for the event.',
      }),
      t.Null(),
    ]),
  ),
})

export const EventEstimateInstantFeesInputSchema = t.Object({
  event: EventEstimateInstantFeesInputObjectSchema,
})

export const FeeEstimateObjectSchema = t.Object({
  lago_id: t.Optional(t.Null()),
  lago_charge_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier assigned to the charge that the fee belongs to',
    }),
  ),
  lago_charge_filter_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      }),
      t.Null(),
    ]),
  ),
  lago_invoice_id: t.Optional(t.Null()),
  lago_true_up_fee_id: t.Optional(t.Null()),
  lago_true_up_parent_fee_id: t.Optional(t.Null()),
  lago_subscription_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
    }),
  ),
  lago_customer_id: t.Optional(
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
    }),
  ),
  external_customer_id: t.Optional(
    t.String({
      example: 'external_id',
      description:
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
    }),
  ),
  external_subscription_id: t.Optional(
    t.String({
      example: 'external_id',
      description:
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
    }),
  ),
  amount_cents: t.String({
    example: '40.0',
    description:
      'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
  }),
  precise_amount: t.Optional(
    t.String({
      example: '0.4',
      description:
        'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
    }),
  ),
  precise_total_amount: t.Optional(
    t.String({
      example: '0.4',
      description:
        'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
    }),
  ),
  amount_currency: CurrencySchema,
  taxes_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 0,
    description:
      'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
  }),
  taxes_precise_amount: t.Optional(
    t.Number({
      example: 0,
      description:
        'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
    }),
  ),
  taxes_rate: t.Number({
    example: 0,
    description:
      'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
  }),
  units: t.String({
    example: '0.32',
    description:
      'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
  }),
  description: t.Optional(t.Null()),
  precise_unit_amount: t.String({
    example: '0.1',
    description: 'The cost of one unit of this specific fee, in cents and with precision.',
  }),
  precise_coupons_amount_cents: t.Optional(
    t.String({
      example: '0.0',
      description: 'The coupon amount applied to the estimated instant fee. It is always `0.0`.',
    }),
  ),
  total_amount_cents: t.String({
    example: '40.0',
    description:
      'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
  }),
  total_amount_currency: CurrencySchema,
  events_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
    }),
  ),
  pay_in_advance: t.Boolean({
    example: true,
    description:
      'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
  }),
  invoiceable: t.Boolean({
    example: true,
    description:
      'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
  }),
  payment_status: t.Literal('pending', {
    example: 'pending',
    description:
      'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
  }),
  created_at: t.Optional(t.Null()),
  succeeded_at: t.Optional(t.Null()),
  failed_at: t.Optional(t.Null()),
  refunded_at: t.Optional(t.Null()),
  event_transaction_id: t.Optional(
    t.String({
      example: 'transaction_1234567890',
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
    }),
  ),
  amount_details: t.Optional(t.Null()),
  item: t.Object(
    {
      type: t.Literal('charge', {
        example: 'charge',
        description: 'The fee type. The value will be `charge`.',
      }),
      code: t.String({
        example: 'startup',
        description: 'The code of the fee item. It will be the code of the `billable_metric`.',
      }),
      name: t.String({
        example: 'Startup',
        description: 'The name of the fee item. It will be the name of the `billable_metric`.',
      }),
      description: t.Optional(
        t.Union([
          t.String({
            example: 'Startup description',
            description:
              'The description of the fee item. It will be the description of the `billable_metric`.',
          }),
          t.Null(),
        ]),
      ),
      invoice_display_name: t.Optional(
        t.String({
          example: 'Setup Fee (SF1)',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        }),
      ),
      filter_invoice_display_name: t.Optional(
        t.Union([
          t.String({
            example: 'AWS eu-east-1',
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
          }),
          t.Null(),
        ]),
      ),
      filters: t.Optional(
        t.Union([
          t.Record(t.String(), t.Array(t.String()), {
            description: 'Key value list of event properties',
          }),
          t.Null(),
        ]),
      ),
      lago_item_id: t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
      }),
      item_type: t.Literal('BillableMetric', {
        example: 'BillableMetric',
        description: 'The type of the fee item. The value is `BillableMetric`.',
      }),
      grouped_by: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Key value list of event properties aggregated by the charge model',
        }),
      ),
    },
    { description: 'Item attached to the fee' },
  ),
})

export const FeesEstimateSchema = t.Object({ fees: t.Array(FeeEstimateObjectSchema) })

export const EventBatchEstimateInstantFeesInputSchema = t.Object({
  events: t.Array(EventEstimateInstantFeesInputObjectSchema),
})

export const EventSchema = t.Object({ event: EventObjectSchema })

export const FeesPaginatedSchema = t.Object({
  fees: t.Array(FeeObjectSchema),
  meta: PaginationMetaSchema,
})

export const FeeSchema = t.Object({ fee: FeeObjectSchema })

export const FeeUpdateInputSchema = t.Object({
  fee: t.Object({
    payment_status: t.UnionEnum(['pending', 'succeeded', 'failed', 'refunded'], {
      example: 'succeeded',
      description:
        'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
      default: undefined,
    }),
  }),
})

export const InvoiceOneOffCreateInputSchema = t.Object({
  invoice: t.Object({
    external_customer_id: t.String({
      example: 'hooli_1234',
      description: 'Unique identifier assigned to the customer in your application.',
    }),
    billing_entity_code: t.Optional(
      t.String({
        example: 'default',
        description:
          "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
      }),
    ),
    currency: t.Optional(CurrencySchema),
    skip_psp: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description: 'If true, the invoice will be created but not sent to the payment provider.',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description: 'The purchase order number to associate with the invoice.',
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
      }),
    ),
    fees: t.Array(
      t.Object({
        add_on_code: t.String({
          example: 'setup_fee',
          description: 'The code of the add-on used as invoice item.',
        }),
        invoice_display_name: t.Optional(
          t.String({
            example: 'Setup Fee (SF1)',
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          }),
        ),
        unit_amount_cents: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 12000,
              description:
                'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
            }),
            t.Null(),
          ]),
        ),
        units: t.Optional(
          t.Union([
            t.Union([
              t.String({
                pattern: '^[0-9]+.?[0-9]*$',
                example: '2.5',
                description:
                  'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
              }),
              t.Number({
                example: '2.5',
                description:
                  'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
              }),
            ]),
            t.Null(),
          ]),
        ),
        description: t.Optional(
          t.Union([
            t.String({
              example: 'Onboarding session, June 2024',
              description:
                'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
            }),
            t.Null(),
          ]),
        ),
        from_datetime: t.Optional(
          t.Date({
            example: '2022-08-08T00:00:00Z',
            description:
              'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          }),
        ),
        to_datetime: t.Optional(
          t.Date({
            example: '2022-08-08T00:00:00Z',
            description:
              'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          }),
        ),
        tax_codes: t.Optional(TaxCodesSchema),
      }),
    ),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
  }),
})

export const BillingPeriodObjectSchema = t.Object({
  lago_subscription_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier assigned to the subscription, created by Lago.',
  }),
  external_subscription_id: t.String({
    example: 'external_id',
    description: 'Unique identifier assigned to the subscription in your application.',
  }),
  lago_plan_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier assigned to the plan, created by Lago.',
  }),
  subscription_from_datetime: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
  }),
  subscription_to_datetime: t.Date({
    example: '2022-05-29T08:59:51Z',
    description:
      'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
  }),
  charges_from_datetime: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
  }),
  charges_to_datetime: t.Date({
    example: '2022-05-29T08:59:51Z',
    description:
      'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
  }),
  fixed_charges_from_datetime: t.Optional(
    t.Union([
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      }),
      t.Null(),
    ]),
  ),
  fixed_charges_to_datetime: t.Optional(
    t.Union([
      t.Date({
        example: '2022-05-29T08:59:51Z',
        description:
          'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      }),
      t.Null(),
    ]),
  ),
  invoicing_reason: t.UnionEnum(
    [
      'subscription_starting',
      'subscription_periodic',
      'subscription_terminating',
      'in_advance_charge',
      'in_advance_charge_periodic',
      'progressive_billing',
    ],
    {
      example: 'subscription_starting',
      description: 'The reason explaining why this subscription appears on the invoice.',
      default: undefined,
    },
  ),
})

export const InvoiceObjectExtendedSchema = t.Intersect([
  InvoiceObjectSchema,
  t.Object({
    billing_periods: t.Optional(t.Array(BillingPeriodObjectSchema)),
    credits: t.Optional(t.Array(CreditObjectSchema)),
    fees: t.Optional(t.Array(FeeObjectSchema)),
    subscriptions: t.Optional(t.Array(SubscriptionObjectSchema)),
    error_details: t.Optional(t.Array(ErrorDetailObjectSchema)),
  }),
])

export const InvoiceSchema = t.Object({ invoice: InvoiceObjectExtendedSchema })

export const InvoiceUpdateInputSchema = t.Object({
  invoice: t.Object({
    payment_status: t.Optional(
      t.UnionEnum(['pending', 'succeeded', 'failed'], {
        example: 'succeeded',
        description:
          'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
        default: undefined,
      }),
    ),
    metadata: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description:
                'The metadata object identifier. Only required when updating existing metadata.',
            }),
          ),
          key: t.Optional(
            t.String({
              example: 'digital_ref_id',
              description: 'The key in the key-value pair of the metadata.',
            }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 140,
              example: 'INV-0123456-98765',
              description: 'The value in the key-value pair of the metadata (140 characters max).',
            }),
          ),
        }),
      ),
    ),
  }),
})

export const InvoicePaymentUrlSchema = t.Object(
  {
    invoice_payment_details: t.Optional(
      t.Object({
        lago_customer_id: t.Optional(
          t.String({
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description:
              "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
          }),
        ),
        lago_invoice_id: t.Optional(
          t.String({
            example: '1e501a90-1a90-1a90-1a90-1a901a901a80',
            description:
              "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
          }),
        ),
        external_customer_id: t.Optional(
          t.String({
            example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
            description:
              'The customer external unique identifier (provided by your own application)',
          }),
        ),
        payment_provider: t.Optional(
          t.String({
            example: 'stripe',
            description: 'The Payment Provider name linked to the Customer.',
          }),
        ),
        payment_url: t.Optional(
          t.String({
            example: 'https://foo.bar',
            description: 'The generated Payment URL for the Invoice.',
          }),
        ),
      }),
    ),
  },
  {
    description:
      'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
  },
)

export const InvoicePreviewInputSchema = t.Object({
  customer: t.Object({
    address_line1: t.Optional(
      t.String({
        example: '5230 Penfield Ave',
        description: 'The first line of the billing address',
      }),
    ),
    address_line2: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The second line of the billing address' }),
        t.Null(),
      ]),
    ),
    city: t.Optional(
      t.String({
        example: 'Woodland Hills',
        description: "The city of the customer's billing address",
      }),
    ),
    country: t.Optional(CountrySchema),
    external_id: t.Optional(
      t.String({
        example: 'hooli_1234',
        description: 'Unique identifier assigned to the customer in your application.',
      }),
    ),
    integration_customers: t.Optional(
      t.Array(
        t.Object({
          integration_type: t.UnionEnum(['anrok', 'avalara', 'xero', 'hubspot', 'salesforce'], {
            example: 'anrok',
            description:
              'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
            default: undefined,
          }),
          integration_code: t.String({
            example: 'anrok1',
            description: 'Unique code used to identify an integration connection.',
          }),
        }),
      ),
    ),
    name: t.Optional(
      t.String({ example: 'Gavin Belson', description: 'The full name of the customer' }),
    ),
    currency: t.Optional(CurrencySchema),
    shipping_address: t.Optional(AddressSchema),
    state: t.Optional(
      t.String({ example: 'CA', description: "The state of the customer's billing address" }),
    ),
    zipcode: t.Optional(
      t.String({ example: '91364', description: "The zipcode of the customer's billing address." }),
    ),
    tax_identification_number: t.Optional(
      t.String({
        example: 'EU123456789',
        description: 'The tax identification number of the customer',
      }),
    ),
    timezone: t.Optional(TimezoneSchema),
  }),
  plan_code: t.Optional(
    t.String({
      example: 'startup',
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    }),
  ),
  subscription_at: t.Optional(
    t.Date({
      example: '2022-08-08T00:00:00Z',
      description:
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
  ),
  billing_time: t.Optional(
    t.UnionEnum(['calendar', 'anniversary'], {
      example: 'anniversary',
      description:
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      default: undefined,
    }),
  ),
  coupons: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(
          t.String({ example: 'Startup Deal', description: 'The name of the coupon.' }),
        ),
        code: t.String({
          example: 'startup_deal',
          description: 'Unique code used to identify the coupon.',
        }),
        coupon_type: t.Optional(
          t.UnionEnum(['fixed_amount', 'percentage'], {
            example: 'fixed_amount',
            description:
              'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
            default: undefined,
          }),
        ),
        amount_cents: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 5000,
              description:
                'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
            }),
            t.Null(),
          ]),
        ),
        amount_currency: t.Optional(CurrencyOrNullSchema),
        percentage_rate: t.Optional(
          t.Union([
            t.String({
              pattern: '^[0-9]+.?[0-9]*$',
              description:
                'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
            }),
            t.Null(),
          ]),
        ),
        frequency: t.Optional(
          t.UnionEnum(['once', 'recurring', 'forever'], {
            example: 'once',
            description:
              'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
            default: undefined,
          }),
        ),
        frequency_duration: t.Optional(
          t.Union([
            t.Integer({
              maximum: 9007199254740991,
              example: 6,
              description:
                'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  subscriptions: t.Optional(
    t.Object({
      external_ids: t.Array(
        t.String({
          example: '441edbe3-9136-4688-a763-e57b6f1dca82',
          description: "External identifiers of the customer's subscription.",
        }),
      ),
      plan_code: t.Optional(
        t.String({
          example: 'new_code',
          description:
            'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
        }),
      ),
      terminated_at: t.Optional(
        t.Date({
          example: '2022-08-08T00:00:00Z',
          description:
            'The date and time when the subscription is terminated. It should defined in the future.',
        }),
      ),
    }),
  ),
  billing_entity_code: t.Optional(
    t.String({
      example: 'acme_corp',
      description:
        'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
    }),
  ),
  payment_term: t.Optional(
    t.Union([PaymentTermObjectSchema, t.Null()], {
      description:
        "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
    }),
  ),
})

export const InvoiceVoidInputSchema = t.Object(
  {
    generate_credit_note: t.Optional(
      t.Boolean({
        example: true,
        description: 'Set to `true` to force voiding the invoice and generate a credit note.',
      }),
    ),
    refund_amount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 2000,
        description:
          'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
      }),
    ),
    credit_amount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1150,
        description:
          "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
      }),
    ),
  },
  {
    description:
      'Parameters available when voiding an invoice that optionally generate credit notes.',
  },
)

export const OrderFormStatusEnumSchema = t.UnionEnum(['generated', 'signed', 'expired', 'voided'], {
  example: 'generated',
  description:
    "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
  default: undefined,
})

export const OrderFormVoidReasonEnumSchema = t.Union([
  t.Union([t.Null(), t.Literal('manual'), t.Literal('expired'), t.Literal('invalid')], {
    example: 'manual',
    description:
      'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
  }),
  t.Null(),
])

export const OrderFormObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the order form, created by Lago.',
  }),
  number: t.String({
    example: 'OF-2026-0001',
    description: 'The unique number assigned to the order form by Lago.',
  }),
  status: OrderFormStatusEnumSchema,
  void_reason: OrderFormVoidReasonEnumSchema,
  expires_at: t.Union([
    t.Date({
      example: '2026-06-30T23:59:59Z',
      description:
        'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
    }),
    t.Null(),
  ]),
  signed_at: t.Union([
    t.Date({
      example: '2026-04-29T08:59:51Z',
      description:
        'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
    }),
    t.Null(),
  ]),
  voided_at: t.Union([
    t.Date({
      example: '2026-04-29T08:59:51Z',
      description:
        'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
    }),
    t.Null(),
  ]),
  signed_document_url: t.Union([
    t.String({
      format: 'uri',
      example:
        'https://api.getlago.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMi/OF-2026-0001',
      description:
        'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
    }),
    t.Null(),
  ]),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the customer the order form is addressed to, created by Lago.',
  }),
  lago_quote_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the quote the order form comes from, created by Lago.',
  }),
  lago_quote_version_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
  }),
  created_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the order form was created.',
  }),
  updated_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the order form was last updated.',
  }),
})

export const OrderFormsPaginatedSchema = t.Object({
  order_forms: t.Array(OrderFormObjectSchema),
  meta: PaginationMetaSchema,
})

export const OrderFormSchema = t.Object({ order_form: OrderFormObjectSchema })

export const OrderExecutionModeEnumSchema = t.UnionEnum(['execute_in_lago', 'order_only'], {
  example: 'execute_in_lago',
  description:
    'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
  default: undefined,
})

export const OrderFormMarkAsSignedInputSchema = t.Object(
  {
    order_form: t.Optional(
      t.Object({
        signed_document: t.Optional(
          t.String({
            example: 'data:application/pdf;base64,JVBERi0xLjQKJcfs...',
            description:
              'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
          }),
        ),
        execution_mode: t.Optional(OrderExecutionModeEnumSchema),
        execute_at: t.Optional(
          t.Date({
            example: '2026-07-01T00:00:00Z',
            description:
              'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
          }),
        ),
      }),
    ),
  },
  {
    description:
      'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
  },
)

export const OrderStatusEnumSchema = t.UnionEnum(['created', 'executed', 'failed'], {
  example: 'created',
  description:
    'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
  default: undefined,
})

export const QuoteOrderTypeEnumSchema = t.UnionEnum(
  ['subscription_creation', 'subscription_amendment', 'one_off'],
  {
    example: 'subscription_creation',
    description:
      "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
    default: undefined,
  },
)

export const OrderExecutionModeEnumOrNullSchema = t.Union([
  t.Union([t.Null(), t.Literal('execute_in_lago'), t.Literal('order_only')], {
    example: 'execute_in_lago',
    description:
      'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
  }),
  t.Null(),
])

export const OrderExecutionRecordObjectSchema = t.Object(
  {
    executed_at: t.Union([
      t.Date({
        example: '2026-07-01T00:00:00Z',
        description:
          'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
      }),
      t.Null(),
    ]),
    execution_mode: OrderExecutionModeEnumOrNullSchema,
    invoice_id: t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
      }),
      t.Null(),
    ]),
    subscription_ids: t.Array(t.String({ format: 'uuid' }), {
      example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      description:
        'Unique identifiers of the subscriptions created by the execution, created by Lago.',
    }),
    terminated_subscription_ids: t.Array(t.String({ format: 'uuid' }), {
      example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      description:
        'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
    }),
    applied_coupon_ids: t.Array(t.String({ format: 'uuid' }), {
      example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      description:
        'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
    }),
    wallet_ids: t.Array(t.String({ format: 'uuid' }), {
      example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      description:
        'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
    }),
    errors: t.Array(t.String(), {
      example: ['plan_not_found'],
      description:
        'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
    }),
  },
  {
    description:
      'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
  },
)

export const OrderObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the order, created by Lago.',
  }),
  number: t.String({
    example: 'OR-2026-0001',
    description: 'The unique number assigned to the order by Lago.',
  }),
  status: OrderStatusEnumSchema,
  order_type: QuoteOrderTypeEnumSchema,
  execution_mode: OrderExecutionModeEnumOrNullSchema,
  currency: CurrencyOrNullSchema,
  executed_at: t.Union([
    t.Date({
      example: '2026-07-01T00:00:00Z',
      description:
        'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
    }),
    t.Null(),
  ]),
  execution_record: OrderExecutionRecordObjectSchema,
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the customer the order was placed for, created by Lago.',
  }),
  lago_order_form_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
  }),
  created_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the order was created.',
  }),
  updated_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the order was last updated.',
  }),
})

export const QuoteBillingItemAddOnObjectSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
  }),
  localId: t.String({
    example: 'b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b',
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  }),
  type: t.Literal('add_on', { example: 'add_on', description: 'The kind of billing item.' }),
  payload: t.Object(
    {
      code: t.Optional(
        t.String({ example: 'setup_fee', description: 'Unique code identifying the add-on.' }),
      ),
      units: t.Optional(
        t.Number({
          example: 1,
          description: 'The number of units billed. It must be greater than 0.',
        }),
      ),
      unitAmountCents: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10000,
          description: 'The amount of one unit, in cents, in the currency of the quote version.',
        }),
      ),
      totalAmountCents: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10000,
          description:
            'The total amount billed for the entry, in cents, in the currency of the quote version.',
        }),
      ),
      fromDatetime: t.Optional(
        t.Union([
          t.Date({
            example: '2026-01-01T00:00:00Z',
            description: 'The beginning of the period covered by the entry, in UTC (ISO 8601).',
          }),
          t.Null(),
        ]),
      ),
      toDatetime: t.Optional(
        t.Union([
          t.Date({
            example: '2026-12-31T23:59:59Z',
            description: 'The end of the period covered by the entry, in UTC (ISO 8601).',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
    },
  ),
  overrides: t.Optional(
    t.Object(
      {
        description: t.Optional(
          t.String({
            example: 'Onboarding package, discounted for the first year',
            description: 'Overrides the description of the add-on.',
          }),
        ),
        units: t.Optional(
          t.Number({
            example: 2,
            description: 'Overrides the number of units billed. It must be greater than 0.',
          }),
        ),
        unitAmountCents: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 8000,
            description: 'Overrides the amount of one unit, in cents.',
          }),
        ),
        totalAmountCents: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 16000,
            description: 'Overrides the total amount billed for the entry, in cents.',
          }),
        ),
        invoiceDisplayName: t.Optional(
          t.String({
            example: 'Onboarding',
            description: 'Overrides the name of the add-on as it appears on the invoice.',
          }),
        ),
        fromDatetime: t.Optional(
          t.Union([
            t.Date({
              example: '2026-01-01T00:00:00Z',
              description:
                'Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).',
            }),
            t.Null(),
          ]),
        ),
        toDatetime: t.Optional(
          t.Union([
            t.Date({
              example: '2026-12-31T23:59:59Z',
              description:
                'Overrides the end of the period covered by the entry, in UTC (ISO 8601).',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        description:
          'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
      },
    ),
  ),
})

export const QuoteBillingItemPlanObjectSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
  }),
  localId: t.Optional(
    t.Union([
      t.String({
        example: 'b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b',
        description:
          'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Literal('plan', { example: 'plan', description: 'The kind of billing item.' }),
  payload: t.Object(
    {
      code: t.Optional(
        t.String({ example: 'premium_plan', description: 'Unique code identifying the plan.' }),
      ),
      subscriptionExternalId: t.Optional(
        t.Union([
          t.String({
            example: 'sub_1234567890',
            description:
              'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
          }),
          t.Null(),
        ]),
      ),
      subscriptionName: t.Optional(
        t.Union([
          t.String({
            example: 'Premium plan - Acme Corp',
            description: 'The name to assign to the subscription created from the entry.',
          }),
          t.Null(),
        ]),
      ),
      billingTime: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('calendar'), t.Literal('anniversary')], {
            example: 'calendar',
            description: 'The billing time of the subscription created from the entry.',
          }),
          t.Null(),
        ]),
      ),
      startDate: t.Optional(
        t.Union([
          t.String({
            example: '2026-01-01T00:00:00Z',
            description:
              'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
          }),
          t.Null(),
        ]),
      ),
      endDate: t.Optional(
        t.Union([
          t.String({
            example: '2027-01-01T00:00:00Z',
            description:
              "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
          }),
          t.Null(),
        ]),
      ),
      paymentMethodId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description:
              'Unique identifier of the payment method to charge for the subscription, created by Lago.',
          }),
          t.Null(),
        ]),
      ),
      charges: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({
                  format: 'uuid',
                  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                  description:
                    'Unique identifier of the charge in Lago. It is required to approve the version.',
                }),
              ),
              billableMetric: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.String({
                        example: 'api_calls',
                        description:
                          'Unique code identifying the billable metric. It is required to approve the version.',
                      }),
                    ),
                  },
                  { description: 'The billable metric the charge is based on.' },
                ),
              ),
              chargeModel: t.Optional(
                t.Union([
                  t.Union(
                    [
                      t.Null(),
                      t.Literal('standard'),
                      t.Literal('graduated'),
                      t.Literal('graduated_percentage'),
                      t.Literal('package'),
                      t.Literal('percentage'),
                      t.Literal('volume'),
                      t.Literal('custom'),
                      t.Literal('dynamic'),
                    ],
                    { example: 'standard', description: 'The pricing model of the charge.' },
                  ),
                  t.Null(),
                ]),
              ),
            }),
            {
              description:
                'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
            },
          ),
          t.Null(),
        ]),
      ),
      fixedCharges: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              id: t.Optional(
                t.String({
                  format: 'uuid',
                  example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
                  description:
                    'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
                }),
              ),
              addOn: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.String({
                        example: 'seats',
                        description:
                          'Unique code identifying the add-on. It is required to approve the version.',
                      }),
                    ),
                  },
                  { description: 'The add-on the fixed charge is based on.' },
                ),
              ),
              chargeModel: t.Optional(
                t.Union([
                  t.Union(
                    [t.Null(), t.Literal('standard'), t.Literal('graduated'), t.Literal('volume')],
                    { example: 'standard', description: 'The pricing model of the fixed charge.' },
                  ),
                  t.Null(),
                ]),
              ),
            }),
            {
              description:
                'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
    },
  ),
  overrides: t.Optional(
    t.Union([
      t.Object(
        {
          amountCents: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 50000,
                description: 'Overrides the base amount of the plan, in cents.',
              }),
              t.Null(),
            ]),
          ),
          amountCurrency: t.Optional(CurrencyOrNullSchema),
          invoiceDisplayName: t.Optional(
            t.Union([
              t.String({
                example: 'Premium',
                description: 'Overrides the name of the plan as it appears on the invoice.',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({
                example: 'Premium plan - Acme Corp',
                description: 'Overrides the name of the plan.',
              }),
              t.Null(),
            ]),
          ),
          description: t.Optional(
            t.Union([
              t.String({
                example: 'Negotiated premium plan',
                description: 'Overrides the description of the plan.',
              }),
              t.Null(),
            ]),
          ),
          trialPeriod: t.Optional(
            t.Union([
              t.Number({
                example: 30,
                description: 'Overrides the trial period of the plan, in days.',
              }),
              t.Null(),
            ]),
          ),
          minimumCommitment: t.Optional(
            t.Union([
              t.Object(
                {
                  amountCents: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        example: 100000,
                        description:
                          'The amount of the minimum commitment, in cents. It must be greater than 0.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  invoiceDisplayName: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Annual commitment',
                        description:
                          'The name of the minimum commitment as it appears on the invoice.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Overrides the minimum commitment of the plan.' },
              ),
              t.Null(),
            ]),
          ),
          usageThresholds: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  amountCents: t.Integer({
                    maximum: 9007199254740991,
                    example: 100000,
                    description:
                      'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
                  }),
                  recurring: t.Optional(
                    t.Union([
                      t.Boolean({
                        example: false,
                        description:
                          'Whether the threshold applies to every period, instead of only once.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  thresholdDisplayName: t.Optional(
                    t.Union([
                      t.String({
                        example: 'First 1,000 EUR of usage',
                        description: 'The name of the threshold as it appears on the invoice.',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                { description: 'Overrides the progressive billing thresholds of the plan.' },
              ),
              t.Null(),
            ]),
          ),
          charges: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  billableMetricCode: t.String({
                    example: 'api_calls',
                    description:
                      'Unique code identifying the billable metric of the charge to override.',
                  }),
                  chargeModel: t.Optional(
                    t.Union([
                      t.Union(
                        [
                          t.Null(),
                          t.Literal('standard'),
                          t.Literal('graduated'),
                          t.Literal('graduated_percentage'),
                          t.Literal('package'),
                          t.Literal('percentage'),
                          t.Literal('volume'),
                          t.Literal('custom'),
                          t.Literal('dynamic'),
                        ],
                        { example: 'standard', description: 'The pricing model of the charge.' },
                      ),
                      t.Null(),
                    ]),
                  ),
                  properties: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          example: { amount: '0.02' },
                          description:
                            'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  minAmountCents: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        example: 10000,
                        description: 'The minimum amount billed for the charge, in cents.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  invoiceDisplayName: t.Optional(
                    t.Union([
                      t.String({
                        example: 'API calls',
                        description: 'The name of the charge as it appears on the invoice.',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                {
                  description:
                    'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
                },
              ),
              t.Null(),
            ]),
          ),
          fixedCharges: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  addOnCode: t.String({
                    example: 'seats',
                    description:
                      'Unique code identifying the add-on of the fixed charge to override.',
                  }),
                  units: t.Optional(
                    t.Union([
                      t.String({
                        example: '10',
                        description: 'The number of units billed by the fixed charge.',
                      }),
                      t.Null(),
                    ]),
                  ),
                  properties: t.Optional(
                    t.Union([
                      t.Object(
                        {},
                        {
                          example: { amount: '5' },
                          description:
                            'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                        },
                      ),
                      t.Null(),
                    ]),
                  ),
                  invoiceDisplayName: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Seats',
                        description: 'The name of the fixed charge as it appears on the invoice.',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                {
                  description:
                    'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
                },
              ),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const QuoteBillingItemCouponObjectSchema = t.Object({
  id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
  }),
  localId: t.String({
    example: 'b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b',
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  }),
  type: t.Literal('coupon', { example: 'coupon', description: 'The kind of billing item.' }),
  payload: t.Object(
    {
      code: t.Optional(
        t.String({ example: 'welcome_offer', description: 'Unique code identifying the coupon.' }),
      ),
      type: t.Optional(
        t.UnionEnum(['fixed_amount', 'percentage'], {
          example: 'fixed_amount',
          description: 'Whether the coupon deducts a fixed amount or a percentage.',
          default: undefined,
        }),
      ),
      amountCents: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10000,
            description:
              'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
          }),
          t.Null(),
        ]),
      ),
      currency: t.Optional(CurrencyOrNullSchema),
      percentageRate: t.Optional(
        t.Union([
          t.Number({
            example: 10.5,
            description:
              'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
          }),
          t.Null(),
        ]),
      ),
      frequency: t.Optional(
        t.Union([
          t.Union([t.Null(), t.Literal('once'), t.Literal('recurring'), t.Literal('forever')], {
            example: 'once',
            description: 'How often the coupon is deducted.',
          }),
          t.Null(),
        ]),
      ),
      frequencyDuration: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
    },
  ),
  overrides: t.Optional(
    t.Union([
      t.Object(
        {
          amountCents: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 15000,
                description: 'Overrides the amount deducted by the coupon, in cents.',
              }),
              t.Null(),
            ]),
          ),
          amountCurrency: t.Optional(CurrencyOrNullSchema),
          percentageRate: t.Optional(
            t.Union([
              t.Number({
                example: 15,
                description:
                  'Overrides the percentage deducted by the coupon. It must be greater than 0.',
              }),
              t.Null(),
            ]),
          ),
          frequency: t.Optional(
            t.Union([
              t.Union([t.Null(), t.Literal('once'), t.Literal('recurring'), t.Literal('forever')], {
                example: 'recurring',
                description: 'Overrides how often the coupon is deducted.',
              }),
              t.Null(),
            ]),
          ),
          frequencyDuration: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 6,
                description:
                  'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
              }),
              t.Null(),
            ]),
          ),
        },
        {
          description:
            'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
        },
      ),
      t.Null(),
    ]),
  ),
})

export const QuoteBillingItemWalletCreditObjectSchema = t.Object({
  localId: t.String({
    example: 'b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b',
    description:
      'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
  }),
  type: t.Literal('wallet_credit', {
    example: 'wallet_credit',
    description: 'The kind of billing item.',
  }),
  payload: t.Object(
    {
      paidCredits: t.Optional(
        t.Union([
          t.String({
            example: '100.0',
            description: 'The number of credits the customer pays for.',
          }),
          t.Null(),
        ]),
      ),
      grantedCredits: t.Optional(
        t.Union([
          t.String({ example: '20.0', description: 'The number of credits granted for free.' }),
          t.Null(),
        ]),
      ),
      rateAmount: t.Optional(
        t.Union([
          t.String({
            example: '1.0',
            description: 'The value of one credit, in the currency of the wallet.',
          }),
          t.Null(),
        ]),
      ),
      currency: t.Optional(CurrencyOrNullSchema),
      expirationAt: t.Optional(
        t.Union([
          t.Date({
            example: '2027-01-01T00:00:00Z',
            description: 'The date and time in UTC (ISO 8601) when the credits expire.',
          }),
          t.Null(),
        ]),
      ),
      appliesTo: t.Optional(
        t.Union([
          t.Object(
            {
              feeTypes: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      [
                        'charge',
                        'add_on',
                        'subscription',
                        'credit',
                        'commitment',
                        'fixed_charge',
                        'product',
                      ],
                      { default: undefined },
                    ),
                    {
                      example: ['charge'],
                      description: 'The fee types the credits can be spent on.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              billableMetricCodes: t.Optional(
                t.Union([
                  t.Array(t.String(), {
                    example: ['api_calls'],
                    description: 'The codes of the billable metrics the credits can be spent on.',
                  }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'The limitations restricting what the credits can be spent on.' },
          ),
          t.Null(),
        ]),
      ),
      recurringTransactionRules: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              trigger: t.Optional(
                t.Union([
                  t.Union([t.Null(), t.Literal('interval'), t.Literal('threshold')], {
                    example: 'interval',
                    description: 'What triggers the top-up.',
                  }),
                  t.Null(),
                ]),
              ),
              interval: t.Optional(
                t.Union([
                  t.Union(
                    [
                      t.Null(),
                      t.Literal('weekly'),
                      t.Literal('monthly'),
                      t.Literal('quarterly'),
                      t.Literal('semiannual'),
                      t.Literal('yearly'),
                    ],
                    {
                      example: 'monthly',
                      description:
                        'How often the wallet is topped up. Only for an `interval` trigger.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              thresholdCredits: t.Optional(
                t.Union([
                  t.String({
                    example: '10.0',
                    description:
                      'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
                  }),
                  t.Null(),
                ]),
              ),
              method: t.Optional(
                t.Union([
                  t.Union([t.Null(), t.Literal('fixed'), t.Literal('target')], {
                    example: 'fixed',
                    description:
                      'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
                  }),
                  t.Null(),
                ]),
              ),
              targetOngoingBalance: t.Optional(
                t.Union([
                  t.String({
                    example: '100.0',
                    description:
                      'The balance the top-up brings the wallet up to. Only for a `target` method.',
                  }),
                  t.Null(),
                ]),
              ),
              grantsTargetTopUp: t.Optional(
                t.Union([
                  t.Boolean({
                    example: false,
                    description: 'Whether the granted credits count towards the target balance.',
                  }),
                  t.Null(),
                ]),
              ),
              paidCredits: t.Optional(
                t.Union([
                  t.String({
                    example: '100.0',
                    description: 'The number of credits the customer pays for on every top-up.',
                  }),
                  t.Null(),
                ]),
              ),
              grantedCredits: t.Optional(
                t.Union([
                  t.String({
                    example: '20.0',
                    description: 'The number of credits granted for free on every top-up.',
                  }),
                  t.Null(),
                ]),
              ),
              startedAt: t.Optional(
                t.Union([
                  t.Date({
                    example: '2026-01-01T00:00:00Z',
                    description:
                      'The date and time in UTC (ISO 8601) when the rule starts applying.',
                  }),
                  t.Null(),
                ]),
              ),
              expirationAt: t.Optional(
                t.Union([
                  t.Date({
                    example: '2027-01-01T00:00:00Z',
                    description:
                      'The date and time in UTC (ISO 8601) when the rule stops applying.',
                  }),
                  t.Null(),
                ]),
              ),
              transactionName: t.Optional(
                t.Union([
                  t.String({
                    example: 'Monthly top-up',
                    description: 'The name given to the wallet transactions created by the rule.',
                  }),
                  t.Null(),
                ]),
              ),
              invoiceRequiresSuccessfulPayment: t.Optional(
                t.Union([
                  t.Boolean({
                    example: false,
                    description:
                      'Whether the credits are granted only once the top-up invoice is paid.',
                  }),
                  t.Null(),
                ]),
              ),
            }),
            {
              description:
                'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
            },
          ),
          t.Null(),
        ]),
      ),
    },
    {
      description:
        'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
    },
  ),
})

export const QuoteBillingItemsSchema = t.Union([
  t.Object(
    {
      addOns: t.Optional(
        t.Array(QuoteBillingItemAddOnObjectSchema, {
          description:
            'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
        }),
      ),
      plans: t.Optional(
        t.Array(QuoteBillingItemPlanObjectSchema, {
          description:
            'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
        }),
      ),
      coupons: t.Optional(
        t.Array(QuoteBillingItemCouponObjectSchema, {
          description: 'The coupons applied to the customer when the quote is executed.',
        }),
      ),
      walletCredits: t.Optional(
        t.Array(QuoteBillingItemWalletCreditObjectSchema, {
          description:
            'The prepaid credit wallets created for the customer when the quote is executed.',
        }),
      ),
    },
    {
      description:
        "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
    },
  ),
  t.Null(),
])

export const OrderObjectExtendedSchema = t.Intersect([
  OrderObjectSchema,
  t.Object({ billing_snapshot: QuoteBillingItemsSchema }),
])

export const OrdersPaginatedSchema = t.Object({
  orders: t.Array(OrderObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export const OrderSchema = t.Object({ order: OrderObjectExtendedSchema })

export const OrderExecuteInputSchema = t.Object(
  { order: t.Optional(t.Object({ execution_mode: t.Optional(OrderExecutionModeEnumSchema) })) },
  {
    description:
      'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
  },
)

export const OrganizationBillingConfigurationSchema = t.Object(
  {
    invoice_footer: t.Optional(
      t.Union([
        t.String({
          example: 'This is my customer footer',
          description:
            'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
        }),
        t.Null(),
      ]),
    ),
    invoice_grace_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description:
          "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
      }),
    ),
    document_locale: t.Optional(
      t.String({
        example: 'en',
        description:
          'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
      }),
    ),
  },
  { description: 'The custom billing settings for your organization.' },
)

export const OrganizationObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
  }),
  name: t.String({ example: 'Name1', description: 'The name of your organization.' }),
  slug: t.String({
    example: 'name1',
    description:
      'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
  }),
  created_at: t.Date({
    example: '2022-05-02T13:04:09Z',
    description:
      'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  webhook_url: t.String({
    example: 'https://webhook.brex.com',
    description:
      'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
  }),
  webhook_urls: t.Array(t.String(), {
    example: ['https://webhook.brex.com', 'https://webhook2.brex.com'],
    description:
      'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
  }),
  country: CountryOrNullSchema,
  default_currency: CurrencySchema,
  address_line1: t.Union([
    t.String({
      example: '100 Brex Street',
      description: "The first line of your organization's billing address.",
    }),
    t.Null(),
  ]),
  address_line2: t.Union([
    t.String({
      example: null,
      description: "The second line of your organization's billing address.",
    }),
    t.Null(),
  ]),
  state: t.Union([
    t.String({ example: 'NYC', description: "The state of your organization's billing address." }),
    t.Null(),
  ]),
  zipcode: t.Union([
    t.String({
      example: '10000',
      description: "The zipcode of your organization's billing address.",
    }),
    t.Null(),
  ]),
  email: t.Union([
    t.String({
      format: 'email',
      example: 'brex@brex.com',
      description: 'The email address of your organization used to bill your customers.',
    }),
    t.Null(),
  ]),
  city: t.Union([
    t.String({
      example: 'New York',
      description: "The city of your organization's billing address.",
    }),
    t.Null(),
  ]),
  legal_name: t.Union([
    t.String({ example: null, description: 'The legal name of your organization.' }),
    t.Null(),
  ]),
  legal_number: t.Union([
    t.String({ example: null, description: 'The legal number of your organization.' }),
    t.Null(),
  ]),
  document_numbering: t.UnionEnum(['per_customer', 'per_organization'], {
    example: 'per_customer',
    description:
      "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
    default: undefined,
  }),
  document_number_prefix: t.String({
    example: 'ORG-1234',
    description:
      'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
  }),
  payment_term: t.Union([PaymentTermObjectSchema, t.Null()], {
    description:
      "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
  }),
  net_payment_term: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description:
        "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
      deprecated: true,
    }),
    t.Null(),
  ]),
  tax_identification_number: t.Union([
    t.String({
      example: 'US123456789',
      description: 'The tax identification number of your organization.',
    }),
    t.Null(),
  ]),
  timezone: TimezoneSchema,
  email_settings: t.Array(
    t.UnionEnum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'], {
      default: undefined,
    }),
    {
      example: ['invoice.finalized', 'credit_note.created'],
      description:
        'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
    },
  ),
  customer_portal_locked_fields: t.Array(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    {
      example: ['country', 'zipcode', 'tax_identification_number'],
      description:
        'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
    },
  ),
  billing_configuration: OrganizationBillingConfigurationSchema,
  taxes: t.Array(TaxObjectSchema, { description: 'List of default organization taxes' }),
  finalize_zero_amount_invoice: t.Boolean({
    example: false,
    description:
      'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
  }),
  document_url_expiration_days: t.Integer({
    minimum: 30,
    maximum: 120,
    example: 30,
    description:
      'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
    default: 30,
  }),
  events_store: t.UnionEnum(['clickhouse', 'postgres'], {
    example: 'clickhouse',
    description:
      'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
    default: undefined,
  }),
})

export const OrganizationSchema = t.Object({ organization: OrganizationObjectSchema })

export const OrganizationUpdateInputSchema = t.Object({
  organization: t.Object({
    webhook_url: t.Optional(
      t.String({
        example: 'https://webhook.brex.com',
        description:
          'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
      }),
    ),
    country: t.Optional(CountryOrNullSchema),
    default_currency: t.Optional(CurrencySchema),
    address_line1: t.Optional(
      t.Union([
        t.String({
          example: '100 Brex Street',
          description: "The first line of your organization's billing address.",
        }),
        t.Null(),
      ]),
    ),
    address_line2: t.Optional(
      t.Union([
        t.String({
          example: null,
          description: "The second line of your organization's billing address.",
        }),
        t.Null(),
      ]),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          example: 'NYC',
          description: "The state of your organization's billing address.",
        }),
        t.Null(),
      ]),
    ),
    zipcode: t.Optional(
      t.Union([
        t.String({
          example: '10000',
          description: "The zipcode of your organization's billing address.",
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'brex@brex.com',
          description: 'The email address of your organization used to bill your customers.',
        }),
        t.Null(),
      ]),
    ),
    city: t.Optional(
      t.Union([
        t.String({
          example: 'New York',
          description: "The city of your organization's billing address.",
        }),
        t.Null(),
      ]),
    ),
    legal_name: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The legal name of your organization.' }),
        t.Null(),
      ]),
    ),
    legal_number: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The legal number of your organization.' }),
        t.Null(),
      ]),
    ),
    document_numbering: t.Optional(
      t.UnionEnum(['per_customer', 'per_organization'], {
        example: 'per_customer',
        description:
          "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
        default: undefined,
      }),
    ),
    document_number_prefix: t.Optional(
      t.String({
        example: 'ORG-1234',
        description:
          'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
      }),
    ),
    net_payment_term: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 365,
        example: 30,
        description:
          "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
        deprecated: true,
      }),
    ),
    tax_identification_number: t.Optional(
      t.Union([
        t.String({
          example: 'US123456789',
          description: 'The tax identification number of your organization.',
        }),
        t.Null(),
      ]),
    ),
    timezone: t.Optional(TimezoneSchema),
    email_settings: t.Optional(
      t.Array(
        t.UnionEnum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created'], {
          default: undefined,
        }),
        {
          example: ['invoice.finalized', 'credit_note.created'],
          description:
            'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
        },
      ),
    ),
    customer_portal_locked_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          example: ['country', 'zipcode', 'tax_identification_number'],
          description:
            'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
        },
      ),
    ),
    billing_configuration: t.Optional(OrganizationBillingConfigurationSchema),
    finalize_zero_amount_invoice: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
      }),
    ),
    document_url_expiration_days: t.Optional(
      t.Integer({
        minimum: 30,
        maximum: 120,
        example: 30,
        description:
          'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
        default: 30,
      }),
    ),
    slug: t.Optional(
      t.String({
        example: 'name1',
        description:
          'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
      }),
    ),
  }),
})

export const PaymentReceiptObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the payment receipt, created by Lago.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
  }),
  number: t.String({
    example: 'LAG-1234-001-002',
    description: 'The unique number assigned to the payment receipt.',
  }),
  file_url: t.Union([
    t.String({
      example: 'https://getlago.com/payment_receipt/file',
      description:
        'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
    }),
    t.Null(),
  ]),
  xml_url: t.Union([
    t.String({
      example: 'https://getlago.com/payment_receipt/xml',
      description:
        'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
    }),
    t.Null(),
  ]),
  payment: PaymentObjectSchema,
})

export const PaymentReceiptsPaginatedSchema = t.Object({
  payment_receipts: t.Array(PaymentReceiptObjectSchema),
  meta: PaginationMetaSchema,
})

export const PaymentReceiptSchema = t.Object({ payment_receipt: PaymentReceiptObjectSchema })

export const PaymentRequestCreateInputSchema = t.Object({
  payment_request: t.Object({
    external_customer_id: t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'The customer external unique identifier (provided by your own application).',
    }),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'dinesh@piedpiper.example',
        description:
          "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
      }),
    ),
    lago_invoice_ids: t.Array(
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      }),
      {
        description:
          "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
      },
    ),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
  }),
})

export const PaymentRequestSchema = t.Object({ payment_request: PaymentRequestObjectSchema })

export const PaymentCreateInputSchema = t.Object({
  payment: t.Object({
    invoice_id: t.String({
      format: 'uuid',
      example: '486b147a-02a1-4ccf-8603-f3541fc25e7a',
      description: 'Unique identifier of the invoice the payment is recorded on, created by Lago.',
    }),
    amount_cents: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 100,
      description: 'The payment amount in cents. It must be greater than zero.',
    }),
    reference: t.String({
      maxLength: 40,
      example: 'ref1',
      description: 'Reference for the payment, such as the bank transfer or cheque number.',
    }),
    paid_at: t.Optional(
      t.Date({
        example: '2025-02-20',
        description:
          "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
      }),
    ),
  }),
})

export const PaymentSchema = t.Object({ payment: PaymentObjectSchema })

export const MinimumCommitmentObjectSchema = t.Union([
  t.Object({
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the minimum commitment, created by Lago.',
    }),
    plan_code: t.Optional(
      t.String({
        example: 'premium',
        description: 'The unique code representing the plan to be attached to the customer.',
      }),
    ),
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 100000,
      description: 'The amount of the minimum commitment in cents.',
    }),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'Minimum Commitment (C1)',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        }),
        t.Null(),
      ]),
    ),
    interval: t.Optional(
      t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
        example: 'monthly',
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
        default: undefined,
      }),
    ),
    created_at: t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
    }),
    updated_at: t.Optional(
      t.Date({
        example: '2022-04-29T08:59:51Z',
        description:
          'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
      }),
    ),
    taxes: t.Optional(
      t.Array(TaxObjectSchema, { description: 'All taxes applied to the minimum commitment.' }),
    ),
  }),
  t.Null(),
])

export const ChargePropertiesSchema = t.Object({
  grouped_by: t.Optional(
    t.Array(t.String(), {
      example: ['agent_name'],
      description:
        '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
      deprecated: true,
    }),
  ),
  pricing_group_keys: t.Optional(
    t.Array(t.String(), {
      example: ['agent_name'],
      description: 'The list of event properties that are used to group the events on the invoice.',
    }),
  ),
  graduated_ranges: t.Optional(
    t.Array(
      t.Object({
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          }),
          t.Null(),
        ]),
        flat_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10',
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
        }),
        per_unit_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '0.5',
          description:
            'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
        }),
      }),
      {
        description:
          'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
      },
    ),
  ),
  graduated_percentage_ranges: t.Optional(
    t.Array(
      t.Object({
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          }),
          t.Null(),
        ]),
        rate: t.String({
          example: '1',
          description:
            'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
        }),
        flat_amount: t.String({
          example: '10',
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
        }),
      }),
      {
        description:
          'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
      },
    ),
  ),
  amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '30',
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
    }),
  ),
  free_units: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
    }),
  ),
  package_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description:
        'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
    }),
  ),
  rate: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '1',
      description:
        'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
    }),
  ),
  fixed_amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '0.5',
      description:
        'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
    }),
  ),
  free_units_per_events: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description:
          'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      }),
      t.Null(),
    ]),
  ),
  free_units_per_total_aggregation: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: '500',
        description:
          'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      }),
      t.Null(),
    ]),
  ),
  per_transaction_max_amount: t.Optional(
    t.Union([
      t.String({
        example: '3.75',
        description:
          'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
      }),
      t.Null(),
    ]),
  ),
  per_transaction_min_amount: t.Optional(
    t.Union([
      t.String({
        example: '1.75',
        description:
          'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
      }),
      t.Null(),
    ]),
  ),
  volume_ranges: t.Optional(
    t.Array(
      t.Object({
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
          }),
          t.Null(),
        ]),
        flat_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10',
          description:
            'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
        }),
        per_unit_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '0.5',
          description:
            'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
        }),
      }),
      {
        description:
          'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
      },
    ),
  ),
})

export const ChargeObjectPropertiesSchema = t.Intersect([
  ChargePropertiesSchema,
  t.Object({
    presentation_group_keys: t.Optional(
      t.Array(
        t.Object({
          value: t.Optional(
            t.String({ example: 'region', description: 'The event property to group by.' }),
          ),
          options: t.Optional(
            t.Object({ display_in_invoice: t.Optional(t.Boolean({ example: true })) }),
          ),
        }),
        {
          example: [{ value: 'region', options: { display_in_invoice: true } }],
          description:
            'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
        },
      ),
    ),
  }),
])

export const ChargeFilterObjectSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the charge filter, created by Lago.',
    }),
    charge_code: t.String({
      example: 'api_requests_charge',
      description: 'Unique code identifying the charge this filter belongs to.',
    }),
    invoice_display_name: t.Union([
      t.String({
        example: 'AWS',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
      }),
      t.Null(),
    ]),
    properties: ChargePropertiesSchema,
    values: t.Record(t.String(), t.Array(t.String()), {
      example: { region: ['us-east-1'] },
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
    }),
  },
  {
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export const ChargeObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of charge, created by Lago.',
  }),
  lago_billable_metric_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the billable metric created by Lago.',
  }),
  code: t.Optional(
    t.String({
      example: 'api_requests_charge',
      description: 'Unique code identifying the charge within the plan.',
    }),
  ),
  billable_metric_code: t.String({
    example: 'requests',
    description: 'Unique code identifying a billable metric.',
  }),
  invoice_display_name: t.Optional(
    t.Union([
      t.String({
        example: 'Setup',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Date({
    example: '2022-09-14T16:35:31Z',
    description:
      'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
  charge_model: ChargeModelEnumSchema,
  pay_in_advance: t.Boolean({
    example: true,
    description:
      'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
  }),
  invoiceable: t.Boolean({
    example: true,
    description:
      'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
  }),
  regroup_paid_fees: t.Union([
    t.Union([t.Null(), t.Literal('invoice')], {
      example: 'invoice',
      description:
        'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
    }),
    t.Null(),
  ]),
  prorated: t.Boolean({
    example: false,
    description:
      'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
  }),
  min_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 1200,
    description:
      'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
  }),
  properties: ChargeObjectPropertiesSchema,
  filters: t.Array(ChargeFilterObjectSchema, {
    description:
      'List of filters used to apply differentiated pricing based on additional event properties.',
  }),
  taxes: t.Optional(t.Array(TaxObjectSchema, { description: 'All taxes applied to the charge.' })),
  applied_pricing_unit: t.Optional(
    t.Union([
      t.Object(
        {
          code: t.String({ example: 'unit_code', description: 'The code of the pricing unit.' }),
          conversion_rate: t.String({
            example: '0.5',
            description: "The conversion rate from pricing units to the plan's currency.",
          }),
        },
        { description: 'The pricing unit applied to the charge.' },
      ),
      t.Null(),
    ]),
  ),
  accepts_target_wallet: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
    }),
  ),
  lago_parent_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier of the parent charge (if this is an override).',
      }),
      t.Null(),
    ]),
  ),
})

export const FixedChargePropertiesSchema = t.Object({
  amount: t.Optional(
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '30',
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
    }),
  ),
  graduated_ranges: t.Optional(
    t.Array(
      t.Object({
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
          }),
          t.Null(),
        ]),
        flat_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10',
          description:
            'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
        }),
        per_unit_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '0.5',
          description:
            'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
        }),
      }),
      {
        description:
          'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
      },
    ),
  ),
  volume_ranges: t.Optional(
    t.Array(
      t.Object({
        from_value: t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
        }),
        to_value: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 10,
            description:
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
          }),
          t.Null(),
        ]),
        flat_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10',
          description:
            'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
        }),
        per_unit_amount: t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '0.5',
          description:
            'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
        }),
      }),
      {
        description:
          'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
      },
    ),
  ),
})

export const FixedChargeObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the fixed charge, created by Lago.',
  }),
  lago_add_on_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the add-on associated with this fixed charge.',
  }),
  invoice_display_name: t.Union([
    t.String({
      example: 'Setup fee',
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
    }),
    t.Null(),
  ]),
  add_on_code: t.String({
    example: 'setup_fee',
    description: 'Unique code used to identify the add-on.',
  }),
  created_at: t.Date({
    example: '2023-06-27T19:43:42Z',
    description:
      'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
  }),
  code: t.String({ example: 'setup_fee', description: 'Unique code for the fixed charge.' }),
  charge_model: t.UnionEnum(['standard', 'graduated', 'volume'], {
    example: 'standard',
    description:
      'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
    default: undefined,
  }),
  pay_in_advance: t.Boolean({
    example: false,
    description:
      'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
  }),
  prorated: t.Boolean({
    example: false,
    description:
      'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
  }),
  properties: FixedChargePropertiesSchema,
  units: t.String({
    example: '1.0',
    description:
      'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
  }),
  lago_parent_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier of the parent fixed charge (for plan versions).',
      }),
      t.Null(),
    ]),
  ),
  taxes: t.Optional(
    t.Array(TaxObjectSchema, { description: 'List of taxes applied to the fixed charge.' }),
  ),
})

export const ApplicableUsageThresholdSchema = t.Object({
  threshold_display_name: t.Union([
    t.String({ example: 'Threshold 1', description: 'The display name of the usage threshold.' }),
    t.Null(),
  ]),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10000,
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
  }),
  recurring: t.Boolean({
    example: true,
    description:
      'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
  }),
})

export const PlanEntitlementPrivilegeObjectSchema = t.Intersect([
  FeaturePrivilegeObjectSchema,
  t.Object({
    value: t.Union(
      [
        t.Integer({ maximum: 9007199254740991, description: 'Value for integer type privileges' }),
        t.Boolean({ description: 'Value for boolean type privileges' }),
        t.String({ description: 'Value for string or select type privileges' }),
      ],
      {
        example: 10,
        description:
          "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
      },
    ),
  }),
])

export const PlanEntitlementObjectSchema = t.Object({
  code: t.String({
    example: 'seats',
    description: 'Unique code used to identify the feature. Max 255 characters.',
  }),
  name: t.Union([
    t.String({
      example: 'Number of seats',
      description: 'Name of the feature. Max 255 characters.',
    }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({
      example: 'Number of users of the account',
      description: 'Description of the feature. Max 600 characters.',
    }),
    t.Null(),
  ]),
  privileges: t.Array(PlanEntitlementPrivilegeObjectSchema, {
    example: [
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
    description:
      'Privileges associated with this feature. Each privilege must have a value assigned.',
  }),
})

export const PlanEntitlementSchema = t.Object({ entitlement: PlanEntitlementObjectSchema })

export const PlanObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the plan created by Lago.',
  }),
  name: t.String({ example: 'Startup', description: 'The name of the plan.' }),
  invoice_display_name: t.Optional(
    t.Union([
      t.String({
        example: 'Startup plan',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      }),
      t.Null(),
    ]),
  ),
  created_at: t.Date({
    example: '2023-06-27T19:43:42Z',
    description:
      'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
  }),
  code: t.String({
    example: 'startup',
    description:
      'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
  }),
  interval: t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
    example: 'monthly',
    description:
      'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
    default: undefined,
  }),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Plan for early stage startups.',
        description: 'The description on the plan.',
      }),
      t.Null(),
    ]),
  ),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10000,
    description:
      'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
  }),
  amount_currency: CurrencySchema,
  trial_period: t.Optional(
    t.Union([
      t.Number({
        example: 5,
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
      }),
      t.Null(),
    ]),
  ),
  pay_in_advance: t.Optional(
    t.Boolean({
      example: true,
      description:
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
    }),
  ),
  bill_charges_monthly: t.Optional(
    t.Union([
      t.Boolean({
        example: null,
        description:
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      }),
      t.Null(),
    ]),
  ),
  bill_fixed_charges_monthly: t.Optional(
    t.Union([
      t.Boolean({
        example: null,
        description:
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      }),
      t.Null(),
    ]),
  ),
  parent_id: t.Optional(
    t.Union([
      t.String({
        format: 'uuid',
        example: null,
        description:
          'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
      }),
      t.Null(),
    ]),
  ),
  pending_deletion: t.Optional(
    t.Boolean({
      example: false,
      description:
        'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
    }),
  ),
  minimum_commitment: t.Optional(MinimumCommitmentObjectSchema),
  charges: t.Optional(
    t.Array(ChargeObjectSchema, {
      example: [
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
      description: 'Additional usage-based charges for this plan.',
    }),
  ),
  fixed_charges: t.Optional(
    t.Array(FixedChargeObjectSchema, {
      example: [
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
      description:
        'List of fixed charges for this plan. Only returned when creating, retrieving, updating or deleting a plan. It is not returned when listing plans, in the plan webhooks, or on the plan nested in a subscription.',
    }),
  ),
  taxes: t.Optional(t.Array(TaxObjectSchema, { description: 'All taxes applied to the plan.' })),
  usage_thresholds: t.Optional(
    t.Array(UsageThresholdObjectSchema, {
      description: 'List of usage thresholds applied to the plan.',
    }),
  ),
  applicable_usage_thresholds: t.Optional(
    t.Array(ApplicableUsageThresholdSchema, {
      description:
        'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
    }),
  ),
  entitlements: t.Optional(
    t.Array(PlanEntitlementSchema, {
      description:
        'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
    }),
  ),
  metadata: t.Optional(MetadataObjectSchema),
})

export const PlansPaginatedSchema = t.Object({
  plans: t.Array(PlanObjectSchema),
  meta: PaginationMetaSchema,
})

export const MinimumCommitmentInputSchema = t.Union([
  t.Object(
    {
      amount_cents: t.Integer({
        maximum: 9007199254740991,
        example: 100000,
        description: 'The amount of the minimum commitment in cents.',
      }),
      invoice_display_name: t.Optional(
        t.String({
          example: 'Minimum Commitment (C1)',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        }),
      ),
      tax_codes: t.Optional(TaxCodesSchema),
    },
    { description: 'Minimum commitment for this plan.' },
  ),
  t.Null(),
])

export const ChargeFilterInputSchema = t.Object(
  {
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'AWS',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    properties: t.Optional(ChargePropertiesSchema),
    values: t.Record(t.String(), t.Array(t.String()), {
      example: { region: ['us-east-1'] },
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
    }),
  },
  {
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export const UsageThresholdInputSchema = t.Object({
  threshold_display_name: t.Optional(
    t.Union([
      t.String({ example: 'Threshold 1', description: 'The display name of the usage threshold.' }),
      t.Null(),
    ]),
  ),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 10000,
    description: 'The amount to reach to trigger a `progressive_billing` invoice.',
  }),
  recurring: t.Optional(
    t.Boolean({
      example: true,
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      default: false,
    }),
  ),
})

export const PlanCreateInputSchema = t.Object({
  plan: t.Object({
    name: t.String({ example: 'Startup', description: 'The name of the plan.' }),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'Startup plan',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    code: t.String({
      example: 'startup',
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
    }),
    interval: t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
      example: 'monthly',
      description:
        'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
      default: undefined,
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Plan for early stage startups.',
          description: 'The description on the plan.',
        }),
        t.Null(),
      ]),
    ),
    amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 10000,
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
    }),
    amount_currency: CurrencySchema,
    trial_period: t.Optional(
      t.Union([
        t.Number({
          example: 5,
          description:
            'The duration in days during which the base cost of the plan is offered for free.',
        }),
        t.Null(),
      ]),
    ),
    pay_in_advance: t.Boolean({
      example: true,
      description:
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
    }),
    bill_charges_monthly: t.Optional(
      t.Union([
        t.Boolean({
          example: null,
          description:
            "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        }),
        t.Null(),
      ]),
    ),
    bill_fixed_charges_monthly: t.Optional(
      t.Union([
        t.Boolean({
          example: null,
          description:
            "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        }),
        t.Null(),
      ]),
    ),
    tax_codes: t.Optional(TaxCodesSchema),
    minimum_commitment: t.Optional(MinimumCommitmentInputSchema),
    charges: t.Optional(
      t.Array(
        t.Object({
          billable_metric_id: t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description: 'Unique identifier of the billable metric created by Lago.',
          }),
          code: t.Optional(
            t.String({
              example: 'api_requests_charge',
              description:
                'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
            }),
          ),
          charge_model: ChargeModelEnumSchema,
          pay_in_advance: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
            }),
          ),
          invoiceable: t.Optional(
            t.Boolean({
              example: true,
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
            }),
          ),
          regroup_paid_fees: t.Optional(
            t.Union([
              t.Union([t.Null(), t.Literal('invoice')], {
                example: 'invoice',
                description:
                  'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              }),
              t.Null(),
            ]),
          ),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          prorated: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
            }),
          ),
          min_amount_cents: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
            }),
          ),
          properties: t.Optional(ChargeObjectPropertiesSchema),
          filters: t.Optional(
            t.Array(ChargeFilterInputSchema, {
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: t.Optional(TaxCodesSchema),
          applied_pricing_unit: t.Optional(
            t.Object(
              {
                code: t.Optional(
                  t.String({ example: 'credits', description: 'The code of the pricing unit.' }),
                ),
                conversion_rate: t.Optional(
                  t.String({
                    example: '0.5',
                    description:
                      "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
                  }),
                ),
              },
              { description: 'The pricing unit to apply to the charge.' },
            ),
          ),
          accepts_target_wallet: t.Optional(
            t.Union([
              t.Boolean({
                example: false,
                description:
                  'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          example: [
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
          description: 'Additional usage-based charges for this plan.',
        },
      ),
    ),
    fixed_charges: t.Optional(
      t.Array(
        t.Object({
          add_on_id: t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description: 'Unique identifier of the add-on associated with this fixed charge.',
          }),
          code: t.Optional(
            t.String({
              example: 'setup_fee',
              description:
                'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
            }),
          ),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup fee',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          units: t.Optional(
            t.Number({
              example: 1,
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              default: 0,
            }),
          ),
          charge_model: t.UnionEnum(['standard', 'graduated', 'volume'], {
            example: 'standard',
            description:
              'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
            default: undefined,
          }),
          pay_in_advance: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              default: false,
            }),
          ),
          prorated: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              default: false,
            }),
          ),
          properties: t.Optional(FixedChargePropertiesSchema),
          tax_codes: t.Optional(TaxCodesSchema),
          apply_units_immediately: t.Optional(
            t.Boolean({
              example: false,
              description:
                'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
              default: false,
            }),
          ),
        }),
        {
          example: [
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
          description: 'Additional fixed charges for this plan.',
        },
      ),
    ),
    usage_thresholds: t.Optional(
      t.Array(UsageThresholdInputSchema, {
        description: 'List of usage thresholds to apply to the plan.',
      }),
    ),
    metadata: t.Optional(MetadataInputSchema),
  }),
})

export const PlanSchema = t.Object({ plan: PlanObjectSchema })

export const PlanUpdateInputSchema = t.Object({
  plan: t.Object({
    name: t.Optional(t.String({ example: 'Startup', description: 'The name of the plan.' })),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'Startup plan',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    code: t.Optional(
      t.String({
        example: 'startup',
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      }),
    ),
    interval: t.Optional(
      t.UnionEnum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'], {
        example: 'monthly',
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Plan for early stage startups.',
          description: 'The description on the plan.',
        }),
        t.Null(),
      ]),
    ),
    amount_cents: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000,
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      }),
    ),
    amount_currency: t.Optional(CurrencySchema),
    trial_period: t.Optional(
      t.Union([
        t.Number({
          example: 5,
          description:
            'The duration in days during which the base cost of the plan is offered for free.',
        }),
        t.Null(),
      ]),
    ),
    pay_in_advance: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      }),
    ),
    bill_charges_monthly: t.Optional(
      t.Union([
        t.Boolean({
          example: null,
          description:
            "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        }),
        t.Null(),
      ]),
    ),
    bill_fixed_charges_monthly: t.Optional(
      t.Union([
        t.Boolean({
          example: null,
          description:
            "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        }),
        t.Null(),
      ]),
    ),
    tax_codes: t.Optional(TaxCodesSchema),
    minimum_commitment: t.Optional(MinimumCommitmentInputSchema),
    charges: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description: 'Unique identifier of the charge created by Lago.',
            }),
          ),
          billable_metric_id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description: 'Unique identifier of the billable metric created by Lago.',
            }),
          ),
          code: t.Optional(
            t.String({
              example: 'api_requests_charge',
              description:
                'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
            }),
          ),
          charge_model: t.Optional(ChargeModelEnumSchema),
          pay_in_advance: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
            }),
          ),
          invoiceable: t.Optional(
            t.Boolean({
              example: true,
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
            }),
          ),
          regroup_paid_fees: t.Optional(
            t.Union([
              t.Union([t.Null(), t.Literal('invoice')], {
                example: 'invoice',
                description:
                  'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              }),
              t.Null(),
            ]),
          ),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          prorated: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
            }),
          ),
          min_amount_cents: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
            }),
          ),
          properties: t.Optional(ChargeObjectPropertiesSchema),
          filters: t.Optional(
            t.Array(ChargeFilterInputSchema, {
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: t.Optional(TaxCodesSchema),
          applied_pricing_unit: t.Optional(
            t.Object(
              {
                code: t.Optional(
                  t.String({
                    example: 'credits',
                    description:
                      'The code of the pricing unit. Only used when the charge is created by this request.',
                  }),
                ),
                conversion_rate: t.Optional(
                  t.String({
                    example: '0.5',
                    description:
                      "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                  }),
                ),
              },
              {
                description:
                  'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
              },
            ),
          ),
          accepts_target_wallet: t.Optional(
            t.Union([
              t.Boolean({
                example: false,
                description:
                  'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              }),
              t.Null(),
            ]),
          ),
        }),
        {
          example: [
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
          description: 'Additional usage-based charges for this plan.',
        },
      ),
    ),
    fixed_charges: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description:
                'Unique identifier of the fixed charge created by Lago (required for updates).',
            }),
          ),
          add_on_id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description: 'Unique identifier of the add-on associated with this fixed charge.',
            }),
          ),
          code: t.Optional(
            t.String({
              example: 'setup_fee',
              description:
                'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
            }),
          ),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup fee',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          units: t.Optional(
            t.Number({
              example: 1,
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              default: 0,
            }),
          ),
          charge_model: t.Optional(
            t.UnionEnum(['standard', 'graduated', 'volume'], {
              example: 'standard',
              description:
                'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
              default: undefined,
            }),
          ),
          pay_in_advance: t.Optional(
            t.Boolean({
              example: false,
              description:
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              default: false,
            }),
          ),
          prorated: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              default: false,
            }),
          ),
          properties: t.Optional(FixedChargePropertiesSchema),
          tax_codes: t.Optional(TaxCodesSchema),
          apply_units_immediately: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
            }),
          ),
        }),
        {
          example: [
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
          description: 'Additional fixed charges for this plan.',
        },
      ),
    ),
    usage_thresholds: t.Optional(
      t.Array(UsageThresholdInputSchema, {
        description: 'List of usage thresholds to apply to the plan.',
      }),
    ),
    cascade_updates: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
      }),
    ),
    metadata: t.Optional(MetadataInputSchema),
  }),
})

export const PlanEntitlementsSchema = t.Object({
  entitlements: t.Array(PlanEntitlementObjectSchema),
})

export const EntitlementUpdateInputSchema = t.Object({
  entitlements: t.Optional(
    t.Record(
      t.String(),
      t.Record(
        t.String(),
        t.Union([t.Integer({ maximum: 9007199254740991 }), t.Boolean(), t.String()]),
        {
          description:
            'Privilege values for this feature. All privileges must exist on the feature.',
        },
      ),
      {
        example: { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
        description:
          'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
      },
    ),
  ),
})

export const PlanMetadataResponseSchema = t.Object({ metadata: MetadataObjectSchema })

export const ChargesPaginatedSchema = t.Object({
  charges: t.Array(ChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export const ChargeOverridableInputSchema = t.Object(
  {
    invoice_display_name: t.Optional(
      t.String({
        example: 'Setup',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      }),
    ),
    min_amount_cents: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
      }),
    ),
    properties: t.Optional(ChargeObjectPropertiesSchema),
    filters: t.Optional(
      t.Array(ChargeFilterInputSchema, {
        description:
          'List of filters used to apply differentiated pricing based on additional event properties.',
      }),
    ),
    tax_codes: t.Optional(TaxCodesSchema),
    applied_pricing_unit: t.Optional(
      t.Object(
        {
          code: t.Optional(
            t.String({ example: 'credits', description: 'The code of the pricing unit.' }),
          ),
          conversion_rate: t.Optional(
            t.String({
              example: '0.5',
              description:
                "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
            }),
          ),
        },
        { description: 'The pricing unit to apply to the charge.' },
      ),
    ),
  },
  { description: 'Properties of a charge that can be overridden at the subscription level.' },
)

export const ChargeInputSchema = t.Intersect([
  ChargeOverridableInputSchema,
  t.Object({
    billable_metric_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description: 'Unique identifier of the billable metric created by Lago.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'api_requests_charge',
        description: 'Unique code identifying the charge within the plan.',
      }),
    ),
    charge_model: t.Optional(ChargeModelEnumSchema),
    pay_in_advance: t.Optional(
      t.Boolean({
        example: false,
        description:
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
      }),
    ),
    invoiceable: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
      }),
    ),
    regroup_paid_fees: t.Optional(
      t.Union([
        t.Union([t.Null(), t.Literal('invoice')], {
          example: null,
          description:
            'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        }),
        t.Null(),
      ]),
    ),
    prorated: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
      }),
    ),
    accepts_target_wallet: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const ChargeCreateInputSchema = t.Object({
  charge: t.Intersect([
    ChargeInputSchema,
    t.Unknown(),
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
        }),
      ),
    }),
  ]),
})

export const ChargeSchema = t.Object({ charge: ChargeObjectSchema })

export const ChargeUpdateInputSchema = t.Object({
  charge: t.Intersect([
    ChargeInputSchema,
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        }),
      ),
    }),
  ]),
})

export const ChargeDeleteInputSchema = t.Object({
  charge: t.Optional(
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
        }),
      ),
    }),
  ),
})

export const ChargeFilterFullObjectSchema = t.Object(
  {
    lago_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier of the charge filter, created by Lago.',
    }),
    charge_code: t.String({
      example: 'api_requests_charge',
      description: 'Unique code identifying the charge this filter belongs to.',
    }),
    invoice_display_name: t.Union([
      t.String({
        example: 'AWS',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
      }),
      t.Null(),
    ]),
    properties: ChargePropertiesSchema,
    values: t.Record(t.String(), t.Array(t.String()), {
      example: { region: ['us-east-1'] },
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
    }),
  },
  {
    description:
      'Charge filter values used to apply differentiated pricing based on additional event properties.',
  },
)

export const ChargeFiltersPaginatedSchema = t.Object({
  filters: t.Array(ChargeFilterFullObjectSchema),
  meta: PaginationMetaSchema,
})

export const ChargeFilterCreateInputSchema = t.Object({
  filter: t.Object({
    cascade_updates: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
      }),
    ),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'AWS',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    properties: t.Optional(ChargePropertiesSchema),
    values: t.Record(t.String(), t.Array(t.String()), {
      example: { region: ['us-east-1'] },
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
    }),
  }),
})

export const ChargeFilterResponseSchema = t.Object({ filter: ChargeFilterFullObjectSchema })

export const ChargeFilterUpdateInputSchema = t.Object({
  filter: t.Object({
    cascade_updates: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
      }),
    ),
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'AWS',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    properties: t.Optional(ChargePropertiesSchema),
    values: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        example: { region: ['us-east-1'] },
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
      }),
    ),
  }),
})

export const ChargeFilterDeleteInputSchema = t.Object({
  filter: t.Optional(
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
        }),
      ),
    }),
  ),
})

export const FixedChargesPaginatedSchema = t.Object({
  fixed_charges: t.Array(FixedChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export const FixedChargeOverridableInputSchema = t.Object(
  {
    invoice_display_name: t.Optional(
      t.Union([
        t.String({
          example: 'Setup Fee',
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
        }),
        t.Null(),
      ]),
    ),
    units: t.Optional(
      t.String({ example: '1.0', description: 'The quantity of units for the fixed charge.' }),
    ),
    apply_units_immediately: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
      }),
    ),
    properties: t.Optional(ChargePropertiesSchema),
    tax_codes: t.Optional(TaxCodesSchema),
  },
  { description: 'Properties of a fixed charge that can be overridden at the subscription level.' },
)

export const FixedChargeModelEnumSchema = t.UnionEnum(['standard', 'graduated', 'volume'], {
  description:
    'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
  default: undefined,
})

export const FixedChargeInputSchema = t.Intersect([
  FixedChargeOverridableInputSchema,
  t.Object({
    add_on_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
      }),
    ),
    add_on_code: t.Optional(
      t.String({
        example: 'setup_fee',
        description:
          'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'setup_fee_charge',
        description: 'Unique code identifying the fixed charge within the plan.',
      }),
    ),
    charge_model: t.Optional(FixedChargeModelEnumSchema),
    pay_in_advance: t.Optional(
      t.Boolean({
        example: true,
        description:
          'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
      }),
    ),
    prorated: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
      }),
    ),
  }),
])

export const FixedChargeCreateInputSchema = t.Object({
  fixed_charge: t.Intersect([
    FixedChargeInputSchema,
    t.Unknown(),
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
        }),
      ),
    }),
  ]),
})

export const FixedChargeSchema = t.Object({ fixed_charge: FixedChargeObjectSchema })

export const FixedChargeUpdateInputSchema = t.Object({
  fixed_charge: t.Intersect([
    FixedChargeInputSchema,
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description:
            'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        }),
      ),
    }),
  ]),
})

export const FixedChargeDeleteInputSchema = t.Object({
  fixed_charge: t.Optional(
    t.Object({
      cascade_updates: t.Optional(
        t.Boolean({
          example: true,
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
        }),
      ),
    }),
  ),
})

export const QuoteBaseObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the quote, created by Lago.',
  }),
  number: t.String({
    example: 'QT-2026-0001',
    description: 'The unique number assigned to the quote by Lago.',
  }),
  order_type: QuoteOrderTypeEnumSchema,
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the customer the quote is addressed to, created by Lago.',
  }),
  lago_subscription_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
    }),
    t.Null(),
  ]),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  created_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the quote was created.',
  }),
  updated_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the quote was last updated.',
  }),
})

export const QuoteVersionStatusEnumSchema = t.UnionEnum(['draft', 'approved', 'voided'], {
  example: 'draft',
  description:
    'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
  default: undefined,
})

export const QuoteVersionVoidReasonEnumSchema = t.Union([
  t.Union(
    [
      t.Null(),
      t.Literal('manual'),
      t.Literal('superseded'),
      t.Literal('cascade_of_expired'),
      t.Literal('cascade_of_voided'),
    ],
    {
      example: 'manual',
      description:
        'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
    },
  ),
  t.Null(),
])

export const QuoteVersionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the quote version, created by Lago.',
  }),
  lago_quote_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the quote the version belongs to, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  version: t.Integer({
    maximum: 9007199254740991,
    example: 1,
    description:
      'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
  }),
  status: QuoteVersionStatusEnumSchema,
  currency: CurrencyOrNullSchema,
  billing_entity_code: t.Union([
    t.String({
      example: 'acme_corp',
      description:
        "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
    }),
    t.Null(),
  ]),
  void_reason: QuoteVersionVoidReasonEnumSchema,
  approved_at: t.Union([
    t.Date({
      example: '2026-04-29T08:59:51Z',
      description:
        'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
    }),
    t.Null(),
  ]),
  voided_at: t.Union([
    t.Date({
      example: '2026-04-29T08:59:51Z',
      description:
        'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the version was created.',
  }),
  updated_at: t.Date({
    example: '2026-04-29T08:59:51Z',
    description: 'The date and time in UTC (ISO 8601) when the version was last updated.',
  }),
})

export const QuoteObjectSchema = t.Intersect([
  QuoteBaseObjectSchema,
  t.Object({
    current_version: t.Union([QuoteVersionObjectSchema, t.Null()], {
      description:
        'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
    }),
  }),
])

export const QuotesPaginatedSchema = t.Object({
  quotes: t.Array(QuoteObjectSchema),
  meta: PaginationMetaSchema,
})

export const QuoteOwnerObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the user owning the quote, created by Lago.',
  }),
  email: t.Union([
    t.String({
      format: 'email',
      example: 'sales@getlago.com',
      description: 'The email address of the user owning the quote.',
    }),
    t.Null(),
  ]),
})

export const QuoteObjectExtendedSchema = t.Intersect([
  QuoteObjectSchema,
  t.Object({
    owners: t.Array(QuoteOwnerObjectSchema, {
      description: 'The users of the organization responsible for the quote.',
    }),
  }),
])

export const QuoteSchema = t.Object({ quote: QuoteObjectExtendedSchema })

export const QuoteVersionsPaginatedSchema = t.Object({
  quote_versions: t.Array(QuoteVersionObjectSchema),
  meta: PaginationMetaSchema,
})

export const QuoteVersionObjectExtendedSchema = t.Intersect([
  QuoteVersionObjectSchema,
  t.Object({
    content: t.Union([
      t.String({
        example: '<h1>Quote QT-2026-0001</h1><p>Prepared for Acme Corp.</p>',
        description:
          'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
      }),
      t.Null(),
    ]),
    billing_items: QuoteBillingItemsSchema,
  }),
])

export const QuoteVersionSchema = t.Object({ quote_version: QuoteVersionObjectExtendedSchema })

export const QuoteVersionApproveInputSchema = t.Object(
  {
    expires_at: t.Optional(
      t.Date({
        example: '2026-06-30T23:59:59Z',
        description:
          'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
      }),
    ),
  },
  { description: 'Parameters available when approving a quote version.' },
)

export const PlanOverridesObjectSchema = t.Object(
  {
    amount_cents: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10000,
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      }),
    ),
    amount_currency: t.Optional(CurrencySchema),
    description: t.Optional(
      t.String({
        example: 'Plan for early stage startups.',
        description: 'The description on the plan.',
      }),
    ),
    invoice_display_name: t.Optional(
      t.String({
        example: 'Startup plan',
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Startup', description: 'The name of the plan.' })),
    tax_codes: t.Optional(TaxCodesSchema),
    trial_period: t.Optional(
      t.Number({
        example: 5,
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
      }),
    ),
    minimum_commitment: t.Optional(MinimumCommitmentInputSchema),
    charges: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description: 'Unique identifier of the charge created by Lago.',
            }),
          ),
          billable_metric_id: t.Optional(
            t.String({
              format: 'uuid',
              example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
              description: 'Unique identifier of the billable metric created by Lago.',
            }),
          ),
          code: t.Optional(
            t.String({
              example: 'api_requests_charge',
              description: 'Unique code identifying the charge within the plan.',
            }),
          ),
          charge_model: t.Optional(ChargeModelEnumSchema),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          min_amount_cents: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
            }),
          ),
          properties: t.Optional(ChargeObjectPropertiesSchema),
          filters: t.Optional(
            t.Array(ChargeFilterInputSchema, {
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: t.Optional(TaxCodesSchema),
          applied_pricing_unit: t.Optional(
            t.Object(
              {
                code: t.Optional(
                  t.String({ example: 'credits', description: 'The code of the pricing unit.' }),
                ),
                conversion_rate: t.Optional(
                  t.String({
                    example: '0.5',
                    description:
                      "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                  }),
                ),
              },
              {
                description:
                  'Updates the pricing unit conversion rate for this charge. Only applies if the charge has applied pricing unit.',
              },
            ),
          ),
        }),
        { description: 'Additional usage-based charges for this plan.' },
      ),
    ),
    fixed_charges: t.Optional(
      t.Array(
        t.Object({
          id: t.String({
            format: 'uuid',
            example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
            description: 'Unique identifier of the fixed charge created by Lago.',
          }),
          invoice_display_name: t.Optional(
            t.String({
              example: 'Setup fee',
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            }),
          ),
          units: t.Optional(
            t.Number({
              example: 1,
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              default: 0,
            }),
          ),
          apply_units_immediately: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
            }),
          ),
          properties: t.Optional(FixedChargePropertiesSchema),
          tax_codes: t.Optional(TaxCodesSchema),
        }),
        {
          description:
            'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
        },
      ),
    ),
    usage_thresholds: t.Optional(
      t.Array(UsageThresholdInputSchema, {
        description:
          '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
        deprecated: true,
      }),
    ),
  },
  { description: 'Based plan overrides.' },
)

export const SubscriptionActivationRuleInputSchema = t.Object({
  type: t.Literal('payment', {
    example: 'payment',
    description:
      'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
  }),
  timeout_hours: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 48,
      description:
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
    }),
  ),
})

export const SubscriptionCreateInputSchema = t.Object({
  authorization: t.Optional(
    t.Object(
      {
        amount_cents: t.Integer({
          maximum: 9007199254740991,
          example: 1000,
          description: 'The amount of the authorization in cents.',
        }),
        amount_currency: t.String({
          example: 'USD',
          description: 'The currency of the authorization.',
        }),
      },
      {
        description:
          "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
      },
    ),
  ),
  subscription: t.Object({
    billing_entity_code: t.Optional(
      t.String({
        example: 'default',
        description:
          'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
      }),
    ),
    external_customer_id: t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'The customer external unique identifier (provided by your own application)',
    }),
    plan_code: t.String({
      example: 'premium',
      description:
        'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
    }),
    name: t.Optional(
      t.String({
        example: 'Repository A',
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
      }),
    ),
    external_id: t.String({
      example: 'my_sub_1234567890',
      description:
        'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
    }),
    billing_time: t.Optional(
      t.UnionEnum(['calendar', 'anniversary'], {
        example: 'anniversary',
        description:
          'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
        default: undefined,
      }),
    ),
    ending_at: t.Optional(
      t.Date({
        example: '2022-10-08T00:00:00Z',
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
      }),
    ),
    subscription_at: t.Optional(
      t.Date({
        example: '2022-08-08T00:00:00Z',
        description:
          'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      }),
    ),
    plan_overrides: t.Optional(PlanOverridesObjectSchema),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
    consolidate_invoice: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        default: true,
      }),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description:
            'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
      }),
    ),
    progressive_billing_disabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
        default: false,
      }),
    ),
    usage_thresholds: t.Optional(
      t.Array(UsageThresholdInputSchema, {
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
      }),
    ),
    activation_rules: t.Optional(
      t.Array(SubscriptionActivationRuleInputSchema, {
        description:
          "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
      }),
    ),
  }),
})

export const SubscriptionEntitlementPrivilegeObjectSchema = t.Intersect([
  FeaturePrivilegeObjectSchema,
  t.Object({
    value: t.Union(
      [
        t.Integer({ maximum: 9007199254740991, description: 'Value for integer type privileges' }),
        t.Boolean({ description: 'Value for boolean type privileges' }),
        t.String({ description: 'Value for string or select type privileges' }),
      ],
      {
        example: 10,
        description:
          "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
      },
    ),
    plan_value: t.Union(
      [
        t.Integer({ maximum: 9007199254740991, description: 'Value for integer type privileges' }),
        t.Boolean({ description: 'Value for boolean type privileges' }),
        t.String({ description: 'Value for string or select type privileges' }),
        t.Null(),
      ],
      {
        example: 10,
        description:
          "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
      },
    ),
    override_value: t.Union(
      [
        t.Integer({ maximum: 9007199254740991, description: 'Value for integer type privileges' }),
        t.Boolean({ description: 'Value for boolean type privileges' }),
        t.String({ description: 'Value for string or select type privileges' }),
        t.Null(),
      ],
      {
        example: 10,
        description:
          "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
      },
    ),
  }),
])

export const SubscriptionEntitlementObjectSchema = t.Object({
  code: t.String({
    example: 'seats',
    description: 'Unique code used to identify the feature. Max 255 characters.',
  }),
  name: t.Union([
    t.String({
      example: 'Number of seats',
      description: 'Name of the feature. Max 255 characters.',
    }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({
      example: 'Number of users of the account',
      description: 'Description of the feature. Max 600 characters.',
    }),
    t.Null(),
  ]),
  privileges: t.Array(SubscriptionEntitlementPrivilegeObjectSchema, {
    example: [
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
    description:
      'Privileges associated with this feature. Each privilege shows the plan value and any subscription override.',
  }),
  overrides: t.Object(
    {},
    {
      example: { max: 15, provider: 'okta' },
      description:
        'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
    },
  ),
})

export const SubscriptionObjectExtendedSchema = t.Intersect([
  SubscriptionObjectSchema,
  t.Object({
    plan: t.Optional(PlanObjectSchema),
    applicable_usage_thresholds: t.Optional(
      t.Array(ApplicableUsageThresholdSchema, {
        description:
          'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
      }),
    ),
    entitlements: t.Optional(
      t.Array(SubscriptionEntitlementObjectSchema, {
        description:
          'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
      }),
    ),
  }),
])

export const SubscriptionExtendedSchema = t.Object({
  subscription: SubscriptionObjectExtendedSchema,
  authorization: t.Optional(
    t.Object(
      {
        id: t.String({
          example: 'pi_1a901a901a901a901a901a90',
          description: 'The identifier of the Stripe payment intent.',
        }),
        object: t.String({
          example: 'payment_intent',
          description: 'The Stripe object type. Always `payment_intent`.',
        }),
        amount: t.Integer({
          maximum: 9007199254740991,
          example: 5000,
          description: 'The authorized amount, in cents.',
        }),
        amount_capturable: t.Integer({
          maximum: 9007199254740991,
          example: 5000,
          description: 'The amount that can still be captured from the authorization, in cents.',
        }),
        status: t.String({
          example: 'requires_capture',
          description:
            'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
        }),
      },
      {
        description:
          'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
      },
    ),
  ),
})

export const SubscriptionUpdateInputSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['active', 'pending'], {
      example: 'active',
      description:
        'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
      default: undefined,
    }),
  ),
  subscription: t.Object({
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Repository B',
          description:
            "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        }),
        t.Null(),
      ]),
    ),
    ending_at: t.Optional(
      t.Union([
        t.Date({
          example: '2022-10-08T00:00:00Z',
          description:
            'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        }),
        t.Null(),
      ]),
    ),
    subscription_at: t.Optional(
      t.Date({
        example: '2022-08-08T00:00:00Z',
        description:
          'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      }),
    ),
    plan_overrides: t.Optional(PlanOverridesObjectSchema),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
    consolidate_invoice: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
      }),
    ),
    billing_entity_code: t.Optional(
      t.String({
        example: 'default',
        description:
          'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
      }),
    ),
    on_termination_credit_note: t.Optional(
      t.UnionEnum(['credit', 'refund', 'offset', 'skip'], {
        example: 'credit',
        description:
          'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
        default: undefined,
      }),
    ),
    on_termination_invoice: t.Optional(
      t.UnionEnum(['generate', 'skip'], {
        example: 'generate',
        description:
          'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
        default: undefined,
      }),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description:
            'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        }),
        t.Null(),
      ]),
    ),
    payment_term: t.Optional(
      t.Union([PaymentTermObjectSchema, t.Null()], {
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
      }),
    ),
    progressive_billing_disabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
        default: false,
      }),
    ),
    usage_thresholds: t.Optional(
      t.Array(UsageThresholdInputSchema, {
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
      }),
    ),
    activation_rules: t.Optional(
      t.Array(SubscriptionActivationRuleInputSchema, {
        description:
          'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
      }),
    ),
  }),
})

export const LifetimeUsageThresholdObjectSchema = t.Object({
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The usage threshold amount in cents.',
  }),
  completion_ratio: t.Number({
    example: 0.5,
    description: 'The completion ratio of the usage threshold.',
  }),
  reached_at: t.Union([
    t.Date({
      example: '2024-01-01T00:00:00Z',
      description:
        'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
    }),
    t.Null(),
  ]),
})

export const LifetimeUsageObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
  }),
  lago_subscription_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
  }),
  external_subscription_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The subscription external unique identifier (provided by your own application).',
  }),
  external_historical_usage_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The historical usage amount in cents for the subscription (provided by your own application).',
  }),
  invoiced_usage_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total invoiced usage amount in cents for the subscription.',
  }),
  current_usage_amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description:
      'The current usage amount in cents for the subscription on the current billing period.',
  }),
  from_datetime: t.Union([
    t.Date({
      example: '2024-01-01T00:00:00Z',
      description:
        'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
    }),
    t.Null(),
  ]),
  to_datetime: t.Date({
    example: '2024-12-31T23:59:59Z',
    description:
      'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
  }),
  usage_thresholds: t.Optional(
    t.Array(LifetimeUsageThresholdObjectSchema, {
      description:
        'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
    }),
  ),
})

export const LifetimeUsageSchema = t.Object({ lifetime_usage: LifetimeUsageObjectSchema })

export const LifetimeUsageInputSchema = t.Object({
  lifetime_usage: t.Object({
    external_historical_usage_amount_cents: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description:
        'The historical usage amount in cents for the subscription (provided by your own application).',
    }),
  }),
})

export const AlertObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the alert, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  external_subscription_id: t.String({
    example: 'sub_1234567890',
    description: 'The subscription external unique identifier (provided by your own application).',
  }),
  lago_wallet_id: t.Null(),
  wallet_code: t.Null(),
  billable_metric: t.Union([BillableMetricObjectSchema, t.Null()], {
    description:
      'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
  }),
  alert_type: t.UnionEnum(
    [
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
    ],
    {
      example: 'billable_metric_current_usage_amount',
      description: 'The type of alert.',
      default: undefined,
    },
  ),
  code: t.String({
    example: 'storage_threshold_alert',
    description: 'Unique code used to identify the alert.',
  }),
  name: t.Union([
    t.String({ example: 'Storage Usage Alert', description: 'The name of the alert.' }),
    t.Null(),
  ]),
  direction: t.UnionEnum(['increasing', 'decreasing'], {
    example: 'increasing',
    description:
      'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
    default: undefined,
  }),
  previous_value: t.String({
    example: '1000.0',
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
  }),
  last_processed_at: t.Union([
    t.Date({
      example: '2025-05-19T10:04:21Z',
      description:
        "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
    }),
    t.Null(),
  ]),
  thresholds: t.Array(AlertThresholdObjectSchema, {
    description: 'Array of thresholds associated with the alert.',
  }),
  created_at: t.Date({
    example: '2025-03-20T10:00:00Z',
    description: 'The date and time in UTC (ISO 8601) when the alert was created.',
  }),
})

export const AlertsSchema = t.Object({
  alerts: t.Array(AlertObjectSchema),
  meta: t.Optional(PaginationMetaSchema),
})

export const AlertCreateInputSchema = t.Object({
  alert: t.Intersect([
    AlertBaseInputSchema,
    t.Object({
      alert_type: t.UnionEnum(
        [
          'current_usage_amount',
          'billable_metric_current_usage_amount',
          'billable_metric_current_usage_units',
          'lifetime_usage_amount',
          'billable_metric_lifetime_usage_units',
        ],
        {
          example: 'billable_metric_current_usage_amount',
          description: 'The type of alert.',
          default: undefined,
        },
      ),
      code: t.String({
        example: 'storage_threshold_alert',
        description: 'Unique code used to identify the alert.',
      }),
      billable_metric_code: t.Optional(
        t.Union([
          t.String({
            example: 'storage_usage',
            description:
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ]),
})

export const AlertBatchCreateInputSchema = t.Object({
  alerts: t.Array(
    t.Intersect([
      AlertBaseInputSchema,
      t.Object({
        alert_type: t.UnionEnum(
          [
            'current_usage_amount',
            'billable_metric_current_usage_amount',
            'billable_metric_current_usage_units',
            'lifetime_usage_amount',
            'billable_metric_lifetime_usage_units',
          ],
          {
            example: 'billable_metric_current_usage_amount',
            description: 'The type of alert.',
            default: undefined,
          },
        ),
        code: t.String({
          example: 'storage_threshold_alert',
          description: 'Unique code used to identify the alert.',
        }),
        billable_metric_code: t.Optional(
          t.Union([
            t.String({
              example: 'storage_usage',
              description:
                'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ]),
    {
      description:
        'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    },
  ),
})

export const AlertSchema = t.Object({ alert: AlertObjectSchema })

export const AlertUpdateInputSchema = t.Object({
  alert: t.Intersect([
    AlertBaseInputSchema,
    t.Object({
      billable_metric_code: t.Optional(
        t.Union([
          t.String({
            example: 'storage_usage',
            description:
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ]),
})

export const SubscriptionEntitlementsSchema = t.Object({
  entitlements: t.Array(SubscriptionEntitlementObjectSchema),
})

export const SubscriptionChargeOverrideSchema = t.Object({ charge: ChargeOverridableInputSchema })

export const SubscriptionFixedChargeOverrideSchema = t.Object({
  fixed_charge: FixedChargeOverridableInputSchema,
})

export const TaxesPaginatedSchema = t.Object({
  taxes: t.Array(TaxObjectSchema),
  meta: PaginationMetaSchema,
})

export const TaxBaseInputSchema = t.Object({
  name: t.Optional(t.String({ example: 'TVA', description: 'Name of the tax.' })),
  code: t.Optional(
    t.String({
      example: 'french_standard_vat',
      description: 'Unique code used to identify the tax associated with the API request.',
    }),
  ),
  rate: t.Optional(
    t.Union([
      t.String({
        pattern: '^[0-9]+.?[0-9]*$',
        example: '20.0',
        description: 'The percentage rate of the tax. Accepts a number or a decimal string.',
      }),
      t.Number({
        example: '20.0',
        description: 'The percentage rate of the tax. Accepts a number or a decimal string.',
      }),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({ example: 'French standard VAT', description: 'Internal description of the tax.' }),
      t.Null(),
    ]),
  ),
  applied_to_organization: t.Optional(
    t.Boolean({
      example: true,
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      deprecated: true,
    }),
  ),
})

export const TaxCreateInputSchema = t.Object({ tax: TaxBaseInputSchema })

export const TaxSchema = t.Object({ tax: TaxObjectSchema })

export const TaxUpdateInputSchema = t.Object({ tax: TaxBaseInputSchema })

export const UsageAttributionTypeRoleEnumSchema = t.UnionEnum(['hierarchical', 'flat'], {
  example: 'hierarchical',
  description:
    'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
  default: undefined,
})

export const UsageAttributionTypeObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the usage attribution type, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  code: t.String({
    example: 'team',
    description: 'Unique code used to identify the usage attribution type within the organization.',
  }),
  name: t.Union([
    t.String({ example: 'Team', description: 'Name of the usage attribution type.' }),
    t.Null(),
  ]),
  description: t.Union([
    t.String({
      example: 'Team that consumed the usage.',
      description: 'Description of the usage attribution type.',
    }),
    t.Null(),
  ]),
  attribution_keys: t.Array(t.String(), {
    example: ['team', 'team_id'],
    description:
      'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
  }),
  role: UsageAttributionTypeRoleEnumSchema,
  lago_parent_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
    }),
    t.Null(),
  ]),
  parent_code: t.Union([
    t.String({
      example: 'department',
      description:
        'Code of the parent usage attribution type. It is `null` when the type has no parent.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description: 'Creation date of the usage attribution type, in UTC.',
  }),
  updated_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description: 'Date of the last update of the usage attribution type, in UTC.',
  }),
})

export const UsageAttributionTypesPaginatedSchema = t.Object({
  usage_attribution_types: t.Array(UsageAttributionTypeObjectSchema),
  meta: PaginationMetaSchema,
})

export const UsageAttributionTypeBaseInputSchema = t.Object({
  code: t.Optional(
    t.String({
      maxLength: 255,
      example: 'team',
      description:
        'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
    }),
  ),
  name: t.Optional(
    t.Union([
      t.String({
        maxLength: 255,
        example: 'Team',
        description: 'Name of the usage attribution type.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(
    t.Union([
      t.String({
        example: 'Team that consumed the usage.',
        description: 'Description of the usage attribution type.',
      }),
      t.Null(),
    ]),
  ),
  attribution_keys: t.Optional(
    t.Array(t.String({ maxLength: 255 }), {
      minItems: 1,
      maxItems: 4,
      example: ['team', 'team_id'],
      description:
        'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
    }),
  ),
  role: t.Optional(UsageAttributionTypeRoleEnumSchema),
  parent_code: t.Optional(
    t.Union([
      t.String({
        example: 'department',
        description:
          'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
      }),
      t.Null(),
    ]),
  ),
})

export const UsageAttributionTypeCreateInputSchema = t.Object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export const UsageAttributionTypeSchema = t.Object({
  usage_attribution_type: UsageAttributionTypeObjectSchema,
})

export const UsageAttributionTypeUpdateInputSchema = t.Object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export const WalletCreateInputSchema = t.Object({
  wallet: t.Intersect([
    WalletBaseInputSchema,
    t.Object({
      external_customer_id: t.String({
        example: 'hooli_1234',
        description: 'The customer external unique identifier (provided by your own application)',
      }),
    }),
  ]),
})

export const WalletTransactionCreateInputSchema = t.Object({
  wallet_transaction: t.Object({
    wallet_id: t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
    }),
    name: t.Optional(
      t.Union([
        t.String({
          example: "Tokens for models 'high-fidelity-boost'",
          description:
            'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
        }),
        t.Null(),
      ]),
    ),
    paid_credits: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '20.0',
          description: 'The number of paid credits.',
        }),
        t.Null(),
      ]),
    ),
    granted_credits: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '10.0',
          description: 'The number of free granted credits.',
        }),
        t.Null(),
      ]),
    ),
    voided_credits: t.Optional(
      t.Union([
        t.String({
          pattern: '^[0-9]+.?[0-9]*$',
          example: '5.0',
          description: 'The number of voided credits.',
        }),
        t.Null(),
      ]),
    ),
    voided_transaction_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
          description:
            'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
        }),
        t.Null(),
      ]),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        example: 50,
        description:
          'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
      }),
    ),
    invoice_requires_successful_payment: t.Optional(
      t.Boolean({
        example: false,
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      }),
    ),
    ignore_paid_top_up_limits: t.Optional(
      t.Boolean({
        example: false,
        description:
          'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
      }),
    ),
    purchase_order_number: t.Optional(
      t.Union([
        t.String({
          example: 'PO-123',
          description:
            "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
        }),
        t.Null(),
      ]),
    ),
    invoice_custom_section: t.Optional(InvoiceCustomSectionInputSchema),
    payment_method: t.Optional(PaymentMethodReferenceSchema),
    metadata: t.Optional(
      t.Union([
        t.Array(
          t.Object({
            key: t.Optional(t.String({ description: 'The unique identifier for the attribute.' })),
            value: t.Optional(t.String({ description: 'The value associated with the key.' })),
          }),
          {
            example: [
              { key: 'example key', value: 'example value' },
              { key: 'another key', value: 'another value' },
            ],
            description:
              'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
          },
        ),
        t.Null(),
      ]),
    ),
  }),
})

export const WalletTransactionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
  }),
  lago_wallet_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
  }),
  billing_entity_code: t.String({
    example: 'default',
    description:
      "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
  }),
  lago_invoice_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    }),
    t.Null(),
  ]),
  lago_credit_note_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
    }),
    t.Null(),
  ]),
  lago_voided_invoice_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
    }),
    t.Null(),
  ]),
  status: t.UnionEnum(['pending', 'settled', 'failed'], {
    example: 'settled',
    description:
      'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
    default: undefined,
  }),
  source: t.UnionEnum(['manual', 'interval', 'threshold'], {
    example: 'manual',
    description:
      'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
    default: undefined,
  }),
  transaction_status: t.UnionEnum(['purchased', 'granted', 'voided', 'invoiced'], {
    example: 'purchased',
    description:
      'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
    default: undefined,
  }),
  transaction_type: t.UnionEnum(['inbound', 'outbound'], {
    example: 'inbound',
    description:
      'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
    default: undefined,
  }),
  amount: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '10.0',
    description: 'The amount of credits based on the rate and the currency.',
  }),
  credit_amount: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '100.0',
    description: 'The number of credits used in the wallet transaction.',
  }),
  invoice_requires_successful_payment: t.Boolean({
    example: false,
    description:
      'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
  }),
  metadata: t.Array(
    t.Object({
      key: t.Optional(t.String({ description: 'The unique identifier for the attribute.' })),
      value: t.Optional(t.String({ description: 'The value associated with the key.' })),
    }),
    {
      example: [
        { key: 'example key', value: 'example value' },
        { key: 'another key', value: 'another value' },
      ],
      description:
        'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
    },
  ),
  remaining_amount_cents: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      example: 5000,
      description:
        'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
    }),
    t.Null(),
  ]),
  remaining_credit_amount: t.Union([
    t.String({
      pattern: '^[0-9]+.?[0-9]*$',
      example: '5.0',
      description:
        'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
    }),
    t.Null(),
  ]),
  priority: t.Integer({
    maximum: 9007199254740991,
    example: 50,
    description:
      'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
  }),
  settled_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  failed_at: t.Union([
    t.Date({
      example: '2022-04-29T08:59:51Z',
      description:
        'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  name: t.Union([
    t.String({
      example: "Tokens for models 'high-fidelity-boost'",
      description:
        'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
    }),
    t.Null(),
  ]),
  applied_invoice_custom_sections: t.Optional(
    t.Array(AppliedInvoiceCustomSectionObjectSchema, {
      description:
        'The invoice custom sections applied to invoices generated by this wallet transaction.',
    }),
  ),
  payment_method: PaymentMethodReferenceSchema,
  purchase_order_number: t.Union([
    t.String({
      example: 'PO-123',
      description:
        "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
    }),
    t.Null(),
  ]),
})

export const WalletTransactionsSchema = t.Object({
  wallet_transactions: t.Array(WalletTransactionObjectSchema),
})

export const WalletTransactionSchema = t.Object({
  wallet_transaction: WalletTransactionObjectSchema,
})

export const WalletTransactionPaymentUrlSchema = t.Object(
  {
    wallet_transaction_payment_details: t.Object({
      lago_customer_id: t.String({
        example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
        description:
          "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      }),
      lago_wallet_transaction_id: t.String({
        example: '1e501a90-1a90-1a90-1a90-1a901a901a80',
        description:
          "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
      }),
      external_customer_id: t.String({
        example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
        description: 'The customer external unique identifier (provided by your own application)',
      }),
      payment_provider: t.String({
        example: 'stripe',
        description: 'The Payment Provider name linked to the Customer.',
      }),
      payment_url: t.String({
        example: 'https://foo.bar',
        description: 'The generated Payment URL for the Wallet transaction.',
      }),
    }),
  },
  { description: 'The payment details generated for a wallet transaction.' },
)

export const WalletTransactionConsumptionObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 5000,
    description: 'The amount consumed from the inbound wallet transaction, expressed in cents.',
  }),
  credit_amount: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '5.0',
    description: 'The amount consumed from the inbound wallet transaction, expressed in credits.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  wallet_transaction: WalletTransactionObjectSchema,
})

export const WalletTransactionConsumptionsSchema = t.Object({
  wallet_transaction_consumptions: t.Array(WalletTransactionConsumptionObjectSchema),
})

export const WalletTransactionConsumptionsPaginatedSchema = t.Intersect([
  WalletTransactionConsumptionsSchema,
  t.Object({ meta: PaginationMetaSchema }),
])

export const WalletTransactionFundingObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the wallet transaction funding within the Lago application.',
  }),
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 5000,
    description: 'The amount funded from the inbound wallet transaction, expressed in cents.',
  }),
  credit_amount: t.String({
    pattern: '^[0-9]+.?[0-9]*$',
    example: '5.0',
    description: 'The amount funded from the inbound wallet transaction, expressed in credits.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  wallet_transaction: WalletTransactionObjectSchema,
})

export const WalletTransactionFundingsSchema = t.Object({
  wallet_transaction_fundings: t.Array(WalletTransactionFundingObjectSchema),
})

export const WalletTransactionFundingsPaginatedSchema = t.Intersect([
  WalletTransactionFundingsSchema,
  t.Object({ meta: PaginationMetaSchema }),
])

export const WalletTransactionsPaginatedSchema = t.Intersect([
  WalletTransactionsSchema,
  t.Object({ meta: PaginationMetaSchema }),
])

export const WebhookPublicKeyObjectSchema = t.Object({
  public_key: t.String({
    example:
      'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
    description:
      'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
  }),
})

export const WebhookPublicKeySchema = t.Object({ webhook: WebhookPublicKeyObjectSchema })

export const WebhookEndpointSigningKeyObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the signing key, created by Lago.',
  }),
  secret_key: t.String({
    pattern: '^whsec_',
    example: 'whsec_ZmFrZS1zZWNyZXQtZm9yLWRvY3VtZW50YXRpb24tb25seQ==',
    description:
      'The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.',
  }),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
})

export const WebhookEndpointObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
  }),
  webhook_url: t.String({
    example: 'https://foo.bar',
    description: 'The URL of the webhook endpoint.',
  }),
  signature_algo: t.UnionEnum(['jwt', 'hmac', 'standard_webhooks'], {
    example: 'hmac',
    description: 'The algorithm used to sign the webhook payload.',
    default: undefined,
  }),
  name: t.Union([
    t.String({ example: 'EC2-production', description: 'The name of the webhook endpoint.' }),
    t.Null(),
  ]),
  event_types: t.Union([
    t.Array(t.String(), {
      example: ['invoice.voided', 'customer.created'],
      description:
        'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
    }),
    t.Null(),
  ]),
  created_at: t.Date({
    example: '2022-04-29T08:59:51Z',
    description:
      'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
  }),
  signing_keys: t.Optional(
    t.Array(WebhookEndpointSigningKeyObjectSchema, {
      description:
        'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
    }),
  ),
})

export const WebhookEndpointsPaginatedSchema = t.Object({
  webhook_endpoints: t.Array(WebhookEndpointObjectSchema),
  meta: PaginationMetaSchema,
})

export const WebhookEndpointCreateInputSchema = t.Object({
  webhook_endpoint: t.Object({
    webhook_url: t.String({
      example: 'https://foo.bar',
      description:
        'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
    }),
    signature_algo: t.Optional(
      t.Union([
        t.Union([t.Literal('jwt'), t.Literal('hmac'), t.Literal('standard_webhooks'), t.Null()], {
          example: 'hmac',
          description:
            'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
          default: 'jwt',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'EC2-production', description: 'The name of the webhook endpoint.' }),
        t.Null(),
      ]),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['invoice.voided', 'customer.created'],
          description:
            'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        }),
        t.Null(),
      ]),
    ),
  }),
})

export const WebhookEndpointSchema = t.Object({ webhook_endpoint: WebhookEndpointObjectSchema })

export const WebhookEndpointUpdateInputSchema = t.Object({
  webhook_endpoint: t.Object({
    webhook_url: t.Optional(
      t.String({
        example: 'https://foo.bar',
        description:
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
      }),
    ),
    signature_algo: t.Optional(
      t.UnionEnum(['jwt', 'hmac', 'standard_webhooks'], {
        example: 'hmac',
        description:
          "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'EC2-production', description: 'The name of the webhook endpoint.' }),
        t.Null(),
      ]),
    ),
    event_types: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['invoice.voided', 'customer.created'],
          description:
            'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        }),
        t.Null(),
      ]),
    ),
  }),
})

export const AlertCrossedThresholdObjectSchema = t.Object(
  {
    code: t.Union([
      t.String({
        example: 'warn',
        description:
          'Code identifying the threshold inside the alert. Null when the threshold has no code.',
      }),
      t.Null(),
    ]),
    value: t.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      example: '99.0',
      description:
        'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
    }),
    recurring: t.Boolean({
      example: false,
      description:
        'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
    }),
  },
  { description: 'A threshold line of the alert, as it was recorded when the webhook was sent.' },
)

export const ResolvedAlertObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the resolution, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  lago_alert_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the alert, created by Lago.',
  }),
  lago_subscription_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    }),
    t.Null(),
  ]),
  external_subscription_id: t.Union([
    t.String({
      example: 'sub_1234567890',
      description:
        'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    }),
    t.Null(),
  ]),
  lago_wallet_id: t.Union([
    t.String({
      format: 'uuid',
      example: null,
      description:
        'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    }),
    t.Null(),
  ]),
  external_customer_id: t.String({
    example: 'cust_1234567890',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  billable_metric_code: t.Union([
    t.String({
      example: 'storage_usage',
      description:
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    }),
    t.Null(),
  ]),
  alert_type: t.UnionEnum(
    [
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ],
    {
      example: 'billable_metric_current_usage_amount',
      description: 'The type of the resolved alert.',
      default: undefined,
    },
  ),
  alert_code: t.String({
    example: 'storage_threshold_alert',
    description: 'Unique code used to identify the alert.',
  }),
  alert_name: t.Union([
    t.String({ example: 'Storage Usage Alert', description: 'The name of the alert.' }),
    t.Null(),
  ]),
  current_value: t.String({
    example: '700.0',
    description:
      'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
  }),
  previous_value: t.String({
    example: '1200.0',
    description:
      'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
  }),
  recovered_thresholds: t.Array(AlertCrossedThresholdObjectSchema, {
    description:
      'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
  }),
  in_alarm_thresholds: t.Array(t.String(), {
    example: ['warning'],
    description:
      'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
  }),
  fully_resolved: t.Boolean({
    example: false,
    description:
      'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
  }),
  reason: t.UnionEnum(['recovered', 'threshold_updated', 'threshold_removed'], {
    example: 'recovered',
    description:
      'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
    default: undefined,
  }),
  resolved_at: t.Date({
    example: '2025-05-19T10:04:21Z',
    description: 'The date and time in UTC (ISO 8601) when Lago resolved the alert.',
  }),
})

export const TriggeredAlertObjectSchema = t.Object({
  lago_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the triggered alert, created by Lago.',
  }),
  lago_organization_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the organization, created by Lago.',
  }),
  lago_alert_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description: 'Unique identifier of the alert, created by Lago.',
  }),
  lago_subscription_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
    }),
    t.Null(),
  ]),
  external_subscription_id: t.Union([
    t.String({
      example: 'sub_1234567890',
      description:
        'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
    }),
    t.Null(),
  ]),
  lago_wallet_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description:
        'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
    }),
    t.Null(),
  ]),
  external_customer_id: t.String({
    example: 'cust_1234567890',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  billable_metric_code: t.Union([
    t.String({
      example: 'storage_usage',
      description:
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
    }),
    t.Null(),
  ]),
  alert_type: t.UnionEnum(
    [
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ],
    {
      example: 'billable_metric_current_usage_amount',
      description: 'The type of alert triggered.',
      default: undefined,
    },
  ),
  alert_code: t.String({
    example: 'storage_threshold_alert',
    description: 'Unique code used to identify the alert triggered.',
  }),
  alert_name: t.Union([
    t.String({ example: 'Storage Usage Alert', description: 'The name of the alert triggered.' }),
    t.Null(),
  ]),
  current_value: t.String({
    example: '1200.0',
    description:
      'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
  }),
  previous_value: t.String({
    example: '900.0',
    description:
      'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
  }),
  triggered_at: t.Date({
    example: '2025-05-19T10:04:21Z',
    description: 'The date and time in UTC (ISO 8601) when the system triggered the alert.',
  }),
  crossed_thresholds: t.Array(AlertCrossedThresholdObjectSchema, {
    description:
      'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
  }),
})

export const CustomerIntegrationErrorObjectSchema = t.Object({
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  accounting_provider: t.UnionEnum(['anrok', 'hubspot', 'netsuite', 'xero'], {
    example: 'netsuite',
    description:
      'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
    default: undefined,
  }),
  accounting_provider_code: t.String({
    example: 'Netsuite Prod',
    description: 'Code of the accounting provider',
  }),
  provider_error: t.Union([t.String(), t.Object({})]),
})

export const CustomerPaymentProviderErrorObjectSchema = t.Object({
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  payment_provider: t.UnionEnum(
    ['adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash', 'stripe'],
    {
      example: 'stripe',
      description: 'The type of payment provider the customer is attached to.',
      default: undefined,
    },
  ),
  payment_provider_code: t.Union([
    t.String({
      example: 'stripe-eu-1',
      description:
        'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
    }),
    t.Null(),
  ]),
  provider_error: t.Union([t.String(), t.Object({})], {
    description:
      'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
  }),
})

export const CustomerTaxProviderErrorObjectSchema = t.Object({
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  tax_provider: t.UnionEnum(['anrok', 'avalara'], {
    example: 'anrok',
    description: 'The type of tax provider',
    default: undefined,
  }),
  tax_provider_code: t.String({ example: 'Anrok Prod', description: 'Code of the tax provider' }),
  provider_error: t.Union([t.String(), t.Object({})]),
})

export const CustomerViesCheckObjectSchema = t.Intersect([
  CustomerBaseObjectSchema,
  t.Object({
    vies_check: t.Optional(
      t.Object(
        {
          valid: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
            }),
          ),
          valid_format: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
            }),
          ),
          error: t.Optional(
            t.String({
              example: 'The VIES web service returned the error: rate limit exceeded',
              description:
                'Message returned when the VIES service could not be reached. Sent only in that case.',
            }),
          ),
        },
        {
          description:
            'Result of the VIES lookup. When VIES answers with a match, the object also carries the details returned by VIES, such as the country code and the VAT number.',
        },
      ),
    ),
  }),
])

export const CreditNotePaymentProviderRefundErrorSchema = t.Object({
  lago_credit_note_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  provider_customer_id: t.Optional(
    t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'Unique identifier of the customer within the payment provider',
    }),
  ),
  payment_provider: t.UnionEnum(['adyen', 'cashfree', 'gocardless', 'stripe'], {
    example: 'stripe',
    description: 'The type of payment provider code',
    default: undefined,
  }),
  payment_provider_code: t.Optional(
    t.String({ example: 'Stripe Prod', description: 'Code of the payment provider' }),
  ),
  provider_error: t.Optional(t.Union([t.String(), t.Object({})])),
})

export const OverdueBalancePerCurrencyObjectSchema = t.Object({
  amount_cents: t.Integer({
    maximum: 9007199254740991,
    example: 120,
    description: 'The amount of the overdue balance for this currency, expressed in cents.',
  }),
  currency: CurrencySchema,
})

export const DunningCampaignFinishedObjectSchema = t.Object({
  external_customer_id: t.String({
    example: 'cus_0987654321',
    description: 'The customer external unique identifier (provided by your own application).',
  }),
  dunning_campaign_code: t.String({
    example: 'dun_code_1234',
    description: 'Unique code used to identify the dunning campaign that finished.',
  }),
  overdue_balance_cents: t.Integer({
    maximum: 9007199254740991,
    example: 120,
    description:
      'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
  }),
  overdue_balance_currency: CurrencySchema,
  overdue_balances: t.Array(OverdueBalancePerCurrencyObjectSchema, {
    description: 'Overdue balance broken down per currency.',
  }),
})

export const EventErrorsObjectSchema = t.Object({
  status: t.Integer({
    maximum: 9007199254740991,
    example: 422,
    description: 'HTTP status code. It will always be 422',
  }),
  error: t.String({
    example: 'Unprocessable entity',
    description: 'HTTP error description. It will always be "Unprocessable entity"',
  }),
  message: t.String({
    example: '{"target_wallet_code":["target_wallet_code_not_found"]}',
    description:
      'The validation errors that were detected on the event, serialized as a JSON string.',
  }),
  event: EventObjectSchema,
})

export const EventsErrorsObjectSchema = t.Object({
  invalid_code: t.Array(t.String(), {
    example: ['transaction_1234567890'],
    description: 'List of event transaction_id with an invalid code',
  }),
  missing_aggregation_property: t.Array(t.String(), {
    example: ['transaction_1234567890'],
    description: 'List of event transaction_id with a missing aggregation property',
  }),
  invalid_filter_values: t.Array(t.String(), {
    example: ['transaction_1234567890'],
    description: 'List of event transaction_id with invalid filter values',
  }),
  missing_group_key: t.Union([
    t.Array(t.String(), {
      example: null,
      description:
        '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
      deprecated: true,
    }),
    t.Null(),
  ]),
})

export const FeeTaxProviderErrorObjectSchema = t.Object({
  tax_provider_code: t.String({
    example: 'Anrok Prod',
    description: 'Code of the tax provider connection that returned the error.',
  }),
  lago_charge_id: t.Union([
    t.String({
      format: 'uuid',
      example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
      description: 'Unique identifier assigned to the charge that the fee belongs to',
    }),
    t.Null(),
  ]),
  event_transaction_id: t.Union([
    t.String({
      example: 'transaction_1234567890',
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
    }),
    t.Null(),
  ]),
  provider_error: t.Union([t.String(), t.Object({})]),
})

export const InvoicePaymentDisputeLostObjectSchema = t.Object({
  invoice: InvoiceObjectSchema,
  provider_error: t.Optional(
    t.String({
      example: 'fraudulent',
      description:
        'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
    }),
  ),
})

export const InvoicePaymentFailureObjectSchema = t.Object({
  lago_invoice_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  provider_customer_id: t.Union([
    t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description:
        'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
    }),
    t.Null(),
  ]),
  payment_provider: t.Union([
    t.Union(
      [
        t.Literal('adyen'),
        t.Literal('cashfree'),
        t.Literal('gocardless'),
        t.Literal('moneyhash'),
        t.Literal('stripe'),
        t.Null(),
      ],
      {
        example: 'stripe',
        description:
          'The payment provider of the customer. It is `null` when the customer has no payment provider.',
      },
    ),
    t.Null(),
  ]),
  payment_provider_code: t.Union([
    t.String({
      example: 'stripe-eu-1',
      description:
        'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
    }),
    t.Null(),
  ]),
  provider_error: t.Union(
    [
      t.Null(),
      t.Object({
        message: t.Optional(
          t.Union([
            t.String({
              example: 'Your card was declined.',
              description: 'The error message returned by the payment provider.',
            }),
            t.Null(),
          ]),
        ),
        error_code: t.Optional(
          t.Union([
            t.String({
              example: 'card_declined',
              description: 'The error code returned by the payment provider.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ],
    {
      description:
        'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
    },
  ),
  error_details: t.Union([
    t.Object(
      {},
      {
        example: { code: 'customer_must_have_payment_provider' },
        description:
          'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
      },
    ),
    t.Null(),
  ]),
})

export const IntegrationProviderErrorObjectSchema = t.Object({
  lago_integration_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
  }),
  provider: t.String({ example: 'netsuite', description: 'The type of integration provider' }),
  provider_code: t.String({
    example: 'netsuite-eu-1',
    description: 'Unique code used to identify an integration connection.',
  }),
  provider_error: t.Union([t.String(), t.Object({})]),
})

export const PaymentProviderErrorObjectSchema = t.Object({
  lago_payment_provider_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
  }),
  payment_provider_name: t.String({
    example: 'Stripe Prod',
    description: 'The name of the payment provider connection.',
  }),
  payment_provider_code: t.String({
    example: 'stripe',
    description: 'Code of the payment provider connection.',
  }),
  source: t.Literal('stripe', {
    example: 'stripe',
    description: 'The payment provider that raised the error.',
  }),
  action: t.Literal('payment_provider.register_webhook', {
    example: 'payment_provider.register_webhook',
    description: 'The action that was being performed when the error occurred.',
  }),
  provider_error: t.Union([t.String(), t.Object({})], {
    description:
      'The error returned by the payment provider. It carries a `message` and a `code` key.',
  }),
})

export const PaymentRequestPaymentFailureObjectSchema = t.Object({
  lago_payment_request_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
  }),
  lago_invoice_ids: t.Array(t.String({ format: 'uuid' }), {
    example: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    description:
      'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  provider_customer_id: t.Optional(
    t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'Unique identifier of the customer within the payment provider',
    }),
  ),
  payment_provider: t.UnionEnum(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'], {
    example: 'stripe',
    description: 'The type of payment provider',
    default: undefined,
  }),
  payment_provider_code: t.Optional(
    t.String({ example: 'Stripe Prod', description: 'Code of the payment provider' }),
  ),
  provider_error: t.Optional(t.Union([t.String(), t.Object({})])),
})

export const QuoteWithVersionObjectSchema = t.Intersect([
  QuoteBaseObjectSchema,
  t.Object({ version: QuoteVersionObjectSchema }),
])

export const SubscriptionWithCustomerObjectSchema = t.Intersect([
  SubscriptionObjectSchema,
  t.Object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    entitlements: t.Optional(
      t.Array(SubscriptionEntitlementObjectSchema, {
        description:
          'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
      }),
    ),
  }),
])

export const SubscriptionWithThresholdObjectSchema = t.Intersect([
  SubscriptionObjectSchema,
  t.Object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    usage_threshold: UsageThresholdObjectSchema,
    applicable_usage_thresholds: t.Array(ApplicableUsageThresholdSchema, {
      description: 'List of usage thresholds applicable to this subscription.',
    }),
  }),
])

export const WalletTransactionObjectExtendedSchema = t.Intersect([
  WalletTransactionObjectSchema,
  t.Object({ wallet: WalletObjectSchema }),
])

export const WalletTransactionPaymentFailureObjectSchema = t.Object({
  lago_wallet_transaction_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
  }),
  lago_customer_id: t.String({
    format: 'uuid',
    example: '1a901a90-1a90-1a90-1a90-1a901a901a90',
    description:
      "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
  }),
  external_customer_id: t.String({
    example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
    description: 'The customer external unique identifier (provided by your own application)',
  }),
  provider_customer_id: t.Optional(
    t.String({
      example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba',
      description: 'Unique identifier of the customer within the payment provider',
    }),
  ),
  payment_provider: t.UnionEnum(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'], {
    example: 'stripe',
    description: 'The type of payment provider',
    default: undefined,
  }),
  payment_provider_code: t.Optional(
    t.String({ example: 'Stripe Prod', description: 'Code of the payment provider' }),
  ),
  provider_error: t.Optional(t.Union([t.String(), t.Object({})])),
})

export const SubscriptionSchema = t.Object({ subscription: SubscriptionObjectSchema })

export const SubscriptionEntitlementSchema = t.Object({
  entitlement: SubscriptionEntitlementObjectSchema,
})
