import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CurrencySchema = z
  .enum([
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
  .meta({ examples: ['USD'] })

export type Currency = z.infer<typeof CurrencySchema>

export const PaymentTermObjectSchema = z
  .object({
    term_type: z
      .enum([
        'due_on_receipt',
        'net',
        'end_of_month',
        'net_end_of_month',
        'days_end_of_month',
        'day_of_month',
      ])
      .meta({
        description:
          'The type of payment term. It decides which other fields are accepted and returned.',
        examples: ['net'],
      }),
    days: z
      .int()
      .min(0)
      .max(365)
      .meta({
        description:
          'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
        examples: [30],
      })
      .exactOptional(),
    day_of_month: z
      .int()
      .min(1)
      .max(31)
      .meta({
        description:
          'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
        examples: [15],
      })
      .exactOptional(),
    month_offset: z
      .int()
      .min(0)
      .max(12)
      .default(1)
      .meta({
        description:
          'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
  })

export type PaymentTermObject = z.infer<typeof PaymentTermObjectSchema>

export const CountryOrNullSchema = z
  .enum([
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
  .nullable()
  .meta({ examples: ['US'] })

export type CountryOrNull = z.infer<typeof CountryOrNullSchema>

export const TimezoneSchema = z
  .enum([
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
  .meta({ examples: ['America/Los_Angeles'] })

export type Timezone = z.infer<typeof TimezoneSchema>

export const BillingEntityObjectSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description: 'A unique identifier for the billing entity in the Lago application',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    code: z
      .string()
      .meta({ description: 'The unique code of the billing entity', examples: ['acme_corp'] }),
    name: z
      .string()
      .meta({ description: 'The name of the billing entity', examples: ['Acme Corp'] }),
    default_currency: CurrencySchema.meta({
      description: 'The default currency of the billing entity',
      examples: ['USD'],
    }),
    document_locale: z
      .string()
      .meta({
        description:
          'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
        examples: ['en'],
      }),
    document_numbering: z
      .enum(['per_customer', 'per_billing_entity'])
      .meta({
        description:
          'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        examples: ['per_customer'],
      }),
    document_number_prefix: z
      .string()
      .nullable()
      .meta({
        description:
          'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
        examples: ['ABC-123'],
      }),
    finalize_zero_amount_invoice: z
      .boolean()
      .meta({
        description: 'Whether to finalize invoices with zero amount for this billing entity',
        examples: [true],
      }),
    invoice_footer: z
      .string()
      .nullable()
      .meta({
        description: 'The footer text to be displayed on invoices for this billing entity',
        examples: ['Thank you for your business'],
      }),
    invoice_grace_period: z
      .int()
      .meta({ description: 'The grace period (in days) for invoice finalization', examples: [0] }),
    subscription_invoice_issuing_date_anchor: z
      .enum(['current_period_end', 'next_period_start'])
      .default('next_period_start')
      .meta({
        description:
          "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
      }),
    subscription_invoice_issuing_date_adjustment: z
      .enum(['align_with_finalization_date', 'keep_anchor'])
      .default('align_with_finalization_date')
      .meta({
        description:
          'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
      }),
    is_default: z
      .boolean()
      .meta({
        description:
          "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
        examples: [false],
      }),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
      }),
    net_payment_term: z
      .int()
      .nullable()
      .meta({
        description:
          '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
        examples: [0],
        deprecated: true,
      }),
    address_line1: z
      .string()
      .nullable()
      .meta({
        description: 'The first line of the billing address',
        examples: ['5230 Penfield Ave'],
      }),
    address_line2: z
      .string()
      .nullable()
      .meta({ description: 'The second line of the billing address', examples: ['Suite 100'] }),
    phone: z
      .string()
      .nullable()
      .meta({
        description: 'The phone number of the billing entity',
        examples: ['1-171-883-3711 x245'],
      }),
    city: z
      .string()
      .nullable()
      .meta({ description: 'The city of the billing address', examples: ['Woodland Hills'] }),
    state: z
      .string()
      .nullable()
      .meta({ description: 'The state of the billing address', examples: ['CA'] }),
    country: CountryOrNullSchema.meta({ description: 'The country code of the billing address' }),
    zipcode: z
      .string()
      .nullable()
      .meta({ description: 'The zipcode of the billing address', examples: ['91364'] }),
    email: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of the billing entity',
        examples: ['billing@acme.com'],
      }),
    legal_name: z
      .string()
      .nullable()
      .meta({
        description: 'The legal name of the billing entity',
        examples: ['Acme Corporation'],
      }),
    legal_number: z
      .string()
      .nullable()
      .meta({
        description: 'The legal registration number of the billing entity',
        examples: ['US123456789'],
      }),
    tax_identification_number: z
      .string()
      .nullable()
      .meta({
        description: 'The tax identification number of the billing entity',
        examples: ['EU123456789'],
      }),
    timezone: TimezoneSchema.meta({
      description: 'The timezone of the billing entity',
      examples: ['UTC'],
    }),
    email_settings: z
      .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
      .meta({ description: 'The email notification settings for this billing entity' }),
    eu_tax_management: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        examples: [false],
      }),
    einvoicing: z
      .boolean()
      .meta({
        description:
          'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
        examples: [false],
      }),
    logo_url: z
      .url()
      .nullable()
      .meta({
        description: "The URL of the billing entity's logo",
        examples: ['https://getlago.com/logo.png'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the billing entity was created',
        examples: ['2022-04-29T08:59:51Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the billing entity was last updated',
        examples: ['2022-04-29T08:59:51Z'],
      }),
  })
  .meta({ description: 'Billing entity object' })

export type BillingEntityObject = z.infer<typeof BillingEntityObjectSchema>

export const ApiErrorUnauthorizedSchema = z.object({
  status: z.int32().meta({ examples: [401] }),
  error: z.string().meta({ examples: ['Unauthorized'] }),
})

export type ApiErrorUnauthorized = z.infer<typeof ApiErrorUnauthorizedSchema>

export const ApiErrorForbiddenSchema = z.object({
  status: z.int32().meta({ examples: [403] }),
  error: z.string().meta({ examples: ['Forbidden'] }),
  code: z.string().meta({ examples: ['feature_unavailable'] }),
})

export type ApiErrorForbidden = z.infer<typeof ApiErrorForbiddenSchema>

export const BillingEntityCreateInputSchema = z
  .object({
    billing_entity: z.object({
      code: z
        .string()
        .meta({ description: 'The unique code of the billing entity', examples: ['acme_corp'] }),
      name: z
        .string()
        .meta({ description: 'The name of the billing entity', examples: ['Acme Corp'] }),
      default_currency: CurrencySchema.meta({
        description: 'The default currency of the billing entity',
        examples: ['USD'],
      }).exactOptional(),
      document_numbering: z
        .enum(['per_customer', 'per_billing_entity'])
        .meta({
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        })
        .exactOptional(),
      document_number_prefix: z
        .string()
        .min(1)
        .max(10)
        .nullable()
        .meta({
          description:
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
          examples: ['ABC-123'],
        })
        .exactOptional(),
      finalize_zero_amount_invoice: z
        .boolean()
        .meta({
          description: 'Whether to finalize invoices with zero amount for this billing entity',
          examples: [true],
        })
        .exactOptional(),
      billing_configuration: z
        .object({
          invoice_footer: z
            .string()
            .max(600)
            .meta({
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              examples: ['Thank you for your business'],
            })
            .exactOptional(),
          document_locale: z
            .string()
            .meta({
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              examples: ['en'],
            })
            .exactOptional(),
          invoice_grace_period: z
            .int()
            .meta({
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              examples: [0],
            })
            .exactOptional(),
          subscription_invoice_issuing_date_anchor: z
            .enum(['current_period_end', 'next_period_start'])
            .default('next_period_start')
            .meta({
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
            })
            .exactOptional(),
          subscription_invoice_issuing_date_adjustment: z
            .enum(['align_with_finalization_date', 'keep_anchor'])
            .default('align_with_finalization_date')
            .meta({
              description:
                'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      payment_term: z
        .xor([PaymentTermObjectSchema, z.null()])
        .meta({
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        })
        .exactOptional(),
      net_payment_term: z
        .int()
        .min(0)
        .max(365)
        .nullable()
        .meta({
          description:
            '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
          examples: [0],
          deprecated: true,
        })
        .exactOptional(),
      address_line1: z
        .string()
        .nullable()
        .meta({
          description: 'The first line of the billing address',
          examples: ['5230 Penfield Ave'],
        })
        .exactOptional(),
      address_line2: z
        .string()
        .nullable()
        .meta({ description: 'The second line of the billing address', examples: ['Suite 100'] })
        .exactOptional(),
      phone: z
        .string()
        .nullable()
        .meta({
          description: 'The phone number of the billing entity',
          examples: ['1-171-883-3711 x245'],
        })
        .exactOptional(),
      city: z
        .string()
        .nullable()
        .meta({ description: 'The city of the billing address', examples: ['Woodland Hills'] })
        .exactOptional(),
      state: z
        .string()
        .nullable()
        .meta({ description: 'The state of the billing address', examples: ['CA'] })
        .exactOptional(),
      country: CountryOrNullSchema.meta({
        description: 'The country code of the billing address',
      }).exactOptional(),
      zipcode: z
        .string()
        .nullable()
        .meta({ description: 'The zipcode of the billing address', examples: ['91364'] })
        .exactOptional(),
      email: z
        .email()
        .nullable()
        .meta({
          description: 'The email address of the billing entity',
          examples: ['billing@acme.com'],
        })
        .exactOptional(),
      legal_name: z
        .string()
        .nullable()
        .meta({
          description: 'The legal name of the billing entity',
          examples: ['Acme Corporation'],
        })
        .exactOptional(),
      legal_number: z
        .string()
        .nullable()
        .meta({
          description: 'The legal registration number of the billing entity',
          examples: ['US123456789'],
        })
        .exactOptional(),
      tax_identification_number: z
        .string()
        .nullable()
        .meta({
          description: 'The tax identification number of the billing entity',
          examples: ['EU123456789'],
        })
        .exactOptional(),
      timezone: TimezoneSchema.meta({
        description:
          'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
        examples: ['UTC'],
      }).exactOptional(),
      email_settings: z
        .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
        .meta({
          description:
            'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
        })
        .exactOptional(),
      eu_tax_management: z
        .boolean()
        .meta({
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          examples: [false],
        })
        .exactOptional(),
      einvoicing: z
        .boolean()
        .meta({
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          examples: [false],
        })
        .exactOptional(),
      logo: z
        .url()
        .nullable()
        .meta({
          description:
            'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
          examples: ['data:image/png;base64,...'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Billing entity create input' })

export type BillingEntityCreateInput = z.infer<typeof BillingEntityCreateInputSchema>

export const ApiErrorBadRequestSchema = z.object({
  status: z.int32().meta({ examples: [400] }),
  error: z.string().meta({ examples: ['Bad request'] }),
})

export type ApiErrorBadRequest = z.infer<typeof ApiErrorBadRequestSchema>

export const ApiErrorUnprocessableEntitySchema = z.object({
  status: z.int32().meta({ examples: [422] }),
  error: z.string().meta({ examples: ['Unprocessable entity'] }),
  code: z.string().meta({ examples: ['validation_errors'] }),
  error_details: z.object({}),
})

export type ApiErrorUnprocessableEntity = z.infer<typeof ApiErrorUnprocessableEntitySchema>

export const TaxObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the tax, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'Name of the tax.', examples: ['TVA'] }),
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the tax associated with the API request.',
      examples: ['french_standard_vat'],
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Internal description of the tax.', examples: ['French standard VAT'] }),
  rate: z.number().meta({ description: 'The percentage rate of the tax.', examples: [20] }),
  applied_to_organization: z
    .boolean()
    .meta({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      examples: [true],
      deprecated: true,
    }),
  applied_to_billing_entities_codes: z
    .array(z.string())
    .meta({
      description:
        'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
      examples: [['acme_corp', 'foo_bar']],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation date of the tax.', examples: ['2023-07-06T14:35:58Z'] }),
})

export type TaxObject = z.infer<typeof TaxObjectSchema>

export const InvoiceCustomSectionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z
    .string()
    .meta({ description: 'Name of the invoice custom section.', examples: ['EU Bank Details'] }),
  code: z
    .string()
    .meta({
      description: 'Unique code identifying the invoice custom section for the API request.',
      examples: ['eu_bank_details'],
    }),
  description: z
    .string()
    .meta({
      description: 'Internal description of the invoice custom section.',
      examples: ['This section contains the bank details for EU customers.'],
    })
    .exactOptional(),
  details: z
    .string()
    .meta({
      description: 'The value shown on the invoice PDF.',
      examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
    })
    .exactOptional(),
  display_name: z
    .string()
    .meta({
      description: 'The name of the invoice custom section displayed on the invoice.',
      examples: ['Bank Details:'],
    })
    .exactOptional(),
  applied_to_organization: z
    .boolean()
    .meta({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      examples: [true],
      deprecated: true,
    })
    .exactOptional(),
  organization_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier for the organization associated with the invoice custom section.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation date of the tax.', examples: ['2023-07-06T14:35:58Z'] })
    .exactOptional(),
})

export type InvoiceCustomSectionObject = z.infer<typeof InvoiceCustomSectionObjectSchema>

export const BillingEntityObjectExtendedSchema = z.intersection(
  BillingEntityObjectSchema,
  z.object({
    taxes: z.array(TaxObjectSchema).exactOptional(),
    selected_invoice_custom_sections: z.array(InvoiceCustomSectionObjectSchema).exactOptional(),
  }),
)

export type BillingEntityObjectExtended = z.infer<typeof BillingEntityObjectExtendedSchema>

export const ApiErrorNotFoundSchema = z.object({
  status: z.int32().meta({ examples: [404] }),
  error: z.string().meta({ examples: ['Not Found'] }),
  code: z.string().meta({ examples: ['object_not_found'] }),
})

export type ApiErrorNotFound = z.infer<typeof ApiErrorNotFoundSchema>

export const TaxCodesSchema = z
  .array(z.string())
  .meta({
    description: 'List of unique code used to identify the taxes.',
    examples: [['french_standard_vat']],
  })

export type TaxCodes = z.infer<typeof TaxCodesSchema>

export const BillingEntityUpdateInputSchema = z
  .object({
    billing_entity: z.object({
      name: z
        .string()
        .meta({ description: 'The name of the billing entity', examples: ['Acme Corp'] })
        .exactOptional(),
      default_currency: CurrencySchema.meta({
        description: 'The default currency of the billing entity',
        examples: ['USD'],
      }).exactOptional(),
      document_numbering: z
        .enum(['per_customer', 'per_billing_entity'])
        .meta({
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        })
        .exactOptional(),
      document_number_prefix: z
        .string()
        .min(1)
        .max(10)
        .meta({
          description:
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
          examples: ['ABC-123'],
        })
        .exactOptional(),
      finalize_zero_amount_invoice: z
        .boolean()
        .meta({
          description: 'Whether to finalize invoices with zero amount for this billing entity',
          examples: [true],
        })
        .exactOptional(),
      billing_configuration: z
        .object({
          invoice_footer: z
            .string()
            .max(600)
            .meta({
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              examples: ['Thank you for your business'],
            })
            .exactOptional(),
          document_locale: z
            .string()
            .meta({
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              examples: ['en'],
            })
            .exactOptional(),
          invoice_grace_period: z
            .int()
            .meta({
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              examples: [0],
            })
            .exactOptional(),
          subscription_invoice_issuing_date_anchor: z
            .enum(['current_period_end', 'next_period_start'])
            .default('next_period_start')
            .meta({
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
            })
            .exactOptional(),
          subscription_invoice_issuing_date_adjustment: z
            .enum(['align_with_finalization_date', 'keep_anchor'])
            .default('align_with_finalization_date')
            .meta({
              description:
                'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      payment_term: z
        .xor([PaymentTermObjectSchema, z.null()])
        .meta({
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        })
        .exactOptional(),
      net_payment_term: z
        .int()
        .min(0)
        .max(365)
        .nullable()
        .meta({
          description:
            "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
          examples: [0],
          deprecated: true,
        })
        .exactOptional(),
      address_line1: z
        .string()
        .nullable()
        .meta({
          description: 'The first line of the billing address',
          examples: ['5230 Penfield Ave'],
        })
        .exactOptional(),
      address_line2: z
        .string()
        .nullable()
        .meta({ description: 'The second line of the billing address', examples: ['Suite 100'] })
        .exactOptional(),
      phone: z
        .string()
        .nullable()
        .meta({
          description: 'The phone number of the billing entity',
          examples: ['1-171-883-3711 x245'],
        })
        .exactOptional(),
      city: z
        .string()
        .nullable()
        .meta({ description: 'The city of the billing address', examples: ['Woodland Hills'] })
        .exactOptional(),
      state: z
        .string()
        .nullable()
        .meta({ description: 'The state of the billing address', examples: ['CA'] })
        .exactOptional(),
      country: CountryOrNullSchema.meta({
        description: 'The country code of the billing address',
      }).exactOptional(),
      zipcode: z
        .string()
        .nullable()
        .meta({ description: 'The zipcode of the billing address', examples: ['91364'] })
        .exactOptional(),
      email: z
        .email()
        .nullable()
        .meta({
          description: 'The email address of the billing entity',
          examples: ['billing@acme.com'],
        })
        .exactOptional(),
      legal_name: z
        .string()
        .nullable()
        .meta({
          description: 'The legal name of the billing entity',
          examples: ['Acme Corporation'],
        })
        .exactOptional(),
      legal_number: z
        .string()
        .nullable()
        .meta({
          description: 'The legal registration number of the billing entity',
          examples: ['US123456789'],
        })
        .exactOptional(),
      tax_identification_number: z
        .string()
        .nullable()
        .meta({
          description: 'The tax identification number of the billing entity',
          examples: ['EU123456789'],
        })
        .exactOptional(),
      timezone: TimezoneSchema.meta({
        description:
          'The timezone of the billing entity. This is a premium feature, the value is ignored without a premium license.',
        examples: ['UTC'],
      }).exactOptional(),
      tax_codes: TaxCodesSchema.meta({
        description:
          'The tax codes that should be associated with this billing entity. Codes are matched without case sensitivity, and two codes that differ only by case count as one. An unknown code returns a `404` error.',
      }).exactOptional(),
      email_settings: z
        .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
        .meta({
          description:
            'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
        })
        .exactOptional(),
      eu_tax_management: z
        .boolean()
        .meta({
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          examples: [false],
        })
        .exactOptional(),
      einvoicing: z
        .boolean()
        .meta({
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          examples: [false],
        })
        .exactOptional(),
      logo: z
        .url()
        .nullable()
        .meta({
          description:
            'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
          examples: ['data:image/png;base64,...'],
        })
        .exactOptional(),
      invoice_custom_section_codes: z
        .array(z.string())
        .meta({
          description:
            'The codes of the invoice custom section that should be associated with this billing entity',
          examples: [['custom_section_1', 'custom_section_2']],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Billing entity update input' })

export type BillingEntityUpdateInput = z.infer<typeof BillingEntityUpdateInputSchema>

export const ActivityLogObjectSchema = z.object({
  activity_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  user_email: z
    .email()
    .nullable()
    .meta({
      description:
        'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
      examples: ['dinesh@piedpiper.example'],
    }),
  activity_type: z
    .string()
    .meta({
      description: 'The action that was performed on the resource.',
      examples: ['billable_metric.created'],
    }),
  activity_source: z
    .enum(['api', 'front', 'system'])
    .meta({ description: 'The source that triggered the action.', examples: ['api'] }),
  activity_object: z
    .object({})
    .meta({
      description:
        'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
      examples: [
        {
          lago_id: 'dad68bc7-c01a-4ad8-a87b-13e78693a5bc',
          plan_id: 'b9155544-e261-4e92-b54e-f65d7609294c',
        },
      ],
    }),
  activity_object_changes: z
    .object({})
    .meta({
      description:
        'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
      examples: [{ plan_id: '[null,"b9155544-e261-4e92-b54e-f65d7609294c"]' }],
    }),
  external_customer_id: z
    .string()
    .nullable()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  external_subscription_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the subscription in your application.',
      examples: ['external_id'],
    }),
  resource_id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the resource the action was applied to.',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  resource_type: z
    .string()
    .meta({
      description: 'The type of the resource the action was applied to.',
      examples: ['BillableMetric'],
    }),
  logged_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2025-03-31T12:31:44Z'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
})

export type ActivityLogObject = z.infer<typeof ActivityLogObjectSchema>

export const PaginationMetaSchema = z.object({
  current_page: z.int().meta({ description: 'Current page.', examples: [2] }),
  next_page: z
    .int()
    .nullable()
    .meta({ description: 'Next page.', examples: [3] })
    .exactOptional(),
  prev_page: z
    .int()
    .nullable()
    .meta({ description: 'Previous page.', examples: [1] })
    .exactOptional(),
  total_pages: z.int().meta({ description: 'Total number of pages.', examples: [4] }),
  total_count: z.int().meta({ description: 'Total number of records.', examples: [70] }),
})

export type PaginationMeta = z.infer<typeof PaginationMetaSchema>

export const ActivityLogsPaginatedSchema = z.object({
  activity_logs: z.array(ActivityLogObjectSchema),
  meta: PaginationMetaSchema,
})

export type ActivityLogsPaginated = z.infer<typeof ActivityLogsPaginatedSchema>

export const ActivityLogSchema = z.object({ activity_log: ActivityLogObjectSchema })

export type ActivityLog = z.infer<typeof ActivityLogSchema>

export const AddOnObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the add-on, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'The name of the add-on.', examples: ['Setup Fee'] }),
  invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      examples: ['Setup Fee (SF1)'],
    }),
  code: z
    .string()
    .meta({ description: 'Unique code used to identify the add-on.', examples: ['setup_fee'] }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
      examples: [50000],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of the add-on.',
    examples: ['USD'],
  }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'The description of the add-on.',
      examples: ['Implementation fee for new customers.'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  taxes: z.array(TaxObjectSchema).meta({ description: 'All taxes applied to the add-on.' }),
})

export type AddOnObject = z.infer<typeof AddOnObjectSchema>

export const AddOnsPaginatedSchema = z.object({
  add_ons: z.array(AddOnObjectSchema),
  meta: PaginationMetaSchema,
})

export type AddOnsPaginated = z.infer<typeof AddOnsPaginatedSchema>

export const AddOnBaseInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the add-on.', examples: ['Setup Fee'] })
    .exactOptional(),
  invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
      examples: ['Setup Fee (SF1)'],
    })
    .exactOptional(),
  code: z
    .string()
    .meta({ description: 'Unique code used to identify the add-on.', examples: ['setup_fee'] })
    .exactOptional(),
  amount_cents: z
    .int()
    .min(1)
    .meta({
      description:
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
      examples: [50000],
    })
    .exactOptional(),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of the add-on.',
    examples: ['USD'],
  }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'The description of the add-on.',
      examples: ['Implementation fee for new customers.'],
    })
    .exactOptional(),
  tax_codes: TaxCodesSchema.exactOptional(),
})

export type AddOnBaseInput = z.infer<typeof AddOnBaseInputSchema>

export const AddOnCreateInputSchema = z.object({ add_on: AddOnBaseInputSchema })

export type AddOnCreateInput = z.infer<typeof AddOnCreateInputSchema>

export const AddOnSchema = z.object({ add_on: AddOnObjectSchema })

export type AddOn = z.infer<typeof AddOnSchema>

export const AddOnUpdateInputSchema = z.object({ add_on: AddOnBaseInputSchema })

export type AddOnUpdateInput = z.infer<typeof AddOnUpdateInputSchema>

export const ApiLogObjectSchema = z.object({
  api_version: z
    .string()
    .meta({ description: 'Lago API version used in the request.', examples: ['v1'] }),
  client: z
    .string()
    .meta({
      description: 'The client that made the request, as reported by its user agent.',
      examples: ['Lago Ruby v1.26.0'],
    }),
  http_method: z
    .enum(['post', 'put', 'patch', 'delete'])
    .meta({
      description:
        'The HTTP method of the request. Requests made with the GET method are not logged.',
      examples: ['post'],
    }),
  http_status: z
    .int()
    .meta({ description: 'The HTTP status Lago returned for the request.', examples: [200] }),
  logged_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2025-03-31T12:31:44Z'],
    }),
  request_body: z
    .any()
    .meta({
      description:
        'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
      examples: [{ billable_metric: '{"name":"Storage","code":"storage"}' }],
    }),
  request_origin: z
    .string()
    .meta({
      description: 'The base URL the request was sent to.',
      examples: ['https://api.getlago.com'],
    }),
  request_path: z
    .string()
    .meta({ description: 'The path of the request.', examples: ['/api/v1/billable_metrics'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  request_id: z
    .string()
    .meta({
      description:
        'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  request_response: z
    .any()
    .meta({
      description:
        'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
      examples: [{ billable_metric: '{"lago_id":"b9155544-e261-4e92-b54e-f65d7609294c"}' }],
    }),
})

export type ApiLogObject = z.infer<typeof ApiLogObjectSchema>

export const ApiLogsPaginatedSchema = z.object({
  api_logs: z.array(ApiLogObjectSchema),
  meta: PaginationMetaSchema,
})

export type ApiLogsPaginated = z.infer<typeof ApiLogsPaginatedSchema>

export const ApiLogSchema = z.object({ api_log: ApiLogObjectSchema })

export type ApiLog = z.infer<typeof ApiLogSchema>

export const GrossRevenueObjectSchema = z.object({
  month: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The month the revenue is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
  amount_cents: z
    .int()
    .meta({
      description: 'The total amount of revenue for a period, expressed in cents.',
      examples: [50000],
    }),
  currency: CurrencySchema.meta({
    description: 'The currency of revenue analytics. Format must be ISO 4217.',
    examples: ['USD'],
  }),
  invoices_count: z
    .int()
    .meta({
      description:
        'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
      examples: [10],
    }),
  billing_entity_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
})

export type GrossRevenueObject = z.infer<typeof GrossRevenueObjectSchema>

export const GrossRevenuesSchema = z.object({ gross_revenues: z.array(GrossRevenueObjectSchema) })

export type GrossRevenues = z.infer<typeof GrossRevenuesSchema>

export const InvoiceCollectionObjectSchema = z.object({
  month: z
    .string()
    .meta({
      description: 'Identifies the month of the invoice issuing date.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
  payment_status: z
    .enum(['pending', 'succeeded', 'failed'])
    .nullable()
    .meta({
      description:
        'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
      examples: ['succeeded'],
    }),
  invoices_count: z
    .int()
    .meta({
      description:
        'The number of finalized invoices issued during the month with this payment status.',
      examples: [10],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The total amount of the finalized invoices counted in this row, expressed in cents.',
      examples: [50000],
    }),
  currency: z
    .xor([CurrencySchema, z.null()])
    .meta({
      description:
        'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
      examples: ['USD'],
    }),
})

export type InvoiceCollectionObject = z.infer<typeof InvoiceCollectionObjectSchema>

export const InvoiceCollectionsSchema = z.object({
  invoice_collections: z.array(InvoiceCollectionObjectSchema),
})

export type InvoiceCollections = z.infer<typeof InvoiceCollectionsSchema>

export const InvoicedUsageObjectSchema = z.object({
  month: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
  code: z
    .string()
    .meta({
      description: 'The code of the billable metric the usage fees were charged for.',
      examples: ['code1'],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
      examples: [50000],
    }),
  currency: CurrencySchema.meta({
    description: 'The currency of revenue analytics. Format must be ISO 4217.',
    examples: ['USD'],
  }),
})

export type InvoicedUsageObject = z.infer<typeof InvoicedUsageObjectSchema>

export const InvoicedUsagesSchema = z.object({
  invoiced_usages: z.array(InvoicedUsageObjectSchema),
})

export type InvoicedUsages = z.infer<typeof InvoicedUsagesSchema>

export const MrrObjectSchema = z.object({
  month: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The month the MRR is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
      examples: [50000],
    }),
  currency: z
    .xor([CurrencySchema, z.null()])
    .meta({
      description:
        'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
      examples: ['USD'],
    }),
})

export type MrrObject = z.infer<typeof MrrObjectSchema>

export const MrrsSchema = z.object({ mrrs: z.array(MrrObjectSchema) })

export type Mrrs = z.infer<typeof MrrsSchema>

export const OverdueBalanceObjectSchema = z.object({
  month: z
    .string()
    .meta({
      description: 'Identifies the month of the payment due date of the overdue invoices.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
      examples: [50000],
    }),
  currency: CurrencySchema.meta({
    description: 'The currency of the overdue invoices. Format must be ISO 4217.',
    examples: ['USD'],
  }),
  lago_invoice_ids: z
    .array(z.uuid())
    .meta({
      description:
        'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
      examples: [['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba']],
    }),
  billing_entity_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
})

export type OverdueBalanceObject = z.infer<typeof OverdueBalanceObjectSchema>

export const OverdueBalancesSchema = z.object({
  overdue_balances: z.array(OverdueBalanceObjectSchema),
})

export type OverdueBalances = z.infer<typeof OverdueBalancesSchema>

export const CountrySchema = z
  .enum([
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
  .meta({ examples: ['US'] })

export type Country = z.infer<typeof CountrySchema>

export const UsageObjectSchema = z.object({
  organization_id: z
    .uuid()
    .meta({
      description:
        'The unique identifier of the organization for which the usage analytics is calculated.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  start_of_period_dt: z.iso
    .date()
    .meta({
      description: 'The start date of the period for which the usage analytics is calculated.',
      examples: ['2023-11-01'],
    }),
  end_of_period_dt: z.iso
    .date()
    .meta({
      description: 'The end date of the period for which the usage analytics is calculated.',
      examples: ['2023-11-30'],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of usage analytics. Format must be ISO 4217.',
    examples: ['USD'],
  }),
  amount_cents: z
    .int()
    .meta({
      description: 'The total amount for usages for a period, expressed in cents.',
      examples: [50000],
    }),
  billable_metric_code: z
    .string()
    .meta({ description: 'The code of the usage-based billable metrics.', examples: ['code1'] }),
  units: z
    .number()
    .meta({
      description: 'The total number of units for the usage-based billable metrics.',
      examples: [1],
    }),
  is_billable_metric_deleted: z
    .boolean()
    .meta({
      description:
        'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
      examples: [false],
    }),
})

export type UsageObject = z.infer<typeof UsageObjectSchema>

export const UsagesSchema = z.object({ usages: z.array(UsageObjectSchema) })

export type Usages = z.infer<typeof UsagesSchema>

export const CurrencyOrNullSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ examples: ['USD'] })

export type CurrencyOrNull = z.infer<typeof CurrencyOrNullSchema>

export const AppliedCouponObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the applied coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_coupon_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  coupon_code: z
    .string()
    .meta({ description: 'Unique code used to identify the coupon.', examples: ['startup_deal'] }),
  coupon_name: z
    .string()
    .meta({ description: 'The name of the coupon.', examples: ['Startup Deal'] }),
  coupon_description: z
    .string()
    .nullable()
    .meta({
      description: 'The description of the parent coupon.',
      examples: ['I am a coupon description'],
    })
    .exactOptional(),
  coupon_status: z
    .enum(['active', 'terminated'])
    .meta({
      description: 'The status of the parent coupon. Can be either `active` or `terminated`.',
      examples: ['active'],
    }),
  coupon_deleted_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
  lago_customer_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the customer, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  status: z
    .enum(['active', 'terminated'])
    .meta({
      description: 'The status of the coupon. Can be either `active` or `terminated`.',
      examples: ['active'],
    }),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
      examples: [2000],
    })
    .exactOptional(),
  amount_cents_remaining: z
    .int()
    .nullable()
    .meta({
      description:
        'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
      examples: [50],
    })
    .exactOptional(),
  amount_currency: CurrencyOrNullSchema.meta({
    description:
      'The currency of the coupon amount. It is set for a coupon with the `fixed_amount` type.',
    examples: ['EUR'],
  }).exactOptional(),
  percentage_rate: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .nullable()
    .meta({
      description:
        'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
      examples: [null],
    })
    .exactOptional(),
  frequency: z
    .enum(['once', 'recurring', 'forever'])
    .meta({
      description:
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      examples: ['recurring'],
    }),
  frequency_duration: z
    .int()
    .nullable()
    .meta({
      description:
        'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
      examples: [3],
    })
    .exactOptional(),
  frequency_duration_remaining: z
    .int()
    .nullable()
    .meta({
      description:
        'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
      examples: [1],
    })
    .exactOptional(),
  expiration_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  terminated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
})

export type AppliedCouponObject = z.infer<typeof AppliedCouponObjectSchema>

export const CreditObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount of credit associated with the invoice, expressed in cents.',
      examples: [1200],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of the credit.',
    examples: ['EUR'],
  }),
  before_taxes: z
    .boolean()
    .meta({
      description:
        'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
      examples: [false],
    }),
  item: z
    .object({
      lago_item_id: z
        .uuid()
        .meta({
          description: 'Unique identifier assigned to the credit item within the Lago application.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      type: z
        .enum(['coupon', 'credit_note', 'invoice'])
        .meta({
          description:
            'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
          examples: ['coupon'],
        }),
      code: z
        .string()
        .meta({
          description:
            "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
          examples: ['startup_deal'],
        }),
      name: z
        .string()
        .meta({
          description:
            "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
          examples: ['Startup Deal'],
        }),
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
          examples: ['I am a coupon description'],
        }),
    })
    .meta({ description: 'The item attached to the credit.' }),
  invoice: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    payment_status: z.enum(['pending', 'succeeded', 'failed']).meta({ examples: ['succeeded'] }),
  }),
})

export type CreditObject = z.infer<typeof CreditObjectSchema>

export const AppliedCouponObjectExtendedSchema = z.intersection(
  AppliedCouponObjectSchema,
  z.object({ credits: z.array(CreditObjectSchema) }),
)

export type AppliedCouponObjectExtended = z.infer<typeof AppliedCouponObjectExtendedSchema>

export const AppliedCouponsPaginatedSchema = z.object({
  applied_coupons: z.array(AppliedCouponObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type AppliedCouponsPaginated = z.infer<typeof AppliedCouponsPaginatedSchema>

export const AppliedCouponInputSchema = z.object({
  applied_coupon: z.object({
    external_customer_id: z
      .string()
      .meta({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    coupon_code: z
      .string()
      .meta({
        description: 'Unique code used to identify the coupon.',
        examples: ['startup_deal'],
      }),
    frequency: z
      .enum(['once', 'recurring', 'forever'])
      .nullable()
      .meta({
        description:
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
        examples: ['recurring'],
      })
      .exactOptional(),
    frequency_duration: z
      .int()
      .nullable()
      .meta({
        description:
          'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
        examples: [3],
      })
      .exactOptional(),
    amount_cents: z
      .int()
      .nullable()
      .meta({
        description:
          'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
        examples: [2000],
      })
      .exactOptional(),
    amount_currency: CurrencyOrNullSchema.meta({
      description:
        'The currency of the coupon amount. If it is not set, the currency of the coupon is used.',
      examples: ['EUR'],
    }).exactOptional(),
    percentage_rate: z
      .union([z.string().regex(/^[0-9]+.?[0-9]*$/), z.number()])
      .nullable()
      .meta({
        description:
          'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
        examples: [null],
      })
      .exactOptional(),
  }),
})

export type AppliedCouponInput = z.infer<typeof AppliedCouponInputSchema>

export const AppliedCouponSchema = z.object({ applied_coupon: AppliedCouponObjectSchema })

export type AppliedCoupon = z.infer<typeof AppliedCouponSchema>

export const ApiErrorNotAllowedSchema = z.object({
  status: z.int32().meta({ examples: [405] }),
  error: z.string().meta({ examples: ['Method Not Allowed'] }),
  code: z.string().meta({ examples: ['not_allowed'] }),
})

export type ApiErrorNotAllowed = z.infer<typeof ApiErrorNotAllowedSchema>

export const BillableMetricFilterObjectSchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'Filter key to add to the event properties payload',
        examples: ['region'],
      }),
    values: z
      .array(z.string().meta({ examples: ['us-east-1'] }))
      .meta({ description: 'List of possible filter values' }),
  })
  .meta({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })

export type BillableMetricFilterObject = z.infer<typeof BillableMetricFilterObjectSchema>

export const BillableMetricObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the billable metric created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'Name of the billable metric.', examples: ['Storage'] }),
  code: z
    .string()
    .meta({
      description:
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
      examples: ['storage'],
    }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Internal description of the billable metric.',
      examples: ['GB of storage used in my application'],
    }),
  recurring: z
    .boolean()
    .meta({
      description:
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
      examples: [false],
    }),
  rounding_function: z
    .enum(['ceil', 'floor', 'round'])
    .nullable()
    .meta({
      description:
        'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
      examples: ['round'],
    }),
  rounding_precision: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
      examples: [2],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Creation date of the billable metric.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  expression: z
    .string()
    .nullable()
    .meta({
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
  field_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
      examples: ['gb'],
    }),
  aggregation_type: z
    .enum(['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'])
    .meta({
      description: 'Aggregation method used to compute usage for this billable metric.',
      examples: ['sum_agg'],
    }),
  weighted_interval: z
    .literal('seconds')
    .nullable()
    .meta({
      description:
        'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
      examples: ['seconds'],
    }),
  filters: z.array(BillableMetricFilterObjectSchema),
})

export type BillableMetricObject = z.infer<typeof BillableMetricObjectSchema>

export const BillableMetricsPaginatedSchema = z.object({
  billable_metrics: z.array(BillableMetricObjectSchema),
  meta: PaginationMetaSchema,
})

export type BillableMetricsPaginated = z.infer<typeof BillableMetricsPaginatedSchema>

export const BillableMetricFilterInputSchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'Filter key to add to the event properties payload',
        examples: ['region'],
      }),
    values: z
      .array(z.string().meta({ examples: ['us-east-1'] }))
      .meta({ description: 'List of possible filter values. It must hold at least one value.' }),
  })
  .meta({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })

export type BillableMetricFilterInput = z.infer<typeof BillableMetricFilterInputSchema>

export const BillableMetricBaseInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the billable metric.', examples: ['Storage'] })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description:
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
      examples: ['storage'],
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Internal description of the billable metric.',
      examples: ['GB of storage used in my application'],
    })
    .exactOptional(),
  recurring: z
    .boolean()
    .meta({
      description:
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
      examples: [false],
    })
    .exactOptional(),
  expression: z
    .string()
    .nullable()
    .meta({
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    })
    .exactOptional(),
  rounding_function: z
    .enum(['ceil', 'floor', 'round'])
    .nullable()
    .meta({
      description:
        'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
      examples: ['round'],
    })
    .exactOptional(),
  rounding_precision: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
      examples: [2],
    })
    .exactOptional(),
  field_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
      examples: ['gb'],
    })
    .exactOptional(),
  aggregation_type: z
    .enum(['count_agg', 'sum_agg', 'max_agg', 'unique_count_agg', 'weighted_sum_agg', 'latest_agg'])
    .meta({
      description: 'Aggregation method used to compute usage for this billable metric.',
      examples: ['sum_agg'],
    })
    .exactOptional(),
  weighted_interval: z
    .literal('seconds')
    .nullable()
    .meta({
      description:
        'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
      examples: ['seconds'],
    })
    .exactOptional(),
  filters: z
    .array(BillableMetricFilterInputSchema)
    .meta({
      description:
        'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
    })
    .exactOptional(),
})

export type BillableMetricBaseInput = z.infer<typeof BillableMetricBaseInputSchema>

export const BillableMetricCreateInputSchema = z.object({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricCreateInput = z.infer<typeof BillableMetricCreateInputSchema>

export const BillableMetricSchema = z.object({ billable_metric: BillableMetricObjectSchema })

export type BillableMetric = z.infer<typeof BillableMetricSchema>

export const BillableMetricEvaluateExpressionInputSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
  event: z.object({
    code: z
      .string()
      .meta({
        description: 'The code that identifies a targeted billable metric.',
        examples: ['storage'],
      })
      .exactOptional(),
    timestamp: z
      .union([z.int(), z.string()])
      .meta({
        description:
          'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
        examples: ['1651240791'],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.xor([z.string(), z.int(), z.number()]))
      .meta({
        description:
          'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
        examples: [{ gb: 10 }],
      })
      .exactOptional(),
  }),
})

export type BillableMetricEvaluateExpressionInput = z.infer<
  typeof BillableMetricEvaluateExpressionInputSchema
>

export const BillableMetricEvaluateExpressionResultSchema = z.object({
  expression_result: z.object({
    value: z
      .string()
      .meta({
        description:
          'Result of evaluating the expression. A numeric result is returned as a decimal string.',
        examples: ['2.0'],
      }),
  }),
})

export type BillableMetricEvaluateExpressionResult = z.infer<
  typeof BillableMetricEvaluateExpressionResultSchema
>

export const BillableMetricUpdateInputSchema = z.object({
  billable_metric: BillableMetricBaseInputSchema,
})

export type BillableMetricUpdateInput = z.infer<typeof BillableMetricUpdateInputSchema>

export const FeaturePrivilegeObjectSchema = z.object({
  code: z.string().meta({ description: 'Unique code for the privilege.', examples: ['max'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Display name for the privilege.', examples: ['Maximum'] }),
  value_type: z
    .enum(['integer', 'boolean', 'string', 'select'])
    .meta({
      description: 'Data type of the privilege value. It defaults to `string`.',
      examples: ['integer'],
    }),
  config: z
    .object({
      select_options: z
        .array(z.string())
        .meta({
          description:
            'The values the privilege accepts. It is only sent when the value type is `select`.',
          examples: [['google', 'okta']],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Extra configuration of the privilege. It is empty unless the value type is `select`.',
    }),
})

export type FeaturePrivilegeObject = z.infer<typeof FeaturePrivilegeObjectSchema>

export const FeatureObjectSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
  name: z
    .string()
    .nullable()
    .meta({
      description: 'Name of the feature. Max 255 characters.',
      examples: ['Number of seats'],
    }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Description of the feature. Max 600 characters.',
      examples: ['Number of users of the account'],
    }),
  privileges: z.array(FeaturePrivilegeObjectSchema).meta({
    description: 'Privileges associated with this feature. Can be empty.',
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
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Creation date of the feature.', examples: ['2025-07-17T12:34:35Z'] }),
})

export type FeatureObject = z.infer<typeof FeatureObjectSchema>

export const FeaturesPaginatedSchema = z.object({
  features: z.array(FeatureObjectSchema),
  meta: PaginationMetaSchema,
})

export type FeaturesPaginated = z.infer<typeof FeaturesPaginatedSchema>

export const FeatureBaseInputSchema = z.object({
  name: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'Name of the feature. Max 255 characters.',
      examples: ['Number of seats'],
    })
    .exactOptional(),
  description: z
    .string()
    .max(600)
    .nullable()
    .meta({
      description: 'Internal description of the feature. Max 600 characters.',
      examples: ['Number of users of the account'],
    })
    .exactOptional(),
  privileges: z
    .array(
      z.object({
        code: z
          .string()
          .max(255)
          .meta({
            description: 'Unique code for the privilege. Max 255 characters.',
            examples: ['max'],
          }),
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({
            description: 'Display name for the privilege. Max 255 characters.',
            examples: ['Maximum'],
          })
          .exactOptional(),
        value_type: z
          .enum(['integer', 'boolean', 'string', 'select'])
          .meta({
            description:
              'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
            examples: ['integer'],
          })
          .exactOptional(),
        config: z
          .object({
            select_options: z
              .array(z.string())
              .meta({
                description:
                  'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
                examples: [['google', 'okta']],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Extra configuration of the privilege. It must be left out unless the value type is `select`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Privileges associated with this feature. Can be empty. Each privilege code must appear only once in the list.',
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
    })
    .exactOptional(),
})

export type FeatureBaseInput = z.infer<typeof FeatureBaseInputSchema>

export const FeatureCreateInputSchema = z.object({
  feature: z.intersection(
    FeatureBaseInputSchema,
    z.object({
      code: z
        .string()
        .max(255)
        .meta({
          description: 'Unique code used to identify the feature. Max 255 characters.',
          examples: ['seats'],
        }),
    }),
  ),
})

export type FeatureCreateInput = z.infer<typeof FeatureCreateInputSchema>

export const FeatureSchema = z.object({ feature: FeatureObjectSchema })

export type Feature = z.infer<typeof FeatureSchema>

export const FeatureUpdateInputSchema = z.object({ feature: FeatureBaseInputSchema })

export type FeatureUpdateInput = z.infer<typeof FeatureUpdateInputSchema>

export const CouponObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'The name of the coupon.', examples: ['Startup Deal'] }),
  code: z
    .string()
    .meta({ description: 'Unique code used to identify the coupon.', examples: ['startup_deal'] }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Description of the coupon.', examples: ['I am a coupon description'] })
    .exactOptional(),
  coupon_type: z
    .enum(['fixed_amount', 'percentage'])
    .meta({
      description:
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      examples: ['fixed_amount'],
    }),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      examples: [5000],
    })
    .exactOptional(),
  amount_currency: CurrencyOrNullSchema.meta({
    description:
      'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
    examples: ['USD'],
  }).exactOptional(),
  reusable: z
    .boolean()
    .meta({
      description:
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
      examples: [true],
    }),
  limited_plans: z
    .boolean()
    .meta({
      description:
        'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
      examples: [true],
    }),
  plan_codes: z
    .array(z.string())
    .meta({
      description:
        "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
      examples: [['startup_plan']],
    })
    .exactOptional(),
  limited_billable_metrics: z
    .boolean()
    .meta({
      description:
        'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
      examples: [false],
    }),
  billable_metric_codes: z
    .array(z.string())
    .meta({
      description:
        "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
      examples: [[]],
    })
    .exactOptional(),
  percentage_rate: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .nullable()
    .meta({
      description:
        'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
      examples: [null],
    })
    .exactOptional(),
  frequency: z
    .enum(['once', 'recurring', 'forever'])
    .meta({
      description:
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      examples: ['recurring'],
    }),
  frequency_duration: z
    .int()
    .nullable()
    .meta({
      description:
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      examples: [6],
    })
    .exactOptional(),
  expiration: z
    .enum(['no_expiration', 'time_limit'])
    .meta({
      description:
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      examples: ['time_limit'],
    }),
  expiration_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      examples: ['2022-08-08T23:59:59Z'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  terminated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
      examples: ['2022-08-08T23:59:59Z'],
    })
    .exactOptional(),
})

export type CouponObject = z.infer<typeof CouponObjectSchema>

export const CouponsPaginatedSchema = z.object({
  coupons: z.array(CouponObjectSchema),
  meta: PaginationMetaSchema,
})

export type CouponsPaginated = z.infer<typeof CouponsPaginatedSchema>

export const CouponBaseInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the coupon.', examples: ['Startup Deal'] })
    .exactOptional(),
  code: z
    .string()
    .meta({ description: 'Unique code used to identify the coupon.', examples: ['startup_deal'] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Description of the coupon.', examples: ['I am a coupon description'] })
    .exactOptional(),
  coupon_type: z
    .enum(['fixed_amount', 'percentage'])
    .meta({
      description:
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      examples: ['fixed_amount'],
    })
    .exactOptional(),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
      examples: [5000],
    })
    .exactOptional(),
  amount_currency: CurrencyOrNullSchema.meta({
    description:
      'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
    examples: ['USD'],
  }).exactOptional(),
  reusable: z
    .boolean()
    .meta({
      description:
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
      examples: [false],
    })
    .exactOptional(),
  percentage_rate: z
    .union([z.string().regex(/^[0-9]+.?[0-9]*$/), z.number()])
    .nullable()
    .meta({
      description:
        'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
      examples: [null],
    })
    .exactOptional(),
  frequency: z
    .enum(['once', 'recurring', 'forever'])
    .meta({
      description:
        'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
      examples: ['recurring'],
    })
    .exactOptional(),
  frequency_duration: z
    .int()
    .nullable()
    .meta({
      description:
        'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
      examples: [6],
    })
    .exactOptional(),
  expiration: z
    .enum(['no_expiration', 'time_limit'])
    .meta({
      description:
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      examples: ['time_limit'],
    })
    .exactOptional(),
  expiration_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
      examples: ['2022-08-08T23:59:59Z'],
    })
    .exactOptional(),
  applies_to: z
    .object({
      plan_codes: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
          examples: [['startup_plan']],
        })
        .exactOptional(),
      billable_metric_codes: z
        .array(z.string())
        .nullable()
        .meta({
          description:
            "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
          examples: [[]],
        })
        .exactOptional(),
    })
    .nullable()
    .meta({ description: 'Set coupon limitations to plans or specific metrics.' })
    .exactOptional(),
})

export type CouponBaseInput = z.infer<typeof CouponBaseInputSchema>

export const CouponCreateInputSchema = z.object({ coupon: CouponBaseInputSchema })

export type CouponCreateInput = z.infer<typeof CouponCreateInputSchema>

export const CouponSchema = z.object({ coupon: CouponObjectSchema })

export type Coupon = z.infer<typeof CouponSchema>

export const CouponUpdateInputSchema = z.object({ coupon: CouponBaseInputSchema })

export type CouponUpdateInput = z.infer<typeof CouponUpdateInputSchema>

export const FeeAmountDetailsSchema = z.object({
  plan_amount_cents: z
    .int()
    .meta({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      examples: [10000],
    })
    .exactOptional(),
  graduated_ranges: z
    .array(
      z.object({
        units: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({ description: 'Total units received in Lago.', examples: ['10.0'] }),
        from_value: z
          .int()
          .meta({
            description:
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
            examples: [10],
          }),
        flat_unit_amount: z
          .string()
          .meta({ description: 'Flat unit amount within a specified tier.', examples: ['1.0'] }),
        per_unit_amount: z
          .string()
          .meta({ description: 'Amount per unit within a specified tier.', examples: ['1.0'] }),
        per_unit_total_amount: z
          .string()
          .meta({
            description: 'Total amount of received units to be charged within a specified tier.',
            examples: ['10.0'],
          }),
        total_with_flat_amount: z
          .string()
          .meta({
            description:
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            examples: ['11.0'],
          }),
      }),
    )
    .meta({ description: 'Graduated ranges, used for a `graduated` charge model.' })
    .exactOptional(),
  graduated_percentage_ranges: z
    .array(
      z.object({
        units: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({ description: 'Total units received in Lago.', examples: ['10.0'] }),
        from_value: z
          .int()
          .meta({
            description:
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
            examples: [10],
          }),
        flat_unit_amount: z
          .string()
          .meta({ description: 'Flat unit amount within a specified tier.', examples: ['1.0'] }),
        rate: z
          .string()
          .meta({
            description: 'Percentage rate applied within a specified tier.',
            examples: ['1.0'],
          }),
        per_unit_total_amount: z
          .string()
          .meta({
            description: 'Total amount of received units to be charged within a specified tier.',
            examples: ['10.0'],
          }),
        total_with_flat_amount: z
          .string()
          .meta({
            description:
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            examples: ['11.0'],
          }),
      }),
    )
    .meta({
      description: 'Graduated percentage ranges, used for a `graduated_percentage` charge model.',
    })
    .exactOptional(),
  free_units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
      examples: ['10.0'],
    })
    .exactOptional(),
  paid_units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
      examples: ['40.0'],
    })
    .exactOptional(),
  per_package_size: z
    .int()
    .meta({
      description:
        'The quantity of units included, defined for Package or Percentage charge model.',
      examples: [1000],
    })
    .exactOptional(),
  per_package_unit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
      examples: ['0.5'],
    })
    .exactOptional(),
  per_unit_total_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'Total amount of received units to be charged for the Volume or Percentage charge model.',
      examples: ['10.0'],
    })
    .exactOptional(),
  units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The total units received in Lago for the Percentage charge model.',
      examples: ['20.0'],
    })
    .exactOptional(),
  free_events: z
    .int()
    .meta({
      description: 'Total number of free events allowed for the Percentage charge model.',
      examples: [10],
    })
    .exactOptional(),
  rate: z
    .string()
    .meta({
      description: 'Percentage rate applied for the Percentage charge model.',
      examples: ['1.0'],
    })
    .exactOptional(),
  paid_events: z
    .int()
    .meta({
      description: 'Total number of paid events for the Percentage charge model.',
      examples: [20],
    })
    .exactOptional(),
  fixed_fee_unit_amount: z
    .string()
    .meta({
      description: 'Fixed fee unit price per received paid_event for the Percentage charge model.',
      examples: ['1.0'],
    })
    .exactOptional(),
  fixed_fee_total_amount: z
    .string()
    .meta({
      description:
        'Total amount to charge for received paid_events for the Percentage charge model.',
      examples: ['20.0'],
    })
    .exactOptional(),
  min_max_adjustment_total_amount: z
    .string()
    .meta({
      description:
        'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
      examples: ['20.0'],
    })
    .exactOptional(),
  per_unit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The flat amount for a whole tier, excluding tax, for a `volume` charge model.',
      examples: ['0.5'],
    })
    .exactOptional(),
  flat_unit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The unit price, excluding tax, for a specific tier of a `volume` charge model.',
      examples: ['10.0'],
    })
    .exactOptional(),
})

export type FeeAmountDetails = z.infer<typeof FeeAmountDetailsSchema>

export const BaseAppliedTaxSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the applied tax, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_tax_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier of the tax, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  tax_name: z.string().meta({ description: 'Name of the tax.', examples: ['TVA'] }),
  tax_code: z
    .string()
    .meta({
      description: 'Unique code used to identify the tax associated with the API request.',
      examples: ['french_standard_vat'],
    }),
  tax_rate: z.number().meta({ description: 'The percentage rate of the tax', examples: [20] }),
  tax_description: z
    .string()
    .nullable()
    .meta({ description: 'Internal description of the tax', examples: ['French standard VAT'] }),
  amount_cents: z.int().meta({ description: 'Amount of the tax', examples: [2000] }),
  amount_currency: CurrencySchema.meta({ description: 'Currency of the tax', examples: ['USD'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
})

export type BaseAppliedTax = z.infer<typeof BaseAppliedTaxSchema>

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type FeeAppliedTaxObject = z.infer<typeof FeeAppliedTaxObjectSchema>

export const PricingUnitDetailsObjectSchema = z.object({
  lago_pricing_unit_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the pricing unit, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  pricing_unit_code: z
    .string()
    .meta({ description: 'The code of the pricing unit.', examples: ['credits'] }),
  short_name: z
    .string()
    .meta({
      description:
        'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
      examples: ['CR'],
    }),
  amount_cents: z
    .int()
    .meta({ description: 'The amount in cents in the pricing unit.', examples: [200] }),
  precise_amount_cents: z
    .string()
    .meta({ description: 'The precise amount in cents in the pricing unit.', examples: ['200.0'] }),
  unit_amount_cents: z
    .int()
    .meta({ description: 'The unit amount in cents in the pricing unit.', examples: [100] }),
  precise_unit_amount: z
    .string()
    .meta({ description: 'The precise unit amount in the pricing unit.', examples: ['100.0'] }),
  conversion_rate: z
    .string()
    .meta({
      description: "The conversion rate from pricing units to the plan's currency.",
      examples: ['0.5'],
    }),
})

export type PricingUnitDetailsObject = z.infer<typeof PricingUnitDetailsObjectSchema>

export const PresentationBreakdownsObjectSchema = z
  .array(
    z.object({
      presentation_by: z
        .record(z.string(), z.string())
        .meta({ description: 'Key value list of event properties used for presentation grouping.' })
        .exactOptional(),
      units: z
        .string()
        .meta({
          description: 'The number of units consumed for a specific presentation group.',
          examples: ['9.0'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  })

export type PresentationBreakdownsObject = z.infer<typeof PresentationBreakdownsObjectSchema>

export const FeeObjectSchema = z.object({
  lago_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_charge_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the charge that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_charge_filter_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_fixed_charge_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the fixed charge that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_invoice_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the invoice that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_true_up_fee_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_true_up_parent_fee_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_original_fee_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_subscription_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_customer_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  external_customer_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['external_id'],
    })
    .exactOptional(),
  external_subscription_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['external_id'],
    })
    .exactOptional(),
  amount_cents: z
    .int()
    .meta({
      description: 'The cost of this specific fee, excluding any applicable taxes.',
      examples: [100],
    }),
  precise_amount: z
    .string()
    .meta({
      description: 'The cost of this specific fee, excluding any applicable taxes, with precision.',
      examples: ['1.0001'],
    })
    .exactOptional(),
  precise_total_amount: z
    .string()
    .meta({
      description: 'The cost of this specific fee, including any applicable taxes, with precision.',
      examples: ['1.0212'],
    })
    .exactOptional(),
  amount_currency: CurrencySchema.meta({
    description:
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    examples: ['EUR'],
  }),
  taxes_amount_cents: z
    .int()
    .meta({
      description: 'The cost of the tax associated with this specific fee.',
      examples: [20],
    }),
  taxes_precise_amount: z
    .string()
    .meta({
      description: 'The cost of the tax associated with this specific fee, with precision.',
      examples: ['0.20123'],
    })
    .exactOptional(),
  taxes_rate: z
    .number()
    .meta({ description: 'The tax rate associated with this specific fee.', examples: [20] }),
  units: z
    .string()
    .meta({
      description:
        'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
      examples: ['0.32'],
    }),
  precise_unit_amount: z
    .string()
    .meta({
      description: 'The unit amount of the fee per unit, with precision.',
      examples: ['312.5'],
    }),
  total_aggregated_units: z
    .string()
    .nullable()
    .meta({
      description:
        'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
      examples: ['0.32'],
    }),
  total_amount_cents: z
    .int()
    .meta({
      description: 'The cost of this specific fee, including any applicable taxes.',
      examples: [120],
    }),
  total_amount_currency: CurrencySchema.meta({
    description: 'The currency of this specific fee, including any applicable taxes.',
    examples: ['EUR'],
  }),
  events_count: z
    .int()
    .nullable()
    .meta({
      description:
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      examples: [23],
    })
    .exactOptional(),
  pay_in_advance: z
    .boolean()
    .meta({
      description:
        'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
      examples: [true],
    }),
  invoiceable: z
    .boolean()
    .meta({
      description:
        'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
      examples: [true],
    }),
  from_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
  to_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
      examples: ['2022-05-29T08:59:51Z'],
    })
    .exactOptional(),
  payment_status: z
    .enum(['pending', 'succeeded', 'failed', 'refunded'])
    .meta({
      description:
        'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
      examples: ['pending'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
      examples: ['2022-08-24T14:58:59Z'],
    })
    .exactOptional(),
  succeeded_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
      examples: ['2022-08-24T14:58:59Z'],
    })
    .exactOptional(),
  failed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
      examples: ['2022-08-24T14:58:59Z'],
    })
    .exactOptional(),
  refunded_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
      examples: ['2022-08-24T14:58:59Z'],
    })
    .exactOptional(),
  event_transaction_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      examples: ['transaction_1234567890'],
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the fee.', examples: ['Fee description'] })
    .exactOptional(),
  precise_coupons_amount_cents: z
    .string()
    .meta({
      description: 'The coupon amount applied to the fee, with precision.',
      examples: ['0.0'],
    })
    .exactOptional(),
  sub_total_excluding_taxes_amount_cents: z
    .int()
    .meta({ description: 'The sub total of the fee excluding taxes, in cents.', examples: [100] }),
  sub_total_excluding_taxes_precise_amount_cents: z
    .string()
    .meta({
      description: 'The sub total of the fee excluding taxes, with precision.',
      examples: ['100.0'],
    }),
  amount_details: FeeAmountDetailsSchema.meta({
    description: 'List of all unit amount details for calculating the fee.',
  }).exactOptional(),
  self_billed: z
    .boolean()
    .meta({
      description:
        'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
      examples: [false],
    })
    .exactOptional(),
  item: z
    .object({
      type: z
        .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
        .meta({
          description:
            'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
          examples: ['subscription'],
        }),
      code: z
        .string()
        .meta({
          description:
            'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
          examples: ['startup'],
        }),
      name: z
        .string()
        .meta({
          description:
            'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
          examples: ['Startup'],
        }),
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
          examples: ['Startup'],
        }),
      invoice_display_name: z
        .string()
        .meta({
          description:
            "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
          examples: ['Setup Fee (SF1)'],
        }),
      filter_invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
          examples: ['AWS eu-east-1'],
        }),
      filters: z
        .record(z.string(), z.array(z.string()))
        .nullable()
        .meta({ description: 'Key value list of event properties' }),
      lago_item_id: z
        .uuid()
        .meta({
          description:
            'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      item_type: z
        .enum(['AddOn', 'BillableMetric', 'Subscription', 'WalletTransaction'])
        .meta({
          description:
            'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
          examples: ['Subscription'],
        }),
      grouped_by: z
        .record(z.string(), z.string())
        .meta({ description: 'Key value list of event properties aggregated by the charge model' }),
    })
    .meta({ description: 'Item attached to the fee' }),
  applied_taxes: z
    .array(FeeAppliedTaxObjectSchema)
    .meta({ description: 'List of fee applied taxes' })
    .exactOptional(),
  pricing_unit_details: z
    .xor([PricingUnitDetailsObjectSchema, z.null()])
    .meta({
      description:
        'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
    })
    .exactOptional(),
  presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
})

export type FeeObject = z.infer<typeof FeeObjectSchema>

export const CreditNoteItemObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: "The credit note's item unique identifier, created by Lago.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  amount_cents: z
    .int()
    .meta({ description: "The credit note's item amount, expressed in cents.", examples: [100] }),
  precise_amount_cents: z
    .string()
    .meta({
      description: "The credit note's item amount, expressed in cents, with precision.",
      examples: ['100.0001'],
    }),
  amount_currency: CurrencySchema.meta({
    description: "The credit note's item currency.",
    examples: ['EUR'],
  }),
  fee: FeeObjectSchema.meta({ description: 'The fee object related to the credit note item.' }),
})

export type CreditNoteItemObject = z.infer<typeof CreditNoteItemObjectSchema>

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type CreditNoteAppliedTaxObject = z.infer<typeof CreditNoteAppliedTaxObjectSchema>

export const TimezoneOrNullSchema = z
  .enum([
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
  ])
  .nullable()
  .meta({ examples: ['America/Los_Angeles'] })

export type TimezoneOrNull = z.infer<typeof TimezoneOrNullSchema>

export const CustomerBillingConfigurationSchema = z
  .object({
    invoice_grace_period: z
      .int()
      .nullable()
      .meta({
        description:
          'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
        examples: [3],
      })
      .exactOptional(),
    subscription_invoice_issuing_date_anchor: z
      .enum(['current_period_end', 'next_period_start'])
      .nullable()
      .default(null)
      .meta({
        description:
          "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
        examples: ['next_period_start'],
      })
      .exactOptional(),
    subscription_invoice_issuing_date_adjustment: z
      .enum(['align_with_finalization_date', 'keep_anchor'])
      .nullable()
      .default(null)
      .meta({
        description:
          'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
        examples: ['keep_anchor'],
      })
      .exactOptional(),
    payment_provider: z
      .enum(['stripe', 'adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash'])
      .nullable()
      .meta({
        description:
          'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
        examples: ['stripe'],
      })
      .exactOptional(),
    payment_provider_code: z
      .string()
      .nullable()
      .meta({
        description: 'Unique code used to identify a payment provider connection.',
        examples: ['stripe-eu-1'],
      })
      .exactOptional(),
    document_locale: z
      .string()
      .nullable()
      .meta({
        description:
          'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
        examples: ['fr'],
      })
      .exactOptional(),
    provider_payment_methods: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'Specifies the available payment methods that can be used for this customer when `payment_provider` is set to `stripe`. The `provider_payment_methods` field is an array that allows multiple payment options to be defined. If this field is not explicitly set, the payment methods will be set to `card`. For now, possible values are `card`, `sepa_debit`, `us_bank_account`, `bacs_debit`, `boleto`, `link`, `crypto` and `customer_balance`. Note that when `link` is selected, `card` should also be provided in the array. When `customer_balance` is selected, no other payment can be selected.',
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
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
  })

export type CustomerBillingConfiguration = z.infer<typeof CustomerBillingConfigurationSchema>

export const CustomerBillingConfigurationObjectSchema = z.intersection(
  CustomerBillingConfigurationSchema,
  z
    .looseObject({
      provider_customer_id: z
        .string()
        .nullable()
        .meta({
          description:
            "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
          examples: ['cus_12345'],
        })
        .exactOptional(),
    })
    .refine((val) =>
      [
        'invoice_grace_period',
        'subscription_invoice_issuing_date_anchor',
        'subscription_invoice_issuing_date_adjustment',
        'payment_provider',
        'payment_provider_code',
        'document_locale',
      ].every((key) => key in val),
    )
    .meta({
      description:
        'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
    }),
)

export type CustomerBillingConfigurationObject = z.infer<
  typeof CustomerBillingConfigurationObjectSchema
>

export const AddressSchema = z
  .object({
    address_line1: z
      .string()
      .nullable()
      .meta({
        description: 'The first line of the shipping address',
        examples: ['5230 Penfield Ave'],
      })
      .exactOptional(),
    address_line2: z
      .string()
      .nullable()
      .meta({ description: 'The second line of the shipping address', examples: [null] })
      .exactOptional(),
    city: z
      .string()
      .nullable()
      .meta({
        description: "The city of the customer's shipping address",
        examples: ['Woodland Hills'],
      })
      .exactOptional(),
    country: CountryOrNullSchema.meta({
      description:
        "Country code of the customer's shipping address. Format must be ISO 3166 (alpha-2)",
      examples: ['US'],
    }).exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: "The state of the customer's shipping address", examples: ['CA'] })
      .exactOptional(),
    zipcode: z
      .string()
      .nullable()
      .meta({ description: "The zipcode of the customer's shipping address", examples: ['91364'] })
      .exactOptional(),
  })
  .meta({ description: 'The shipping address of the customer.' })

export type Address = z.infer<typeof AddressSchema>

export const CustomerMetadataSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    key: z.string().meta({ description: 'The metadata object key', examples: ['Purchase Order'] }),
    value: z.string().meta({ description: 'The metadata object value', examples: ['123456789'] }),
    display_in_invoice: z
      .boolean()
      .meta({
        description:
          'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
        examples: [true],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
        examples: ['2022-04-29T08:59:51Z'],
      }),
  })
  .meta({
    description:
      'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
  })

export type CustomerMetadata = z.infer<typeof CustomerMetadataSchema>

export const CustomerBaseObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  sequential_id: z
    .int()
    .meta({
      description:
        "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
      examples: [1],
    }),
  slug: z
    .string()
    .meta({
      description:
        "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
      examples: ['LAG-1234-001'],
    }),
  external_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description: 'The unique code of the billing entity associated with the customer.',
      examples: ['acme_corp'],
    }),
  address_line1: z
    .string()
    .nullable()
    .meta({
      description: 'The first line of the billing address',
      examples: ['5230 Penfield Ave'],
    }),
  address_line2: z
    .string()
    .nullable()
    .meta({ description: 'The second line of the billing address', examples: [null] }),
  applicable_timezone: TimezoneSchema.meta({
    description:
      "The customer's applicable timezone, used for billing purposes in their local time.",
  }),
  city: z
    .string()
    .nullable()
    .meta({
      description: "The city of the customer's billing address",
      examples: ['Woodland Hills'],
    }),
  country: CountryOrNullSchema.meta({
    description:
      "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
    examples: ['US'],
  }),
  currency: CurrencyOrNullSchema.meta({
    description: 'Currency of the customer. Format must be ISO 4217',
    examples: ['USD'],
  }),
  email: z
    .email()
    .nullable()
    .meta({ description: 'The email of the customer', examples: ['dinesh@piedpiper.example'] }),
  legal_name: z
    .string()
    .nullable()
    .meta({ description: 'The legal company name of the customer', examples: ['Coleman-Blair'] }),
  legal_number: z
    .string()
    .nullable()
    .meta({ description: 'The legal company number of the customer', examples: ['49-008-2965'] }),
  logo_url: z
    .string()
    .nullable()
    .meta({ description: 'The logo URL of the customer', examples: ['http://hooli.com/logo.png'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The full name of the customer', examples: ['Gavin Belson'] }),
  firstname: z
    .string()
    .nullable()
    .meta({ description: 'First name of the customer', examples: ['Gavin'] }),
  lastname: z
    .string()
    .nullable()
    .meta({ description: 'Last name of the customer', examples: ['Belson'] }),
  account_type: z
    .enum(['customer', 'partner'])
    .meta({
      description:
        'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
      examples: ['customer'],
    }),
  customer_type: z
    .enum(['company', 'individual'])
    .nullable()
    .meta({
      description:
        'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
      examples: ['company'],
    }),
  phone: z
    .string()
    .nullable()
    .meta({ description: 'The phone number of the customer', examples: ['1-171-883-3711 x245'] }),
  state: z
    .string()
    .nullable()
    .meta({ description: "The state of the customer's billing address", examples: ['CA'] }),
  tax_identification_number: z
    .string()
    .nullable()
    .meta({
      description: 'The tax identification number of the customer',
      examples: ['EU123456789'],
    }),
  timezone: TimezoneOrNullSchema.meta({
    description:
      "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
  }),
  url: z
    .string()
    .nullable()
    .meta({
      description: 'The custom website URL of the customer',
      examples: ['http://hooli.com'],
    }),
  zipcode: z
    .string()
    .nullable()
    .meta({ description: "The zipcode of the customer's billing address", examples: ['91364'] }),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
    }),
  net_payment_term: z
    .int()
    .nullable()
    .meta({
      description:
        '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
      examples: [30],
      deprecated: true,
    }),
  external_salesforce_id: z
    .string()
    .nullable()
    .meta({
      description: 'The customer ID within the Salesforce system',
      examples: ['0015p00001JQx1QAAT'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  finalize_zero_amount_invoice: z
    .enum(['inherit', 'skip', 'finalize'])
    .meta({
      description:
        'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
      examples: ['inherit'],
    }),
  skip_invoice_custom_sections: z
    .boolean()
    .meta({
      description:
        'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
      examples: [false],
    }),
  billing_configuration: CustomerBillingConfigurationObjectSchema,
  shipping_address: AddressSchema,
  metadata: z.array(CustomerMetadataSchema),
})

export type CustomerBaseObject = z.infer<typeof CustomerBaseObjectSchema>

export const IntegrationCustomerSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the integration customer object in the Lago application.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    type: z
      .enum(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce'])
      .meta({
        description:
          'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
        examples: ['netsuite'],
      }),
    integration_code: z
      .string()
      .meta({
        description: 'Unique code used to identify an integration connection.',
        examples: ['netsuite-eu-1'],
      }),
    code: z
      .string()
      .nullable()
      .meta({
        description:
          'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
        examples: ['netsuite-eu-1'],
      }),
    is_default: z
      .boolean()
      .meta({
        description:
          'Whether this integration customer is the default one of its category for the customer.',
        examples: [true],
      }),
    category: z
      .enum(['payment', 'tax', 'accounting', 'crm'])
      .nullable()
      .meta({
        description:
          'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
        examples: ['accounting'],
      }),
    external_customer_id: z
      .string()
      .nullable()
      .meta({
        description:
          "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
        examples: ['cus_12345'],
      }),
    sync_with_provider: z
      .boolean()
      .nullable()
      .meta({
        description:
          "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
        examples: [true],
      })
      .exactOptional(),
    subsidiary_id: z
      .string()
      .meta({
        description: 'This optional field is needed only when working with `netsuite` connection.',
        examples: ['2'],
      })
      .exactOptional(),
    targeted_object: z
      .string()
      .nullable()
      .meta({
        description: 'This optional field is present only when working with `hubspot` connection.',
        examples: ['contacts'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description: 'This optional field is present only when working with `hubspot` connection.',
        examples: ['dinesh@piedpiper.example'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
  })

export type IntegrationCustomer = z.infer<typeof IntegrationCustomerSchema>

export const CustomerObjectSchema = z.intersection(
  CustomerBaseObjectSchema,
  z.object({ integration_customers: z.array(IntegrationCustomerSchema).exactOptional() }),
)

export type CustomerObject = z.infer<typeof CustomerObjectSchema>

export const MetadataObjectSchema = z
  .record(z.string(), z.string().nullable())
  .nullable()
  .meta({
    description:
      'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    examples: [{ external_id: 'ext-123', synced_at: '2024-01-15', source: null }],
  })

export type MetadataObject = z.infer<typeof MetadataObjectSchema>

export const CreditNoteErrorDetailsObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'The credit note error details unique identifier, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  error_code: z
    .enum(['not_provided', 'tax_error', 'tax_voiding_error', 'invoice_generation_error'])
    .meta({ description: 'The type of the error.', examples: ['tax_error'] }),
  details: z.object({}).meta({ description: 'The details of the error.' }),
})

export type CreditNoteErrorDetailsObject = z.infer<typeof CreditNoteErrorDetailsObjectSchema>

export const CreditNoteObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'The credit note unique identifier, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description: 'The unique code of the billing entity associated with the credit note.',
      examples: ['acme_corp'],
    }),
  sequential_id: z
    .int()
    .meta({
      description:
        'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
      examples: [2],
    }),
  number: z
    .string()
    .meta({ description: 'The credit note unique number.', examples: ['LAG-1234-CN2'] }),
  lago_invoice_id: z
    .uuid()
    .meta({
      description: 'Unique identifier assigned to the invoice that the credit note belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  invoice_number: z
    .string()
    .meta({
      description: 'The invoice unique number, related to the credit note.',
      examples: ['LAG-1234'],
    }),
  purchase_order_number: z
    .string()
    .nullable()
    .meta({
      description: 'The purchase order number of the invoice the credit note belongs to.',
      examples: ['PO-123'],
    }),
  issuing_date: z.iso
    .date()
    .meta({
      description:
        'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
      examples: ['2022-12-06'],
    }),
  credit_status: z
    .enum(['available', 'consumed', 'voided'])
    .nullable()
    .meta({
      description:
        'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
      examples: ['available'],
    }),
  refund_status: z
    .enum(['pending', 'succeeded', 'failed'])
    .nullable()
    .meta({
      description:
        'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
      examples: ['pending'],
    }),
  reason: z
    .enum([
      'duplicated_charge',
      'product_unsatisfactory',
      'order_change',
      'order_cancellation',
      'fraudulent_charge',
      'other',
    ])
    .meta({
      description:
        'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
      examples: ['other'],
    }),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description of the credit note.', examples: ['Free text'] }),
  currency: CurrencySchema.meta({
    description: 'The currency of the credit note.',
    examples: ['EUR'],
  }),
  total_amount_cents: z
    .int()
    .meta({
      description: 'The total amount of the credit note, expressed in cents.',
      examples: [120],
    }),
  precise_total_amount_cents: z
    .string()
    .meta({
      description: 'The total amount of the credit note, expressed in cents, with precision.',
      examples: ['120.0001'],
    }),
  taxes_amount_cents: z
    .int()
    .meta({
      description: 'The tax amount of the credit note, expressed in cents.',
      examples: [20],
    }),
  precise_taxes_amount_cents: z
    .string()
    .meta({
      description: 'The tax amount of the credit note, expressed in cents, with precision.',
      examples: ['20.0001'],
    }),
  taxes_rate: z
    .number()
    .meta({
      description: 'The tax rate associated with this specific credit note.',
      examples: [20],
    }),
  sub_total_excluding_taxes_amount_cents: z
    .int()
    .meta({
      description:
        'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
      examples: [100],
    }),
  balance_amount_cents: z
    .int()
    .meta({
      description: 'The remaining credit note amount, expressed in cents.',
      examples: [100],
    }),
  credit_amount_cents: z
    .int()
    .meta({
      description: 'The credited amount of the credit note, expressed in cents.',
      examples: [100],
    }),
  refund_amount_cents: z
    .int()
    .meta({
      description: 'The refunded amount of the credit note, expressed in cents.',
      examples: [0],
    }),
  offset_amount_cents: z
    .int()
    .meta({
      description:
        'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
      examples: [0],
    }),
  coupons_adjustment_amount_cents: z
    .int()
    .meta({
      description: 'The pro-rated amount of the coupons applied to the source invoice.',
      examples: [20],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  file_url: z
    .string()
    .nullable()
    .meta({
      description: 'The PDF file of the credit note. It is `null` while no PDF has been generated.',
      examples: ['https://getlago.com/credit_note/file'],
    }),
  xml_url: z
    .string()
    .nullable()
    .meta({
      description:
        'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
      examples: ['https://getlago.com/credit_note/xml'],
    }),
  items: z
    .array(CreditNoteItemObjectSchema)
    .meta({ description: "Array of credit note's items." })
    .exactOptional(),
  applied_taxes: z.array(CreditNoteAppliedTaxObjectSchema).exactOptional(),
  self_billed: z
    .boolean()
    .meta({
      description:
        'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
      examples: [false],
    }),
  customer: CustomerObjectSchema.exactOptional(),
  metadata: MetadataObjectSchema.exactOptional(),
  error_details: z
    .array(CreditNoteErrorDetailsObjectSchema)
    .meta({
      description:
        'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
    })
    .exactOptional(),
})

export type CreditNoteObject = z.infer<typeof CreditNoteObjectSchema>

export const CreditNotesPaginatedSchema = z.object({
  credit_notes: z.array(CreditNoteObjectSchema),
  meta: PaginationMetaSchema,
})

export type CreditNotesPaginated = z.infer<typeof CreditNotesPaginatedSchema>

export const MetadataInputSchema = z
  .record(z.string(), z.string().nullable())
  .meta({
    description:
      'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    examples: [{ external_id: 'ext-123', synced_at: '2024-01-15' }],
  })

export type MetadataInput = z.infer<typeof MetadataInputSchema>

export const CreditNoteCreateInputSchema = z.object({
  credit_note: z.object({
    invoice_id: z
      .uuid()
      .meta({
        description: 'The invoice unique identifier, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    reason: z
      .enum([
        'duplicated_charge',
        'product_unsatisfactory',
        'order_change',
        'order_cancellation',
        'fraudulent_charge',
        'other',
      ])
      .nullable()
      .meta({
        description:
          'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
        examples: ['duplicated_charge'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the credit note.', examples: ['description'] })
      .exactOptional(),
    credit_amount_cents: z
      .int()
      .nullable()
      .meta({
        description:
          "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        examples: [100],
      })
      .exactOptional(),
    refund_amount_cents: z
      .int()
      .nullable()
      .meta({
        description:
          "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        examples: [500],
      })
      .exactOptional(),
    offset_amount_cents: z
      .int()
      .nullable()
      .meta({
        description:
          "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
        examples: [200],
      })
      .exactOptional(),
    items: z
      .array(
        z.object({
          fee_id: z
            .uuid()
            .meta({
              description: 'The fee unique identifier, created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          amount_cents: z
            .int()
            .meta({
              description:
                'This is the amount of the credit note item excluding taxes, expressed in cents.',
              examples: [100],
            }),
        }),
      )
      .meta({
        description: "The list of credit note's items.",
        examples: [
          [
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 100 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 500 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a92', amount_cents: 200 },
          ],
        ],
      }),
    metadata: MetadataInputSchema.exactOptional(),
  }),
})

export type CreditNoteCreateInput = z.infer<typeof CreditNoteCreateInputSchema>

export const CreditNoteExtendedObjectSchema = z.intersection(
  CreditNoteObjectSchema,
  z.object({ customer: CustomerObjectSchema.exactOptional() }),
)

export type CreditNoteExtendedObject = z.infer<typeof CreditNoteExtendedObjectSchema>

export const CreditNoteExtendedSchema = z.object({ credit_note: CreditNoteExtendedObjectSchema })

export type CreditNoteExtended = z.infer<typeof CreditNoteExtendedSchema>

export const CreditNoteUpdateInputSchema = z.object({
  credit_note: z.object({
    refund_status: z
      .enum(['pending', 'succeeded', 'failed'])
      .meta({
        description:
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        examples: ['succeeded'],
      })
      .exactOptional(),
    metadata: MetadataInputSchema.meta({
      description:
        'Metadata to merge with the metadata already stored on the credit note. Keys that are not in the request are kept, new keys are added and existing keys are updated. To replace every key at once, use the credit note metadata endpoint.',
    }).exactOptional(),
  }),
})

export type CreditNoteUpdateInput = z.infer<typeof CreditNoteUpdateInputSchema>

export const CreditNoteSchema = z.object({ credit_note: CreditNoteObjectSchema })

export type CreditNote = z.infer<typeof CreditNoteSchema>

export const CreditNoteEstimateInputSchema = z.object({
  credit_note: z.object({
    invoice_id: z
      .uuid()
      .meta({
        description: 'The invoice unique identifier, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    items: z
      .array(
        z.object({
          fee_id: z
            .uuid()
            .meta({
              description: 'The fee unique identifier, created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          amount_cents: z
            .int()
            .meta({
              description: 'The amount of the credit note item, expressed in cents.',
              examples: [10],
            }),
        }),
      )
      .meta({
        description: "The list of credit note's items.",
        examples: [
          [
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 10 },
            { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 5 },
          ],
        ],
      }),
  }),
})

export type CreditNoteEstimateInput = z.infer<typeof CreditNoteEstimateInputSchema>

export const CreditNoteEstimatedSchema = z.object({
  estimated_credit_note: z.object({
    lago_invoice_id: z
      .uuid()
      .meta({
        description: 'Unique identifier assigned to the invoice that the credit note belongs to',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    invoice_number: z
      .string()
      .meta({
        description: 'The invoice unique number, related to the credit note.',
        examples: ['LAG-1234'],
      }),
    currency: CurrencySchema.meta({
      description: 'The currency of the credit note.',
      examples: ['EUR'],
    }),
    taxes_amount_cents: z
      .int()
      .meta({
        description: 'The tax amount of the credit note, expressed in cents.',
        examples: [20],
      }),
    precise_taxes_amount_cents: z
      .string()
      .meta({
        description:
          'The precise tax amount of the credit note, expressed in cents with decimal precision.',
        examples: ['20.1'],
      }),
    taxes_rate: z
      .number()
      .meta({
        description: 'The tax rate associated with this specific credit note.',
        examples: [20],
      }),
    sub_total_excluding_taxes_amount_cents: z
      .int()
      .meta({
        description:
          'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
        examples: [100],
      }),
    max_creditable_amount_cents: z
      .int()
      .meta({
        description:
          'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
        examples: [100],
      }),
    max_refundable_amount_cents: z
      .int()
      .meta({
        description:
          'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
        examples: [0],
      }),
    max_offsettable_amount_cents: z
      .int()
      .meta({
        description:
          'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
        examples: [0],
      }),
    coupons_adjustment_amount_cents: z
      .int()
      .meta({
        description: 'The pro-rated amount of the coupons applied to the source invoice.',
        examples: [20],
      }),
    precise_coupons_adjustment_amount_cents: z
      .string()
      .meta({
        description:
          'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
        examples: ['20.1'],
      }),
    items: z
      .array(
        z.object({
          amount_cents: z
            .int()
            .meta({
              description: "The credit note's item amount, expressed in cents.",
              examples: [100],
            }),
          lago_fee_id: z
            .uuid()
            .nullable()
            .meta({
              description:
                "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
        }),
      )
      .meta({ description: "Array of credit note's items." }),
    applied_taxes: z.array(
      z.object({
        lago_tax_id: z
          .uuid()
          .meta({
            description: 'Unique identifier of the tax, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          })
          .exactOptional(),
        tax_name: z
          .string()
          .meta({ description: 'Name of the tax.', examples: ['TVA'] })
          .exactOptional(),
        tax_code: z
          .string()
          .meta({
            description: 'Unique code used to identify the tax associated with the API request.',
            examples: ['french_standard_vat'],
          })
          .exactOptional(),
        tax_rate: z
          .number()
          .meta({ description: 'The percentage rate of the tax', examples: [20] })
          .exactOptional(),
        tax_description: z
          .string()
          .meta({
            description: 'Internal description of the tax',
            examples: ['French standard VAT'],
          })
          .exactOptional(),
        base_amount_cents: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        amount_cents: z
          .int()
          .meta({ description: 'Amount of the tax', examples: [2000] })
          .exactOptional(),
        amount_currency: CurrencySchema.meta({
          description: 'Currency of the tax',
          examples: ['USD'],
        }).exactOptional(),
      }),
    ),
  }),
})

export type CreditNoteEstimated = z.infer<typeof CreditNoteEstimatedSchema>

export const CreditNoteMetadataRequestSchema = z.object({
  metadata: MetadataInputSchema.exactOptional(),
})

export type CreditNoteMetadataRequest = z.infer<typeof CreditNoteMetadataRequestSchema>

export const CreditNoteMetadataResponseSchema = z.object({ metadata: MetadataObjectSchema })

export type CreditNoteMetadataResponse = z.infer<typeof CreditNoteMetadataResponseSchema>

export const ErrorDetailObjectSchema = z.object({
  lago_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  error_code: z
    .string()
    .meta({
      description:
        'Code that specifies part of the application / connection, where the error originally happened',
      examples: ['tax_error'],
    }),
  details: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
      examples: [{ tax_error: 'taxDateTooFarInFuture' }],
    }),
})

export type ErrorDetailObject = z.infer<typeof ErrorDetailObjectSchema>

export const CustomerObjectExtendedSchema = z.intersection(
  CustomerObjectSchema,
  z.object({
    metadata: z.array(CustomerMetadataSchema).exactOptional(),
    taxes: z.array(TaxObjectSchema).meta({ description: 'List of customer taxes' }).exactOptional(),
    applicable_invoice_custom_sections: z
      .array(InvoiceCustomSectionObjectSchema)
      .meta({ description: "The customer's invoice custom sections used for generating invoices." })
      .exactOptional(),
    error_details: z
      .array(ErrorDetailObjectSchema)
      .meta({
        description:
          'List of errors with details that might have been raised while processing background actions for the customer',
      })
      .exactOptional(),
  }),
)

export type CustomerObjectExtended = z.infer<typeof CustomerObjectExtendedSchema>

export const CustomersPaginatedSchema = z.object({
  customers: z.array(CustomerObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type CustomersPaginated = z.infer<typeof CustomersPaginatedSchema>

export const CustomerBillingConfigurationInputSchema = z.intersection(
  CustomerBillingConfigurationSchema,
  z
    .object({
      provider_customer_id: z
        .string()
        .meta({
          description:
            "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
          examples: ['cus_12345'],
        })
        .exactOptional(),
      sync: z
        .boolean()
        .meta({
          description:
            'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
          examples: [true],
        })
        .exactOptional(),
      sync_with_provider: z
        .boolean()
        .meta({
          description:
            "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
          examples: [true],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
    }),
)

export type CustomerBillingConfigurationInput = z.infer<
  typeof CustomerBillingConfigurationInputSchema
>

export const CustomerCreateInputSchema = z.object({
  customer: z.object({
    external_id: z
      .string()
      .meta({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    billing_entity_code: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
        examples: ['acme_corp'],
      })
      .exactOptional(),
    address_line1: z
      .string()
      .max(500)
      .nullable()
      .meta({
        description: 'The first line of the billing address (500 characters max).',
        examples: ['5230 Penfield Ave'],
      })
      .exactOptional(),
    address_line2: z
      .string()
      .max(500)
      .nullable()
      .meta({
        description: 'The second line of the billing address (500 characters max).',
        examples: [''],
      })
      .exactOptional(),
    city: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: "The city of the customer's billing address (255 characters max).",
        examples: ['Woodland Hills'],
      })
      .exactOptional(),
    country: CountryOrNullSchema.meta({
      description:
        "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
      examples: ['US'],
    }).exactOptional(),
    currency: CurrencyOrNullSchema.meta({
      description: 'Currency of the customer. Format must be ISO 4217',
    }).exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({ description: 'The email of the customer', examples: ['dinesh@piedpiper.example'] })
      .exactOptional(),
    legal_name: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'The legal company name of the customer (255 characters max).',
        examples: ['Coleman-Blair'],
      })
      .exactOptional(),
    legal_number: z
      .string()
      .nullable()
      .meta({ description: 'The legal company number of the customer', examples: ['49-008-2965'] })
      .exactOptional(),
    logo_url: z
      .string()
      .nullable()
      .meta({
        description: 'The logo URL of the customer',
        examples: ['http://hooli.com/logo.png'],
      })
      .exactOptional(),
    name: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'The full name of the customer (255 characters max).',
        examples: ['Gavin Belson'],
      })
      .exactOptional(),
    firstname: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'First name of the customer (255 characters max).',
        examples: ['Gavin'],
      })
      .exactOptional(),
    lastname: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Last name of the customer (255 characters max).',
        examples: ['Belson'],
      })
      .exactOptional(),
    account_type: z
      .enum(['customer', 'partner'])
      .meta({
        description:
          'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
        examples: ['customer'],
      })
      .exactOptional(),
    customer_type: z
      .enum(['company', 'individual'])
      .nullable()
      .meta({
        description:
          'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
        examples: ['company'],
      })
      .exactOptional(),
    phone: z
      .string()
      .nullable()
      .meta({ description: 'The phone number of the customer', examples: ['1-171-883-3711 x245'] })
      .exactOptional(),
    state: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: "The state of the customer's billing address (255 characters max).",
        examples: ['CA'],
      })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
    tax_identification_number: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'The tax identification number of the customer (255 characters max).',
        examples: ['EU123456789'],
      })
      .exactOptional(),
    timezone: TimezoneOrNullSchema.meta({
      description:
        "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone. This is a premium feature, the value is ignored without a premium license.",
    }).exactOptional(),
    url: z
      .string()
      .nullable()
      .meta({
        description: 'The custom website URL of the customer',
        examples: ['http://hooli.com'],
      })
      .exactOptional(),
    zipcode: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: "The zipcode of the customer's billing address (255 characters max).",
        examples: ['91364'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
      })
      .exactOptional(),
    net_payment_term: z
      .int()
      .min(0)
      .max(365)
      .nullable()
      .meta({
        description:
          "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
        examples: [30],
        deprecated: true,
      })
      .exactOptional(),
    external_salesforce_id: z
      .string()
      .nullable()
      .meta({
        description: 'The customer ID within the Salesforce system',
        examples: ['0015p00001JQx1QAAT'],
      })
      .exactOptional(),
    finalize_zero_amount_invoice: z
      .enum(['inherit', 'skip', 'finalize'])
      .meta({
        description:
          'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
        examples: ['inherit'],
      })
      .exactOptional(),
    billing_configuration: CustomerBillingConfigurationInputSchema.exactOptional(),
    shipping_address: z
      .intersection(
        AddressSchema,
        z.object({
          address_line1: z.any().exactOptional(),
          address_line2: z.any().exactOptional(),
          city: z.any().exactOptional(),
          state: z.any().exactOptional(),
          zipcode: z.any().exactOptional(),
        }),
      )
      .meta({
        description:
          'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
      })
      .exactOptional(),
    integration_customers: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description:
                'A unique identifier for the integration customer object in the Lago application.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          integration_type: z
            .enum(['netsuite', 'anrok', 'avalara', 'xero', 'hubspot', 'salesforce'])
            .meta({
              description:
                'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
              examples: ['netsuite'],
            })
            .exactOptional(),
          integration_code: z
            .string()
            .meta({
              description: 'Unique code used to identify an integration connection.',
              examples: ['netsuite-eu-1'],
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
              examples: ['netsuite-eu-1'],
            })
            .exactOptional(),
          external_customer_id: z
            .string()
            .meta({
              description:
                "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
              examples: ['cus_12345'],
            })
            .exactOptional(),
          sync_with_provider: z
            .boolean()
            .meta({
              description:
                "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
              examples: [true],
            })
            .exactOptional(),
          subsidiary_id: z
            .string()
            .meta({
              description:
                'This optional field is needed only when working with `netsuite` connection.',
              examples: ['2'],
            })
            .exactOptional(),
          targeted_object: z
            .string()
            .nullable()
            .meta({
              description:
                'This optional field is needed only when working with `hubspot` connection.',
              examples: ['contacts'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
      })
      .exactOptional(),
    metadata: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description:
                'Identifier for the metadata object, only required when updating a key-value pair',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          key: z
            .string()
            .max(20)
            .meta({
              description:
                'The metadata object key (20 characters max). It must be unique for the customer.',
              examples: ['Purchase Order'],
            }),
          value: z
            .string()
            .max(100)
            .meta({
              description: 'The metadata object value (100 characters max).',
              examples: ['123456789'],
            }),
          display_in_invoice: z
            .boolean()
            .meta({
              description:
                'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
              examples: [true],
            })
            .exactOptional(),
        }),
      )
      .max(5)
      .meta({
        description:
          'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format. A customer can hold up to 5 key-value pairs.',
      })
      .exactOptional(),
    skip_invoice_custom_sections: z
      .boolean()
      .meta({
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
        examples: [false],
      })
      .exactOptional(),
    invoice_custom_section_codes: z
      .array(z.string())
      .meta({
        description: 'List of unique codes identifying the invoice custom sections.',
        examples: [['eu_bank_details']],
      })
      .exactOptional(),
  }),
})

export type CustomerCreateInput = z.infer<typeof CustomerCreateInputSchema>

export const CustomerSchema = z.object({ customer: CustomerObjectExtendedSchema })

export type Customer = z.infer<typeof CustomerSchema>

export const InvoiceBaseObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description: 'The unique code of the billing entity the invoice was issued from.',
      examples: ['acme_corp'],
    }),
  sequential_id: z
    .int()
    .nullable()
    .meta({
      description:
        "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
      examples: [2],
    }),
  number: z
    .string()
    .meta({
      description:
        'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
      examples: ['LAG-1234-001-002'],
    }),
  purchase_order_number: z
    .string()
    .nullable()
    .meta({
      description:
        'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
      examples: ['PO-123'],
    }),
  issuing_date: z.iso
    .date()
    .meta({
      description:
        'The date when the invoice was issued. It is provided in the ISO 8601 date format.',
      examples: ['2022-04-30'],
    }),
  payment_dispute_lost_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  payment_due_date: z.iso
    .date()
    .nullable()
    .meta({
      description: 'The payment due date for the invoice, specified in the ISO 8601 date format.',
      examples: ['2022-04-30'],
    }),
  payment_overdue: z
    .boolean()
    .meta({ description: 'Specifies if the payment is considered as overdue.', examples: [true] }),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
    }),
  net_payment_term: z
    .int()
    .nullable()
    .meta({
      description:
        '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
      examples: [30],
      deprecated: true,
    }),
  invoice_type: z
    .enum(['subscription', 'add_on', 'credit', 'one_off', 'advance_charges', 'progressive_billing'])
    .meta({
      description:
        'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
      examples: ['subscription'],
    }),
  status: z
    .enum(['draft', 'finalized', 'voided', 'failed', 'pending', 'deleted'])
    .meta({
      description:
        "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
      examples: ['finalized'],
    }),
  payment_status: z
    .enum(['pending', 'succeeded', 'failed'])
    .meta({
      description:
        'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
      examples: ['succeeded'],
    }),
  currency: CurrencySchema.meta({
    description: 'The currency of the invoice issued.',
    examples: ['EUR'],
  }),
  fees_amount_cents: z
    .int()
    .meta({
      description:
        'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
      examples: [100],
    }),
  coupons_amount_cents: z
    .int()
    .meta({
      description:
        'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
      examples: [10],
    }),
  credit_notes_amount_cents: z
    .int()
    .meta({
      description:
        'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
      examples: [10],
    }),
  sub_total_excluding_taxes_amount_cents: z
    .int()
    .meta({
      description:
        'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
      examples: [100],
    }),
  taxes_amount_cents: z
    .int()
    .meta({
      description: 'The sum of tax amount associated with the invoice, expressed in cents.',
      examples: [20],
    }),
  sub_total_including_taxes_amount_cents: z
    .int()
    .meta({
      description:
        'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
      examples: [120],
    }),
  prepaid_credit_amount_cents: z
    .int()
    .meta({
      description:
        'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
      examples: [0],
    }),
  prepaid_granted_credit_amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
      examples: [0],
    }),
  prepaid_purchased_credit_amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
      examples: [0],
    }),
  progressive_billing_credit_amount_cents: z
    .int()
    .meta({
      description:
        'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
      examples: [0],
    }),
  progressive_billing_trigger: z
    .enum(['usage_threshold', 'wallet_expiration'])
    .nullable()
    .meta({
      description:
        'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
      examples: ['usage_threshold'],
    }),
  total_amount_cents: z
    .int()
    .meta({
      description:
        'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
      examples: [100],
    }),
  total_paid_amount_cents: z
    .int()
    .meta({
      description: 'The amount already paid on the invoice, expressed in cents.',
      examples: [40],
    }),
  total_offsetted_credit_note_amount_cents: z
    .int()
    .meta({
      description:
        'The amount of the invoice settled by finalized credit notes, expressed in cents.',
      examples: [10],
    }),
  total_due_amount_cents: z
    .int()
    .meta({
      description:
        'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
      examples: [50],
    }),
  version_number: z
    .int()
    .meta({
      description:
        'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
      examples: [3],
    }),
  self_billed: z
    .boolean()
    .meta({
      description:
        'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
      examples: [false],
    }),
  file_url: z
    .url()
    .nullable()
    .meta({
      description:
        'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
      examples: ['https://getlago.com/invoice/file'],
    }),
  xml_url: z
    .url()
    .nullable()
    .meta({
      description:
        'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
      examples: ['https://getlago.com/invoice/xml'],
    }),
  web_url: z
    .url()
    .nullable()
    .meta({
      description:
        'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
      examples: [
        'https://app.getlago.com/acme/customer/1a901a90-1a90-1a90-1a90-1a901a901a90/invoice/2b012b01-2b01-2b01-2b01-2b012b012b01/overview',
      ],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  voided_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
})

export type InvoiceBaseObject = z.infer<typeof InvoiceBaseObjectSchema>

export const InvoiceMetadataObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the invoice metadata within the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description: "Represents the key of the metadata's key-value pair.",
      examples: ['digital_ref_id'],
    })
    .exactOptional(),
  value: z
    .string()
    .max(140)
    .meta({
      description: "Represents the value of the metadata's key-value pair (140 characters max).",
      examples: ['INV-0123456-98765'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
})

export type InvoiceMetadataObject = z.infer<typeof InvoiceMetadataObjectSchema>

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type InvoiceAppliedTaxObject = z.infer<typeof InvoiceAppliedTaxObjectSchema>

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the applied invoice custom section in the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_invoice_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the invoice this custom section is applied to.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  code: z
    .string()
    .meta({
      description: 'Unique code identifying the invoice custom section.',
      examples: ['eu_bank_details'],
    }),
  details: z
    .string()
    .meta({
      description: 'The value shown on the invoice PDF.',
      examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
    }),
  display_name: z
    .string()
    .meta({
      description: 'The name of the invoice custom section displayed on the invoice.',
      examples: ['Bank Details:'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2023-07-06T14:35:58Z'],
    }),
})

export type InvoiceAppliedInvoiceCustomSectionObject = z.infer<
  typeof InvoiceAppliedInvoiceCustomSectionObjectSchema
>

export const UsageThresholdObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the usage threshold created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  threshold_display_name: z
    .string()
    .nullable()
    .meta({ description: 'The display name of the usage threshold.', examples: ['Threshold 1'] }),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
  recurring: z
    .boolean()
    .meta({
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      examples: [true],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
})

export type UsageThresholdObject = z.infer<typeof UsageThresholdObjectSchema>

export const AppliedUsageThresholdObjectSchema = z.object({
  lifetime_usage_amount_cents: z
    .int()
    .meta({
      description:
        'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
      examples: [2000],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2025-03-31T12:31:44Z'],
    }),
  usage_threshold: UsageThresholdObjectSchema,
})

export type AppliedUsageThresholdObject = z.infer<typeof AppliedUsageThresholdObjectSchema>

export const InvoiceObjectSchema = z.intersection(
  InvoiceBaseObjectSchema,
  z.object({
    customer: CustomerObjectSchema.meta({
      description:
        'The customer on which the invoice applies. It refers to the customer account or entity associated with the invoice.',
    }).exactOptional(),
    metadata: z.array(InvoiceMetadataObjectSchema).exactOptional(),
    applied_taxes: z.array(InvoiceAppliedTaxObjectSchema).exactOptional(),
    applied_invoice_custom_sections: z
      .array(InvoiceAppliedInvoiceCustomSectionObjectSchema)
      .meta({
        description: 'The invoice custom sections applied to this invoice for PDF generation.',
      })
      .exactOptional(),
    applied_usage_thresholds: z.array(AppliedUsageThresholdObjectSchema).exactOptional(),
  }),
)

export type InvoiceObject = z.infer<typeof InvoiceObjectSchema>

export const InvoicesPaginatedSchema = z.object({
  invoices: z.array(InvoiceObjectSchema),
  meta: PaginationMetaSchema,
})

export type InvoicesPaginated = z.infer<typeof InvoicesPaginatedSchema>

export const PaymentMethodObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the payment method, created by Lago.',
      examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
    }),
  is_default: z
    .boolean()
    .meta({
      description: 'Indicates whether this payment method is the default one for the customer.',
      examples: [true],
    }),
  payment_provider_code: z
    .string()
    .nullable()
    .meta({
      description: 'Code of the payment provider associated with this payment method.',
      examples: ['stripe_prod'],
    }),
  payment_provider_name: z
    .string()
    .nullable()
    .meta({ description: 'Human-readable name of the payment provider.', examples: ['Stripe'] }),
  payment_provider_type: z
    .enum(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash'])
    .nullable()
    .meta({
      description:
        'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
      examples: ['stripe'],
    }),
  provider_method_id: z
    .string()
    .meta({
      description: 'Unique identifier of the payment method within the payment provider.',
      examples: ['pm_1N8ZQX2eZvKYlo2CkL9Y8XYZ'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: "Timestamp when the payment method was created in Lago's database.",
      examples: ['2025-01-21T00:10:29Z'],
    }),
})

export type PaymentMethodObject = z.infer<typeof PaymentMethodObjectSchema>

export const PaymentObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the payment, created by Lago.',
      examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the customer, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  invoice_ids: z
    .array(z.uuid().meta({ examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'] }))
    .meta({ description: 'List of invoice IDs associated with the payment.' }),
  invoice_numbers: z
    .array(z.string().meta({ examples: ['HOO-202D-005-001'] }))
    .meta({ description: 'List of invoice numbers associated with the payment.' }),
  lago_payable_id: z
    .uuid()
    .meta({
      description: 'The unique identifier of the paid resource, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  payable_type: z
    .enum(['Invoice', 'PaymentRequest'])
    .meta({
      description: 'The type of the paid resource, associated with the `lago_payable_id`.',
      examples: ['Invoice'],
    }),
  amount_cents: z
    .int()
    .meta({ description: 'The amount of the payment in cents.', examples: [1099] }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of the payment amount.',
    examples: ['USD'],
  }),
  status: z
    .string()
    .meta({
      description:
        'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
      examples: ['Completed'],
    }),
  payment_status: z
    .enum(['succeeded', 'failed', 'pending', 'processing'])
    .nullable()
    .meta({
      description:
        'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
      examples: ['succeeded'],
    }),
  type: z
    .enum(['manual', 'provider'])
    .meta({ description: 'The type of payment.', examples: ['manual'] }),
  reference: z
    .string()
    .nullable()
    .meta({
      description:
        'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
      examples: ['ref1'],
    }),
  payment_provider_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
      examples: ['stripe_prod'],
    }),
  payment_provider_type: z
    .enum(['adyen', 'cashfree', 'gocardless', 'stripe', 'flutterwave', 'moneyhash'])
    .nullable()
    .meta({
      description:
        'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
      examples: ['stripe'],
    }),
  external_payment_id: z
    .string()
    .nullable()
    .meta({
      description: '**Deprecated.** Use `provider_payment_id` instead. It holds the same value.',
      examples: ['pi_5eb0285741bc6ba'],
      deprecated: true,
    }),
  provider_payment_id: z
    .string()
    .nullable()
    .meta({
      description: 'Unique identifier of the payment within the payment provider (if applicable).',
      examples: ['pi_5eb0285741bc6ba'],
    }),
  provider_customer_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
      examples: ['cus_5eb0285bcf941bc6ba'],
    }),
  next_action: z
    .any()
    .meta({
      description:
        'The next action to be taken by the customer to complete the payment. Should usually be empty, except when receiving the `payment.requires_action` webhook.',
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
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
      examples: ['2025-01-21T00:10:29Z'],
    }),
  payment_method: PaymentMethodObjectSchema.meta({
    description:
      'The payment method used for the payment. It is only sent on the `payment.succeeded` webhook, and only when a payment method is attached to the payment.',
  }).exactOptional(),
})

export type PaymentObject = z.infer<typeof PaymentObjectSchema>

export const PaymentsPaginatedSchema = z.object({
  payments: z.array(PaymentObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentsPaginated = z.infer<typeof PaymentsPaginatedSchema>

export const PaymentRequestObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the payment request, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  email: z
    .email()
    .nullable()
    .meta({
      description:
        "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
      examples: ['dinesh@piedpiper.example'],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
      examples: [100],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of the payment request.',
    examples: ['EUR'],
  }),
  payment_status: z
    .enum(['pending', 'succeeded', 'failed'])
    .meta({
      description:
        'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
      examples: ['succeeded'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  customer: CustomerBaseObjectSchema.meta({
    description:
      'The customer on which the payment request applies. It refers to the customer account or entity associated with the payment request.',
  }),
  invoices: z
    .array(InvoiceBaseObjectSchema)
    .meta({ description: 'The overdue invoices the payment request collects the payment for.' }),
})

export type PaymentRequestObject = z.infer<typeof PaymentRequestObjectSchema>

export const PaymentRequestsPaginatedSchema = z.object({
  payment_requests: z.array(PaymentRequestObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentRequestsPaginated = z.infer<typeof PaymentRequestsPaginatedSchema>

export const AppliedInvoiceCustomSectionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the applied invoice custom section in the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2023-07-06T14:35:58Z'],
    }),
  invoice_custom_section_id: z
    .uuid()
    .meta({
      description:
        '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      deprecated: true,
    })
    .exactOptional(),
  invoice_custom_section: InvoiceCustomSectionObjectSchema,
})

export type AppliedInvoiceCustomSectionObject = z.infer<
  typeof AppliedInvoiceCustomSectionObjectSchema
>

export const PaymentMethodReferenceSchema = z
  .object({
    payment_method_type: z
      .enum(['provider', 'manual'])
      .meta({ description: 'The type of payment method to use.', examples: ['provider'] })
      .exactOptional(),
    payment_method_id: z
      .uuid()
      .meta({
        description:
          'The unique identifier of the payment method (required when using a specific provider payment method).',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference to a specific payment method for processing the payment.' })

export type PaymentMethodReference = z.infer<typeof PaymentMethodReferenceSchema>

export const SubscriptionActivationRuleObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  type: z
    .literal('payment')
    .meta({
      description:
        'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
      examples: ['payment'],
    }),
  timeout_hours: z
    .int()
    .meta({
      description:
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
      examples: [48],
    }),
  status: z
    .enum(['inactive', 'pending', 'satisfied', 'declined', 'failed', 'expired', 'not_applicable'])
    .meta({
      description:
        'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
      examples: ['pending'],
    }),
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
      examples: ['2022-08-10T00:00:00Z'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
})

export type SubscriptionActivationRuleObject = z.infer<
  typeof SubscriptionActivationRuleObjectSchema
>

export const SubscriptionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_id: z
    .string()
    .meta({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description: 'The code of the billing entity associated with the subscription.',
      examples: ['default'],
    })
    .exactOptional(),
  billing_time: z
    .enum(['calendar', 'anniversary'])
    .meta({
      description:
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      examples: ['anniversary'],
    }),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
      examples: ['Repository A'],
    }),
  plan_code: z
    .string()
    .meta({
      description:
        'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
      examples: ['premium'],
    }),
  plan_amount_cents: z
    .int()
    .meta({
      description:
        'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
      examples: [10000],
    }),
  plan_amount_currency: CurrencySchema.meta({
    description:
      "The currency of the related plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    examples: ['USD'],
  }),
  status: z
    .enum(['active', 'canceled', 'incomplete', 'pending', 'terminated'])
    .meta({
      description:
        'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
      examples: ['active'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  canceled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  started_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  ending_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
      examples: ['2022-10-08T00:00:00Z'],
    }),
  subscription_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  terminated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  previous_plan_code: z
    .string()
    .nullable()
    .meta({
      description: 'The code identifying the previous plan associated with this subscription.',
      examples: [null],
    }),
  next_plan_code: z
    .string()
    .nullable()
    .meta({
      description: 'The code identifying the next plan in the case of a downgrade.',
      examples: [null],
    }),
  downgrade_plan_date: z.iso
    .date()
    .nullable()
    .meta({
      description:
        'The date when the plan will be downgraded, represented in ISO 8601 date format.',
      examples: ['2022-04-30'],
    }),
  trial_ended_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date when the free trial is ended, represented in ISO 8601 date format.',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  current_billing_period_started_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the current billing period started, represented in ISO 8601 date format.',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  current_billing_period_ending_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the current billing period ends, represented in ISO 8601 date format.',
      examples: ['2022-09-08T00:00:00Z'],
    }),
  on_termination_credit_note: z
    .enum(['credit', 'refund', 'offset', 'skip'])
    .nullable()
    .meta({
      description:
        'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
      examples: ['credit'],
    }),
  on_termination_invoice: z
    .enum(['generate', 'skip'])
    .default('generate')
    .meta({
      description:
        'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
      examples: ['generate'],
    }),
  applied_invoice_custom_sections: z
    .array(AppliedInvoiceCustomSectionObjectSchema)
    .meta({
      description:
        'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
    })
    .exactOptional(),
  payment_method: PaymentMethodReferenceSchema.meta({
    description: 'The payment method assigned to this subscription for processing payments.',
  }),
  consolidate_invoice: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
      examples: [true],
    }),
  progressive_billing_disabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
      examples: [false],
    }),
  cancellation_reason: z
    .enum(['payment_failed', 'timeout', 'manual'])
    .nullable()
    .meta({
      description:
        'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
      examples: ['payment_failed'],
    }),
  activated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  activation_rules: z
    .array(SubscriptionActivationRuleObjectSchema)
    .meta({
      description:
        'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
    }),
  purchase_order_number: z
    .string()
    .nullable()
    .meta({
      description:
        'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
      examples: ['PO-123'],
    }),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
    }),
})

export type SubscriptionObject = z.infer<typeof SubscriptionObjectSchema>

export const SubscriptionsPaginatedSchema = z.object({
  subscriptions: z.array(SubscriptionObjectSchema),
  meta: PaginationMetaSchema,
})

export type SubscriptionsPaginated = z.infer<typeof SubscriptionsPaginatedSchema>

export const WalletFeeTypeEnumSchema = z
  .enum(['charge', 'subscription', 'commitment', 'fixed_charge', 'credit'])
  .meta({
    description:
      'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
  })

export type WalletFeeTypeEnum = z.infer<typeof WalletFeeTypeEnumSchema>

export const WalletRecurringTransactionRuleSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    trigger: z
      .enum(['interval', 'threshold'])
      .meta({
        description: 'The trigger. Possible values are `interval` or `threshold`.',
        examples: ['interval'],
      }),
    method: z
      .enum(['fixed', 'target'])
      .meta({
        description:
          'The method used for recurring top-up. Possible values are `fixed` or `target`.',
        examples: ['target'],
      }),
    interval: z
      .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
      .nullable()
      .meta({
        description:
          'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
        examples: ['monthly'],
      }),
    status: z
      .enum(['active', 'terminated'])
      .meta({
        description:
          'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
        examples: ['active'],
      }),
    threshold_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .meta({
        description:
          'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
        examples: ['20.0'],
      }),
    paid_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .meta({
        description: 'The number of paid credits. Required only if there is no granted credits.',
        examples: ['20.0'],
      }),
    granted_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .meta({
        description:
          'The number of free granted credits. Required only if there is no paid credits.',
        examples: ['10.0'],
      }),
    grants_target_top_up: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
        examples: [false],
      }),
    started_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      }),
    target_ongoing_balance: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({
        description:
          'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
        examples: ['200.0'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
    expiration_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2023-09-30T23:59:59Z'],
      }),
    invoice_requires_successful_payment: z
      .boolean()
      .meta({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        examples: [false],
      }),
    transaction_metadata: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'The unique identifier for the attribute.' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'The value associated with the key.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
        examples: [
          [
            { key: 'example_key', value: 'example_value' },
            { key: 'another_key', value: 'another_value' },
          ],
        ],
      }),
    transaction_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        examples: ["Tokens for models 'high-fidelity-boost'"],
      }),
    ignore_paid_top_up_limits: z
      .boolean()
      .meta({
        description:
          'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        examples: [false],
      }),
    applied_invoice_custom_sections: z
      .array(AppliedInvoiceCustomSectionObjectSchema)
      .meta({
        description:
          'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
      }),
    payment_method: PaymentMethodReferenceSchema.meta({
      description:
        'The payment method assigned to this recurring transaction rule for processing top-up payments.',
    }),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
        examples: ['PO-123'],
      }),
  })
  .meta({ description: 'Object that represents rule for wallet recurring transactions.' })

export type WalletRecurringTransactionRule = z.infer<typeof WalletRecurringTransactionRuleSchema>

export const WalletObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['hooli_1234'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description: 'The code of the billing entity associated with the wallet.',
      examples: ['default'],
    }),
  status: z
    .enum(['active', 'terminated'])
    .meta({
      description: 'The status of the wallet. Possible values are `active` or `terminated`.',
      examples: ['active'],
    }),
  currency: CurrencySchema.meta({ description: 'The currency of the wallet.', examples: ['USD'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the wallet.', examples: ['Prepaid'] }),
  code: z
    .string()
    .nullable()
    .meta({ description: 'The code of the wallet.', examples: ['prepaid'] }),
  priority: z
    .int()
    .min(1)
    .max(50)
    .meta({
      description:
        'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
      examples: [50],
    }),
  rate_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
      examples: ['1.5'],
    }),
  credits_balance: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
      examples: ['28.0'],
    }),
  balance_cents: z
    .int()
    .meta({
      description:
        'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
      examples: [1000],
    }),
  consumed_credits: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({ description: 'The number of consumed credits.', examples: ['2.0'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  expiration_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      examples: [null],
    }),
  last_balance_sync_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  last_consumed_credit_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  terminated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  invoice_requires_successful_payment: z
    .boolean()
    .meta({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      examples: [false],
    }),
  invoice_usage_on_expiration: z
    .boolean()
    .meta({
      description:
        'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
      examples: [true],
    })
    .exactOptional(),
  applies_to: z
    .object({
      fee_types: z
        .array(WalletFeeTypeEnumSchema)
        .meta({
          description:
            "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
          examples: [['charge']],
        })
        .exactOptional(),
      billable_metric_codes: z
        .array(z.string())
        .meta({
          description:
            "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
          examples: [['bm1']],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
    })
    .exactOptional(),
  recurring_transaction_rules: z
    .array(WalletRecurringTransactionRuleSchema)
    .meta({
      description:
        'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
    })
    .exactOptional(),
  ongoing_balance_cents: z
    .int()
    .meta({
      description:
        'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
      examples: [800],
    }),
  ongoing_usage_balance_cents: z
    .int()
    .meta({
      description:
        'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
      examples: [200],
    }),
  credits_ongoing_balance: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
      examples: ['8.0'],
    }),
  credits_ongoing_usage_balance: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
      examples: ['2.0'],
    }),
  paid_top_up_min_amount_cents: z
    .int()
    .nullable()
    .meta({
      description: 'The minimum amount, in cents, of a single paid top-up transaction.',
      examples: [100],
    }),
  paid_top_up_max_amount_cents: z
    .int()
    .nullable()
    .meta({
      description: 'The maximum amount, in cents, of a single paid top-up transaction.',
      examples: [1000],
    }),
  applied_invoice_custom_sections: z
    .array(AppliedInvoiceCustomSectionObjectSchema)
    .meta({
      description: 'The invoice custom sections applied to invoices generated by this wallet.',
    })
    .exactOptional(),
  payment_method: PaymentMethodReferenceSchema.meta({
    description: 'The payment method assigned to this wallet for processing top-up payments.',
  }),
  purchase_order_number: z
    .string()
    .nullable()
    .meta({
      description:
        'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
      examples: ['PO-123'],
    }),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
    }),
  metadata: MetadataObjectSchema.exactOptional(),
})

export type WalletObject = z.infer<typeof WalletObjectSchema>

export const WalletsPaginatedSchema = z.object({
  wallets: z.array(WalletObjectSchema),
  meta: PaginationMetaSchema,
})

export type WalletsPaginated = z.infer<typeof WalletsPaginatedSchema>

export const InvoiceCustomSectionInputSchema = z
  .object({
    skip_invoice_custom_sections: z
      .boolean()
      .meta({
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
        examples: [false],
      })
      .exactOptional(),
    invoice_custom_section_codes: z
      .array(z.string())
      .meta({
        description:
          'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
        examples: [['eu_bank_details']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for invoice custom sections to apply to invoices generated by this resource.',
  })

export type InvoiceCustomSectionInput = z.infer<typeof InvoiceCustomSectionInputSchema>

export const WalletBaseInputSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the wallet.', examples: ['Prepaid'] })
      .exactOptional(),
    code: z
      .string()
      .nullable()
      .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
      .exactOptional(),
    priority: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        examples: [50],
      })
      .exactOptional(),
    rate_amount: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .meta({
        description:
          'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
        examples: ['1.5'],
      })
      .exactOptional(),
    currency: CurrencySchema.meta({
      description:
        "The currency of the wallet. Required when the customer has no currency yet. When omitted, the wallet uses the customer's currency. When provided on a customer without a currency, it also sets the customer's currency.",
      examples: ['USD'],
    }).exactOptional(),
    paid_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({
        description: 'The number of paid credits. Required only if there is no granted credits.',
        examples: ['20.0'],
      })
      .exactOptional(),
    granted_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({
        description:
          'The number of free granted credits. Required only if there is no paid credits.',
        examples: ['10.0'],
      })
      .exactOptional(),
    billing_entity_code: z
      .string()
      .meta({
        description:
          "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
        examples: ['default'],
      })
      .exactOptional(),
    expiration_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-07-07T23:59:59Z'],
      })
      .exactOptional(),
    invoice_requires_successful_payment: z
      .boolean()
      .meta({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        examples: [false],
      })
      .exactOptional(),
    invoice_usage_on_expiration: z
      .boolean()
      .meta({
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
        examples: [false],
      })
      .exactOptional(),
    transaction_metadata: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'The unique identifier for the attribute.' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'The corresponding value for the key.' })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
        examples: [
          [
            { key: 'example_key', value: 'example_value' },
            { key: 'another_key', value: 'another_value' },
          ],
        ],
      })
      .exactOptional(),
    transaction_name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        examples: ["Tokens for models 'high-fidelity-boost'"],
      })
      .exactOptional(),
    transaction_priority: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        examples: [50],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        examples: ['PO-123'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
      })
      .exactOptional(),
    applies_to: z
      .object({
        fee_types: z
          .array(WalletFeeTypeEnumSchema)
          .nullable()
          .meta({
            description:
              "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
            examples: [['charge']],
          })
          .exactOptional(),
        billable_metric_codes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            examples: [[]],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      })
      .exactOptional(),
    paid_top_up_min_amount_cents: z
      .int()
      .nullable()
      .meta({
        description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        examples: [100],
      })
      .exactOptional(),
    paid_top_up_max_amount_cents: z
      .int()
      .nullable()
      .meta({
        description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        examples: [1000],
      })
      .exactOptional(),
    ignore_paid_top_up_limits_on_creation: z
      .boolean()
      .nullable()
      .meta({
        description: 'If set to true, the wallet will ignore paid top-up limits on creation.',
        examples: [false],
      })
      .exactOptional(),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    recurring_transaction_rules: z
      .array(
        z
          .object({
            paid_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .nullable()
              .meta({
                description: 'The number of paid credits used for recurring top-up.',
                examples: ['20.0'],
              })
              .exactOptional(),
            granted_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .nullable()
              .meta({
                description: 'The number of free granted credits used for recurring top-up.',
                examples: ['10.0'],
              })
              .exactOptional(),
            grants_target_top_up: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                examples: [false],
              })
              .exactOptional(),
            method: z
              .enum(['fixed', 'target'])
              .meta({
                description:
                  'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                examples: ['target'],
              })
              .exactOptional(),
            trigger: z
              .enum(['interval', 'threshold'])
              .meta({
                description: 'The trigger. Possible values are `interval` or `threshold`.',
                examples: ['interval'],
              }),
            interval: z
              .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
              .meta({
                description:
                  'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
                examples: ['monthly'],
              })
              .exactOptional(),
            started_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                examples: ['2022-08-08T00:00:00Z'],
              })
              .exactOptional(),
            expiration_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                examples: ['2023-09-30T23:59:59Z'],
              })
              .exactOptional(),
            threshold_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .meta({
                description:
                  'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                examples: ['20.0'],
              })
              .exactOptional(),
            target_ongoing_balance: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .meta({
                description:
                  'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                examples: ['200.0'],
              })
              .exactOptional(),
            invoice_requires_successful_payment: z
              .boolean()
              .meta({
                description:
                  'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                examples: [false],
              })
              .exactOptional(),
            transaction_metadata: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ description: 'The unique identifier for the attribute.' })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'The value associated with the key.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                examples: [
                  [
                    { key: 'example_key', value: 'example_value' },
                    { key: 'another_key', value: 'another_value' },
                  ],
                ],
              })
              .exactOptional(),
            transaction_name: z
              .string()
              .nullable()
              .meta({
                description:
                  'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                examples: ["Tokens for models 'high-fidelity-boost'"],
              })
              .exactOptional(),
            purchase_order_number: z
              .string()
              .nullable()
              .meta({
                description:
                  "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                examples: ['PO-123'],
              })
              .exactOptional(),
            ignore_paid_top_up_limits: z
              .boolean()
              .meta({
                description:
                  'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                examples: [false],
              })
              .exactOptional(),
            invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
            payment_method: PaymentMethodReferenceSchema.meta({
              description:
                'Optional payment method to use for processing recurring top-up payments.',
            }).exactOptional(),
          })
          .meta({ description: 'Object that represents rule for wallet recurring transactions.' }),
      )
      .nullable()
      .meta({
        description:
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
      })
      .exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing wallet top-up payments.',
    }).exactOptional(),
    metadata: MetadataInputSchema.exactOptional(),
  })
  .meta({
    description:
      'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
  })

export type WalletBaseInput = z.infer<typeof WalletBaseInputSchema>

export const CustomerWalletCreateInputSchema = z.object({ wallet: WalletBaseInputSchema })

export type CustomerWalletCreateInput = z.infer<typeof CustomerWalletCreateInputSchema>

export const WalletSchema = z.object({ wallet: WalletObjectSchema })

export type Wallet = z.infer<typeof WalletSchema>

export const WalletUpdateInputSchema = z.object({
  wallet: z.object({
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the wallet.', examples: ['new_name'] })
      .exactOptional(),
    code: z
      .string()
      .nullable()
      .meta({ description: 'The code of the wallet.', examples: ['prepaid'] })
      .exactOptional(),
    priority: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        examples: [50],
      })
      .exactOptional(),
    expiration_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
        examples: ['2022-07-07T23:59:59Z'],
      })
      .exactOptional(),
    invoice_requires_successful_payment: z
      .boolean()
      .meta({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        examples: [false],
      })
      .exactOptional(),
    invoice_usage_on_expiration: z
      .boolean()
      .meta({
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
        examples: [false],
      })
      .exactOptional(),
    paid_top_up_min_amount_cents: z
      .int()
      .nullable()
      .meta({
        description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        examples: [100],
      })
      .exactOptional(),
    paid_top_up_max_amount_cents: z
      .int()
      .nullable()
      .meta({
        description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        examples: [1000],
      })
      .exactOptional(),
    billing_entity_code: z
      .string()
      .meta({
        description: 'The code of the billing entity associated with the wallet.',
        examples: ['default'],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        examples: ['PO-123'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
      })
      .exactOptional(),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    recurring_transaction_rules: z
      .array(
        z
          .object({
            lago_id: z
              .uuid()
              .meta({
                description:
                  'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              })
              .exactOptional(),
            trigger: z
              .enum(['interval', 'threshold'])
              .meta({
                description: 'The trigger. Possible values are `interval` or `threshold`.',
                examples: ['interval'],
              }),
            method: z
              .enum(['fixed', 'target'])
              .meta({
                description:
                  'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                examples: ['target'],
              })
              .exactOptional(),
            interval: z
              .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
              .meta({
                description:
                  'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                examples: ['monthly'],
              })
              .exactOptional(),
            threshold_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .meta({
                description:
                  'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                examples: ['20.0'],
              })
              .exactOptional(),
            paid_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .nullable()
              .meta({
                description:
                  'The number of paid credits. Required only if there is no granted credits.',
                examples: ['20.0'],
              })
              .exactOptional(),
            granted_credits: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .nullable()
              .meta({
                description:
                  'The number of free granted credits. Required only if there is no paid credits.',
                examples: ['10.0'],
              })
              .exactOptional(),
            grants_target_top_up: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                examples: [false],
              })
              .exactOptional(),
            started_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                examples: ['2022-08-08T00:00:00Z'],
              })
              .exactOptional(),
            expiration_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                examples: ['2023-09-30T23:59:59Z'],
              })
              .exactOptional(),
            target_ongoing_balance: z
              .string()
              .regex(/^[0-9]+.?[0-9]*$/)
              .meta({
                description:
                  'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                examples: ['200.0'],
              })
              .exactOptional(),
            invoice_requires_successful_payment: z
              .boolean()
              .meta({
                description:
                  'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                examples: [false],
              })
              .exactOptional(),
            transaction_metadata: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ description: 'The unique identifier for the attribute.' })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'The value associated with the key.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                examples: [
                  [
                    { key: 'example_key', value: 'example_value' },
                    { key: 'another_key', value: 'another_value' },
                  ],
                ],
              })
              .exactOptional(),
            transaction_name: z
              .string()
              .nullable()
              .meta({
                description:
                  'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                examples: ["Tokens for models 'high-fidelity-boost'"],
              })
              .exactOptional(),
            purchase_order_number: z
              .string()
              .nullable()
              .meta({
                description:
                  "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                examples: ['PO-123'],
              })
              .exactOptional(),
            ignore_paid_top_up_limits: z
              .boolean()
              .meta({
                description:
                  'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                examples: [false],
              })
              .exactOptional(),
            invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
            payment_method: PaymentMethodReferenceSchema.meta({
              description:
                'Optional payment method to use for processing recurring top-up payments.',
            }).exactOptional(),
          })
          .meta({ description: 'Object that represents rule for wallet recurring transactions.' }),
      )
      .meta({
        description:
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
      })
      .exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing wallet top-up payments.',
    }).exactOptional(),
    applies_to: z
      .object({
        fee_types: z
          .array(WalletFeeTypeEnumSchema)
          .nullable()
          .meta({
            description:
              "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
            examples: [['charge']],
          })
          .exactOptional(),
        billable_metric_codes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
            examples: [[]],
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
      })
      .exactOptional(),
    metadata: MetadataInputSchema.exactOptional(),
  }),
})

export type WalletUpdateInput = z.infer<typeof WalletUpdateInputSchema>

export const WalletMetadataResponseSchema = z.object({ metadata: MetadataObjectSchema })

export type WalletMetadataResponse = z.infer<typeof WalletMetadataResponseSchema>

export const AlertThresholdBaseObjectSchema = z.object({
  code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
      examples: ['warn'],
    })
    .exactOptional(),
  notify_on: z
    .array(z.enum(['triggered', 'resolved']))
    .default(['triggered'])
    .meta({
      description:
        'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
      examples: [['triggered', 'resolved']],
    })
    .exactOptional(),
  recurring: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
      examples: [false],
    })
    .exactOptional(),
})

export type AlertThresholdBaseObject = z.infer<typeof AlertThresholdBaseObjectSchema>

export const AlertThresholdObjectSchema = z.intersection(
  AlertThresholdBaseObjectSchema,
  z
    .looseObject({
      value: z
        .string()
        .regex(/^-?[0-9]+(\.[0-9]+)?$/)
        .meta({
          description:
            'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
          examples: ['99.0'],
        }),
    })
    .refine((val) => ['code', 'recurring', 'notify_on'].every((key) => key in val)),
)

export type AlertThresholdObject = z.infer<typeof AlertThresholdObjectSchema>

export const WalletAlertObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .null()
    .meta({
      description:
        'Always null. An alert returned by the wallet endpoints is never attached to a subscription.',
    }),
  lago_wallet_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the wallet, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  wallet_code: z
    .string()
    .meta({
      description: 'The wallet external unique identifier (provided by your own application).',
      examples: ['wallet_code'],
    }),
  billable_metric: z
    .null()
    .meta({ description: 'Always null. A wallet alert is never based on a billable metric.' }),
  alert_type: z
    .enum([
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ])
    .meta({ description: 'The type of alert.', examples: ['wallet_balance_amount'] }),
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the alert.',
      examples: ['wallet_balance_alert'],
    }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] }),
  direction: z
    .enum(['increasing', 'decreasing'])
    .meta({
      description:
        'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
      examples: ['decreasing'],
    }),
  previous_value: z
    .string()
    .meta({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
      examples: ['1000.0'],
    }),
  last_processed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
      examples: ['2025-05-19T10:04:21Z'],
    }),
  thresholds: z
    .array(AlertThresholdObjectSchema)
    .meta({ description: 'Array of thresholds associated with the alert.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the alert was created.',
      examples: ['2025-03-20T10:00:00Z'],
    }),
})

export type WalletAlertObject = z.infer<typeof WalletAlertObjectSchema>

export const WalletAlertsSchema = z.object({
  alerts: z.array(WalletAlertObjectSchema),
  meta: PaginationMetaSchema.exactOptional(),
})

export type WalletAlerts = z.infer<typeof WalletAlertsSchema>

export const AlertThresholdInputSchema = z.intersection(
  AlertThresholdBaseObjectSchema,
  z.object({
    value: z
      .xor([z.number(), z.string()])
      .meta({
        description:
          'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        examples: [99],
      }),
  }),
)

export type AlertThresholdInput = z.infer<typeof AlertThresholdInputSchema>

export const AlertBaseInputSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the alert.',
      examples: ['storage_threshold_alert'],
    })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] })
    .exactOptional(),
  thresholds: z
    .array(AlertThresholdInputSchema)
    .max(20)
    .meta({
      description:
        'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
    })
    .exactOptional(),
})

export type AlertBaseInput = z.infer<typeof AlertBaseInputSchema>

export const WalletAlertCreateInputSchema = z.object({
  alert: z.intersection(
    AlertBaseInputSchema,
    z
      .looseObject({
        alert_type: z
          .enum([
            'wallet_balance_amount',
            'wallet_credits_balance',
            'wallet_ongoing_balance_amount',
            'wallet_credits_ongoing_balance',
          ])
          .meta({ description: 'The type of alert.', examples: ['wallet_balance_amount'] }),
        code: z
          .string()
          .meta({
            description: 'Unique code used to identify the alert.',
            examples: ['wallet_balance_alert'],
          }),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] })
          .exactOptional(),
      })
      .refine((val) => ['thresholds'].every((key) => key in val)),
  ),
})

export type WalletAlertCreateInput = z.infer<typeof WalletAlertCreateInputSchema>

export const WalletAlertBatchCreateInputSchema = z.object({
  alerts: z
    .array(
      z.intersection(
        AlertBaseInputSchema,
        z
          .looseObject({
            alert_type: z
              .enum([
                'wallet_balance_amount',
                'wallet_credits_balance',
                'wallet_ongoing_balance_amount',
                'wallet_credits_ongoing_balance',
              ])
              .meta({ description: 'The type of alert.', examples: ['wallet_balance_amount'] }),
            code: z
              .string()
              .meta({
                description: 'Unique code used to identify the alert.',
                examples: ['wallet_balance_alert'],
              }),
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] })
              .exactOptional(),
          })
          .refine((val) => ['thresholds'].every((key) => key in val)),
      ),
    )
    .meta({
      description:
        'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    }),
})

export type WalletAlertBatchCreateInput = z.infer<typeof WalletAlertBatchCreateInputSchema>

export const WalletAlertSchema = z.object({ alert: WalletAlertObjectSchema })

export type WalletAlert = z.infer<typeof WalletAlertSchema>

export const WalletAlertUpdateInputSchema = z.object({
  alert: z.intersection(
    AlertBaseInputSchema,
    z.object({
      code: z
        .string()
        .meta({
          description: 'Unique code used to identify the alert.',
          examples: ['wallet_balance_alert'],
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] })
        .exactOptional(),
    }),
  ),
})

export type WalletAlertUpdateInput = z.infer<typeof WalletAlertUpdateInputSchema>

export const UsagePricingUnitDetailsObjectSchema = z
  .object({
    amount_cents: z
      .int()
      .meta({ description: 'The amount in cents in the pricing unit.', examples: [200] }),
    short_name: z
      .string()
      .meta({ description: 'The short name of the pricing unit.', examples: ['CR'] }),
    conversion_rate: z
      .string()
      .meta({
        description: "The conversion rate from pricing units to the plan's currency.",
        examples: ['0.5'],
      }),
  })
  .nullable()
  .meta({ description: 'Details about the pricing unit used for charge usage.' })

export type UsagePricingUnitDetailsObject = z.infer<typeof UsagePricingUnitDetailsObjectSchema>

export const ChargeModelEnumSchema = z
  .enum([
    'dynamic',
    'graduated',
    'graduated_percentage',
    'package',
    'percentage',
    'standard',
    'volume',
  ])
  .meta({
    description:
      'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
  })

export type ChargeModelEnum = z.infer<typeof ChargeModelEnumSchema>

export const CustomerChargeFiltersUsageObjectSchema = z
  .array(
    z.object({
      units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The number of units consumed for a specific charge filter related to a charge item.',
          examples: ['0.9'],
        }),
      total_aggregated_units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
          examples: ['1.0'],
        }),
      amount_cents: z
        .int()
        .meta({
          description:
            'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
          examples: [1000],
        }),
      events_count: z
        .int()
        .meta({
          description:
            'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
          examples: [10],
        }),
      invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: ['AWS eu-east-1'],
        })
        .exactOptional(),
      pricing_unit_details: UsagePricingUnitDetailsObjectSchema.exactOptional(),
      values: z
        .record(z.string(), z.array(z.string()))
        .nullable()
        .meta({
          description:
            'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: [{ region: ['us-east-1'] }],
        }),
      presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
    }),
  )
  .meta({
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  })

export type CustomerChargeFiltersUsageObject = z.infer<
  typeof CustomerChargeFiltersUsageObjectSchema
>

export const CustomerChargeGroupedUsageObjectSchema = z
  .array(
    z.object({
      amount_cents: z
        .int()
        .meta({
          description:
            'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
          examples: [1000],
        }),
      events_count: z
        .int()
        .meta({
          description:
            'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
          examples: [10],
        }),
      units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The number of units consumed for a specific group related to a charge item.',
          examples: ['0.9'],
        }),
      total_aggregated_units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
          examples: ['1.0'],
        }),
      pricing_unit_details: UsagePricingUnitDetailsObjectSchema.exactOptional(),
      grouped_by: z
        .record(z.string(), z.string())
        .meta({ description: 'Key value list of event properties aggregated by the charge model' }),
      filters: CustomerChargeFiltersUsageObjectSchema.exactOptional(),
      presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  })

export type CustomerChargeGroupedUsageObject = z.infer<
  typeof CustomerChargeGroupedUsageObjectSchema
>

export const CustomerChargeUsageObjectSchema = z.object({
  units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The number of units consumed by the customer for a specific charge item.',
      examples: ['1.0'],
    }),
  total_aggregated_units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      examples: ['1.0'],
    }),
  events_count: z
    .int()
    .meta({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
      examples: [123],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of a usage item consumed by the customer.',
    examples: ['EUR'],
  }),
  pricing_unit_details: UsagePricingUnitDetailsObjectSchema.exactOptional(),
  charge: z
    .object({
      lago_id: z
        .uuid()
        .meta({
          description:
            "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      code: z
        .string()
        .meta({
          description: 'The code of the charge, unique within the plan.',
          examples: ['storage'],
        }),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          examples: ['Setup'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Object listing all the properties for a specific charge item.' }),
  billable_metric: z
    .object({
      lago_id: z
        .uuid()
        .meta({
          description:
            "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      name: z
        .string()
        .meta({
          description: 'The name of the billable metric used for this charge.',
          examples: ['Storage'],
        }),
      code: z
        .string()
        .meta({
          description: 'The code of the billable metric used for this charge.',
          examples: ['storage'],
        }),
      aggregation_type: z
        .enum([
          'count_agg',
          'sum_agg',
          'max_agg',
          'unique_count_agg',
          'weighted_sum_agg',
          'latest_agg',
        ])
        .meta({
          description: 'The aggregation type of the billable metric used for this charge.',
          examples: ['sum_agg'],
        }),
    })
    .meta({ description: 'The related billable metric object.' }),
  filters: CustomerChargeFiltersUsageObjectSchema.exactOptional(),
  grouped_usage: CustomerChargeGroupedUsageObjectSchema.exactOptional(),
  presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
})

export type CustomerChargeUsageObject = z.infer<typeof CustomerChargeUsageObjectSchema>

export const CustomerUsageObjectSchema = z.object({
  from_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-01T00:00:00Z'],
    }),
  to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-31T23:59:59Z'],
    }),
  issuing_date: z.iso
    .date()
    .meta({ description: 'The date of creation of the invoice.', examples: ['2022-08-01'] }),
  lago_invoice_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  currency: CurrencySchema.meta({
    description: "The currency of the customer's current usage.",
    examples: ['EUR'],
  }),
  amount_cents: z
    .int()
    .meta({ description: 'The amount in cents, tax excluded.', examples: [123] }),
  taxes_amount_cents: z.int().meta({ description: 'The tax amount in cents.', examples: [200] }),
  total_amount_cents: z
    .int()
    .meta({ description: 'The total amount in cents, tax included.', examples: [123] }),
  charges_usage: z
    .array(CustomerChargeUsageObjectSchema)
    .meta({
      description:
        'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    }),
})

export type CustomerUsageObject = z.infer<typeof CustomerUsageObjectSchema>

export const CustomerUsageSchema = z.object({ customer_usage: CustomerUsageObjectSchema })

export type CustomerUsage = z.infer<typeof CustomerUsageSchema>

export const ProjectedUsagePricingUnitDetailsObjectSchema = z
  .object({
    amount_cents: z
      .int()
      .meta({ description: 'The amount in cents in the pricing unit.', examples: [200] }),
    projected_amount_cents: z
      .int()
      .meta({ description: 'The projected amount in cents in the pricing unit.', examples: [400] }),
    short_name: z
      .string()
      .meta({ description: 'The short name of the pricing unit.', examples: ['CR'] }),
    conversion_rate: z
      .string()
      .meta({
        description: "The conversion rate from pricing units to the plan's currency.",
        examples: ['0.5'],
      }),
  })
  .nullable()
  .meta({ description: 'Details about the pricing unit used for charge usage.' })

export type ProjectedUsagePricingUnitDetailsObject = z.infer<
  typeof ProjectedUsagePricingUnitDetailsObjectSchema
>

export const CustomerProjectedChargeFiltersUsageObjectSchema = z
  .array(
    z.object({
      units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The number of units consumed for a specific charge filter related to a charge item.',
          examples: ['0.9'],
        }),
      projected_units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
          examples: ['1.8'],
        }),
      amount_cents: z
        .int()
        .meta({
          description:
            'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
          examples: [1000],
        }),
      projected_amount_cents: z
        .int()
        .meta({
          description:
            'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
          examples: [2000],
        }),
      events_count: z
        .int()
        .meta({
          description:
            'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
          examples: [10],
        }),
      invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: ['AWS eu-east-1'],
        })
        .exactOptional(),
      pricing_unit_details: ProjectedUsagePricingUnitDetailsObjectSchema.exactOptional(),
      values: z
        .record(z.string(), z.array(z.string()))
        .nullable()
        .meta({
          description:
            'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: [{ region: ['us-east-1'] }],
        }),
      presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
      projected_presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
    }),
  )
  .meta({
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  })

export type CustomerProjectedChargeFiltersUsageObject = z.infer<
  typeof CustomerProjectedChargeFiltersUsageObjectSchema
>

export const CustomerProjectedChargeGroupedUsageObjectSchema = z
  .array(
    z.object({
      amount_cents: z
        .int()
        .meta({
          description:
            'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
          examples: [1000],
        }),
      projected_amount_cents: z
        .int()
        .meta({
          description:
            'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
          examples: [2000],
        }),
      events_count: z
        .int()
        .meta({
          description:
            'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
          examples: [10],
        }),
      units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The number of units consumed for a specific group related to a charge item.',
          examples: ['0.9'],
        }),
      projected_units: z
        .string()
        .regex(/^[0-9]+.?[0-9]*$/)
        .meta({
          description:
            'The projected number of units that can be consumed for a specific group related to a charge item.',
          examples: ['1.8'],
        }),
      pricing_unit_details: ProjectedUsagePricingUnitDetailsObjectSchema.exactOptional(),
      grouped_by: z
        .record(z.string(), z.string())
        .meta({ description: 'Key value list of event properties aggregated by the charge model' }),
      filters: CustomerProjectedChargeFiltersUsageObjectSchema.exactOptional(),
      presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
      projected_presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
    }),
  )
  .meta({
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  })

export type CustomerProjectedChargeGroupedUsageObject = z.infer<
  typeof CustomerProjectedChargeGroupedUsageObjectSchema
>

export const CustomerProjectedChargeUsageObjectSchema = z.object({
  units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The number of units consumed by the customer for a specific charge item.',
      examples: ['1.0'],
    }),
  projected_units: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The projected number of units that can be consumed by the customer for a specific charge item.',
      examples: ['2.0'],
    }),
  events_count: z
    .int()
    .meta({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
  amount_cents: z
    .int()
    .meta({
      description:
        'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
      examples: [123],
    }),
  projected_amount_cents: z
    .int()
    .meta({
      description:
        'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
      examples: [256],
    }),
  amount_currency: CurrencySchema.meta({
    description: 'The currency of a usage item consumed by the customer.',
    examples: ['EUR'],
  }),
  pricing_unit_details: ProjectedUsagePricingUnitDetailsObjectSchema.exactOptional(),
  charge: z
    .object({
      lago_id: z
        .uuid()
        .meta({
          description:
            "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      charge_model: ChargeModelEnumSchema,
      invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          examples: ['Setup'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Object listing all the properties for a specific charge item.' }),
  billable_metric: z
    .object({
      lago_id: z
        .uuid()
        .meta({
          description:
            "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      name: z
        .string()
        .meta({
          description: 'The name of the billable metric used for this charge.',
          examples: ['Storage'],
        }),
      code: z
        .string()
        .meta({
          description: 'The code of the billable metric used for this charge.',
          examples: ['storage'],
        }),
      aggregation_type: z
        .enum([
          'count_agg',
          'sum_agg',
          'max_agg',
          'unique_count_agg',
          'weighted_sum_agg',
          'latest_agg',
        ])
        .meta({
          description: 'The aggregation type of the billable metric used for this charge.',
          examples: ['sum_agg'],
        }),
    })
    .meta({ description: 'The related billable metric object.' }),
  filters: CustomerProjectedChargeFiltersUsageObjectSchema.exactOptional(),
  grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
  presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
  projected_presentation_breakdowns: PresentationBreakdownsObjectSchema.exactOptional(),
})

export type CustomerProjectedChargeUsageObject = z.infer<
  typeof CustomerProjectedChargeUsageObjectSchema
>

export const CustomerProjectedUsageObjectSchema = z.object({
  from_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-01T00:00:00Z'],
    }),
  to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-31T23:59:59Z'],
    }),
  issuing_date: z.iso
    .date()
    .meta({ description: 'The date of creation of the invoice.', examples: ['2022-08-01'] }),
  lago_invoice_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  currency: CurrencySchema.meta({
    description: "The currency of the customer's current usage.",
    examples: ['EUR'],
  }),
  amount_cents: z
    .int()
    .meta({ description: 'The amount in cents, tax excluded.', examples: [123] }),
  projected_amount_cents: z
    .int()
    .meta({ description: 'The projected amount in cents, tax excluded.', examples: [256] }),
  taxes_amount_cents: z.int().meta({ description: 'The tax amount in cents.', examples: [200] }),
  total_amount_cents: z
    .int()
    .meta({ description: 'The total amount in cents, tax included.', examples: [123] }),
  charges_usage: z
    .array(CustomerProjectedChargeUsageObjectSchema)
    .meta({
      description:
        'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    }),
})

export type CustomerProjectedUsageObject = z.infer<typeof CustomerProjectedUsageObjectSchema>

export const CustomerProjectedUsageSchema = z.object({
  customer_projected_usage: CustomerProjectedUsageObjectSchema,
})

export type CustomerProjectedUsage = z.infer<typeof CustomerProjectedUsageSchema>

export const CustomerPastUsageSchema = z.object({
  usage_periods: z.array(CustomerUsageObjectSchema),
  meta: PaginationMetaSchema,
})

export type CustomerPastUsage = z.infer<typeof CustomerPastUsageSchema>

export const AttributedUsageChargeUsageObjectSchema = z.object({
  lago_charge_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  charge_code: z.string().meta({ description: 'Code of the charge.', examples: ['tokens'] }),
  billable_metric_code: z
    .string()
    .meta({ description: 'Code of the billable metric of the charge.', examples: ['tokens'] }),
  lago_charge_filter_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  charge_filter_values: z
    .record(z.string(), z.array(z.string()))
    .nullable()
    .meta({
      description:
        'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
      examples: [{ model: ['opus'] }],
    }),
  charge_filter_invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
      examples: ['Opus tokens'],
    }),
  units: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .meta({
      description: 'Number of units consumed, sent as a decimal string.',
      examples: ['1250.5'],
    }),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
      examples: [1200],
    }),
  precise_amount_cents: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
      examples: ['1200.4567'],
    }),
  events_count: z.int().meta({ description: 'Number of events.', examples: [42] }),
})

export type AttributedUsageChargeUsageObject = z.infer<
  typeof AttributedUsageChargeUsageObjectSchema
>

export const AttributedUsageRowObjectSchema = z.object({
  value: z
    .string()
    .meta({
      description:
        'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
      examples: ['engineering'],
    }),
  rank: z
    .int()
    .meta({
      description:
        'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
      examples: [1],
    }),
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
      examples: [1200],
    }),
  precise_amount_cents: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
      examples: ['1200.4567'],
    }),
  events_count: z.int().meta({ description: 'Number of events.', examples: [42] }),
  split_charge_units: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .nullable()
    .meta({
      description:
        'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
      examples: ['15000.5'],
    }),
  charges_usage: z
    .array(AttributedUsageChargeUsageObjectSchema)
    .meta({
      description:
        'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    }),
})

export type AttributedUsageRowObject = z.infer<typeof AttributedUsageRowObjectSchema>

export const AttributedUsageTotalsObjectSchema = z.object({
  amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
      examples: [1200],
    }),
  precise_amount_cents: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .nullable()
    .meta({
      description:
        'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
      examples: ['1200.4567'],
    }),
  events_count: z.int().meta({ description: 'Number of events.', examples: [42] }),
  split_charge_units: z
    .string()
    .regex(/^-?[0-9]+(\.[0-9]+)?$/)
    .nullable()
    .meta({
      description:
        'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
      examples: ['15000.5'],
    }),
  charges_usage: z
    .array(AttributedUsageChargeUsageObjectSchema)
    .meta({
      description:
        'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    }),
})

export type AttributedUsageTotalsObject = z.infer<typeof AttributedUsageTotalsObjectSchema>

export const AttributedUsageObjectSchema = z.object({
  lago_subscription_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the subscription, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description: 'Unique identifier of the subscription in your application.',
      examples: ['sub_1234567890'],
    }),
  group_by: z
    .string()
    .meta({
      description: 'Code of the usage attribution type the usage is grouped by.',
      examples: ['team'],
    }),
  basis: z
    .enum(['units', 'amount'])
    .meta({
      description:
        'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
      examples: ['amount'],
    }),
  from_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Start of the period of the usage, in UTC.',
      examples: ['2022-04-01T00:00:00Z'],
    }),
  to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'End of the period of the usage, in UTC.',
      examples: ['2022-04-30T23:59:59Z'],
    }),
  currency: CurrencySchema,
  split_filters_count: z
    .int()
    .nullable()
    .meta({
      description:
        'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
      examples: [42],
    }),
  rows: z
    .array(AttributedUsageRowObjectSchema)
    .meta({ description: 'Usage of each attribution value of the page, ordered by rank.' }),
  unattributed: AttributedUsageTotalsObjectSchema.meta({
    description:
      'Usage of the events that carry no value for the `group_by` usage attribution type.',
  }),
  totals: AttributedUsageTotalsObjectSchema.meta({
    description:
      'Usage of the whole level, attributed and unattributed, for all pages. A `search_term` does not narrow the totals.',
  }),
})

export type AttributedUsageObject = z.infer<typeof AttributedUsageObjectSchema>

export const AttributedUsageSchema = z.object({
  attributed_usage: AttributedUsageObjectSchema,
  meta: PaginationMetaSchema,
})

export type AttributedUsage = z.infer<typeof AttributedUsageSchema>

export const ApiErrorAttributedUsageQueryLimitSchema = z.object({
  status: z.int32().meta({ examples: [422] }),
  error: z.string().meta({ examples: ['Unprocessable Entity'] }),
  code: z
    .enum(['too_many_groups', 'query_timeout', 'memory_limit_exceeded'])
    .meta({
      description:
        'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
      examples: ['too_many_groups'],
    }),
})

export type ApiErrorAttributedUsageQueryLimit = z.infer<
  typeof ApiErrorAttributedUsageQueryLimitSchema
>

export const CustomerCheckoutUrlSchema = z.object({
  lago_customer_id: z
    .string()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  payment_provider: z
    .string()
    .meta({
      description: 'The Payment Provider name linked to the Customer.',
      examples: ['stripe'],
    }),
  payment_provider_code: z
    .string()
    .meta({ description: 'Code of the payment provider', examples: ['Stripe Prod'] })
    .exactOptional(),
  checkout_url: z
    .string()
    .meta({
      description: 'The new generated Payment Provider Checkout URL for the Customer.',
      examples: ['https://foo.bar'],
    })
    .exactOptional(),
})

export type CustomerCheckoutUrl = z.infer<typeof CustomerCheckoutUrlSchema>

export const PaymentMethodsPaginatedSchema = z.object({
  payment_methods: z.array(PaymentMethodObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentMethodsPaginated = z.infer<typeof PaymentMethodsPaginatedSchema>

export const PaymentMethodSchema = z.object({ payment_method: PaymentMethodObjectSchema })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const EventObjectSchema = z.object({
  lago_id: z
    .string()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  transaction_id: z
    .string()
    .meta({
      description:
        'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
      examples: ['transaction_1234567890'],
    }),
  lago_customer_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  code: z
    .string()
    .meta({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
  timestamp: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
      examples: ['2022-04-29T08:59:51.123Z'],
    }),
  precise_total_amount_cents: z
    .string()
    .nullable()
    .meta({
      description:
        'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
      examples: ['1234.56'],
    }),
  properties: z
    .looseObject({
      operation_type: z
        .enum(['add', 'remove'])
        .nullable()
        .meta({
          description:
            'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
        })
        .exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['operation_type'].includes(key) ||
          z.xor([z.string(), z.int(), z.number()]).safeParse(value).success,
      ),
    )
    .meta({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      examples: [{ gb: 10 }],
    }),
  lago_subscription_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description:
        'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
      examples: ['sub_1234567890'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
      examples: ['2022-04-29T08:59:51Z'],
    }),
})

export type EventObject = z.infer<typeof EventObjectSchema>

export const EventsPaginatedSchema = z.object({
  events: z.array(EventObjectSchema),
  meta: PaginationMetaSchema,
})

export type EventsPaginated = z.infer<typeof EventsPaginatedSchema>

export const EventInputObjectSchema = z.object({
  transaction_id: z
    .string()
    .meta({
      description:
        'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
      examples: ['transaction_1234567890'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description:
        'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
      examples: ['sub_1234567890'],
    }),
  code: z
    .string()
    .meta({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
  timestamp: z
    .xor([z.int(), z.string()])
    .meta({
      description:
        'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
      examples: ['1651240791.123'],
    })
    .exactOptional(),
  precise_total_amount_cents: z
    .string()
    .nullable()
    .meta({
      description:
        'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
      examples: ['1234.56'],
    })
    .exactOptional(),
  properties: z
    .looseObject({
      operation_type: z
        .enum(['add', 'remove'])
        .nullable()
        .meta({
          description:
            'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
        })
        .exactOptional(),
      target_wallet_code: z
        .string()
        .nullable()
        .meta({
          description:
            'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
          examples: ['main_wallet'],
        })
        .exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['operation_type', 'target_wallet_code'].includes(key) ||
          z.xor([z.string(), z.int(), z.number()]).safeParse(value).success,
      ),
    )
    .nullable()
    .meta({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
      examples: [{ gb: 10 }],
    })
    .exactOptional(),
})

export type EventInputObject = z.infer<typeof EventInputObjectSchema>

export const EventInputSchema = z.object({ event: EventInputObjectSchema })

export type EventInput = z.infer<typeof EventInputSchema>

export const EventCreatedSchema = z.object({
  event: z.intersection(
    EventObjectSchema,
    z.object({
      lago_customer_id: z
        .null()
        .meta({
          description:
            'The value will always be null in this response as the event processing is done asynchronously',
          examples: [null],
        })
        .exactOptional(),
      lago_subscription_id: z
        .null()
        .meta({
          description:
            'The value will always be null in this response as the event processing is done asynchronously',
          examples: [null],
        })
        .exactOptional(),
    }),
  ),
})

export type EventCreated = z.infer<typeof EventCreatedSchema>

export const EventBatchInputSchema = z.object({
  events: z
    .array(EventInputObjectSchema)
    .min(1)
    .max(100)
    .meta({
      description:
        'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
    }),
})

export type EventBatchInput = z.infer<typeof EventBatchInputSchema>

export const EventsCreatedSchema = z.object({
  events: z.array(
    z.intersection(
      EventObjectSchema,
      z.object({
        lago_customer_id: z
          .null()
          .meta({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            examples: [null],
          })
          .exactOptional(),
        lago_subscription_id: z
          .null()
          .meta({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            examples: [null],
          })
          .exactOptional(),
      }),
    ),
  ),
})

export type EventsCreated = z.infer<typeof EventsCreatedSchema>

export const EventEstimateFeesInputSchema = z.object({
  event: z.object({
    code: z
      .string()
      .meta({
        description:
          'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
        examples: ['storage'],
      }),
    external_subscription_id: z
      .string()
      .meta({
        description: 'The unique identifier of the subscription within your application.',
        examples: ['sub_1234567890'],
      }),
    precise_total_amount_cents: z
      .string()
      .nullable()
      .meta({
        description:
          'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
        examples: ['1234.56'],
      })
      .exactOptional(),
    properties: z
      .looseObject({
        target_wallet_code: z
          .string()
          .nullable()
          .meta({
            description:
              'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
            examples: ['main_wallet'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required. Any property of the targeted billable metric can be sent here, in addition to the documented fields below.',
      })
      .exactOptional(),
  }),
})

export type EventEstimateFeesInput = z.infer<typeof EventEstimateFeesInputSchema>

export const FeesSchema = z.object({ fees: z.array(FeeObjectSchema) })

export type Fees = z.infer<typeof FeesSchema>

export const EventEstimateInstantFeesInputObjectSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description: 'The unique identifier of the subscription within your application.',
      examples: ['sub_1234567890'],
    }),
  properties: z
    .object({})
    .meta({
      description:
        'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
    })
    .exactOptional(),
  transaction_id: z
    .string()
    .nullable()
    .meta({
      description: 'This field represents a unique identifier for the event.',
      examples: ['transaction_1234567890'],
    })
    .exactOptional(),
})

export type EventEstimateInstantFeesInputObject = z.infer<
  typeof EventEstimateInstantFeesInputObjectSchema
>

export const EventEstimateInstantFeesInputSchema = z.object({
  event: EventEstimateInstantFeesInputObjectSchema,
})

export type EventEstimateInstantFeesInput = z.infer<typeof EventEstimateInstantFeesInputSchema>

export const FeeEstimateObjectSchema = z.object({
  lago_id: z.null().exactOptional(),
  lago_charge_id: z
    .uuid()
    .meta({
      description: 'Unique identifier assigned to the charge that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_charge_filter_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the charge filter that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_invoice_id: z.null().exactOptional(),
  lago_true_up_fee_id: z.null().exactOptional(),
  lago_true_up_parent_fee_id: z.null().exactOptional(),
  lago_subscription_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  external_customer_id: z
    .string()
    .meta({
      description:
        'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['external_id'],
    })
    .exactOptional(),
  external_subscription_id: z
    .string()
    .meta({
      description:
        'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
      examples: ['external_id'],
    })
    .exactOptional(),
  amount_cents: z
    .string()
    .meta({
      description:
        'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
      examples: ['40.0'],
    }),
  precise_amount: z
    .string()
    .meta({
      description:
        'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
      examples: ['0.4'],
    })
    .exactOptional(),
  precise_total_amount: z
    .string()
    .meta({
      description:
        'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
      examples: ['0.4'],
    })
    .exactOptional(),
  amount_currency: CurrencySchema.meta({
    description:
      "The currency of this specific fee. It indicates the monetary unit in which the fee's cost is expressed.",
    examples: ['EUR'],
  }),
  taxes_amount_cents: z
    .int()
    .meta({
      description:
        'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
      examples: [0],
    }),
  taxes_precise_amount: z
    .number()
    .meta({
      description:
        'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
      examples: [0],
    })
    .exactOptional(),
  taxes_rate: z
    .number()
    .meta({
      description:
        'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
      examples: [0],
    }),
  units: z
    .string()
    .meta({
      description:
        'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
      examples: ['0.32'],
    }),
  description: z.null().exactOptional(),
  precise_unit_amount: z
    .string()
    .meta({
      description: 'The cost of one unit of this specific fee, in cents and with precision.',
      examples: ['0.1'],
    }),
  precise_coupons_amount_cents: z
    .string()
    .meta({
      description: 'The coupon amount applied to the estimated instant fee. It is always `0.0`.',
      examples: ['0.0'],
    })
    .exactOptional(),
  total_amount_cents: z
    .string()
    .meta({
      description:
        'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
      examples: ['40.0'],
    }),
  total_amount_currency: CurrencySchema.meta({
    description: 'The currency of this specific fee, including any applicable taxes.',
    examples: ['EUR'],
  }),
  events_count: z
    .int()
    .meta({
      description:
        'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
      examples: [1],
    })
    .exactOptional(),
  pay_in_advance: z
    .boolean()
    .meta({
      description:
        'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
      examples: [true],
    }),
  invoiceable: z
    .boolean()
    .meta({
      description:
        'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
      examples: [true],
    }),
  payment_status: z
    .literal('pending')
    .meta({
      description:
        'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
      examples: ['pending'],
    }),
  created_at: z.null().exactOptional(),
  succeeded_at: z.null().exactOptional(),
  failed_at: z.null().exactOptional(),
  refunded_at: z.null().exactOptional(),
  event_transaction_id: z
    .string()
    .meta({
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
      examples: ['transaction_1234567890'],
    })
    .exactOptional(),
  amount_details: z.null().exactOptional(),
  item: z
    .object({
      type: z
        .literal('charge')
        .meta({ description: 'The fee type. The value will be `charge`.', examples: ['charge'] }),
      code: z
        .string()
        .meta({
          description: 'The code of the fee item. It will be the code of the `billable_metric`.',
          examples: ['startup'],
        }),
      name: z
        .string()
        .meta({
          description: 'The name of the fee item. It will be the name of the `billable_metric`.',
          examples: ['Startup'],
        }),
      description: z
        .string()
        .nullable()
        .meta({
          description:
            'The description of the fee item. It will be the description of the `billable_metric`.',
          examples: ['Startup description'],
        })
        .exactOptional(),
      invoice_display_name: z
        .string()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          examples: ['Setup Fee (SF1)'],
        })
        .exactOptional(),
      filter_invoice_display_name: z
        .string()
        .nullable()
        .meta({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
          examples: ['AWS eu-east-1'],
        })
        .exactOptional(),
      filters: z
        .record(z.string(), z.array(z.string()))
        .nullable()
        .meta({ description: 'Key value list of event properties' })
        .exactOptional(),
      lago_item_id: z
        .uuid()
        .meta({
          description:
            'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      item_type: z
        .literal('BillableMetric')
        .meta({
          description: 'The type of the fee item. The value is `BillableMetric`.',
          examples: ['BillableMetric'],
        }),
      grouped_by: z
        .record(z.string(), z.string())
        .meta({ description: 'Key value list of event properties aggregated by the charge model' })
        .exactOptional(),
    })
    .meta({ description: 'Item attached to the fee' }),
})

export type FeeEstimateObject = z.infer<typeof FeeEstimateObjectSchema>

export const FeesEstimateSchema = z.object({ fees: z.array(FeeEstimateObjectSchema) })

export type FeesEstimate = z.infer<typeof FeesEstimateSchema>

export const EventBatchEstimateInstantFeesInputSchema = z.object({
  events: z.array(EventEstimateInstantFeesInputObjectSchema),
})

export type EventBatchEstimateInstantFeesInput = z.infer<
  typeof EventBatchEstimateInstantFeesInputSchema
>

export const EventSchema = z.object({ event: EventObjectSchema })

export type Event = z.infer<typeof EventSchema>

export const FeesPaginatedSchema = z.object({
  fees: z.array(FeeObjectSchema),
  meta: PaginationMetaSchema,
})

export type FeesPaginated = z.infer<typeof FeesPaginatedSchema>

export const FeeSchema = z.object({ fee: FeeObjectSchema })

export type Fee = z.infer<typeof FeeSchema>

export const FeeUpdateInputSchema = z.object({
  fee: z.object({
    payment_status: z
      .enum(['pending', 'succeeded', 'failed', 'refunded'])
      .meta({
        description:
          'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
        examples: ['succeeded'],
      }),
  }),
})

export type FeeUpdateInput = z.infer<typeof FeeUpdateInputSchema>

export const InvoiceOneOffCreateInputSchema = z.object({
  invoice: z.object({
    external_customer_id: z
      .string()
      .meta({
        description: 'Unique identifier assigned to the customer in your application.',
        examples: ['hooli_1234'],
      }),
    billing_entity_code: z
      .string()
      .meta({
        description:
          "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
        examples: ['default'],
      })
      .exactOptional(),
    currency: CurrencySchema.meta({
      description: 'The currency of the invoice.',
      examples: ['EUR'],
    }).exactOptional(),
    skip_psp: z
      .boolean()
      .nullable()
      .default(false)
      .meta({
        description: 'If true, the invoice will be created but not sent to the payment provider.',
        examples: [true],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description: 'The purchase order number to associate with the invoice.',
        examples: ['PO-123'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
      })
      .exactOptional(),
    fees: z.array(
      z.object({
        add_on_code: z
          .string()
          .meta({
            description: 'The code of the add-on used as invoice item.',
            examples: ['setup_fee'],
          }),
        invoice_display_name: z
          .string()
          .meta({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            examples: ['Setup Fee (SF1)'],
          })
          .exactOptional(),
        unit_amount_cents: z
          .int()
          .nullable()
          .meta({
            description:
              'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
            examples: [12000],
          })
          .exactOptional(),
        units: z
          .union([z.string().regex(/^[0-9]+.?[0-9]*$/), z.number()])
          .nullable()
          .meta({
            description:
              'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
            examples: ['2.5'],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
            examples: ['Onboarding session, June 2024'],
          })
          .exactOptional(),
        from_datetime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            examples: ['2022-08-08T00:00:00Z'],
          })
          .exactOptional(),
        to_datetime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
            examples: ['2022-08-08T00:00:00Z'],
          })
          .exactOptional(),
        tax_codes: TaxCodesSchema.exactOptional(),
      }),
    ),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing the invoice payment.',
    }).exactOptional(),
  }),
})

export type InvoiceOneOffCreateInput = z.infer<typeof InvoiceOneOffCreateInputSchema>

export const BillingPeriodObjectSchema = z.object({
  lago_subscription_id: z
    .uuid()
    .meta({
      description: 'Unique identifier assigned to the subscription, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description: 'Unique identifier assigned to the subscription in your application.',
      examples: ['external_id'],
    }),
  lago_plan_id: z
    .uuid()
    .meta({
      description: 'Unique identifier assigned to the plan, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  subscription_from_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  subscription_to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
      examples: ['2022-05-29T08:59:51Z'],
    }),
  charges_from_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  charges_to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
      examples: ['2022-05-29T08:59:51Z'],
    }),
  fixed_charges_from_datetime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      examples: ['2022-04-29T08:59:51Z'],
    })
    .exactOptional(),
  fixed_charges_to_datetime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
      examples: ['2022-05-29T08:59:51Z'],
    })
    .exactOptional(),
  invoicing_reason: z
    .enum([
      'subscription_starting',
      'subscription_periodic',
      'subscription_terminating',
      'in_advance_charge',
      'in_advance_charge_periodic',
      'progressive_billing',
    ])
    .meta({
      description: 'The reason explaining why this subscription appears on the invoice.',
      examples: ['subscription_starting'],
    }),
})

export type BillingPeriodObject = z.infer<typeof BillingPeriodObjectSchema>

export const InvoiceObjectExtendedSchema = z.intersection(
  InvoiceObjectSchema,
  z.object({
    billing_periods: z.array(BillingPeriodObjectSchema).exactOptional(),
    credits: z.array(CreditObjectSchema).exactOptional(),
    fees: z.array(FeeObjectSchema).exactOptional(),
    subscriptions: z.array(SubscriptionObjectSchema).exactOptional(),
    error_details: z.array(ErrorDetailObjectSchema).exactOptional(),
  }),
)

export type InvoiceObjectExtended = z.infer<typeof InvoiceObjectExtendedSchema>

export const InvoiceSchema = z.object({ invoice: InvoiceObjectExtendedSchema })

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceUpdateInputSchema = z.object({
  invoice: z.object({
    payment_status: z
      .enum(['pending', 'succeeded', 'failed'])
      .meta({
        description:
          'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
        examples: ['succeeded'],
      })
      .exactOptional(),
    metadata: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description:
                'The metadata object identifier. Only required when updating existing metadata.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          key: z
            .string()
            .meta({
              description: 'The key in the key-value pair of the metadata.',
              examples: ['digital_ref_id'],
            })
            .exactOptional(),
          value: z
            .string()
            .max(140)
            .meta({
              description: 'The value in the key-value pair of the metadata (140 characters max).',
              examples: ['INV-0123456-98765'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export type InvoiceUpdateInput = z.infer<typeof InvoiceUpdateInputSchema>

export const InvoicePaymentUrlSchema = z
  .object({
    invoice_payment_details: z
      .object({
        lago_customer_id: z
          .string()
          .meta({
            description:
              "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          })
          .exactOptional(),
        lago_invoice_id: z
          .string()
          .meta({
            description:
              "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
            examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
          })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({
            description:
              'The customer external unique identifier (provided by your own application)',
            examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          })
          .exactOptional(),
        payment_provider: z
          .string()
          .meta({
            description: 'The Payment Provider name linked to the Customer.',
            examples: ['stripe'],
          })
          .exactOptional(),
        payment_url: z
          .string()
          .meta({
            description: 'The generated Payment URL for the Invoice.',
            examples: ['https://foo.bar'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
  })

export type InvoicePaymentUrl = z.infer<typeof InvoicePaymentUrlSchema>

export const InvoicePreviewInputSchema = z.object({
  customer: z.object({
    address_line1: z
      .string()
      .meta({
        description: 'The first line of the billing address',
        examples: ['5230 Penfield Ave'],
      })
      .exactOptional(),
    address_line2: z
      .string()
      .nullable()
      .meta({ description: 'The second line of the billing address', examples: [null] })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description: "The city of the customer's billing address",
        examples: ['Woodland Hills'],
      })
      .exactOptional(),
    country: CountrySchema.meta({
      description:
        "Country code of the customer's billing address. Format must be ISO 3166 (alpha-2)",
      examples: ['US'],
    }).exactOptional(),
    external_id: z
      .string()
      .meta({
        description: 'Unique identifier assigned to the customer in your application.',
        examples: ['hooli_1234'],
      })
      .exactOptional(),
    integration_customers: z
      .array(
        z.object({
          integration_type: z
            .enum(['anrok', 'avalara', 'xero', 'hubspot', 'salesforce'])
            .meta({
              description:
                'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
              examples: ['anrok'],
            }),
          integration_code: z
            .string()
            .meta({
              description: 'Unique code used to identify an integration connection.',
              examples: ['anrok1'],
            }),
        }),
      )
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The full name of the customer', examples: ['Gavin Belson'] })
      .exactOptional(),
    currency: CurrencySchema.meta({
      description: 'The currency of the invoice.',
      examples: ['EUR'],
    }).exactOptional(),
    shipping_address: AddressSchema.exactOptional(),
    state: z
      .string()
      .meta({ description: "The state of the customer's billing address", examples: ['CA'] })
      .exactOptional(),
    zipcode: z
      .string()
      .meta({ description: "The zipcode of the customer's billing address.", examples: ['91364'] })
      .exactOptional(),
    tax_identification_number: z
      .string()
      .meta({
        description: 'The tax identification number of the customer',
        examples: ['EU123456789'],
      })
      .exactOptional(),
    timezone: TimezoneSchema.meta({
      description:
        "The customer's timezone, used for billing purposes in their local time. Overrides the organization's timezone",
    }).exactOptional(),
  }),
  plan_code: z
    .string()
    .meta({
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      examples: ['startup'],
    })
    .exactOptional(),
  subscription_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    })
    .exactOptional(),
  billing_time: z
    .enum(['calendar', 'anniversary'])
    .meta({
      description:
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      examples: ['anniversary'],
    })
    .exactOptional(),
  coupons: z
    .array(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the coupon.', examples: ['Startup Deal'] })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description: 'Unique code used to identify the coupon.',
            examples: ['startup_deal'],
          }),
        coupon_type: z
          .enum(['fixed_amount', 'percentage'])
          .meta({
            description:
              'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
            examples: ['fixed_amount'],
          })
          .exactOptional(),
        amount_cents: z
          .int()
          .nullable()
          .meta({
            description:
              'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
            examples: [5000],
          })
          .exactOptional(),
        amount_currency: CurrencyOrNullSchema.meta({
          description:
            'The currency of the coupon. This field is required only for coupon with `fixed_amount` type.',
          examples: ['USD'],
        }).exactOptional(),
        percentage_rate: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .nullable()
          .meta({
            description:
              'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
          })
          .exactOptional(),
        frequency: z
          .enum(['once', 'recurring', 'forever'])
          .meta({
            description:
              'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
            examples: ['once'],
          })
          .exactOptional(),
        frequency_duration: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
            examples: [6],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  subscriptions: z
    .object({
      external_ids: z.array(
        z
          .string()
          .meta({
            description: "External identifiers of the customer's subscription.",
            examples: ['441edbe3-9136-4688-a763-e57b6f1dca82'],
          }),
      ),
      plan_code: z
        .string()
        .meta({
          description:
            'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
          examples: ['new_code'],
        })
        .exactOptional(),
      terminated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when the subscription is terminated. It should defined in the future.',
          examples: ['2022-08-08T00:00:00Z'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  billing_entity_code: z
    .string()
    .meta({
      description:
        'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
      examples: ['acme_corp'],
    })
    .exactOptional(),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
    })
    .exactOptional(),
})

export type InvoicePreviewInput = z.infer<typeof InvoicePreviewInputSchema>

export const InvoiceVoidInputSchema = z
  .object({
    generate_credit_note: z
      .boolean()
      .meta({
        description: 'Set to `true` to force voiding the invoice and generate a credit note.',
        examples: [true],
      })
      .exactOptional(),
    refund_amount: z
      .int()
      .min(0)
      .meta({
        description:
          'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
        examples: [2000],
      })
      .exactOptional(),
    credit_amount: z
      .int()
      .min(0)
      .meta({
        description:
          "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
        examples: [1150],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters available when voiding an invoice that optionally generate credit notes.',
  })

export type InvoiceVoidInput = z.infer<typeof InvoiceVoidInputSchema>

export const OrderFormStatusEnumSchema = z
  .enum(['generated', 'signed', 'expired', 'voided'])
  .meta({
    description:
      "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
    examples: ['generated'],
  })

export type OrderFormStatusEnum = z.infer<typeof OrderFormStatusEnumSchema>

export const OrderFormVoidReasonEnumSchema = z
  .enum(['manual', 'expired', 'invalid'])
  .nullable()
  .meta({
    description:
      'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
    examples: ['manual'],
  })

export type OrderFormVoidReasonEnum = z.infer<typeof OrderFormVoidReasonEnumSchema>

export const OrderFormObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the order form, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  number: z
    .string()
    .meta({
      description: 'The unique number assigned to the order form by Lago.',
      examples: ['OF-2026-0001'],
    }),
  status: OrderFormStatusEnumSchema,
  void_reason: OrderFormVoidReasonEnumSchema,
  expires_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
      examples: ['2026-06-30T23:59:59Z'],
    }),
  signed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  voided_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  signed_document_url: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
      examples: [
        'https://api.getlago.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMi/OF-2026-0001',
      ],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the customer the order form is addressed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_quote_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the quote the order form comes from, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_quote_version_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the order form was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the order form was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
})

export type OrderFormObject = z.infer<typeof OrderFormObjectSchema>

export const OrderFormsPaginatedSchema = z.object({
  order_forms: z.array(OrderFormObjectSchema),
  meta: PaginationMetaSchema,
})

export type OrderFormsPaginated = z.infer<typeof OrderFormsPaginatedSchema>

export const OrderFormSchema = z.object({ order_form: OrderFormObjectSchema })

export type OrderForm = z.infer<typeof OrderFormSchema>

export const OrderExecutionModeEnumSchema = z
  .enum(['execute_in_lago', 'order_only'])
  .meta({
    description:
      'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    examples: ['execute_in_lago'],
  })

export type OrderExecutionModeEnum = z.infer<typeof OrderExecutionModeEnumSchema>

export const OrderFormMarkAsSignedInputSchema = z
  .object({
    order_form: z
      .object({
        signed_document: z
          .string()
          .meta({
            description:
              'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
            examples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
          })
          .exactOptional(),
        execution_mode: OrderExecutionModeEnumSchema.meta({
          description:
            'How the order created from the order form is carried out. It becomes mandatory as soon as `execute_at` is provided.',
        }).exactOptional(),
        execute_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
            examples: ['2026-07-01T00:00:00Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
  })

export type OrderFormMarkAsSignedInput = z.infer<typeof OrderFormMarkAsSignedInputSchema>

export const OrderStatusEnumSchema = z
  .enum(['created', 'executed', 'failed'])
  .meta({
    description:
      'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
    examples: ['created'],
  })

export type OrderStatusEnum = z.infer<typeof OrderStatusEnumSchema>

export const QuoteOrderTypeEnumSchema = z
  .enum(['subscription_creation', 'subscription_amendment', 'one_off'])
  .meta({
    description:
      "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
    examples: ['subscription_creation'],
  })

export type QuoteOrderTypeEnum = z.infer<typeof QuoteOrderTypeEnumSchema>

export const OrderExecutionModeEnumOrNullSchema = z
  .enum(['execute_in_lago', 'order_only'])
  .nullable()
  .meta({
    description:
      'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    examples: ['execute_in_lago'],
  })

export type OrderExecutionModeEnumOrNull = z.infer<typeof OrderExecutionModeEnumOrNullSchema>

export const OrderExecutionRecordObjectSchema = z
  .object({
    executed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
        examples: ['2026-07-01T00:00:00Z'],
      }),
    execution_mode: OrderExecutionModeEnumOrNullSchema.meta({
      description: 'The mode the execution ran in.',
    }),
    invoice_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    subscription_ids: z
      .array(z.uuid())
      .meta({
        description:
          'Unique identifiers of the subscriptions created by the execution, created by Lago.',
        examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
      }),
    terminated_subscription_ids: z
      .array(z.uuid())
      .meta({
        description:
          'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
        examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
      }),
    applied_coupon_ids: z
      .array(z.uuid())
      .meta({
        description:
          'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
        examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
      }),
    wallet_ids: z
      .array(z.uuid())
      .meta({
        description:
          'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
        examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
      }),
    errors: z
      .array(z.string())
      .meta({
        description:
          'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
        examples: [['plan_not_found']],
      }),
  })
  .meta({
    description:
      'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
  })

export type OrderExecutionRecordObject = z.infer<typeof OrderExecutionRecordObjectSchema>

export const OrderObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the order, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  number: z
    .string()
    .meta({
      description: 'The unique number assigned to the order by Lago.',
      examples: ['OR-2026-0001'],
    }),
  status: OrderStatusEnumSchema,
  order_type: QuoteOrderTypeEnumSchema,
  execution_mode: OrderExecutionModeEnumOrNullSchema,
  currency: CurrencyOrNullSchema.meta({
    description:
      'The currency the order is denominated in, inherited from the quote version it comes from.',
  }),
  executed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
      examples: ['2026-07-01T00:00:00Z'],
    }),
  execution_record: OrderExecutionRecordObjectSchema,
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the customer the order was placed for, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_order_form_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the order was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the order was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
})

export type OrderObject = z.infer<typeof OrderObjectSchema>

export const QuoteBillingItemAddOnObjectSchema = z.object({
  id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  localId: z
    .string()
    .meta({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
  type: z
    .literal('add_on')
    .meta({ description: 'The kind of billing item.', examples: ['add_on'] }),
  payload: z
    .object({
      code: z
        .string()
        .meta({ description: 'Unique code identifying the add-on.', examples: ['setup_fee'] })
        .exactOptional(),
      units: z
        .number()
        .meta({
          description: 'The number of units billed. It must be greater than 0.',
          examples: [1],
        })
        .exactOptional(),
      unitAmountCents: z
        .int()
        .meta({
          description: 'The amount of one unit, in cents, in the currency of the quote version.',
          examples: [10000],
        })
        .exactOptional(),
      totalAmountCents: z
        .int()
        .meta({
          description:
            'The total amount billed for the entry, in cents, in the currency of the quote version.',
          examples: [10000],
        })
        .exactOptional(),
      fromDatetime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The beginning of the period covered by the entry, in UTC (ISO 8601).',
          examples: ['2026-01-01T00:00:00Z'],
        })
        .exactOptional(),
      toDatetime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The end of the period covered by the entry, in UTC (ISO 8601).',
          examples: ['2026-12-31T23:59:59Z'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
    }),
  overrides: z
    .object({
      description: z
        .string()
        .meta({
          description: 'Overrides the description of the add-on.',
          examples: ['Onboarding package, discounted for the first year'],
        })
        .exactOptional(),
      units: z
        .number()
        .meta({
          description: 'Overrides the number of units billed. It must be greater than 0.',
          examples: [2],
        })
        .exactOptional(),
      unitAmountCents: z
        .int()
        .meta({ description: 'Overrides the amount of one unit, in cents.', examples: [8000] })
        .exactOptional(),
      totalAmountCents: z
        .int()
        .meta({
          description: 'Overrides the total amount billed for the entry, in cents.',
          examples: [16000],
        })
        .exactOptional(),
      invoiceDisplayName: z
        .string()
        .meta({
          description: 'Overrides the name of the add-on as it appears on the invoice.',
          examples: ['Onboarding'],
        })
        .exactOptional(),
      fromDatetime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).',
          examples: ['2026-01-01T00:00:00Z'],
        })
        .exactOptional(),
      toDatetime: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'Overrides the end of the period covered by the entry, in UTC (ISO 8601).',
          examples: ['2026-12-31T23:59:59Z'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
    })
    .exactOptional(),
})

export type QuoteBillingItemAddOnObject = z.infer<typeof QuoteBillingItemAddOnObjectSchema>

export const QuoteBillingItemPlanObjectSchema = z.object({
  id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  localId: z
    .string()
    .nullable()
    .meta({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    })
    .exactOptional(),
  type: z.literal('plan').meta({ description: 'The kind of billing item.', examples: ['plan'] }),
  payload: z
    .object({
      code: z
        .string()
        .meta({ description: 'Unique code identifying the plan.', examples: ['premium_plan'] })
        .exactOptional(),
      subscriptionExternalId: z
        .string()
        .nullable()
        .meta({
          description:
            'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
          examples: ['sub_1234567890'],
        })
        .exactOptional(),
      subscriptionName: z
        .string()
        .nullable()
        .meta({
          description: 'The name to assign to the subscription created from the entry.',
          examples: ['Premium plan - Acme Corp'],
        })
        .exactOptional(),
      billingTime: z
        .enum(['calendar', 'anniversary'])
        .nullable()
        .meta({
          description: 'The billing time of the subscription created from the entry.',
          examples: ['calendar'],
        })
        .exactOptional(),
      startDate: z
        .string()
        .nullable()
        .meta({
          description:
            'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
          examples: ['2026-01-01T00:00:00Z'],
        })
        .exactOptional(),
      endDate: z
        .string()
        .nullable()
        .meta({
          description:
            "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
          examples: ['2027-01-01T00:00:00Z'],
        })
        .exactOptional(),
      paymentMethodId: z
        .uuid()
        .nullable()
        .meta({
          description:
            'Unique identifier of the payment method to charge for the subscription, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        })
        .exactOptional(),
      charges: z
        .array(
          z.object({
            id: z
              .uuid()
              .meta({
                description:
                  'Unique identifier of the charge in Lago. It is required to approve the version.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              })
              .exactOptional(),
            billableMetric: z
              .object({
                code: z
                  .string()
                  .meta({
                    description:
                      'Unique code identifying the billable metric. It is required to approve the version.',
                    examples: ['api_calls'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The billable metric the charge is based on.' })
              .exactOptional(),
            chargeModel: z
              .enum([
                'standard',
                'graduated',
                'graduated_percentage',
                'package',
                'percentage',
                'volume',
                'custom',
                'dynamic',
              ])
              .nullable()
              .meta({ description: 'The pricing model of the charge.', examples: ['standard'] })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
        })
        .exactOptional(),
      fixedCharges: z
        .array(
          z.object({
            id: z
              .uuid()
              .meta({
                description:
                  'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              })
              .exactOptional(),
            addOn: z
              .object({
                code: z
                  .string()
                  .meta({
                    description:
                      'Unique code identifying the add-on. It is required to approve the version.',
                    examples: ['seats'],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The add-on the fixed charge is based on.' })
              .exactOptional(),
            chargeModel: z
              .enum(['standard', 'graduated', 'volume'])
              .nullable()
              .meta({
                description: 'The pricing model of the fixed charge.',
                examples: ['standard'],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
    }),
  overrides: z
    .object({
      amountCents: z
        .int()
        .nullable()
        .meta({
          description: 'Overrides the base amount of the plan, in cents.',
          examples: [50000],
        })
        .exactOptional(),
      amountCurrency: CurrencyOrNullSchema.meta({
        description:
          'Overrides the currency the plan is priced in, which is how a catalog plan is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
      }).exactOptional(),
      invoiceDisplayName: z
        .string()
        .nullable()
        .meta({
          description: 'Overrides the name of the plan as it appears on the invoice.',
          examples: ['Premium'],
        })
        .exactOptional(),
      name: z
        .string()
        .nullable()
        .meta({
          description: 'Overrides the name of the plan.',
          examples: ['Premium plan - Acme Corp'],
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .meta({
          description: 'Overrides the description of the plan.',
          examples: ['Negotiated premium plan'],
        })
        .exactOptional(),
      trialPeriod: z
        .number()
        .nullable()
        .meta({ description: 'Overrides the trial period of the plan, in days.', examples: [30] })
        .exactOptional(),
      minimumCommitment: z
        .object({
          amountCents: z
            .int()
            .nullable()
            .meta({
              description:
                'The amount of the minimum commitment, in cents. It must be greater than 0.',
              examples: [100000],
            })
            .exactOptional(),
          invoiceDisplayName: z
            .string()
            .nullable()
            .meta({
              description: 'The name of the minimum commitment as it appears on the invoice.',
              examples: ['Annual commitment'],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'Overrides the minimum commitment of the plan.' })
        .exactOptional(),
      usageThresholds: z
        .array(
          z.object({
            amountCents: z
              .int()
              .meta({
                description:
                  'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
                examples: [100000],
              }),
            recurring: z
              .boolean()
              .nullable()
              .meta({
                description: 'Whether the threshold applies to every period, instead of only once.',
                examples: [false],
              })
              .exactOptional(),
            thresholdDisplayName: z
              .string()
              .nullable()
              .meta({
                description: 'The name of the threshold as it appears on the invoice.',
                examples: ['First 1,000 EUR of usage'],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({ description: 'Overrides the progressive billing thresholds of the plan.' })
        .exactOptional(),
      charges: z
        .array(
          z.object({
            billableMetricCode: z
              .string()
              .meta({
                description:
                  'Unique code identifying the billable metric of the charge to override.',
                examples: ['api_calls'],
              }),
            chargeModel: z
              .enum([
                'standard',
                'graduated',
                'graduated_percentage',
                'package',
                'percentage',
                'volume',
                'custom',
                'dynamic',
              ])
              .nullable()
              .meta({ description: 'The pricing model of the charge.', examples: ['standard'] })
              .exactOptional(),
            properties: z
              .object({})
              .nullable()
              .meta({
                description:
                  'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                examples: [{ amount: '0.02' }],
              })
              .exactOptional(),
            minAmountCents: z
              .int()
              .nullable()
              .meta({
                description: 'The minimum amount billed for the charge, in cents.',
                examples: [10000],
              })
              .exactOptional(),
            invoiceDisplayName: z
              .string()
              .nullable()
              .meta({
                description: 'The name of the charge as it appears on the invoice.',
                examples: ['API calls'],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
        })
        .exactOptional(),
      fixedCharges: z
        .array(
          z.object({
            addOnCode: z
              .string()
              .meta({
                description: 'Unique code identifying the add-on of the fixed charge to override.',
                examples: ['seats'],
              }),
            units: z
              .string()
              .nullable()
              .meta({
                description: 'The number of units billed by the fixed charge.',
                examples: ['10'],
              })
              .exactOptional(),
            properties: z
              .object({})
              .nullable()
              .meta({
                description:
                  'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                examples: [{ amount: '5' }],
              })
              .exactOptional(),
            invoiceDisplayName: z
              .string()
              .nullable()
              .meta({
                description: 'The name of the fixed charge as it appears on the invoice.',
                examples: ['Seats'],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
    })
    .exactOptional(),
})

export type QuoteBillingItemPlanObject = z.infer<typeof QuoteBillingItemPlanObjectSchema>

export const QuoteBillingItemCouponObjectSchema = z.object({
  id: z
    .uuid()
    .meta({
      description:
        'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  localId: z
    .string()
    .meta({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
  type: z
    .literal('coupon')
    .meta({ description: 'The kind of billing item.', examples: ['coupon'] }),
  payload: z
    .object({
      code: z
        .string()
        .meta({ description: 'Unique code identifying the coupon.', examples: ['welcome_offer'] })
        .exactOptional(),
      type: z
        .enum(['fixed_amount', 'percentage'])
        .meta({
          description: 'Whether the coupon deducts a fixed amount or a percentage.',
          examples: ['fixed_amount'],
        })
        .exactOptional(),
      amountCents: z
        .int()
        .nullable()
        .meta({
          description:
            'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
          examples: [10000],
        })
        .exactOptional(),
      currency: CurrencyOrNullSchema.meta({
        description: 'The currency of `amountCents`. Only for a `fixed_amount` coupon.',
      }).exactOptional(),
      percentageRate: z
        .number()
        .nullable()
        .meta({
          description:
            'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
          examples: [10.5],
        })
        .exactOptional(),
      frequency: z
        .enum(['once', 'recurring', 'forever'])
        .nullable()
        .meta({ description: 'How often the coupon is deducted.', examples: ['once'] })
        .exactOptional(),
      frequencyDuration: z
        .int()
        .nullable()
        .meta({
          description:
            'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
          examples: [3],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
    }),
  overrides: z
    .object({
      amountCents: z
        .int()
        .nullable()
        .meta({
          description: 'Overrides the amount deducted by the coupon, in cents.',
          examples: [15000],
        })
        .exactOptional(),
      amountCurrency: CurrencyOrNullSchema.meta({
        description:
          'Overrides the currency the coupon is priced in, which is how a catalog coupon is quoted in the currency of the deal. The figure in `amountCents` is not converted, it is restated in this currency. It is set only while it differs from the catalog record, and removed once they agree.',
      }).exactOptional(),
      percentageRate: z
        .number()
        .nullable()
        .meta({
          description:
            'Overrides the percentage deducted by the coupon. It must be greater than 0.',
          examples: [15],
        })
        .exactOptional(),
      frequency: z
        .enum(['once', 'recurring', 'forever'])
        .nullable()
        .meta({
          description: 'Overrides how often the coupon is deducted.',
          examples: ['recurring'],
        })
        .exactOptional(),
      frequencyDuration: z
        .int()
        .nullable()
        .meta({
          description:
            'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
          examples: [6],
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
    })
    .exactOptional(),
})

export type QuoteBillingItemCouponObject = z.infer<typeof QuoteBillingItemCouponObjectSchema>

export const QuoteBillingItemWalletCreditObjectSchema = z.object({
  localId: z
    .string()
    .meta({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
  type: z
    .literal('wallet_credit')
    .meta({ description: 'The kind of billing item.', examples: ['wallet_credit'] }),
  payload: z
    .object({
      paidCredits: z
        .string()
        .nullable()
        .meta({ description: 'The number of credits the customer pays for.', examples: ['100.0'] })
        .exactOptional(),
      grantedCredits: z
        .string()
        .nullable()
        .meta({ description: 'The number of credits granted for free.', examples: ['20.0'] })
        .exactOptional(),
      rateAmount: z
        .string()
        .nullable()
        .meta({
          description: 'The value of one credit, in the currency of the wallet.',
          examples: ['1.0'],
        })
        .exactOptional(),
      currency: CurrencyOrNullSchema.meta({
        description: 'The currency of the wallet.',
      }).exactOptional(),
      expirationAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description: 'The date and time in UTC (ISO 8601) when the credits expire.',
          examples: ['2027-01-01T00:00:00Z'],
        })
        .exactOptional(),
      appliesTo: z
        .object({
          feeTypes: z
            .array(
              z.enum([
                'charge',
                'add_on',
                'subscription',
                'credit',
                'commitment',
                'fixed_charge',
                'product',
              ]),
            )
            .nullable()
            .meta({
              description: 'The fee types the credits can be spent on.',
              examples: [['charge']],
            })
            .exactOptional(),
          billableMetricCodes: z
            .array(z.string())
            .nullable()
            .meta({
              description: 'The codes of the billable metrics the credits can be spent on.',
              examples: [['api_calls']],
            })
            .exactOptional(),
        })
        .nullable()
        .meta({ description: 'The limitations restricting what the credits can be spent on.' })
        .exactOptional(),
      recurringTransactionRules: z
        .array(
          z.object({
            trigger: z
              .enum(['interval', 'threshold'])
              .nullable()
              .meta({ description: 'What triggers the top-up.', examples: ['interval'] })
              .exactOptional(),
            interval: z
              .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
              .nullable()
              .meta({
                description: 'How often the wallet is topped up. Only for an `interval` trigger.',
                examples: ['monthly'],
              })
              .exactOptional(),
            thresholdCredits: z
              .string()
              .nullable()
              .meta({
                description:
                  'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
                examples: ['10.0'],
              })
              .exactOptional(),
            method: z
              .enum(['fixed', 'target'])
              .nullable()
              .meta({
                description:
                  'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
                examples: ['fixed'],
              })
              .exactOptional(),
            targetOngoingBalance: z
              .string()
              .nullable()
              .meta({
                description:
                  'The balance the top-up brings the wallet up to. Only for a `target` method.',
                examples: ['100.0'],
              })
              .exactOptional(),
            grantsTargetTopUp: z
              .boolean()
              .nullable()
              .meta({
                description: 'Whether the granted credits count towards the target balance.',
                examples: [false],
              })
              .exactOptional(),
            paidCredits: z
              .string()
              .nullable()
              .meta({
                description: 'The number of credits the customer pays for on every top-up.',
                examples: ['100.0'],
              })
              .exactOptional(),
            grantedCredits: z
              .string()
              .nullable()
              .meta({
                description: 'The number of credits granted for free on every top-up.',
                examples: ['20.0'],
              })
              .exactOptional(),
            startedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'The date and time in UTC (ISO 8601) when the rule starts applying.',
                examples: ['2026-01-01T00:00:00Z'],
              })
              .exactOptional(),
            expirationAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'The date and time in UTC (ISO 8601) when the rule stops applying.',
                examples: ['2027-01-01T00:00:00Z'],
              })
              .exactOptional(),
            transactionName: z
              .string()
              .nullable()
              .meta({
                description: 'The name given to the wallet transactions created by the rule.',
                examples: ['Monthly top-up'],
              })
              .exactOptional(),
            invoiceRequiresSuccessfulPayment: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether the credits are granted only once the top-up invoice is paid.',
                examples: [false],
              })
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
    }),
})

export type QuoteBillingItemWalletCreditObject = z.infer<
  typeof QuoteBillingItemWalletCreditObjectSchema
>

export const QuoteBillingItemsSchema = z
  .object({
    addOns: z
      .array(QuoteBillingItemAddOnObjectSchema)
      .meta({
        description:
          'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
      })
      .exactOptional(),
    plans: z
      .array(QuoteBillingItemPlanObjectSchema)
      .meta({
        description:
          'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
      })
      .exactOptional(),
    coupons: z
      .array(QuoteBillingItemCouponObjectSchema)
      .meta({ description: 'The coupons applied to the customer when the quote is executed.' })
      .exactOptional(),
    walletCredits: z
      .array(QuoteBillingItemWalletCreditObjectSchema)
      .meta({
        description:
          'The prepaid credit wallets created for the customer when the quote is executed.',
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
  })

export type QuoteBillingItems = z.infer<typeof QuoteBillingItemsSchema>

export const OrderObjectExtendedSchema = z.intersection(
  OrderObjectSchema,
  z.object({
    billing_snapshot: QuoteBillingItemsSchema.meta({
      description:
        'The billing items of the quote version the order comes from, as they stood when it was approved. This is what the execution applies. It is omitted from the webhook payloads, being a heavy blob.',
    }),
  }),
)

export type OrderObjectExtended = z.infer<typeof OrderObjectExtendedSchema>

export const OrdersPaginatedSchema = z.object({
  orders: z.array(OrderObjectExtendedSchema),
  meta: PaginationMetaSchema,
})

export type OrdersPaginated = z.infer<typeof OrdersPaginatedSchema>

export const OrderSchema = z.object({ order: OrderObjectExtendedSchema })

export type Order = z.infer<typeof OrderSchema>

export const OrderExecuteInputSchema = z
  .object({
    order: z
      .object({
        execution_mode: OrderExecutionModeEnumSchema.meta({
          description:
            'How the order is carried out. It is only persisted when it differs from the mode already stored on the order, so restating the current mode never fails. Changing the mode of an order that has already been executed is rejected.',
        }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
  })

export type OrderExecuteInput = z.infer<typeof OrderExecuteInputSchema>

export const OrganizationBillingConfigurationSchema = z
  .object({
    invoice_footer: z
      .string()
      .nullable()
      .meta({
        description:
          'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
        examples: ['This is my customer footer'],
      })
      .exactOptional(),
    invoice_grace_period: z
      .int()
      .meta({
        description:
          "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
        examples: [3],
      })
      .exactOptional(),
    document_locale: z
      .string()
      .meta({
        description:
          'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
        examples: ['en'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The custom billing settings for your organization.' })

export type OrganizationBillingConfiguration = z.infer<
  typeof OrganizationBillingConfigurationSchema
>

export const OrganizationObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'The name of your organization.', examples: ['Name1'] }),
  slug: z
    .string()
    .meta({
      description:
        'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
      examples: ['name1'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-05-02T13:04:09Z'],
    }),
  webhook_url: z
    .string()
    .meta({
      description:
        'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
      examples: ['https://webhook.brex.com'],
    }),
  webhook_urls: z
    .array(z.string())
    .meta({
      description:
        'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
      examples: [['https://webhook.brex.com', 'https://webhook2.brex.com']],
    }),
  country: CountryOrNullSchema.meta({
    description: 'The country of your organization.',
    examples: ['US'],
  }),
  default_currency: CurrencySchema.meta({
    description: 'The default currency of an organization.',
    examples: ['USD'],
  }),
  address_line1: z
    .string()
    .nullable()
    .meta({
      description: "The first line of your organization's billing address.",
      examples: ['100 Brex Street'],
    }),
  address_line2: z
    .string()
    .nullable()
    .meta({
      description: "The second line of your organization's billing address.",
      examples: [null],
    }),
  state: z
    .string()
    .nullable()
    .meta({ description: "The state of your organization's billing address.", examples: ['NYC'] }),
  zipcode: z
    .string()
    .nullable()
    .meta({
      description: "The zipcode of your organization's billing address.",
      examples: ['10000'],
    }),
  email: z
    .email()
    .nullable()
    .meta({
      description: 'The email address of your organization used to bill your customers.',
      examples: ['brex@brex.com'],
    }),
  city: z
    .string()
    .nullable()
    .meta({
      description: "The city of your organization's billing address.",
      examples: ['New York'],
    }),
  legal_name: z
    .string()
    .nullable()
    .meta({ description: 'The legal name of your organization.', examples: [null] }),
  legal_number: z
    .string()
    .nullable()
    .meta({ description: 'The legal number of your organization.', examples: [null] }),
  document_numbering: z
    .enum(['per_customer', 'per_organization'])
    .meta({
      description:
        "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
      examples: ['per_customer'],
    }),
  document_number_prefix: z
    .string()
    .meta({
      description:
        'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
      examples: ['ORG-1234'],
    }),
  payment_term: z
    .xor([PaymentTermObjectSchema, z.null()])
    .meta({
      description:
        "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
    }),
  net_payment_term: z
    .int()
    .nullable()
    .meta({
      description:
        "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
      examples: [30],
      deprecated: true,
    }),
  tax_identification_number: z
    .string()
    .nullable()
    .meta({
      description: 'The tax identification number of your organization.',
      examples: ['US123456789'],
    }),
  timezone: TimezoneSchema.meta({
    description:
      "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone.",
    examples: ['America/New_York'],
  }),
  email_settings: z
    .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
    .meta({
      description:
        'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
      examples: [['invoice.finalized', 'credit_note.created']],
    }),
  customer_portal_locked_fields: z
    .array(
      z.enum([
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
    )
    .meta({
      description:
        'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
      examples: [['country', 'zipcode', 'tax_identification_number']],
    }),
  billing_configuration: OrganizationBillingConfigurationSchema,
  taxes: z.array(TaxObjectSchema).meta({ description: 'List of default organization taxes' }),
  finalize_zero_amount_invoice: z
    .boolean()
    .meta({
      description:
        'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
      examples: [false],
    }),
  document_url_expiration_days: z
    .int()
    .min(30)
    .max(120)
    .default(30)
    .meta({
      description:
        'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
      examples: [30],
    }),
  events_store: z
    .enum(['clickhouse', 'postgres'])
    .meta({
      description:
        'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
      examples: ['clickhouse'],
    }),
})

export type OrganizationObject = z.infer<typeof OrganizationObjectSchema>

export const OrganizationSchema = z.object({ organization: OrganizationObjectSchema })

export type Organization = z.infer<typeof OrganizationSchema>

export const OrganizationUpdateInputSchema = z.object({
  organization: z.object({
    webhook_url: z
      .string()
      .meta({
        description:
          'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
        examples: ['https://webhook.brex.com'],
      })
      .exactOptional(),
    country: CountryOrNullSchema.meta({
      description: 'The country of your organization.',
      examples: ['US'],
    }).exactOptional(),
    default_currency: CurrencySchema.meta({
      description: 'The default currency of an organization.',
      examples: ['USD'],
    }).exactOptional(),
    address_line1: z
      .string()
      .nullable()
      .meta({
        description: "The first line of your organization's billing address.",
        examples: ['100 Brex Street'],
      })
      .exactOptional(),
    address_line2: z
      .string()
      .nullable()
      .meta({
        description: "The second line of your organization's billing address.",
        examples: [null],
      })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: "The state of your organization's billing address.", examples: ['NYC'] })
      .exactOptional(),
    zipcode: z
      .string()
      .nullable()
      .meta({
        description: "The zipcode of your organization's billing address.",
        examples: ['10000'],
      })
      .exactOptional(),
    email: z
      .email()
      .nullable()
      .meta({
        description: 'The email address of your organization used to bill your customers.',
        examples: ['brex@brex.com'],
      })
      .exactOptional(),
    city: z
      .string()
      .nullable()
      .meta({
        description: "The city of your organization's billing address.",
        examples: ['New York'],
      })
      .exactOptional(),
    legal_name: z
      .string()
      .nullable()
      .meta({ description: 'The legal name of your organization.', examples: [null] })
      .exactOptional(),
    legal_number: z
      .string()
      .nullable()
      .meta({ description: 'The legal number of your organization.', examples: [null] })
      .exactOptional(),
    document_numbering: z
      .enum(['per_customer', 'per_organization'])
      .meta({
        description:
          "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
        examples: ['per_customer'],
      })
      .exactOptional(),
    document_number_prefix: z
      .string()
      .meta({
        description:
          'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
        examples: ['ORG-1234'],
      })
      .exactOptional(),
    net_payment_term: z
      .int()
      .min(0)
      .max(365)
      .meta({
        description:
          "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
        examples: [30],
        deprecated: true,
      })
      .exactOptional(),
    tax_identification_number: z
      .string()
      .nullable()
      .meta({
        description: 'The tax identification number of your organization.',
        examples: ['US123456789'],
      })
      .exactOptional(),
    timezone: TimezoneSchema.meta({
      description:
        "Your organization's timezone, used for billing purposes in your own local time. Can be overwritten by the customer's timezone. This is a premium feature, the value is ignored without a premium license.",
      examples: ['America/New_York'],
    }).exactOptional(),
    email_settings: z
      .array(z.enum(['invoice.finalized', 'credit_note.created', 'payment_receipt.created']))
      .meta({
        description:
          'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
        examples: [['invoice.finalized', 'credit_note.created']],
      })
      .exactOptional(),
    customer_portal_locked_fields: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
        examples: [['country', 'zipcode', 'tax_identification_number']],
      })
      .exactOptional(),
    billing_configuration: OrganizationBillingConfigurationSchema.exactOptional(),
    finalize_zero_amount_invoice: z
      .boolean()
      .meta({
        description:
          'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
        examples: [false],
      })
      .exactOptional(),
    document_url_expiration_days: z
      .int()
      .min(30)
      .max(120)
      .default(30)
      .meta({
        description:
          'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
        examples: [30],
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({
        description:
          'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
        examples: ['name1'],
      })
      .exactOptional(),
  }),
})

export type OrganizationUpdateInput = z.infer<typeof OrganizationUpdateInputSchema>

export const PaymentReceiptObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the payment receipt, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  number: z
    .string()
    .meta({
      description: 'The unique number assigned to the payment receipt.',
      examples: ['LAG-1234-001-002'],
    }),
  file_url: z
    .string()
    .nullable()
    .meta({
      description:
        'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
      examples: ['https://getlago.com/payment_receipt/file'],
    }),
  xml_url: z
    .string()
    .nullable()
    .meta({
      description:
        'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
      examples: ['https://getlago.com/payment_receipt/xml'],
    }),
  payment: PaymentObjectSchema,
})

export type PaymentReceiptObject = z.infer<typeof PaymentReceiptObjectSchema>

export const PaymentReceiptsPaginatedSchema = z.object({
  payment_receipts: z.array(PaymentReceiptObjectSchema),
  meta: PaginationMetaSchema,
})

export type PaymentReceiptsPaginated = z.infer<typeof PaymentReceiptsPaginatedSchema>

export const PaymentReceiptSchema = z.object({ payment_receipt: PaymentReceiptObjectSchema })

export type PaymentReceipt = z.infer<typeof PaymentReceiptSchema>

export const PaymentRequestCreateInputSchema = z.object({
  payment_request: z.object({
    external_customer_id: z
      .string()
      .meta({
        description: 'The customer external unique identifier (provided by your own application).',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    email: z
      .email()
      .meta({
        description:
          "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
        examples: ['dinesh@piedpiper.example'],
      })
      .exactOptional(),
    lago_invoice_ids: z
      .array(
        z
          .uuid()
          .meta({
            description:
              "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
      )
      .meta({
        description:
          "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
      }),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing the payment request.',
    }).exactOptional(),
  }),
})

export type PaymentRequestCreateInput = z.infer<typeof PaymentRequestCreateInputSchema>

export const PaymentRequestSchema = z.object({ payment_request: PaymentRequestObjectSchema })

export type PaymentRequest = z.infer<typeof PaymentRequestSchema>

export const PaymentCreateInputSchema = z.object({
  payment: z.object({
    invoice_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the invoice the payment is recorded on, created by Lago.',
        examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'],
      }),
    amount_cents: z
      .int()
      .min(1)
      .meta({
        description: 'The payment amount in cents. It must be greater than zero.',
        examples: [100],
      }),
    reference: z
      .string()
      .max(40)
      .meta({
        description: 'Reference for the payment, such as the bank transfer or cheque number.',
        examples: ['ref1'],
      }),
    paid_at: z.iso
      .date()
      .meta({
        description:
          "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
        examples: ['2025-02-20'],
      })
      .exactOptional(),
  }),
})

export type PaymentCreateInput = z.infer<typeof PaymentCreateInputSchema>

export const PaymentSchema = z.object({ payment: PaymentObjectSchema })

export type Payment = z.infer<typeof PaymentSchema>

export const MinimumCommitmentObjectSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description: 'Unique identifier of the minimum commitment, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    plan_code: z
      .string()
      .meta({
        description: 'The unique code representing the plan to be attached to the customer.',
        examples: ['premium'],
      })
      .exactOptional(),
    amount_cents: z
      .int()
      .meta({ description: 'The amount of the minimum commitment in cents.', examples: [100000] }),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        examples: ['Minimum Commitment (C1)'],
      })
      .exactOptional(),
    interval: z
      .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
      .meta({
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
        examples: ['monthly'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
        examples: ['2022-04-29T08:59:51Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
        examples: ['2022-04-29T08:59:51Z'],
      })
      .exactOptional(),
    taxes: z
      .array(TaxObjectSchema)
      .meta({ description: 'All taxes applied to the minimum commitment.' })
      .exactOptional(),
  })
  .nullable()

export type MinimumCommitmentObject = z.infer<typeof MinimumCommitmentObjectSchema>

export const ChargePropertiesSchema = z.object({
  grouped_by: z
    .array(z.string())
    .meta({
      description:
        '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
      examples: [['agent_name']],
      deprecated: true,
    })
    .exactOptional(),
  pricing_group_keys: z
    .array(z.string())
    .meta({
      description: 'The list of event properties that are used to group the events on the invoice.',
      examples: [['agent_name']],
    })
    .exactOptional(),
  graduated_ranges: z
    .array(
      z.object({
        from_value: z
          .int()
          .meta({
            description:
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            examples: [10],
          }),
        flat_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
        per_unit_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
      }),
    )
    .meta({
      description:
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    })
    .exactOptional(),
  graduated_percentage_ranges: z
    .array(
      z.object({
        from_value: z
          .int()
          .meta({
            description:
              "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            examples: [10],
          }),
        rate: z
          .string()
          .meta({
            description:
              'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            examples: ['1'],
          }),
        flat_amount: z
          .string()
          .meta({
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
      }),
    )
    .meta({
      description:
        'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
    })
    .exactOptional(),
  amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      examples: ['30'],
    })
    .exactOptional(),
  free_units: z
    .int()
    .meta({
      description:
        'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
      examples: [100],
    })
    .exactOptional(),
  package_size: z
    .int()
    .meta({
      description:
        'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
      examples: [1000],
    })
    .exactOptional(),
  rate: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      examples: ['1'],
    })
    .exactOptional(),
  fixed_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
      examples: ['0.5'],
    })
    .exactOptional(),
  free_units_per_events: z
    .int()
    .nullable()
    .meta({
      description:
        'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      examples: [5],
    })
    .exactOptional(),
  free_units_per_total_aggregation: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .nullable()
    .meta({
      description:
        'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
      examples: ['500'],
    })
    .exactOptional(),
  per_transaction_max_amount: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
      examples: ['3.75'],
    })
    .exactOptional(),
  per_transaction_min_amount: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
      examples: ['1.75'],
    })
    .exactOptional(),
  volume_ranges: z
    .array(
      z.object({
        from_value: z
          .int()
          .meta({
            description:
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
            examples: [10],
          }),
        flat_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
        per_unit_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
      }),
    )
    .meta({
      description:
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
    })
    .exactOptional(),
})

export type ChargeProperties = z.infer<typeof ChargePropertiesSchema>

export const ChargeObjectPropertiesSchema = z.intersection(
  ChargePropertiesSchema,
  z.object({
    presentation_group_keys: z
      .array(
        z.object({
          value: z
            .string()
            .meta({ description: 'The event property to group by.', examples: ['region'] })
            .exactOptional(),
          options: z
            .object({
              display_in_invoice: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
        examples: [[{ value: 'region', options: { display_in_invoice: true } }]],
      })
      .exactOptional(),
  }),
)

export type ChargeObjectProperties = z.infer<typeof ChargeObjectPropertiesSchema>

export const ChargeFilterObjectSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description: 'Unique identifier of the charge filter, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    charge_code: z
      .string()
      .meta({
        description: 'Unique code identifying the charge this filter belongs to.',
        examples: ['api_requests_charge'],
      }),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      }),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }),
    values: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      }),
  })
  .meta({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })

export type ChargeFilterObject = z.infer<typeof ChargeFilterObjectSchema>

export const ChargeObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_billable_metric_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the billable metric created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  code: z
    .string()
    .meta({
      description: 'Unique code identifying the charge within the plan.',
      examples: ['api_requests_charge'],
    })
    .exactOptional(),
  billable_metric_code: z
    .string()
    .meta({ description: 'Unique code identifying a billable metric.', examples: ['requests'] }),
  invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      examples: ['Setup'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  charge_model: ChargeModelEnumSchema,
  pay_in_advance: z
    .boolean()
    .meta({
      description:
        'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
      examples: [true],
    }),
  invoiceable: z
    .boolean()
    .meta({
      description:
        'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
      examples: [true],
    }),
  regroup_paid_fees: z
    .literal('invoice')
    .nullable()
    .meta({
      description:
        'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
      examples: ['invoice'],
    }),
  prorated: z
    .boolean()
    .meta({
      description:
        'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
      examples: [false],
    }),
  min_amount_cents: z
    .int()
    .meta({
      description:
        'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
      examples: [1200],
    }),
  properties: ChargeObjectPropertiesSchema.meta({
    description: 'List of all thresholds utilized for calculating the charge.',
  }),
  filters: z
    .array(ChargeFilterObjectSchema)
    .meta({
      description:
        'List of filters used to apply differentiated pricing based on additional event properties.',
    }),
  taxes: z
    .array(TaxObjectSchema)
    .meta({ description: 'All taxes applied to the charge.' })
    .exactOptional(),
  applied_pricing_unit: z
    .object({
      code: z
        .string()
        .meta({ description: 'The code of the pricing unit.', examples: ['unit_code'] }),
      conversion_rate: z
        .string()
        .meta({
          description: "The conversion rate from pricing units to the plan's currency.",
          examples: ['0.5'],
        }),
    })
    .nullable()
    .meta({ description: 'The pricing unit applied to the charge.' })
    .exactOptional(),
  accepts_target_wallet: z
    .boolean()
    .meta({
      description:
        'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
      examples: [false],
    })
    .exactOptional(),
  lago_parent_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier of the parent charge (if this is an override).',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
})

export type ChargeObject = z.infer<typeof ChargeObjectSchema>

export const FixedChargePropertiesSchema = z.object({
  amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description:
        '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
      examples: ['30'],
    })
    .exactOptional(),
  graduated_ranges: z
    .array(
      z.object({
        from_value: z
          .int()
          .meta({
            description:
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
            examples: [10],
          }),
        flat_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
        per_unit_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
      }),
    )
    .meta({
      description:
        'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
    })
    .exactOptional(),
  volume_ranges: z
    .array(
      z.object({
        from_value: z
          .int()
          .meta({
            description:
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
        to_value: z
          .int()
          .nullable()
          .meta({
            description:
              'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
            examples: [10],
          }),
        flat_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
        per_unit_amount: z
          .string()
          .regex(/^[0-9]+.?[0-9]*$/)
          .meta({
            description:
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
      }),
    )
    .meta({
      description:
        'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
    })
    .exactOptional(),
})

export type FixedChargeProperties = z.infer<typeof FixedChargePropertiesSchema>

export const FixedChargeObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the fixed charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_add_on_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the add-on associated with this fixed charge.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
      examples: ['Setup fee'],
    }),
  add_on_code: z
    .string()
    .meta({ description: 'Unique code used to identify the add-on.', examples: ['setup_fee'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
  code: z
    .string()
    .meta({ description: 'Unique code for the fixed charge.', examples: ['setup_fee'] }),
  charge_model: z
    .enum(['standard', 'graduated', 'volume'])
    .meta({
      description:
        'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
      examples: ['standard'],
    }),
  pay_in_advance: z
    .boolean()
    .meta({
      description:
        'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
      examples: [false],
    }),
  prorated: z
    .boolean()
    .meta({
      description:
        'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
      examples: [false],
    }),
  properties: FixedChargePropertiesSchema.meta({
    description: 'List of all thresholds utilized for calculating the fixed charge.',
  }),
  units: z
    .string()
    .meta({
      description:
        'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
      examples: ['1.0'],
    }),
  lago_parent_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier of the parent fixed charge (for plan versions).',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    })
    .exactOptional(),
  taxes: z
    .array(TaxObjectSchema)
    .meta({ description: 'List of taxes applied to the fixed charge.' })
    .exactOptional(),
})

export type FixedChargeObject = z.infer<typeof FixedChargeObjectSchema>

export const ApplicableUsageThresholdSchema = z.object({
  threshold_display_name: z
    .string()
    .nullable()
    .meta({ description: 'The display name of the usage threshold.', examples: ['Threshold 1'] }),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
  recurring: z
    .boolean()
    .meta({
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      examples: [true],
    }),
})

export type ApplicableUsageThreshold = z.infer<typeof ApplicableUsageThresholdSchema>

export const PlanEntitlementPrivilegeObjectSchema = z.intersection(
  FeaturePrivilegeObjectSchema,
  z.object({
    value: z
      .xor([
        z.int().meta({ description: 'Value for integer type privileges' }),
        z.boolean().meta({ description: 'Value for boolean type privileges' }),
        z.string().meta({ description: 'Value for string or select type privileges' }),
      ])
      .meta({
        description:
          "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
        examples: [10],
      }),
  }),
)

export type PlanEntitlementPrivilegeObject = z.infer<typeof PlanEntitlementPrivilegeObjectSchema>

export const PlanEntitlementObjectSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
  name: z
    .string()
    .nullable()
    .meta({
      description: 'Name of the feature. Max 255 characters.',
      examples: ['Number of seats'],
    }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Description of the feature. Max 600 characters.',
      examples: ['Number of users of the account'],
    }),
  privileges: z.array(PlanEntitlementPrivilegeObjectSchema).meta({
    description:
      'Privileges associated with this feature. Each privilege must have a value assigned.',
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
})

export type PlanEntitlementObject = z.infer<typeof PlanEntitlementObjectSchema>

export const PlanEntitlementSchema = z.object({ entitlement: PlanEntitlementObjectSchema })

export type PlanEntitlement = z.infer<typeof PlanEntitlementSchema>

export const PlanObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the plan created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  name: z.string().meta({ description: 'The name of the plan.', examples: ['Startup'] }),
  invoice_display_name: z
    .string()
    .nullable()
    .meta({
      description:
        'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
      examples: ['Startup plan'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
  code: z
    .string()
    .meta({
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      examples: ['startup'],
    }),
  interval: z
    .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
    .meta({
      description:
        'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
      examples: ['monthly'],
    }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'The description on the plan.',
      examples: ['Plan for early stage startups.'],
    })
    .exactOptional(),
  amount_cents: z
    .int()
    .meta({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      examples: [10000],
    }),
  amount_currency: CurrencySchema.meta({
    description:
      "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
    examples: ['USD'],
  }),
  trial_period: z
    .number()
    .nullable()
    .meta({
      description:
        'The duration in days during which the base cost of the plan is offered for free.',
      examples: [5],
    })
    .exactOptional(),
  pay_in_advance: z
    .boolean()
    .meta({
      description:
        'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
      examples: [true],
    })
    .exactOptional(),
  bill_charges_monthly: z
    .boolean()
    .nullable()
    .meta({
      description:
        "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      examples: [null],
    })
    .exactOptional(),
  bill_fixed_charges_monthly: z
    .boolean()
    .nullable()
    .meta({
      description:
        "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
      examples: [null],
    })
    .exactOptional(),
  parent_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
      examples: [null],
    })
    .exactOptional(),
  pending_deletion: z
    .boolean()
    .meta({
      description:
        'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
      examples: [false],
    })
    .exactOptional(),
  minimum_commitment: MinimumCommitmentObjectSchema.exactOptional(),
  charges: z
    .array(ChargeObjectSchema)
    .meta({
      description: 'Additional usage-based charges for this plan.',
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
    })
    .exactOptional(),
  fixed_charges: z
    .array(FixedChargeObjectSchema)
    .meta({
      description:
        'List of fixed charges for this plan. Only returned when creating, retrieving, updating or deleting a plan. It is not returned when listing plans, in the plan webhooks, or on the plan nested in a subscription.',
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
    })
    .exactOptional(),
  taxes: z
    .array(TaxObjectSchema)
    .meta({ description: 'All taxes applied to the plan.' })
    .exactOptional(),
  usage_thresholds: z
    .array(UsageThresholdObjectSchema)
    .meta({ description: 'List of usage thresholds applied to the plan.' })
    .exactOptional(),
  applicable_usage_thresholds: z
    .array(ApplicableUsageThresholdSchema)
    .meta({
      description:
        'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
    })
    .exactOptional(),
  entitlements: z
    .array(PlanEntitlementSchema)
    .meta({
      description:
        'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
    })
    .exactOptional(),
  metadata: MetadataObjectSchema.exactOptional(),
})

export type PlanObject = z.infer<typeof PlanObjectSchema>

export const PlansPaginatedSchema = z.object({
  plans: z.array(PlanObjectSchema),
  meta: PaginationMetaSchema,
})

export type PlansPaginated = z.infer<typeof PlansPaginatedSchema>

export const MinimumCommitmentInputSchema = z
  .object({
    amount_cents: z
      .int()
      .meta({ description: 'The amount of the minimum commitment in cents.', examples: [100000] }),
    invoice_display_name: z
      .string()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
        examples: ['Minimum Commitment (C1)'],
      })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
  })
  .nullable()
  .meta({ description: 'Minimum commitment for this plan.' })

export type MinimumCommitmentInput = z.infer<typeof MinimumCommitmentInputSchema>

export const ChargeFilterInputSchema = z
  .object({
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      })
      .exactOptional(),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }).exactOptional(),
    values: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      }),
  })
  .meta({
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  })

export type ChargeFilterInput = z.infer<typeof ChargeFilterInputSchema>

export const UsageThresholdInputSchema = z.object({
  threshold_display_name: z
    .string()
    .nullable()
    .meta({ description: 'The display name of the usage threshold.', examples: ['Threshold 1'] })
    .exactOptional(),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
  recurring: z
    .boolean()
    .default(false)
    .meta({
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      examples: [true],
    })
    .exactOptional(),
})

export type UsageThresholdInput = z.infer<typeof UsageThresholdInputSchema>

export const PlanCreateInputSchema = z.object({
  plan: z.object({
    name: z.string().meta({ description: 'The name of the plan.', examples: ['Startup'] }),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        examples: ['Startup plan'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        examples: ['startup'],
      }),
    interval: z
      .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
      .meta({
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        examples: ['monthly'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description on the plan.',
        examples: ['Plan for early stage startups.'],
      })
      .exactOptional(),
    amount_cents: z
      .int()
      .meta({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      }),
    amount_currency: CurrencySchema.meta({
      description:
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      examples: ['USD'],
    }),
    trial_period: z
      .number()
      .nullable()
      .meta({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        examples: [5],
      })
      .exactOptional(),
    pay_in_advance: z
      .boolean()
      .meta({
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        examples: [true],
      }),
    bill_charges_monthly: z
      .boolean()
      .nullable()
      .meta({
        description:
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        examples: [null],
      })
      .exactOptional(),
    bill_fixed_charges_monthly: z
      .boolean()
      .nullable()
      .meta({
        description:
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        examples: [null],
      })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
    minimum_commitment: MinimumCommitmentInputSchema.exactOptional(),
    charges: z
      .array(
        z.object({
          billable_metric_id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the billable metric created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          code: z
            .string()
            .meta({
              description:
                'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
              examples: ['api_requests_charge'],
            })
            .exactOptional(),
          charge_model: ChargeModelEnumSchema,
          pay_in_advance: z
            .boolean()
            .meta({
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
              examples: [false],
            })
            .exactOptional(),
          invoiceable: z
            .boolean()
            .meta({
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
              examples: [true],
            })
            .exactOptional(),
          regroup_paid_fees: z
            .literal('invoice')
            .nullable()
            .meta({
              description:
                'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              examples: ['invoice'],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            })
            .exactOptional(),
          prorated: z
            .boolean()
            .meta({
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
              examples: [false],
            })
            .exactOptional(),
          min_amount_cents: z
            .int()
            .meta({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              examples: [0],
            })
            .exactOptional(),
          properties: ChargeObjectPropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          filters: z
            .array(ChargeFilterInputSchema)
            .meta({
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            })
            .exactOptional(),
          tax_codes: TaxCodesSchema.exactOptional(),
          applied_pricing_unit: z
            .object({
              code: z
                .string()
                .meta({ description: 'The code of the pricing unit.', examples: ['credits'] })
                .exactOptional(),
              conversion_rate: z
                .string()
                .meta({
                  description:
                    "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
                  examples: ['0.5'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The pricing unit to apply to the charge.' })
            .exactOptional(),
          accepts_target_wallet: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Additional usage-based charges for this plan.',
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
      })
      .exactOptional(),
    fixed_charges: z
      .array(
        z.object({
          add_on_id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the add-on associated with this fixed charge.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          code: z
            .string()
            .meta({
              description:
                'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
              examples: ['setup_fee'],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup fee'],
            })
            .exactOptional(),
          units: z
            .number()
            .default(0)
            .meta({
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              examples: [1],
            })
            .exactOptional(),
          charge_model: z
            .enum(['standard', 'graduated', 'volume'])
            .meta({
              description:
                'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
              examples: ['standard'],
            }),
          pay_in_advance: z
            .boolean()
            .default(false)
            .meta({
              description:
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              examples: [false],
            })
            .exactOptional(),
          prorated: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              examples: [false],
            })
            .exactOptional(),
          properties: FixedChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the fixed charge.',
          }).exactOptional(),
          tax_codes: TaxCodesSchema.meta({
            description: 'List of taxes applied to the fixed charge.',
          }).exactOptional(),
          apply_units_immediately: z
            .boolean()
            .default(false)
            .meta({
              description:
                'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Additional fixed charges for this plan.',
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
      })
      .exactOptional(),
    usage_thresholds: z
      .array(UsageThresholdInputSchema)
      .meta({ description: 'List of usage thresholds to apply to the plan.' })
      .exactOptional(),
    metadata: MetadataInputSchema.exactOptional(),
  }),
})

export type PlanCreateInput = z.infer<typeof PlanCreateInputSchema>

export const PlanSchema = z.object({ plan: PlanObjectSchema })

export type Plan = z.infer<typeof PlanSchema>

export const PlanUpdateInputSchema = z.object({
  plan: z.object({
    name: z
      .string()
      .meta({ description: 'The name of the plan.', examples: ['Startup'] })
      .exactOptional(),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        examples: ['Startup plan'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        examples: ['startup'],
      })
      .exactOptional(),
    interval: z
      .enum(['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'])
      .meta({
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
        examples: ['monthly'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description on the plan.',
        examples: ['Plan for early stage startups.'],
      })
      .exactOptional(),
    amount_cents: z
      .int()
      .meta({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      })
      .exactOptional(),
    amount_currency: CurrencySchema.meta({
      description:
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      examples: ['USD'],
    }).exactOptional(),
    trial_period: z
      .number()
      .nullable()
      .meta({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        examples: [5],
      })
      .exactOptional(),
    pay_in_advance: z
      .boolean()
      .meta({
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        examples: [true],
      })
      .exactOptional(),
    bill_charges_monthly: z
      .boolean()
      .nullable()
      .meta({
        description:
          "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        examples: [null],
      })
      .exactOptional(),
    bill_fixed_charges_monthly: z
      .boolean()
      .nullable()
      .meta({
        description:
          "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
        examples: [null],
      })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
    minimum_commitment: MinimumCommitmentInputSchema.exactOptional(),
    charges: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the charge created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          billable_metric_id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the billable metric created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
              examples: ['api_requests_charge'],
            })
            .exactOptional(),
          charge_model: ChargeModelEnumSchema.exactOptional(),
          pay_in_advance: z
            .boolean()
            .meta({
              description:
                'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
              examples: [false],
            })
            .exactOptional(),
          invoiceable: z
            .boolean()
            .meta({
              description:
                'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
              examples: [true],
            })
            .exactOptional(),
          regroup_paid_fees: z
            .literal('invoice')
            .nullable()
            .meta({
              description:
                'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
              examples: ['invoice'],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            })
            .exactOptional(),
          prorated: z
            .boolean()
            .meta({
              description:
                'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
              examples: [false],
            })
            .exactOptional(),
          min_amount_cents: z
            .int()
            .meta({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              examples: [0],
            })
            .exactOptional(),
          properties: ChargeObjectPropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          filters: z
            .array(ChargeFilterInputSchema)
            .meta({
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            })
            .exactOptional(),
          tax_codes: TaxCodesSchema.exactOptional(),
          applied_pricing_unit: z
            .object({
              code: z
                .string()
                .meta({
                  description:
                    'The code of the pricing unit. Only used when the charge is created by this request.',
                  examples: ['credits'],
                })
                .exactOptional(),
              conversion_rate: z
                .string()
                .meta({
                  description:
                    "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                  examples: ['0.5'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
            })
            .exactOptional(),
          accepts_target_wallet: z
            .boolean()
            .nullable()
            .meta({
              description:
                'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Additional usage-based charges for this plan.',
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
      })
      .exactOptional(),
    fixed_charges: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description:
                'Unique identifier of the fixed charge created by Lago (required for updates).',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          add_on_id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the add-on associated with this fixed charge.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
              examples: ['setup_fee'],
            })
            .exactOptional(),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup fee'],
            })
            .exactOptional(),
          units: z
            .number()
            .default(0)
            .meta({
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              examples: [1],
            })
            .exactOptional(),
          charge_model: z
            .enum(['standard', 'graduated', 'volume'])
            .meta({
              description:
                'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
              examples: ['standard'],
            })
            .exactOptional(),
          pay_in_advance: z
            .boolean()
            .default(false)
            .meta({
              description:
                'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
              examples: [false],
            })
            .exactOptional(),
          prorated: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
              examples: [false],
            })
            .exactOptional(),
          properties: FixedChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the fixed charge.',
          }).exactOptional(),
          tax_codes: TaxCodesSchema.meta({
            description: 'List of taxes applied to the fixed charge.',
          }).exactOptional(),
          apply_units_immediately: z
            .boolean()
            .meta({
              description:
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
              examples: [true],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'Additional fixed charges for this plan.',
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
      })
      .exactOptional(),
    usage_thresholds: z
      .array(UsageThresholdInputSchema)
      .meta({ description: 'List of usage thresholds to apply to the plan.' })
      .exactOptional(),
    cascade_updates: z
      .boolean()
      .meta({
        description:
          'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
        examples: [true],
      })
      .exactOptional(),
    metadata: MetadataInputSchema.exactOptional(),
  }),
})

export type PlanUpdateInput = z.infer<typeof PlanUpdateInputSchema>

export const PlanEntitlementsSchema = z.object({
  entitlements: z.array(PlanEntitlementObjectSchema),
})

export type PlanEntitlements = z.infer<typeof PlanEntitlementsSchema>

export const EntitlementUpdateInputSchema = z.object({
  entitlements: z
    .record(
      z.string(),
      z
        .record(z.string(), z.xor([z.int(), z.boolean(), z.string()]))
        .meta({
          description:
            'Privilege values for this feature. All privileges must exist on the feature.',
        }),
    )
    .meta({
      description:
        'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
      examples: [{ seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } }],
    })
    .exactOptional(),
})

export type EntitlementUpdateInput = z.infer<typeof EntitlementUpdateInputSchema>

export const PlanMetadataResponseSchema = z.object({ metadata: MetadataObjectSchema })

export type PlanMetadataResponse = z.infer<typeof PlanMetadataResponseSchema>

export const ChargesPaginatedSchema = z.object({
  charges: z.array(ChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export type ChargesPaginated = z.infer<typeof ChargesPaginatedSchema>

export const ChargeOverridableInputSchema = z
  .object({
    invoice_display_name: z
      .string()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        examples: ['Setup'],
      })
      .exactOptional(),
    min_amount_cents: z
      .int()
      .meta({
        description:
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
        examples: [0],
      })
      .exactOptional(),
    properties: ChargeObjectPropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }).exactOptional(),
    filters: z
      .array(ChargeFilterInputSchema)
      .meta({
        description:
          'List of filters used to apply differentiated pricing based on additional event properties.',
      })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
    applied_pricing_unit: z
      .object({
        code: z
          .string()
          .meta({ description: 'The code of the pricing unit.', examples: ['credits'] })
          .exactOptional(),
        conversion_rate: z
          .string()
          .meta({
            description:
              "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
            examples: ['0.5'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The pricing unit to apply to the charge.' })
      .exactOptional(),
  })
  .meta({ description: 'Properties of a charge that can be overridden at the subscription level.' })

export type ChargeOverridableInput = z.infer<typeof ChargeOverridableInputSchema>

export const ChargeInputSchema = z.intersection(
  ChargeOverridableInputSchema,
  z.object({
    billable_metric_id: z
      .uuid()
      .meta({
        description: 'Unique identifier of the billable metric created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Unique code identifying the charge within the plan.',
        examples: ['api_requests_charge'],
      })
      .exactOptional(),
    charge_model: ChargeModelEnumSchema.exactOptional(),
    pay_in_advance: z
      .boolean()
      .meta({
        description:
          'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
        examples: [false],
      })
      .exactOptional(),
    invoiceable: z
      .boolean()
      .meta({
        description:
          'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
        examples: [true],
      })
      .exactOptional(),
    regroup_paid_fees: z
      .literal('invoice')
      .nullable()
      .meta({
        description:
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        examples: [null],
      })
      .exactOptional(),
    prorated: z
      .boolean()
      .meta({
        description:
          'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
        examples: [false],
      })
      .exactOptional(),
    accepts_target_wallet: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
        examples: [false],
      })
      .exactOptional(),
  }),
)

export type ChargeInput = z.infer<typeof ChargeInputSchema>

export const ChargeCreateInputSchema = z.object({
  charge: z.intersection(
    z.intersection(ChargeInputSchema, z.any()),
    z.object({
      cascade_updates: z
        .boolean()
        .meta({
          description:
            'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
})

export type ChargeCreateInput = z.infer<typeof ChargeCreateInputSchema>

export const ChargeSchema = z.object({ charge: ChargeObjectSchema })

export type Charge = z.infer<typeof ChargeSchema>

export const ChargeUpdateInputSchema = z.object({
  charge: z.intersection(
    ChargeInputSchema,
    z.object({
      cascade_updates: z
        .boolean()
        .meta({
          description:
            'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
})

export type ChargeUpdateInput = z.infer<typeof ChargeUpdateInputSchema>

export const ChargeDeleteInputSchema = z.object({
  charge: z
    .object({
      cascade_updates: z
        .boolean()
        .meta({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          examples: [true],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChargeDeleteInput = z.infer<typeof ChargeDeleteInputSchema>

export const ChargeFilterFullObjectSchema = z
  .object({
    lago_id: z
      .uuid()
      .meta({
        description: 'Unique identifier of the charge filter, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    charge_code: z
      .string()
      .meta({
        description: 'Unique code identifying the charge this filter belongs to.',
        examples: ['api_requests_charge'],
      }),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      }),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }),
    values: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      }),
  })
  .meta({
    description:
      'Charge filter values used to apply differentiated pricing based on additional event properties.',
  })

export type ChargeFilterFullObject = z.infer<typeof ChargeFilterFullObjectSchema>

export const ChargeFiltersPaginatedSchema = z.object({
  filters: z.array(ChargeFilterFullObjectSchema),
  meta: PaginationMetaSchema,
})

export type ChargeFiltersPaginated = z.infer<typeof ChargeFiltersPaginatedSchema>

export const ChargeFilterCreateInputSchema = z.object({
  filter: z.object({
    cascade_updates: z
      .boolean()
      .meta({
        description:
          'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        examples: [true],
      })
      .exactOptional(),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      })
      .exactOptional(),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }).exactOptional(),
    values: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      }),
  }),
})

export type ChargeFilterCreateInput = z.infer<typeof ChargeFilterCreateInputSchema>

export const ChargeFilterResponseSchema = z.object({ filter: ChargeFilterFullObjectSchema })

export type ChargeFilterResponse = z.infer<typeof ChargeFilterResponseSchema>

export const ChargeFilterUpdateInputSchema = z.object({
  filter: z.object({
    cascade_updates: z
      .boolean()
      .meta({
        description:
          'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
        examples: [true],
      })
      .exactOptional(),
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      })
      .exactOptional(),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the charge.',
    }).exactOptional(),
    values: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      })
      .exactOptional(),
  }),
})

export type ChargeFilterUpdateInput = z.infer<typeof ChargeFilterUpdateInputSchema>

export const ChargeFilterDeleteInputSchema = z.object({
  filter: z
    .object({
      cascade_updates: z
        .boolean()
        .meta({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          examples: [true],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChargeFilterDeleteInput = z.infer<typeof ChargeFilterDeleteInputSchema>

export const FixedChargesPaginatedSchema = z.object({
  fixed_charges: z.array(FixedChargeObjectSchema),
  meta: PaginationMetaSchema,
})

export type FixedChargesPaginated = z.infer<typeof FixedChargesPaginatedSchema>

export const FixedChargeOverridableInputSchema = z
  .object({
    invoice_display_name: z
      .string()
      .nullable()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
        examples: ['Setup Fee'],
      })
      .exactOptional(),
    units: z
      .string()
      .meta({ description: 'The quantity of units for the fixed charge.', examples: ['1.0'] })
      .exactOptional(),
    apply_units_immediately: z
      .boolean()
      .meta({
        description:
          'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
        examples: [false],
      })
      .exactOptional(),
    properties: ChargePropertiesSchema.meta({
      description: 'List of all thresholds utilized for calculating the fixed charge.',
    }).exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
  })
  .meta({
    description: 'Properties of a fixed charge that can be overridden at the subscription level.',
  })

export type FixedChargeOverridableInput = z.infer<typeof FixedChargeOverridableInputSchema>

export const FixedChargeModelEnumSchema = z
  .enum(['standard', 'graduated', 'volume'])
  .meta({
    description:
      'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
  })

export type FixedChargeModelEnum = z.infer<typeof FixedChargeModelEnumSchema>

export const FixedChargeInputSchema = z.intersection(
  FixedChargeOverridableInputSchema,
  z.object({
    add_on_id: z
      .uuid()
      .meta({
        description:
          'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      })
      .exactOptional(),
    add_on_code: z
      .string()
      .meta({
        description:
          'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
        examples: ['setup_fee'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Unique code identifying the fixed charge within the plan.',
        examples: ['setup_fee_charge'],
      })
      .exactOptional(),
    charge_model: FixedChargeModelEnumSchema.exactOptional(),
    pay_in_advance: z
      .boolean()
      .meta({
        description:
          'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
        examples: [true],
      })
      .exactOptional(),
    prorated: z
      .boolean()
      .meta({
        description:
          'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
        examples: [false],
      })
      .exactOptional(),
  }),
)

export type FixedChargeInput = z.infer<typeof FixedChargeInputSchema>

export const FixedChargeCreateInputSchema = z.object({
  fixed_charge: z.intersection(
    z.intersection(FixedChargeInputSchema, z.any()),
    z.object({
      cascade_updates: z
        .boolean()
        .meta({
          description:
            'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
})

export type FixedChargeCreateInput = z.infer<typeof FixedChargeCreateInputSchema>

export const FixedChargeSchema = z.object({ fixed_charge: FixedChargeObjectSchema })

export type FixedCharge = z.infer<typeof FixedChargeSchema>

export const FixedChargeUpdateInputSchema = z.object({
  fixed_charge: z.intersection(
    FixedChargeInputSchema,
    z.object({
      cascade_updates: z
        .boolean()
        .meta({
          description:
            'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          examples: [true],
        })
        .exactOptional(),
    }),
  ),
})

export type FixedChargeUpdateInput = z.infer<typeof FixedChargeUpdateInputSchema>

export const FixedChargeDeleteInputSchema = z.object({
  fixed_charge: z
    .object({
      cascade_updates: z
        .boolean()
        .meta({
          description: 'When set to `true`, the deletion will be cascaded to the children plans.',
          examples: [true],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type FixedChargeDeleteInput = z.infer<typeof FixedChargeDeleteInputSchema>

export const QuoteBaseObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the quote, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  number: z
    .string()
    .meta({
      description: 'The unique number assigned to the quote by Lago.',
      examples: ['QT-2026-0001'],
    }),
  order_type: QuoteOrderTypeEnumSchema,
  lago_customer_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the customer the quote is addressed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_subscription_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the quote was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the quote was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
})

export type QuoteBaseObject = z.infer<typeof QuoteBaseObjectSchema>

export const QuoteVersionStatusEnumSchema = z
  .enum(['draft', 'approved', 'voided'])
  .meta({
    description:
      'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
    examples: ['draft'],
  })

export type QuoteVersionStatusEnum = z.infer<typeof QuoteVersionStatusEnumSchema>

export const QuoteVersionVoidReasonEnumSchema = z
  .enum(['manual', 'superseded', 'cascade_of_expired', 'cascade_of_voided'])
  .nullable()
  .meta({
    description:
      'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
    examples: ['manual'],
  })

export type QuoteVersionVoidReasonEnum = z.infer<typeof QuoteVersionVoidReasonEnumSchema>

export const QuoteVersionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the quote version, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_quote_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the quote the version belongs to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  version: z
    .int()
    .meta({
      description:
        'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
      examples: [1],
    }),
  status: QuoteVersionStatusEnumSchema,
  currency: CurrencyOrNullSchema.meta({ description: 'The currency the version is quoted in.' }),
  billing_entity_code: z
    .string()
    .nullable()
    .meta({
      description:
        "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
      examples: ['acme_corp'],
    }),
  void_reason: QuoteVersionVoidReasonEnumSchema,
  approved_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  voided_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the version was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the version was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
})

export type QuoteVersionObject = z.infer<typeof QuoteVersionObjectSchema>

export const QuoteObjectSchema = z.intersection(
  QuoteBaseObjectSchema,
  z.object({
    current_version: z
      .xor([QuoteVersionObjectSchema, z.null()])
      .meta({
        description:
          'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
      }),
  }),
)

export type QuoteObject = z.infer<typeof QuoteObjectSchema>

export const QuotesPaginatedSchema = z.object({
  quotes: z.array(QuoteObjectSchema),
  meta: PaginationMetaSchema,
})

export type QuotesPaginated = z.infer<typeof QuotesPaginatedSchema>

export const QuoteOwnerObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the user owning the quote, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  email: z
    .email()
    .nullable()
    .meta({
      description: 'The email address of the user owning the quote.',
      examples: ['sales@getlago.com'],
    }),
})

export type QuoteOwnerObject = z.infer<typeof QuoteOwnerObjectSchema>

export const QuoteObjectExtendedSchema = z.intersection(
  QuoteObjectSchema,
  z.object({
    owners: z
      .array(QuoteOwnerObjectSchema)
      .meta({ description: 'The users of the organization responsible for the quote.' }),
  }),
)

export type QuoteObjectExtended = z.infer<typeof QuoteObjectExtendedSchema>

export const QuoteSchema = z.object({ quote: QuoteObjectExtendedSchema })

export type Quote = z.infer<typeof QuoteSchema>

export const QuoteVersionsPaginatedSchema = z.object({
  quote_versions: z.array(QuoteVersionObjectSchema),
  meta: PaginationMetaSchema,
})

export type QuoteVersionsPaginated = z.infer<typeof QuoteVersionsPaginatedSchema>

export const QuoteVersionObjectExtendedSchema = z.intersection(
  QuoteVersionObjectSchema,
  z.object({
    content: z
      .string()
      .nullable()
      .meta({
        description:
          'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
        examples: ['<h1>Quote QT-2026-0001</h1><p>Prepared for Acme Corp.</p>'],
      }),
    billing_items: QuoteBillingItemsSchema,
  }),
)

export type QuoteVersionObjectExtended = z.infer<typeof QuoteVersionObjectExtendedSchema>

export const QuoteVersionSchema = z.object({ quote_version: QuoteVersionObjectExtendedSchema })

export type QuoteVersion = z.infer<typeof QuoteVersionSchema>

export const QuoteVersionApproveInputSchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
        examples: ['2026-06-30T23:59:59Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters available when approving a quote version.' })

export type QuoteVersionApproveInput = z.infer<typeof QuoteVersionApproveInputSchema>

export const PlanOverridesObjectSchema = z
  .object({
    amount_cents: z
      .int()
      .meta({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      })
      .exactOptional(),
    amount_currency: CurrencySchema.meta({
      description:
        "The currency of the plan. It indicates the monetary unit in which the plan's cost, including taxes and usage-based charges, is expressed.",
      examples: ['USD'],
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description on the plan.',
        examples: ['Plan for early stage startups.'],
      })
      .exactOptional(),
    invoice_display_name: z
      .string()
      .meta({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        examples: ['Startup plan'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the plan.', examples: ['Startup'] })
      .exactOptional(),
    tax_codes: TaxCodesSchema.exactOptional(),
    trial_period: z
      .number()
      .meta({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        examples: [5],
      })
      .exactOptional(),
    minimum_commitment: MinimumCommitmentInputSchema.exactOptional(),
    charges: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the charge created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          billable_metric_id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the billable metric created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description: 'Unique code identifying the charge within the plan.',
              examples: ['api_requests_charge'],
            })
            .exactOptional(),
          charge_model: ChargeModelEnumSchema.exactOptional(),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            })
            .exactOptional(),
          min_amount_cents: z
            .int()
            .meta({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              examples: [0],
            })
            .exactOptional(),
          properties: ChargeObjectPropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the charge.',
          }).exactOptional(),
          filters: z
            .array(ChargeFilterInputSchema)
            .meta({
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            })
            .exactOptional(),
          tax_codes: TaxCodesSchema.exactOptional(),
          applied_pricing_unit: z
            .object({
              code: z
                .string()
                .meta({ description: 'The code of the pricing unit.', examples: ['credits'] })
                .exactOptional(),
              conversion_rate: z
                .string()
                .meta({
                  description:
                    "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                  examples: ['0.5'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Updates the pricing unit conversion rate for this charge. Only applies if the charge has applied pricing unit.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Additional usage-based charges for this plan.' })
      .exactOptional(),
    fixed_charges: z
      .array(
        z.object({
          id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the fixed charge created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          invoice_display_name: z
            .string()
            .meta({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup fee'],
            })
            .exactOptional(),
          units: z
            .number()
            .default(0)
            .meta({
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              examples: [1],
            })
            .exactOptional(),
          apply_units_immediately: z
            .boolean()
            .meta({
              description:
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
              examples: [true],
            })
            .exactOptional(),
          properties: FixedChargePropertiesSchema.meta({
            description: 'List of all thresholds utilized for calculating the fixed charge.',
          }).exactOptional(),
          tax_codes: TaxCodesSchema.meta({
            description: 'List of taxes applied to the fixed charge.',
          }).exactOptional(),
        }),
      )
      .meta({
        description:
          'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
      })
      .exactOptional(),
    usage_thresholds: z
      .array(UsageThresholdInputSchema)
      .meta({
        description:
          '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Based plan overrides.' })

export type PlanOverridesObject = z.infer<typeof PlanOverridesObjectSchema>

export const SubscriptionActivationRuleInputSchema = z.object({
  type: z
    .literal('payment')
    .meta({
      description:
        'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
      examples: ['payment'],
    }),
  timeout_hours: z
    .int()
    .meta({
      description:
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
      examples: [48],
    })
    .exactOptional(),
})

export type SubscriptionActivationRuleInput = z.infer<typeof SubscriptionActivationRuleInputSchema>

export const SubscriptionCreateInputSchema = z.object({
  authorization: z
    .object({
      amount_cents: z
        .int()
        .meta({ description: 'The amount of the authorization in cents.', examples: [1000] }),
      amount_currency: z
        .string()
        .meta({ description: 'The currency of the authorization.', examples: ['USD'] }),
    })
    .meta({
      description:
        "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
    })
    .exactOptional(),
  subscription: z.object({
    billing_entity_code: z
      .string()
      .meta({
        description:
          'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
        examples: ['default'],
      })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    plan_code: z
      .string()
      .meta({
        description:
          'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
        examples: ['premium'],
      }),
    name: z
      .string()
      .meta({
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        examples: ['Repository A'],
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
        examples: ['my_sub_1234567890'],
      }),
    billing_time: z
      .enum(['calendar', 'anniversary'])
      .meta({
        description:
          'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
        examples: ['anniversary'],
      })
      .exactOptional(),
    ending_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        examples: ['2022-10-08T00:00:00Z'],
      })
      .exactOptional(),
    subscription_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      })
      .exactOptional(),
    plan_overrides: PlanOverridesObjectSchema.meta({
      description:
        'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
    }).exactOptional(),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing subscription payments.',
    }).exactOptional(),
    consolidate_invoice: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        examples: [true],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        examples: ['PO-123'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
      })
      .exactOptional(),
    progressive_billing_disabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
        examples: [true],
      })
      .exactOptional(),
    usage_thresholds: z
      .array(UsageThresholdInputSchema)
      .meta({
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
      })
      .exactOptional(),
    activation_rules: z
      .array(SubscriptionActivationRuleInputSchema)
      .meta({
        description:
          "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
      })
      .exactOptional(),
  }),
})

export type SubscriptionCreateInput = z.infer<typeof SubscriptionCreateInputSchema>

export const SubscriptionEntitlementPrivilegeObjectSchema = z.intersection(
  FeaturePrivilegeObjectSchema,
  z.object({
    value: z
      .xor([
        z.int().meta({ description: 'Value for integer type privileges' }),
        z.boolean().meta({ description: 'Value for boolean type privileges' }),
        z.string().meta({ description: 'Value for string or select type privileges' }),
      ])
      .meta({
        description:
          "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
        examples: [10],
      }),
    plan_value: z
      .xor([
        z.int().meta({ description: 'Value for integer type privileges' }),
        z.boolean().meta({ description: 'Value for boolean type privileges' }),
        z.string().meta({ description: 'Value for string or select type privileges' }),
        z.null().meta({ description: 'No plan value set' }),
      ])
      .meta({
        description:
          "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
        examples: [10],
      }),
    override_value: z
      .xor([
        z.int().meta({ description: 'Value for integer type privileges' }),
        z.boolean().meta({ description: 'Value for boolean type privileges' }),
        z.string().meta({ description: 'Value for string or select type privileges' }),
        z.null().meta({ description: 'No override value set' }),
      ])
      .meta({
        description:
          "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
        examples: [10],
      }),
  }),
)

export type SubscriptionEntitlementPrivilegeObject = z.infer<
  typeof SubscriptionEntitlementPrivilegeObjectSchema
>

export const SubscriptionEntitlementObjectSchema = z.object({
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
  name: z
    .string()
    .nullable()
    .meta({
      description: 'Name of the feature. Max 255 characters.',
      examples: ['Number of seats'],
    }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Description of the feature. Max 600 characters.',
      examples: ['Number of users of the account'],
    }),
  privileges: z.array(SubscriptionEntitlementPrivilegeObjectSchema).meta({
    description:
      'Privileges associated with this feature. Each privilege shows the plan value and any subscription override.',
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
  overrides: z
    .any()
    .meta({
      description:
        'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
      examples: [{ max: 15, provider: 'okta' }],
    }),
})

export type SubscriptionEntitlementObject = z.infer<typeof SubscriptionEntitlementObjectSchema>

export const SubscriptionObjectExtendedSchema = z.intersection(
  SubscriptionObjectSchema,
  z.object({
    plan: PlanObjectSchema.exactOptional(),
    applicable_usage_thresholds: z
      .array(ApplicableUsageThresholdSchema)
      .meta({
        description:
          'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
      })
      .exactOptional(),
    entitlements: z
      .array(SubscriptionEntitlementObjectSchema)
      .meta({
        description:
          'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
      })
      .exactOptional(),
  }),
)

export type SubscriptionObjectExtended = z.infer<typeof SubscriptionObjectExtendedSchema>

export const SubscriptionExtendedSchema = z.object({
  subscription: SubscriptionObjectExtendedSchema,
  authorization: z
    .object({
      id: z
        .string()
        .meta({
          description: 'The identifier of the Stripe payment intent.',
          examples: ['pi_1a901a901a901a901a901a90'],
        }),
      object: z
        .string()
        .meta({
          description: 'The Stripe object type. Always `payment_intent`.',
          examples: ['payment_intent'],
        }),
      amount: z.int().meta({ description: 'The authorized amount, in cents.', examples: [5000] }),
      amount_capturable: z
        .int()
        .meta({
          description: 'The amount that can still be captured from the authorization, in cents.',
          examples: [5000],
        }),
      status: z
        .string()
        .meta({
          description:
            'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
          examples: ['requires_capture'],
        }),
    })
    .meta({
      description:
        'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
    })
    .exactOptional(),
})

export type SubscriptionExtended = z.infer<typeof SubscriptionExtendedSchema>

export const SubscriptionUpdateInputSchema = z.object({
  status: z
    .enum(['active', 'pending'])
    .meta({
      description:
        'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
      examples: ['active'],
    })
    .exactOptional(),
  subscription: z.object({
    name: z
      .string()
      .nullable()
      .meta({
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        examples: ['Repository B'],
      })
      .exactOptional(),
    ending_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        examples: ['2022-10-08T00:00:00Z'],
      })
      .exactOptional(),
    subscription_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      })
      .exactOptional(),
    plan_overrides: PlanOverridesObjectSchema.meta({
      description:
        'Overrides applied to the plan for this subscription. A units-only `fixed_charges` override is recorded as a per-subscription unit override without creating a plan override; any other override creates a plan override for the subscription. See `fixed_charges` for the exact rule.',
    }).exactOptional(),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing subscription payments.',
    }).exactOptional(),
    consolidate_invoice: z
      .boolean()
      .meta({
        description:
          "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
        examples: [false],
      })
      .exactOptional(),
    billing_entity_code: z
      .string()
      .meta({
        description:
          'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
        examples: ['default'],
      })
      .exactOptional(),
    on_termination_credit_note: z
      .enum(['credit', 'refund', 'offset', 'skip'])
      .meta({
        description:
          'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
        examples: ['credit'],
      })
      .exactOptional(),
    on_termination_invoice: z
      .enum(['generate', 'skip'])
      .meta({
        description:
          'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
        examples: ['generate'],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        examples: ['PO-123'],
      })
      .exactOptional(),
    payment_term: z
      .xor([PaymentTermObjectSchema, z.null()])
      .meta({
        description:
          "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
      })
      .exactOptional(),
    progressive_billing_disabled: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
        examples: [true],
      })
      .exactOptional(),
    usage_thresholds: z
      .array(UsageThresholdInputSchema)
      .meta({
        description:
          'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
      })
      .exactOptional(),
    activation_rules: z
      .array(SubscriptionActivationRuleInputSchema)
      .meta({
        description:
          'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
      })
      .exactOptional(),
  }),
})

export type SubscriptionUpdateInput = z.infer<typeof SubscriptionUpdateInputSchema>

export const LifetimeUsageThresholdObjectSchema = z.object({
  amount_cents: z
    .int()
    .meta({ description: 'The usage threshold amount in cents.', examples: [100] }),
  completion_ratio: z
    .number()
    .meta({ description: 'The completion ratio of the usage threshold.', examples: [0.5] }),
  reached_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
      examples: ['2024-01-01T00:00:00Z'],
    }),
})

export type LifetimeUsageThresholdObject = z.infer<typeof LifetimeUsageThresholdObjectSchema>

export const LifetimeUsageObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_subscription_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  external_historical_usage_amount_cents: z
    .int()
    .meta({
      description:
        'The historical usage amount in cents for the subscription (provided by your own application).',
      examples: [100],
    }),
  invoiced_usage_amount_cents: z
    .int()
    .meta({
      description: 'The total invoiced usage amount in cents for the subscription.',
      examples: [100],
    }),
  current_usage_amount_cents: z
    .int()
    .meta({
      description:
        'The current usage amount in cents for the subscription on the current billing period.',
      examples: [100],
    }),
  from_datetime: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
      examples: ['2024-01-01T00:00:00Z'],
    }),
  to_datetime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
      examples: ['2024-12-31T23:59:59Z'],
    }),
  usage_thresholds: z
    .array(LifetimeUsageThresholdObjectSchema)
    .meta({
      description:
        'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
    })
    .exactOptional(),
})

export type LifetimeUsageObject = z.infer<typeof LifetimeUsageObjectSchema>

export const LifetimeUsageSchema = z.object({ lifetime_usage: LifetimeUsageObjectSchema })

export type LifetimeUsage = z.infer<typeof LifetimeUsageSchema>

export const LifetimeUsageInputSchema = z.object({
  lifetime_usage: z.object({
    external_historical_usage_amount_cents: z
      .int()
      .meta({
        description:
          'The historical usage amount in cents for the subscription (provided by your own application).',
        examples: [100],
      }),
  }),
})

export type LifetimeUsageInput = z.infer<typeof LifetimeUsageInputSchema>

export const AlertObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .meta({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['sub_1234567890'],
    }),
  lago_wallet_id: z
    .null()
    .meta({
      description:
        'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    }),
  wallet_code: z
    .null()
    .meta({
      description:
        'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    }),
  billable_metric: z
    .xor([BillableMetricObjectSchema, z.null()])
    .meta({
      description:
        'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
    }),
  alert_type: z
    .enum([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
    ])
    .meta({
      description: 'The type of alert.',
      examples: ['billable_metric_current_usage_amount'],
    }),
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the alert.',
      examples: ['storage_threshold_alert'],
    }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] }),
  direction: z
    .enum(['increasing', 'decreasing'])
    .meta({
      description:
        'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
      examples: ['increasing'],
    }),
  previous_value: z
    .string()
    .meta({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
      examples: ['1000.0'],
    }),
  last_processed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
      examples: ['2025-05-19T10:04:21Z'],
    }),
  thresholds: z
    .array(AlertThresholdObjectSchema)
    .meta({ description: 'Array of thresholds associated with the alert.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the alert was created.',
      examples: ['2025-03-20T10:00:00Z'],
    }),
})

export type AlertObject = z.infer<typeof AlertObjectSchema>

export const AlertsSchema = z.object({
  alerts: z.array(AlertObjectSchema),
  meta: PaginationMetaSchema.exactOptional(),
})

export type Alerts = z.infer<typeof AlertsSchema>

export const AlertCreateInputSchema = z.object({
  alert: z.intersection(
    AlertBaseInputSchema,
    z
      .looseObject({
        alert_type: z
          .enum([
            'current_usage_amount',
            'billable_metric_current_usage_amount',
            'billable_metric_current_usage_units',
            'lifetime_usage_amount',
            'billable_metric_lifetime_usage_units',
          ])
          .meta({
            description: 'The type of alert.',
            examples: ['billable_metric_current_usage_amount'],
          }),
        code: z
          .string()
          .meta({
            description: 'Unique code used to identify the alert.',
            examples: ['storage_threshold_alert'],
          }),
        billable_metric_code: z
          .string()
          .nullable()
          .meta({
            description:
              'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
            examples: ['storage_usage'],
          })
          .exactOptional(),
      })
      .refine((val) => ['thresholds'].every((key) => key in val)),
  ),
})

export type AlertCreateInput = z.infer<typeof AlertCreateInputSchema>

export const AlertBatchCreateInputSchema = z.object({
  alerts: z
    .array(
      z.intersection(
        AlertBaseInputSchema,
        z
          .looseObject({
            alert_type: z
              .enum([
                'current_usage_amount',
                'billable_metric_current_usage_amount',
                'billable_metric_current_usage_units',
                'lifetime_usage_amount',
                'billable_metric_lifetime_usage_units',
              ])
              .meta({
                description: 'The type of alert.',
                examples: ['billable_metric_current_usage_amount'],
              }),
            code: z
              .string()
              .meta({
                description: 'Unique code used to identify the alert.',
                examples: ['storage_threshold_alert'],
              }),
            billable_metric_code: z
              .string()
              .nullable()
              .meta({
                description:
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                examples: ['storage_usage'],
              })
              .exactOptional(),
          })
          .refine((val) => ['thresholds'].every((key) => key in val)),
      ),
    )
    .meta({
      description:
        'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
    }),
})

export type AlertBatchCreateInput = z.infer<typeof AlertBatchCreateInputSchema>

export const AlertSchema = z.object({ alert: AlertObjectSchema })

export type Alert = z.infer<typeof AlertSchema>

export const AlertUpdateInputSchema = z.object({
  alert: z.intersection(
    AlertBaseInputSchema,
    z.object({
      billable_metric_code: z
        .string()
        .nullable()
        .meta({
          description:
            'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
          examples: ['storage_usage'],
        })
        .exactOptional(),
    }),
  ),
})

export type AlertUpdateInput = z.infer<typeof AlertUpdateInputSchema>

export const SubscriptionEntitlementsSchema = z.object({
  entitlements: z.array(SubscriptionEntitlementObjectSchema),
})

export type SubscriptionEntitlements = z.infer<typeof SubscriptionEntitlementsSchema>

export const SubscriptionChargeOverrideSchema = z.object({ charge: ChargeOverridableInputSchema })

export type SubscriptionChargeOverride = z.infer<typeof SubscriptionChargeOverrideSchema>

export const SubscriptionFixedChargeOverrideSchema = z.object({
  fixed_charge: FixedChargeOverridableInputSchema,
})

export type SubscriptionFixedChargeOverride = z.infer<typeof SubscriptionFixedChargeOverrideSchema>

export const TaxesPaginatedSchema = z.object({
  taxes: z.array(TaxObjectSchema),
  meta: PaginationMetaSchema,
})

export type TaxesPaginated = z.infer<typeof TaxesPaginatedSchema>

export const TaxBaseInputSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the tax.', examples: ['TVA'] })
    .exactOptional(),
  code: z
    .string()
    .meta({
      description: 'Unique code used to identify the tax associated with the API request.',
      examples: ['french_standard_vat'],
    })
    .exactOptional(),
  rate: z
    .union([z.string().regex(/^[0-9]+.?[0-9]*$/), z.number()])
    .meta({
      description: 'The percentage rate of the tax. Accepts a number or a decimal string.',
      examples: ['20.0'],
    })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Internal description of the tax.', examples: ['French standard VAT'] })
    .exactOptional(),
  applied_to_organization: z
    .boolean()
    .meta({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      examples: [true],
      deprecated: true,
    })
    .exactOptional(),
})

export type TaxBaseInput = z.infer<typeof TaxBaseInputSchema>

export const TaxCreateInputSchema = z.object({ tax: TaxBaseInputSchema })

export type TaxCreateInput = z.infer<typeof TaxCreateInputSchema>

export const TaxSchema = z.object({ tax: TaxObjectSchema })

export type Tax = z.infer<typeof TaxSchema>

export const TaxUpdateInputSchema = z.object({ tax: TaxBaseInputSchema })

export type TaxUpdateInput = z.infer<typeof TaxUpdateInputSchema>

export const UsageAttributionTypeRoleEnumSchema = z
  .enum(['hierarchical', 'flat'])
  .meta({
    description:
      'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
    examples: ['hierarchical'],
  })

export type UsageAttributionTypeRoleEnum = z.infer<typeof UsageAttributionTypeRoleEnumSchema>

export const UsageAttributionTypeObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the usage attribution type, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  code: z
    .string()
    .meta({
      description:
        'Unique code used to identify the usage attribution type within the organization.',
      examples: ['team'],
    }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the usage attribution type.', examples: ['Team'] }),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Description of the usage attribution type.',
      examples: ['Team that consumed the usage.'],
    }),
  attribution_keys: z
    .array(z.string())
    .meta({
      description:
        'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
      examples: [['team', 'team_id']],
    }),
  role: UsageAttributionTypeRoleEnumSchema,
  lago_parent_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  parent_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code of the parent usage attribution type. It is `null` when the type has no parent.',
      examples: ['department'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Creation date of the usage attribution type, in UTC.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Date of the last update of the usage attribution type, in UTC.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
})

export type UsageAttributionTypeObject = z.infer<typeof UsageAttributionTypeObjectSchema>

export const UsageAttributionTypesPaginatedSchema = z.object({
  usage_attribution_types: z.array(UsageAttributionTypeObjectSchema),
  meta: PaginationMetaSchema,
})

export type UsageAttributionTypesPaginated = z.infer<typeof UsageAttributionTypesPaginatedSchema>

export const UsageAttributionTypeBaseInputSchema = z.object({
  code: z
    .string()
    .max(255)
    .meta({
      description:
        'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
      examples: ['team'],
    })
    .exactOptional(),
  name: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Name of the usage attribution type.', examples: ['Team'] })
    .exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({
      description: 'Description of the usage attribution type.',
      examples: ['Team that consumed the usage.'],
    })
    .exactOptional(),
  attribution_keys: z
    .array(z.string().max(255))
    .min(1)
    .max(4)
    .meta({
      description:
        'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
      examples: [['team', 'team_id']],
    })
    .exactOptional(),
  role: UsageAttributionTypeRoleEnumSchema.meta({
    description:
      'Role of the usage attribution type. A `flat` type cannot have a parent, and a type with children cannot become `flat`. Once usage is attributed to the type, the role cannot be changed.',
  }).exactOptional(),
  parent_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
      examples: ['department'],
    })
    .exactOptional(),
})

export type UsageAttributionTypeBaseInput = z.infer<typeof UsageAttributionTypeBaseInputSchema>

export const UsageAttributionTypeCreateInputSchema = z.object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeCreateInput = z.infer<typeof UsageAttributionTypeCreateInputSchema>

export const UsageAttributionTypeSchema = z.object({
  usage_attribution_type: UsageAttributionTypeObjectSchema,
})

export type UsageAttributionType = z.infer<typeof UsageAttributionTypeSchema>

export const UsageAttributionTypeUpdateInputSchema = z.object({
  usage_attribution_type: UsageAttributionTypeBaseInputSchema,
})

export type UsageAttributionTypeUpdateInput = z.infer<typeof UsageAttributionTypeUpdateInputSchema>

export const WalletCreateInputSchema = z.object({
  wallet: z.intersection(
    WalletBaseInputSchema,
    z
      .looseObject({
        external_customer_id: z
          .string()
          .meta({
            description:
              'The customer external unique identifier (provided by your own application)',
            examples: ['hooli_1234'],
          }),
      })
      .refine((val) => ['rate_amount'].every((key) => key in val)),
  ),
})

export type WalletCreateInput = z.infer<typeof WalletCreateInputSchema>

export const WalletTransactionCreateInputSchema = z.object({
  wallet_transaction: z.object({
    wallet_id: z
      .uuid()
      .meta({
        description:
          "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
        examples: ["Tokens for models 'high-fidelity-boost'"],
      })
      .exactOptional(),
    paid_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({ description: 'The number of paid credits.', examples: ['20.0'] })
      .exactOptional(),
    granted_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({ description: 'The number of free granted credits.', examples: ['10.0'] })
      .exactOptional(),
    voided_credits: z
      .string()
      .regex(/^[0-9]+.?[0-9]*$/)
      .nullable()
      .meta({ description: 'The number of voided credits.', examples: ['5.0'] })
      .exactOptional(),
    voided_transaction_id: z
      .uuid()
      .nullable()
      .meta({
        description:
          'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      })
      .exactOptional(),
    priority: z
      .int()
      .min(1)
      .max(50)
      .meta({
        description:
          'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        examples: [50],
      })
      .exactOptional(),
    invoice_requires_successful_payment: z
      .boolean()
      .meta({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        examples: [false],
      })
      .exactOptional(),
    ignore_paid_top_up_limits: z
      .boolean()
      .meta({
        description:
          'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
        examples: [false],
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .nullable()
      .meta({
        description:
          "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
        examples: ['PO-123'],
      })
      .exactOptional(),
    invoice_custom_section: InvoiceCustomSectionInputSchema.exactOptional(),
    payment_method: PaymentMethodReferenceSchema.meta({
      description: 'Optional payment method to use for processing the wallet transaction payment.',
    }).exactOptional(),
    metadata: z
      .array(
        z.object({
          key: z
            .string()
            .meta({ description: 'The unique identifier for the attribute.' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'The value associated with the key.' })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
        examples: [
          [
            { key: 'example key', value: 'example value' },
            { key: 'another key', value: 'another value' },
          ],
        ],
      })
      .exactOptional(),
  }),
})

export type WalletTransactionCreateInput = z.infer<typeof WalletTransactionCreateInputSchema>

export const WalletTransactionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_wallet_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  billing_entity_code: z
    .string()
    .meta({
      description:
        "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
      examples: ['default'],
    }),
  lago_invoice_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_credit_note_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_voided_invoice_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  status: z
    .enum(['pending', 'settled', 'failed'])
    .meta({
      description:
        'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
      examples: ['settled'],
    }),
  source: z
    .enum(['manual', 'interval', 'threshold'])
    .meta({
      description:
        'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
      examples: ['manual'],
    }),
  transaction_status: z
    .enum(['purchased', 'granted', 'voided', 'invoiced'])
    .meta({
      description:
        'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
      examples: ['purchased'],
    }),
  transaction_type: z
    .enum(['inbound', 'outbound'])
    .meta({
      description:
        'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
      examples: ['inbound'],
    }),
  amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The amount of credits based on the rate and the currency.',
      examples: ['10.0'],
    }),
  credit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The number of credits used in the wallet transaction.',
      examples: ['100.0'],
    }),
  invoice_requires_successful_payment: z
    .boolean()
    .meta({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      examples: [false],
    }),
  metadata: z
    .array(
      z.object({
        key: z
          .string()
          .meta({ description: 'The unique identifier for the attribute.' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'The value associated with the key.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
      examples: [
        [
          { key: 'example key', value: 'example value' },
          { key: 'another key', value: 'another value' },
        ],
      ],
    }),
  remaining_amount_cents: z
    .int()
    .nullable()
    .meta({
      description:
        'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
      examples: [5000],
    }),
  remaining_credit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .nullable()
    .meta({
      description:
        'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
      examples: ['5.0'],
    }),
  priority: z
    .int()
    .meta({
      description:
        'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
      examples: [50],
    }),
  settled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  failed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  name: z
    .string()
    .nullable()
    .meta({
      description:
        'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
      examples: ["Tokens for models 'high-fidelity-boost'"],
    }),
  applied_invoice_custom_sections: z
    .array(AppliedInvoiceCustomSectionObjectSchema)
    .meta({
      description:
        'The invoice custom sections applied to invoices generated by this wallet transaction.',
    })
    .exactOptional(),
  payment_method: PaymentMethodReferenceSchema.meta({
    description:
      'The payment method assigned to this wallet transaction for processing the payment.',
  }),
  purchase_order_number: z
    .string()
    .nullable()
    .meta({
      description:
        "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
      examples: ['PO-123'],
    }),
})

export type WalletTransactionObject = z.infer<typeof WalletTransactionObjectSchema>

export const WalletTransactionsSchema = z.object({
  wallet_transactions: z.array(WalletTransactionObjectSchema),
})

export type WalletTransactions = z.infer<typeof WalletTransactionsSchema>

export const WalletTransactionSchema = z.object({
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransaction = z.infer<typeof WalletTransactionSchema>

export const WalletTransactionPaymentUrlSchema = z
  .object({
    wallet_transaction_payment_details: z.object({
      lago_customer_id: z
        .string()
        .meta({
          description:
            "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      lago_wallet_transaction_id: z
        .string()
        .meta({
          description:
            "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
          examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
        }),
      external_customer_id: z
        .string()
        .meta({
          description: 'The customer external unique identifier (provided by your own application)',
          examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
        }),
      payment_provider: z
        .string()
        .meta({
          description: 'The Payment Provider name linked to the Customer.',
          examples: ['stripe'],
        }),
      payment_url: z
        .string()
        .meta({
          description: 'The generated Payment URL for the Wallet transaction.',
          examples: ['https://foo.bar'],
        }),
    }),
  })
  .meta({ description: 'The payment details generated for a wallet transaction.' })

export type WalletTransactionPaymentUrl = z.infer<typeof WalletTransactionPaymentUrlSchema>

export const WalletTransactionConsumptionObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount consumed from the inbound wallet transaction, expressed in cents.',
      examples: [5000],
    }),
  credit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The amount consumed from the inbound wallet transaction, expressed in credits.',
      examples: ['5.0'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionConsumptionObject = z.infer<
  typeof WalletTransactionConsumptionObjectSchema
>

export const WalletTransactionConsumptionsSchema = z.object({
  wallet_transaction_consumptions: z.array(WalletTransactionConsumptionObjectSchema),
})

export type WalletTransactionConsumptions = z.infer<typeof WalletTransactionConsumptionsSchema>

export const WalletTransactionConsumptionsPaginatedSchema = z.intersection(
  WalletTransactionConsumptionsSchema,
  z.object({ meta: PaginationMetaSchema }),
)

export type WalletTransactionConsumptionsPaginated = z.infer<
  typeof WalletTransactionConsumptionsPaginatedSchema
>

export const WalletTransactionFundingObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the wallet transaction funding within the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  amount_cents: z
    .int()
    .meta({
      description: 'The amount funded from the inbound wallet transaction, expressed in cents.',
      examples: [5000],
    }),
  credit_amount: z
    .string()
    .regex(/^[0-9]+.?[0-9]*$/)
    .meta({
      description: 'The amount funded from the inbound wallet transaction, expressed in credits.',
      examples: ['5.0'],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  wallet_transaction: WalletTransactionObjectSchema,
})

export type WalletTransactionFundingObject = z.infer<typeof WalletTransactionFundingObjectSchema>

export const WalletTransactionFundingsSchema = z.object({
  wallet_transaction_fundings: z.array(WalletTransactionFundingObjectSchema),
})

export type WalletTransactionFundings = z.infer<typeof WalletTransactionFundingsSchema>

export const WalletTransactionFundingsPaginatedSchema = z.intersection(
  WalletTransactionFundingsSchema,
  z.object({ meta: PaginationMetaSchema }),
)

export type WalletTransactionFundingsPaginated = z.infer<
  typeof WalletTransactionFundingsPaginatedSchema
>

export const WalletTransactionsPaginatedSchema = z.intersection(
  WalletTransactionsSchema,
  z.object({ meta: PaginationMetaSchema }),
)

export type WalletTransactionsPaginated = z.infer<typeof WalletTransactionsPaginatedSchema>

export const WebhookPublicKeyObjectSchema = z.object({
  public_key: z
    .string()
    .meta({
      description:
        'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
      examples: [
        'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
      ],
    }),
})

export type WebhookPublicKeyObject = z.infer<typeof WebhookPublicKeyObjectSchema>

export const WebhookPublicKeySchema = z.object({ webhook: WebhookPublicKeyObjectSchema })

export type WebhookPublicKey = z.infer<typeof WebhookPublicKeySchema>

export const WebhookEndpointSigningKeyObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the signing key, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  secret_key: z
    .string()
    .regex(/^whsec_/)
    .meta({
      description:
        'The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.',
      examples: ['whsec_ZmFrZS1zZWNyZXQtZm9yLWRvY3VtZW50YXRpb24tb25seQ=='],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
})

export type WebhookEndpointSigningKeyObject = z.infer<typeof WebhookEndpointSigningKeyObjectSchema>

export const WebhookEndpointObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  webhook_url: z
    .string()
    .meta({ description: 'The URL of the webhook endpoint.', examples: ['https://foo.bar'] }),
  signature_algo: z
    .enum(['jwt', 'hmac', 'standard_webhooks'])
    .meta({ description: 'The algorithm used to sign the webhook payload.', examples: ['hmac'] }),
  name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the webhook endpoint.', examples: ['EC2-production'] }),
  event_types: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
      examples: [['invoice.voided', 'customer.created']],
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  signing_keys: z
    .array(WebhookEndpointSigningKeyObjectSchema)
    .meta({
      description:
        'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
    })
    .exactOptional(),
})

export type WebhookEndpointObject = z.infer<typeof WebhookEndpointObjectSchema>

export const WebhookEndpointsPaginatedSchema = z.object({
  webhook_endpoints: z.array(WebhookEndpointObjectSchema),
  meta: PaginationMetaSchema,
})

export type WebhookEndpointsPaginated = z.infer<typeof WebhookEndpointsPaginatedSchema>

export const WebhookEndpointCreateInputSchema = z.object({
  webhook_endpoint: z.object({
    webhook_url: z
      .string()
      .meta({
        description:
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        examples: ['https://foo.bar'],
      }),
    signature_algo: z
      .enum(['jwt', 'hmac', 'standard_webhooks'])
      .nullable()
      .default('jwt')
      .meta({
        description:
          'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
        examples: ['hmac'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the webhook endpoint.', examples: ['EC2-production'] })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        examples: [['invoice.voided', 'customer.created']],
      })
      .exactOptional(),
  }),
})

export type WebhookEndpointCreateInput = z.infer<typeof WebhookEndpointCreateInputSchema>

export const WebhookEndpointSchema = z.object({ webhook_endpoint: WebhookEndpointObjectSchema })

export type WebhookEndpoint = z.infer<typeof WebhookEndpointSchema>

export const WebhookEndpointUpdateInputSchema = z.object({
  webhook_endpoint: z.object({
    webhook_url: z
      .string()
      .meta({
        description:
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        examples: ['https://foo.bar'],
      })
      .exactOptional(),
    signature_algo: z
      .enum(['jwt', 'hmac', 'standard_webhooks'])
      .meta({
        description:
          "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
        examples: ['hmac'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the webhook endpoint.', examples: ['EC2-production'] })
      .exactOptional(),
    event_types: z
      .array(z.string())
      .nullable()
      .meta({
        description:
          'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
        examples: [['invoice.voided', 'customer.created']],
      })
      .exactOptional(),
  }),
})

export type WebhookEndpointUpdateInput = z.infer<typeof WebhookEndpointUpdateInputSchema>

export const AlertCrossedThresholdObjectSchema = z
  .object({
    code: z
      .string()
      .nullable()
      .meta({
        description:
          'Code identifying the threshold inside the alert. Null when the threshold has no code.',
        examples: ['warn'],
      }),
    value: z
      .string()
      .regex(/^-?[0-9]+(\.[0-9]+)?$/)
      .meta({
        description:
          'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        examples: ['99.0'],
      }),
    recurring: z
      .boolean()
      .meta({
        description:
          'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
        examples: [false],
      }),
  })
  .meta({
    description: 'A threshold line of the alert, as it was recorded when the webhook was sent.',
  })

export type AlertCrossedThresholdObject = z.infer<typeof AlertCrossedThresholdObjectSchema>

export const ResolvedAlertObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the resolution, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_alert_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_subscription_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
      examples: ['sub_1234567890'],
    }),
  lago_wallet_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
      examples: [null],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cust_1234567890'],
    }),
  billable_metric_code: z
    .string()
    .nullable()
    .meta({
      description:
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
      examples: ['storage_usage'],
    }),
  alert_type: z
    .enum([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ])
    .meta({
      description: 'The type of the resolved alert.',
      examples: ['billable_metric_current_usage_amount'],
    }),
  alert_code: z
    .string()
    .meta({
      description: 'Unique code used to identify the alert.',
      examples: ['storage_threshold_alert'],
    }),
  alert_name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] }),
  current_value: z
    .string()
    .meta({
      description:
        'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
      examples: ['700.0'],
    }),
  previous_value: z
    .string()
    .meta({
      description:
        'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
      examples: ['1200.0'],
    }),
  recovered_thresholds: z
    .array(AlertCrossedThresholdObjectSchema)
    .meta({
      description:
        'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
    }),
  in_alarm_thresholds: z
    .array(z.string())
    .meta({
      description:
        'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
      examples: [['warning']],
    }),
  fully_resolved: z
    .boolean()
    .meta({
      description:
        'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
      examples: [false],
    }),
  reason: z
    .enum(['recovered', 'threshold_updated', 'threshold_removed'])
    .meta({
      description:
        'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
      examples: ['recovered'],
    }),
  resolved_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when Lago resolved the alert.',
      examples: ['2025-05-19T10:04:21Z'],
    }),
})

export type ResolvedAlertObject = z.infer<typeof ResolvedAlertObjectSchema>

export const TriggeredAlertObjectSchema = z.object({
  lago_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the triggered alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_organization_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_alert_id: z
    .uuid()
    .meta({
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_subscription_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_subscription_id: z
    .string()
    .nullable()
    .meta({
      description:
        'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
      examples: ['sub_1234567890'],
    }),
  lago_wallet_id: z
    .uuid()
    .nullable()
    .meta({
      description:
        'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cust_1234567890'],
    }),
  billable_metric_code: z
    .string()
    .nullable()
    .meta({
      description:
        'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
      examples: ['storage_usage'],
    }),
  alert_type: z
    .enum([
      'current_usage_amount',
      'billable_metric_current_usage_amount',
      'billable_metric_current_usage_units',
      'lifetime_usage_amount',
      'billable_metric_lifetime_usage_units',
      'wallet_balance_amount',
      'wallet_credits_balance',
      'wallet_ongoing_balance_amount',
      'wallet_credits_ongoing_balance',
    ])
    .meta({
      description: 'The type of alert triggered.',
      examples: ['billable_metric_current_usage_amount'],
    }),
  alert_code: z
    .string()
    .meta({
      description: 'Unique code used to identify the alert triggered.',
      examples: ['storage_threshold_alert'],
    }),
  alert_name: z
    .string()
    .nullable()
    .meta({ description: 'The name of the alert triggered.', examples: ['Storage Usage Alert'] }),
  current_value: z
    .string()
    .meta({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
      examples: ['1200.0'],
    }),
  previous_value: z
    .string()
    .meta({
      description:
        'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
      examples: ['900.0'],
    }),
  triggered_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time in UTC (ISO 8601) when the system triggered the alert.',
      examples: ['2025-05-19T10:04:21Z'],
    }),
  crossed_thresholds: z
    .array(AlertCrossedThresholdObjectSchema)
    .meta({
      description:
        'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
    }),
})

export type TriggeredAlertObject = z.infer<typeof TriggeredAlertObjectSchema>

export const CustomerIntegrationErrorObjectSchema = z.object({
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  accounting_provider: z
    .enum(['anrok', 'hubspot', 'netsuite', 'xero'])
    .meta({
      description:
        'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
      examples: ['netsuite'],
    }),
  accounting_provider_code: z
    .string()
    .meta({ description: 'Code of the accounting provider', examples: ['Netsuite Prod'] }),
  provider_error: z.xor([z.string(), z.any()]),
})

export type CustomerIntegrationErrorObject = z.infer<typeof CustomerIntegrationErrorObjectSchema>

export const CustomerPaymentProviderErrorObjectSchema = z.object({
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  payment_provider: z
    .enum(['adyen', 'cashfree', 'flutterwave', 'gocardless', 'moneyhash', 'stripe'])
    .meta({
      description: 'The type of payment provider the customer is attached to.',
      examples: ['stripe'],
    }),
  payment_provider_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
      examples: ['stripe-eu-1'],
    }),
  provider_error: z
    .xor([z.string(), z.any()])
    .meta({
      description:
        'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
    }),
})

export type CustomerPaymentProviderErrorObject = z.infer<
  typeof CustomerPaymentProviderErrorObjectSchema
>

export const CustomerTaxProviderErrorObjectSchema = z.object({
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  tax_provider: z
    .enum(['anrok', 'avalara'])
    .meta({ description: 'The type of tax provider', examples: ['anrok'] }),
  tax_provider_code: z
    .string()
    .meta({ description: 'Code of the tax provider', examples: ['Anrok Prod'] }),
  provider_error: z.xor([z.string(), z.any()]),
})

export type CustomerTaxProviderErrorObject = z.infer<typeof CustomerTaxProviderErrorObjectSchema>

export const CustomerViesCheckObjectSchema = z.intersection(
  CustomerBaseObjectSchema,
  z.object({
    vies_check: z
      .object({
        valid: z
          .boolean()
          .meta({
            description:
              'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
            examples: [true],
          })
          .exactOptional(),
        valid_format: z
          .boolean()
          .meta({
            description:
              'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
            examples: [true],
          })
          .exactOptional(),
        error: z
          .string()
          .meta({
            description:
              'Message returned when the VIES service could not be reached. Sent only in that case.',
            examples: ['The VIES web service returned the error: rate limit exceeded'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Result of the VIES lookup. When VIES answers with a match, the object also carries the details returned by VIES, such as the country code and the VAT number.',
      })
      .exactOptional(),
  }),
)

export type CustomerViesCheckObject = z.infer<typeof CustomerViesCheckObjectSchema>

export const CreditNotePaymentProviderRefundErrorSchema = z.object({
  lago_credit_note_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  provider_customer_id: z
    .string()
    .meta({
      description: 'Unique identifier of the customer within the payment provider',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    })
    .exactOptional(),
  payment_provider: z
    .enum(['adyen', 'cashfree', 'gocardless', 'stripe'])
    .meta({ description: 'The type of payment provider code', examples: ['stripe'] }),
  payment_provider_code: z
    .string()
    .meta({ description: 'Code of the payment provider', examples: ['Stripe Prod'] })
    .exactOptional(),
  provider_error: z.xor([z.string(), z.any()]).exactOptional(),
})

export type CreditNotePaymentProviderRefundError = z.infer<
  typeof CreditNotePaymentProviderRefundErrorSchema
>

export const OverdueBalancePerCurrencyObjectSchema = z.object({
  amount_cents: z
    .int()
    .meta({
      description: 'The amount of the overdue balance for this currency, expressed in cents.',
      examples: [120],
    }),
  currency: CurrencySchema.meta({
    description: 'The currency of the overdue balance.',
    examples: ['EUR'],
  }),
})

export type OverdueBalancePerCurrencyObject = z.infer<typeof OverdueBalancePerCurrencyObjectSchema>

export const DunningCampaignFinishedObjectSchema = z.object({
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cus_0987654321'],
    }),
  dunning_campaign_code: z
    .string()
    .meta({
      description: 'Unique code used to identify the dunning campaign that finished.',
      examples: ['dun_code_1234'],
    }),
  overdue_balance_cents: z
    .int()
    .meta({
      description:
        'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
      examples: [120],
    }),
  overdue_balance_currency: CurrencySchema.meta({
    description: 'The currency of the customer, which is the currency of `overdue_balance_cents`.',
    examples: ['EUR'],
  }),
  overdue_balances: z
    .array(OverdueBalancePerCurrencyObjectSchema)
    .meta({ description: 'Overdue balance broken down per currency.' }),
})

export type DunningCampaignFinishedObject = z.infer<typeof DunningCampaignFinishedObjectSchema>

export const EventErrorsObjectSchema = z.object({
  status: z.int().meta({ description: 'HTTP status code. It will always be 422', examples: [422] }),
  error: z
    .string()
    .meta({
      description: 'HTTP error description. It will always be "Unprocessable entity"',
      examples: ['Unprocessable entity'],
    }),
  message: z
    .string()
    .meta({
      description:
        'The validation errors that were detected on the event, serialized as a JSON string.',
      examples: ['{"target_wallet_code":["target_wallet_code_not_found"]}'],
    }),
  event: EventObjectSchema,
})

export type EventErrorsObject = z.infer<typeof EventErrorsObjectSchema>

export const EventsErrorsObjectSchema = z.object({
  invalid_code: z
    .array(z.string())
    .meta({
      description: 'List of event transaction_id with an invalid code',
      examples: [['transaction_1234567890']],
    }),
  missing_aggregation_property: z
    .array(z.string())
    .meta({
      description: 'List of event transaction_id with a missing aggregation property',
      examples: [['transaction_1234567890']],
    }),
  invalid_filter_values: z
    .array(z.string())
    .meta({
      description: 'List of event transaction_id with invalid filter values',
      examples: [['transaction_1234567890']],
    }),
  missing_group_key: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
      examples: [null],
      deprecated: true,
    }),
})

export type EventsErrorsObject = z.infer<typeof EventsErrorsObjectSchema>

export const FeeTaxProviderErrorObjectSchema = z.object({
  tax_provider_code: z
    .string()
    .meta({
      description: 'Code of the tax provider connection that returned the error.',
      examples: ['Anrok Prod'],
    }),
  lago_charge_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Unique identifier assigned to the charge that the fee belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  event_transaction_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
      examples: ['transaction_1234567890'],
    }),
  provider_error: z.xor([z.string(), z.any()]),
})

export type FeeTaxProviderErrorObject = z.infer<typeof FeeTaxProviderErrorObjectSchema>

export const InvoicePaymentDisputeLostObjectSchema = z.object({
  invoice: InvoiceObjectSchema.meta({ description: 'The invoice whose payment dispute was lost.' }),
  provider_error: z
    .string()
    .meta({
      description:
        'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
      examples: ['fraudulent'],
    })
    .exactOptional(),
})

export type InvoicePaymentDisputeLostObject = z.infer<typeof InvoicePaymentDisputeLostObjectSchema>

export const InvoicePaymentFailureObjectSchema = z.object({
  lago_invoice_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  provider_customer_id: z
    .string()
    .nullable()
    .meta({
      description:
        'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  payment_provider: z
    .enum(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'])
    .nullable()
    .meta({
      description:
        'The payment provider of the customer. It is `null` when the customer has no payment provider.',
      examples: ['stripe'],
    }),
  payment_provider_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
      examples: ['stripe-eu-1'],
    }),
  provider_error: z
    .xor([
      z.null(),
      z.looseObject({
        message: z
          .string()
          .nullable()
          .meta({
            description: 'The error message returned by the payment provider.',
            examples: ['Your card was declined.'],
          })
          .exactOptional(),
        error_code: z
          .string()
          .nullable()
          .meta({
            description: 'The error code returned by the payment provider.',
            examples: ['card_declined'],
          })
          .exactOptional(),
      }),
    ])
    .meta({
      description:
        'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
    }),
  error_details: z
    .any()
    .nullable()
    .meta({
      description:
        'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
      examples: [{ code: 'customer_must_have_payment_provider' }],
    }),
})

export type InvoicePaymentFailureObject = z.infer<typeof InvoicePaymentFailureObjectSchema>

export const IntegrationProviderErrorObjectSchema = z.object({
  lago_integration_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  provider: z
    .string()
    .meta({ description: 'The type of integration provider', examples: ['netsuite'] }),
  provider_code: z
    .string()
    .meta({
      description: 'Unique code used to identify an integration connection.',
      examples: ['netsuite-eu-1'],
    }),
  provider_error: z.xor([z.string(), z.any()]),
})

export type IntegrationProviderErrorObject = z.infer<typeof IntegrationProviderErrorObjectSchema>

export const PaymentProviderErrorObjectSchema = z.object({
  lago_payment_provider_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  payment_provider_name: z
    .string()
    .meta({
      description: 'The name of the payment provider connection.',
      examples: ['Stripe Prod'],
    }),
  payment_provider_code: z
    .string()
    .meta({ description: 'Code of the payment provider connection.', examples: ['stripe'] }),
  source: z
    .literal('stripe')
    .meta({ description: 'The payment provider that raised the error.', examples: ['stripe'] }),
  action: z
    .literal('payment_provider.register_webhook')
    .meta({
      description: 'The action that was being performed when the error occurred.',
      examples: ['payment_provider.register_webhook'],
    }),
  provider_error: z
    .xor([z.string(), z.any()])
    .meta({
      description:
        'The error returned by the payment provider. It carries a `message` and a `code` key.',
    }),
})

export type PaymentProviderErrorObject = z.infer<typeof PaymentProviderErrorObjectSchema>

export const PaymentRequestPaymentFailureObjectSchema = z.object({
  lago_payment_request_id: z
    .uuid()
    .meta({
      description:
        'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_invoice_ids: z
    .array(z.uuid())
    .meta({
      description:
        'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  provider_customer_id: z
    .string()
    .meta({
      description: 'Unique identifier of the customer within the payment provider',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    })
    .exactOptional(),
  payment_provider: z
    .enum(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'])
    .meta({ description: 'The type of payment provider', examples: ['stripe'] }),
  payment_provider_code: z
    .string()
    .meta({ description: 'Code of the payment provider', examples: ['Stripe Prod'] })
    .exactOptional(),
  provider_error: z.xor([z.string(), z.any()]).exactOptional(),
})

export type PaymentRequestPaymentFailureObject = z.infer<
  typeof PaymentRequestPaymentFailureObjectSchema
>

export const QuoteWithVersionObjectSchema = z.intersection(
  QuoteBaseObjectSchema,
  z.object({
    version: QuoteVersionObjectSchema.meta({
      description:
        'The version of the quote the event happened to. It is not necessarily the current version of the quote, as a `quote.voided` event triggered by a clone names the version that was voided while the quote already carries its replacement. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
    }),
  }),
)

export type QuoteWithVersionObject = z.infer<typeof QuoteWithVersionObjectSchema>

export const SubscriptionWithCustomerObjectSchema = z.intersection(
  SubscriptionObjectSchema,
  z.object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    entitlements: z
      .array(SubscriptionEntitlementObjectSchema)
      .meta({
        description:
          'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
      })
      .exactOptional(),
  }),
)

export type SubscriptionWithCustomerObject = z.infer<typeof SubscriptionWithCustomerObjectSchema>

export const SubscriptionWithThresholdObjectSchema = z.intersection(
  SubscriptionObjectSchema,
  z.object({
    plan: PlanObjectSchema,
    customer: CustomerObjectSchema,
    usage_threshold: UsageThresholdObjectSchema,
    applicable_usage_thresholds: z
      .array(ApplicableUsageThresholdSchema)
      .meta({ description: 'List of usage thresholds applicable to this subscription.' }),
  }),
)

export type SubscriptionWithThresholdObject = z.infer<typeof SubscriptionWithThresholdObjectSchema>

export const WalletTransactionObjectExtendedSchema = z.intersection(
  WalletTransactionObjectSchema,
  z.object({ wallet: WalletObjectSchema }),
)

export type WalletTransactionObjectExtended = z.infer<typeof WalletTransactionObjectExtendedSchema>

export const WalletTransactionPaymentFailureObjectSchema = z.object({
  lago_wallet_transaction_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  lago_customer_id: z
    .uuid()
    .meta({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  external_customer_id: z
    .string()
    .meta({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
  provider_customer_id: z
    .string()
    .meta({
      description: 'Unique identifier of the customer within the payment provider',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    })
    .exactOptional(),
  payment_provider: z
    .enum(['adyen', 'cashfree', 'gocardless', 'moneyhash', 'stripe'])
    .meta({ description: 'The type of payment provider', examples: ['stripe'] }),
  payment_provider_code: z
    .string()
    .meta({ description: 'Code of the payment provider', examples: ['Stripe Prod'] })
    .exactOptional(),
  provider_error: z.xor([z.string(), z.any()]).exactOptional(),
})

export type WalletTransactionPaymentFailureObject = z.infer<
  typeof WalletTransactionPaymentFailureObjectSchema
>

export const SubscriptionSchema = z.object({ subscription: SubscriptionObjectSchema })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionEntitlementSchema = z.object({
  entitlement: SubscriptionEntitlementObjectSchema,
})

export type SubscriptionEntitlement = z.infer<typeof SubscriptionEntitlementSchema>

export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [1] })
export const PerPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [20] })
export const ExternalCustomerIdParamsSchema = z
  .string()
  .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
export const ExternalSubscriptionIdParamsSchema = z
  .string()
  .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
export const BillingEntityCodeParamsSchema = z.string().meta({ examples: ['acme_corp'] })
export const MonthsParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [12] })
export const PurchaseOrderNumberParamsSchema = z.string().meta({ examples: ['PO-123'] })
export const ExternalCustomerIdPathParamsSchema = z
  .string()
  .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
export const CurrencyParamsSchema = z.string().meta({ examples: ['EUR'] })
export const PaymentStatusParamsSchema = z
  .enum(['pending', 'failed', 'succeeded'])
  .meta({ examples: ['pending'] })
export const WalletCodeParamsSchema = z.string().meta({ examples: ['wallet-code'] })
export const LagoInvoiceIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const LagoOrderFormIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const LagoOrderIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const PlanCodeParamsSchema = z.string().meta({ examples: ['startup'] })
export const ChargeCodeParamsSchema = z.string().meta({ examples: ['api_requests_charge'] })
export const ChargeFilterIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const FixedChargeCodeParamsSchema = z.string().meta({ examples: ['setup_fee_charge'] })
export const LagoQuoteIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const LagoQuoteVersionIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const SubscriptionStatusParamsSchema = z
  .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
  .default('active')
  .meta({ examples: ['active'] })
export const SubscriptionExternalIdPathParamsSchema = z
  .string()
  .meta({ examples: ['sub_1234567890'] })
export const WebhookSignatureParamsSchema = z
  .string()
  .meta({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] })
export const WebhookSignatureAlgorithmParamsSchema = z
  .enum(['jwt', 'hmac'])
  .meta({ examples: ['hmac'] })
export const WebhookUniqueKeyParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const StandardWebhooksIdParamsSchema = z
  .uuid()
  .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
export const StandardWebhooksTimestampParamsSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .meta({ examples: ['1651222791'] })
export const StandardWebhooksSignatureParamsSchema = z
  .string()
  .regex(/^v1,/)
  .meta({ examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] })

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
  response: z.object({ billing_entities: z.array(BillingEntityObjectSchema) }),
})

export const postBillingEntitiesHandler = defineHandler({
  json: BillingEntityCreateInputSchema,
  response: z.object({ billing_entity: BillingEntityObjectSchema }),
})

export const getBillingEntitiesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['acme_corp'] }) }),
  response: z.object({ billing_entity: BillingEntityObjectExtendedSchema }),
})

export const putBillingEntitiesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['acme_corp'] }) }),
  json: BillingEntityUpdateInputSchema,
  response: z.object({ billing_entity: BillingEntityObjectExtendedSchema }),
})

export const getActivityLogsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    from_date: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    to_date: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    'activity_types[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billable_metric.created', 'billable_metric.updated']] })
      .exactOptional(),
    'activity_sources[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['api', 'front', 'system'])),
      )
      .meta({ examples: [['api', 'front']] })
      .exactOptional(),
    'user_emails[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['dinesh@piedpiper.example']] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    external_subscription_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    'resource_ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({
        examples: [
          ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba', '1a901a90-1a90-1a90-1a90-1a901a901a90'],
        ],
      })
      .exactOptional(),
    'resource_types[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['BillableMetric', 'Invoice']] })
      .exactOptional(),
  }),
  response: ActivityLogsPaginatedSchema,
})

export const getActivityLogsActivityIdHandler = defineHandler({
  param: z.object({
    activity_id: z.uuid().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
  }),
  response: ActivityLogSchema,
})

export const getAddOnsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: AddOnsPaginatedSchema,
})

export const postAddOnsHandler = defineHandler({
  json: AddOnCreateInputSchema,
  response: AddOnSchema,
})

export const getAddOnsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }),
  response: AddOnSchema,
})

export const putAddOnsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }),
  json: AddOnUpdateInputSchema,
  response: AddOnSchema,
})

export const deleteAddOnsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }),
  response: AddOnSchema,
})

export const getApiLogsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    from_date: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    to_date: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    'http_methods[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['post', 'put', 'patch', 'delete'])),
      )
      .meta({ examples: [['post', 'put']] })
      .exactOptional(),
    'http_statuses[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.enum(['succeeded', 'failed']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(100).max(599),
            ),
          ]),
        ),
      )
      .meta({ examples: [['failed', 'succeeded', 404]] })
      .exactOptional(),
    api_version: z
      .string()
      .meta({ examples: ['v1'] })
      .exactOptional(),
    'request_paths[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['/api/v1/billable_metrics', '*billable_metrics*']] })
      .exactOptional(),
    'clients[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['Lago Ruby v1.26.0']] })
      .exactOptional(),
  }),
  response: ApiLogsPaginatedSchema,
})

export const getApiLogsRequestIdHandler = defineHandler({
  param: z.object({
    request_id: z.string().meta({ examples: ['bdc0eda6-ea52-4f72-a46a-94f47a89b546'] }),
  }),
  response: ApiLogSchema,
})

export const getAnalyticsGrossRevenueHandler = defineHandler({
  query: z.object({
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    billing_entity_code: z
      .string()
      .meta({ examples: ['acme_corp'] })
      .exactOptional(),
    months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
  }),
  response: GrossRevenuesSchema,
})

export const getAnalyticsInvoiceCollectionHandler = defineHandler({
  query: z.object({
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    billing_entity_code: z
      .string()
      .meta({ examples: ['acme_corp'] })
      .exactOptional(),
    months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
  }),
  response: InvoiceCollectionsSchema,
})

export const getAnalyticsInvoicedUsageHandler = defineHandler({
  query: z.object({
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    billing_entity_code: z
      .string()
      .meta({ examples: ['acme_corp'] })
      .exactOptional(),
    months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
  }),
  response: InvoicedUsagesSchema,
})

export const getAnalyticsMrrHandler = defineHandler({
  query: z.object({
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    billing_entity_code: z
      .string()
      .meta({ examples: ['acme_corp'] })
      .exactOptional(),
    months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
  }),
  response: MrrsSchema,
})

export const getAnalyticsOverdueBalanceHandler = defineHandler({
  query: z.object({
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    billing_entity_code: z
      .string()
      .meta({ examples: ['acme_corp'] })
      .exactOptional(),
    months: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [12] })
      .exactOptional(),
  }),
  response: OverdueBalancesSchema,
})

export const getAnalyticsUsageHandler = defineHandler({
  query: z.object({
    time_granularity: z
      .enum(['daily', 'weekly', 'monthly'])
      .default('daily')
      .meta({ examples: ['monthly'] })
      .exactOptional(),
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    from_date: z.iso
      .date()
      .meta({ examples: ['2023-11-01'] })
      .exactOptional(),
    to_date: z.iso
      .date()
      .meta({ examples: ['2023-11-30'] })
      .exactOptional(),
    customer_type: z
      .enum(['individual', 'company'])
      .meta({ examples: ['individual'] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['ext-customer-123'] })
      .exactOptional(),
    customer_country: z
      .intersection(CountrySchema, z.any().meta({ examples: ['US'] }))
      .exactOptional(),
    external_subscription_id: z
      .string()
      .meta({ examples: ['ext-subscription-123'] })
      .exactOptional(),
    is_billable_metric_recurring: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    plan_code: z
      .string()
      .meta({ examples: ['plan-code-123'] })
      .exactOptional(),
    billable_metric_code: z
      .string()
      .meta({ examples: ['code1'] })
      .exactOptional(),
  }),
  response: UsagesSchema,
})

export const getAppliedCouponsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    status: z
      .enum(['active', 'terminated'])
      .meta({ examples: ['active'] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    'coupon_code[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
      .exactOptional(),
  }),
  response: AppliedCouponsPaginatedSchema,
})

export const postAppliedCouponsHandler = defineHandler({
  json: AppliedCouponInputSchema,
  response: AppliedCouponSchema,
})

export const getBillableMetricsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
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
  param: z.object({ code: z.string().meta({ examples: ['storage'] }) }),
  response: BillableMetricSchema,
})

export const putBillableMetricsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['storage'] }) }),
  json: BillableMetricUpdateInputSchema,
  response: BillableMetricSchema,
})

export const deleteBillableMetricsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['storage'] }) }),
  response: BillableMetricSchema,
})

export const getFeaturesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['seats'] })
      .exactOptional(),
  }),
  response: FeaturesPaginatedSchema,
})

export const postFeaturesHandler = defineHandler({
  json: FeatureCreateInputSchema,
  response: FeatureSchema,
})

export const getFeaturesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['seats'] }) }),
  response: FeatureSchema,
})

export const putFeaturesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['seats'] }) }),
  json: FeatureUpdateInputSchema,
  response: FeatureSchema,
})

export const deleteFeaturesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['seats'] }) }),
  response: FeatureSchema,
})

export const deleteFeaturesCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['seats'] }),
    privilege_code: z.string().meta({ examples: ['max_admins'] }),
  }),
  response: FeatureSchema,
})

export const getCouponsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: CouponsPaginatedSchema,
})

export const postCouponsHandler = defineHandler({
  json: CouponCreateInputSchema,
  response: CouponSchema,
})

export const getCouponsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }),
  response: CouponSchema,
})

export const putCouponsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }),
  json: CouponUpdateInputSchema,
  response: CouponSchema,
})

export const deleteCouponsCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }),
  response: CouponSchema,
})

export const getCreditNotesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    issuing_date_from: z.iso
      .date()
      .meta({ examples: ['2022-07-08'] })
      .exactOptional(),
    issuing_date_to: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    reason: z
      .enum([
        'product_unsatisfactory',
        'order_change',
        'order_cancellation',
        'fraudulent_charge',
        'duplicated_charge',
        'other',
      ])
      .exactOptional(),
    credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
    refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
    invoice_number: z
      .string()
      .meta({ examples: ['INV-001-002'] })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .meta({ examples: ['PO-123'] })
      .exactOptional(),
    amount_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9000] })
      .exactOptional(),
    amount_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100000] })
      .exactOptional(),
    'types[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['credit', 'refund', 'offset'])),
      )
      .meta({ examples: [['credit', 'refund']] })
      .exactOptional(),
    self_billed: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: CreditNotesPaginatedSchema,
})

export const postCreditNotesHandler = defineHandler({
  json: CreditNoteCreateInputSchema,
  response: CreditNoteExtendedSchema,
})

export const getCreditNotesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: CreditNoteExtendedSchema,
})

export const putCreditNotesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: CreditNoteUpdateInputSchema,
  response: CreditNoteExtendedSchema,
})

export const postCreditNotesLagoIdDownloadHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: CreditNoteSchema,
})

export const postCreditNotesLagoIdDownloadXmlHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: CreditNoteSchema,
})

export const postCreditNotesEstimateHandler = defineHandler({
  json: CreditNoteEstimateInputSchema,
  response: CreditNoteEstimatedSchema,
})

export const putCreditNotesLagoIdVoidHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: CreditNoteExtendedSchema,
})

export const postCreditNotesLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1f615414-ceb0-11f0-94bf-0f2d5b311aba'] }),
  }),
  json: CreditNoteMetadataRequestSchema,
  response: CreditNoteMetadataResponseSchema,
})

export const deleteCreditNotesLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: CreditNoteMetadataResponseSchema,
})

export const patchCreditNotesLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: CreditNoteMetadataRequestSchema,
  response: CreditNoteMetadataResponseSchema,
})

export const deleteCreditNotesLagoIdMetadataKeyHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    key: z.string().meta({ examples: ['external_id'] }),
  }),
  response: CreditNoteMetadataResponseSchema,
})

export const getCustomersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    'account_type[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['customer', 'partner'])),
      )
      .meta({ examples: [['customer', 'partner']] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['John Doe'] })
      .exactOptional(),
    'countries[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CountrySchema),
      )
      .meta({ examples: [['US', 'FR']] })
      .exactOptional(),
    'states[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['CA', 'Paris']] })
      .exactOptional(),
    'zipcodes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['10115', '75001']] })
      .exactOptional(),
    'currencies[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(CurrencySchema),
      )
      .meta({ examples: [['USD', 'EUR']] })
      .exactOptional(),
    has_tax_identification_number: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'metadata[key]': z
      .string()
      .meta({ examples: ['value'] })
      .exactOptional(),
    customer_type: z
      .enum(['company', 'individual'])
      .meta({ examples: ['company'] })
      .exactOptional(),
    has_customer_type: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: CustomersPaginatedSchema,
})

export const postCustomersHandler = defineHandler({
  json: CustomerCreateInputSchema,
  response: CustomerSchema,
})

export const getCustomersExternalCustomerIdHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: CustomerSchema,
})

export const deleteCustomersExternalCustomerIdHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: CustomerSchema,
})

export const getCustomersExternalCustomerIdAppliedCouponsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    status: z
      .enum(['active', 'terminated'])
      .meta({ examples: ['active'] })
      .exactOptional(),
    'coupon_code[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
      .exactOptional(),
  }),
  response: AppliedCouponsPaginatedSchema,
})

export const deleteCustomersExternalCustomerIdAppliedCouponsAppliedCouponIdHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    applied_coupon_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: AppliedCouponSchema,
})

export const getCustomersExternalCustomerIdCreditNotesHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    issuing_date_from: z.iso
      .date()
      .meta({ examples: ['2022-07-08'] })
      .exactOptional(),
    issuing_date_to: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    reason: z
      .enum([
        'product_unsatisfactory',
        'order_change',
        'order_cancellation',
        'fraudulent_charge',
        'duplicated_charge',
        'other',
      ])
      .exactOptional(),
    credit_status: z.enum(['available', 'consumed', 'voided']).exactOptional(),
    refund_status: z.enum(['pending', 'succeeded', 'failed']).exactOptional(),
    invoice_number: z
      .string()
      .meta({ examples: ['INV-001-002'] })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .meta({ examples: ['PO-123'] })
      .exactOptional(),
    amount_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9000] })
      .exactOptional(),
    amount_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100000] })
      .exactOptional(),
    'types[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['credit', 'refund', 'offset'])),
      )
      .meta({ examples: [['credit', 'refund']] })
      .exactOptional(),
    self_billed: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: CreditNotesPaginatedSchema,
})

export const getCustomersExternalCustomerIdInvoicesHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    amount_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9000] })
      .exactOptional(),
    amount_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100000] })
      .exactOptional(),
    issuing_date_from: z.iso
      .date()
      .meta({ examples: ['2022-07-08'] })
      .exactOptional(),
    issuing_date_to: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
    'statuses[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
      )
      .exactOptional(),
    payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
    'payment_statuses[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'failed', 'succeeded'])),
      )
      .exactOptional(),
    payment_overdue: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    payment_dispute_lost: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    invoice_type: z
      .enum([
        'subscription',
        'add_on',
        'credit',
        'one_off',
        'advance_charges',
        'progressive_billing',
      ])
      .exactOptional(),
    self_billed: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    partially_paid: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'settlements[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['payment', 'credit_note'])),
      )
      .meta({ examples: [['payment', 'credit_note']] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['acme_corp', 'foo_bar']] })
      .exactOptional(),
    'metadata[key]': z
      .string()
      .meta({ examples: ['someValue'] })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .meta({ examples: ['PO-123'] })
      .exactOptional(),
  }),
  response: InvoicesPaginatedSchema,
})

export const getCustomersExternalCustomerIdPaymentsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    invoice_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
  }),
  response: PaymentsPaginatedSchema,
})

export const getCustomersExternalCustomerIdPaymentRequestsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    payment_status: z
      .enum(['pending', 'failed', 'succeeded'])
      .meta({ examples: ['pending'] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: PaymentRequestsPaginatedSchema,
})

export const getCustomersExternalCustomerIdPortalUrlHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: z.object({
    customer: z.object({
      portal_url: z
        .string()
        .meta({
          description: 'An embeddable link for displaying a customer portal',
          examples: ['https://app.lago.com/customer-portal/1234567890'],
        }),
    }),
  }),
})

export const getCustomersExternalCustomerIdSubscriptionsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ examples: ['subscription_premium'] })
      .exactOptional(),
    plan_code: z
      .string()
      .meta({ examples: ['premium'] })
      .exactOptional(),
    overridden: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'canceled', 'terminated', 'active', 'incomplete'])),
      )
      .meta({ examples: [['active', 'pending']] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: SubscriptionsPaginatedSchema,
})

export const getCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: WalletsPaginatedSchema,
})

export const postCustomersExternalCustomerIdWalletsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  json: CustomerWalletCreateInputSchema,
  response: WalletSchema,
})

export const getCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  response: WalletSchema,
})

export const putCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  json: WalletUpdateInputSchema,
  response: WalletSchema,
})

export const deleteCustomersExternalCustomerIdWalletsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  response: WalletSchema,
})

export const postCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  response: WalletMetadataResponseSchema,
})

export const patchCustomersExternalCustomerIdWalletsWalletCodeMetadataHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeMetadataKeyHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    key: z.string().meta({ examples: ['external_id'] }),
  }),
  response: WalletMetadataResponseSchema,
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: WalletAlertsSchema,
})

export const postCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
  json: z.xor([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
  response: z.xor([WalletAlertSchema, WalletAlertsSchema]),
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
  }),
})

export const getCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    code: z.string().meta({ examples: ['balance_threshold_alert'] }),
  }),
  response: WalletAlertSchema,
})

export const putCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    code: z.string().meta({ examples: ['balance_threshold_alert'] }),
  }),
  json: WalletAlertUpdateInputSchema,
  response: WalletAlertSchema,
})

export const deleteCustomersExternalCustomerIdWalletsWalletCodeAlertsCodeHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    wallet_code: z.string().meta({ examples: ['wallet-code'] }),
    code: z.string().meta({ examples: ['balance_threshold_alert'] }),
  }),
  response: WalletAlertSchema,
})

export const getCustomersExternalCustomerIdCurrentUsageHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
    apply_taxes: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    charge_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
    charge_code: z
      .string()
      .meta({ examples: ['storage'] })
      .exactOptional(),
    billable_metric_code: z
      .string()
      .meta({ examples: ['storage'] })
      .exactOptional(),
    group: z
      .record(z.string(), z.string())
      .meta({ examples: [{ cloud: 'aws' }] })
      .exactOptional(),
    filter_by_charge_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
    filter_by_charge_code: z
      .string()
      .meta({ examples: ['storage'] })
      .exactOptional(),
    filter_by_group: z
      .record(z.string(), z.string())
      .meta({ examples: [{ cloud: 'aws' }] })
      .exactOptional(),
    full_usage: z
      .stringbool()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
    filter_by_presentation: z
      .string()
      .meta({ examples: ['["engineering", "operations"]'] })
      .exactOptional(),
  }),
  response: CustomerUsageSchema,
})

export const getCustomersExternalCustomerIdProjectedUsageHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
    apply_taxes: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
    charge_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
    charge_code: z
      .string()
      .meta({ examples: ['storage'] })
      .exactOptional(),
    billable_metric_code: z
      .string()
      .meta({ examples: ['storage'] })
      .exactOptional(),
    group: z
      .record(z.string(), z.string())
      .meta({ examples: [{ cloud: 'aws' }] })
      .exactOptional(),
    filter_by_presentation: z
      .string()
      .meta({ examples: ['["engineering", "operations"]'] })
      .exactOptional(),
  }),
  response: CustomerProjectedUsageSchema,
})

export const getCustomersExternalCustomerIdPastUsageHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
    billable_metric_code: z
      .string()
      .meta({ examples: ['cpu'] })
      .exactOptional(),
    periods_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: CustomerPastUsageSchema,
})

export const getCustomersExternalCustomerIdAttributedUsageHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    external_subscription_id: z.string().meta({ examples: ['sub_1234567890'] }),
    group_by: z.string().meta({ examples: ['team'] }),
    filters: z
      .record(
        z.string(),
        z.union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ]),
      )
      .meta({ examples: [{ department: 'rnd' }] })
      .exactOptional(),
    from_datetime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-01T00:00:00Z'] })
      .exactOptional(),
    to_datetime: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-04-30T23:59:59Z'] })
      .exactOptional(),
    'charge_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['tokens']] })
      .exactOptional(),
    split_charge_code: z
      .string()
      .meta({ examples: ['tokens'] })
      .exactOptional(),
    split_filters_offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(20000),
      )
      .default(0)
      .meta({ examples: [10] })
      .exactOptional(),
    search_term: z
      .string()
      .max(100)
      .meta({ examples: ['eng'] })
      .exactOptional(),
    basis: z
      .enum(['units', 'amount'])
      .default('units')
      .meta({ examples: ['amount'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: AttributedUsageSchema,
})

export const postCustomersExternalCustomerIdCheckoutUrlHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: z.object({ customer: CustomerCheckoutUrlSchema }),
})

export const getCustomersExternalCustomerIdPaymentMethodsHandler = defineHandler({
  param: z.object({
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: PaymentMethodsPaginatedSchema,
})

export const putCustomersExternalCustomerIdPaymentMethodsLagoIdSetAsDefaultHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: PaymentMethodSchema,
})

export const deleteCustomersExternalCustomerIdPaymentMethodsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    external_customer_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: PaymentMethodSchema,
})

export const getEventsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_subscription_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    code: z
      .string()
      .meta({ examples: ['event-123'] })
      .exactOptional(),
    timestamp_from_started_at: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    timestamp_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-08T00:00:00Z'] })
      .exactOptional(),
    timestamp_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2022-08-08T00:00:00Z'] })
      .exactOptional(),
  }),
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
  param: z.object({ transaction_id: z.string().meta({ examples: ['transaction_1234567890'] }) }),
  response: EventSchema,
})

export const getFeesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    external_subscription_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    event_transaction_id: z
      .string()
      .meta({ examples: ['et_12345678'] })
      .exactOptional(),
    currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
    fee_type: z
      .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
      .meta({ examples: ['charge'] })
      .exactOptional(),
    billable_metric_code: z
      .string()
      .meta({ examples: ['bm_code'] })
      .exactOptional(),
    payment_status: z
      .enum(['pending', 'succeeded', 'failed', 'refunded'])
      .meta({ examples: ['succeeded'] })
      .exactOptional(),
    created_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    created_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    succeeded_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    succeeded_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    failed_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    failed_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    refunded_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
    refunded_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2023-03-28T12:21:51Z'] })
      .exactOptional(),
  }),
  response: FeesPaginatedSchema,
})

export const getFeesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: FeeSchema,
})

export const putFeesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: FeeUpdateInputSchema,
  response: FeeSchema,
})

export const deleteFeesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: FeeSchema,
})

export const getInvoicesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    amount_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [9000] })
      .exactOptional(),
    amount_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [100000] })
      .exactOptional(),
    issuing_date_from: z.iso
      .date()
      .meta({ examples: ['2022-07-08'] })
      .exactOptional(),
    issuing_date_to: z.iso
      .date()
      .meta({ examples: ['2022-08-09'] })
      .exactOptional(),
    status: z.enum(['draft', 'finalized', 'failed', 'pending', 'voided']).exactOptional(),
    'statuses[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['draft', 'finalized', 'failed', 'pending', 'voided'])),
      )
      .exactOptional(),
    payment_status: z.enum(['pending', 'failed', 'succeeded']).exactOptional(),
    'payment_statuses[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['pending', 'failed', 'succeeded'])),
      )
      .exactOptional(),
    payment_overdue: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['Jane'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    payment_dispute_lost: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    partially_paid: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'settlements[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['payment', 'credit_note'])),
      )
      .meta({ examples: [['payment', 'credit_note']] })
      .exactOptional(),
    invoice_type: z
      .enum([
        'subscription',
        'add_on',
        'credit',
        'one_off',
        'advance_charges',
        'progressive_billing',
      ])
      .exactOptional(),
    self_billed: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['acme_corp', 'foo_bar']] })
      .exactOptional(),
    'metadata[key]': z
      .string()
      .meta({ examples: ['someValue'] })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .meta({ examples: ['PO-123'] })
      .exactOptional(),
  }),
  response: InvoicesPaginatedSchema,
})

export const postInvoicesHandler = defineHandler({
  json: InvoiceOneOffCreateInputSchema,
  response: InvoiceSchema,
})

export const getInvoicesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: InvoiceUpdateInputSchema,
  response: InvoiceSchema,
})

export const deleteInvoicesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdDownloadHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdDownloadXmlHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdFinalizeHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdLoseDisputeHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const putInvoicesLagoIdRefreshHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdRetryHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoiceSchema,
})

export const postInvoicesLagoIdPaymentUrlHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: InvoicePaymentUrlSchema,
})

export const postInvoicesPreviewHandler = defineHandler({
  json: InvoicePreviewInputSchema,
  response: InvoiceSchema,
})

export const postInvoicesLagoIdRetryPaymentHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: z.object({ payment_method: PaymentMethodReferenceSchema.exactOptional() }),
})

export const postInvoicesLagoIdVoidHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: InvoiceVoidInputSchema,
  response: InvoiceSchema,
})

export const getOrderFormsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['generated', 'signed', 'expired', 'voided'])),
      )
      .exactOptional(),
    'customer_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
      .exactOptional(),
    'number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['OF-2026-0001', 'OF-2026-0002']] })
      .exactOptional(),
    'quote_number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['QT-2026-0001']] })
      .exactOptional(),
    'owner_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['OF-2026'] })
      .exactOptional(),
    created_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-01-01T00:00:00Z'] })
      .exactOptional(),
    created_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-12-31T23:59:59Z'] })
      .exactOptional(),
    expires_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-01-01T00:00:00Z'] })
      .exactOptional(),
    expires_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-12-31T23:59:59Z'] })
      .exactOptional(),
  }),
  response: OrderFormsPaginatedSchema,
})

export const getOrderFormsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: OrderFormSchema,
})

export const postOrderFormsLagoIdMarkAsSignedHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: OrderFormMarkAsSignedInputSchema,
  response: OrderFormSchema,
})

export const postOrderFormsLagoIdVoidHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: OrderFormSchema,
})

export const getOrdersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['created', 'executed', 'failed'])),
      )
      .exactOptional(),
    'order_type[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
      )
      .exactOptional(),
    'execution_mode[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['execute_in_lago', 'order_only'])),
      )
      .exactOptional(),
    'customer_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
      .exactOptional(),
    'number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['OR-2026-0001', 'OR-2026-0002']] })
      .exactOptional(),
    'order_form_number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['OF-2026-0001']] })
      .exactOptional(),
    'quote_number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['QT-2026-0001']] })
      .exactOptional(),
    'owner_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
      .exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['OR-2026'] })
      .exactOptional(),
    executed_at_from: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-01-01T00:00:00Z'] })
      .exactOptional(),
    executed_at_to: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2026-12-31T23:59:59Z'] })
      .exactOptional(),
  }),
  response: OrdersPaginatedSchema,
})

export const getOrdersLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: OrderSchema,
})

export const postOrdersLagoIdExecuteHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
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
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    invoice_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
  }),
  response: PaymentReceiptsPaginatedSchema,
})

export const getPaymentReceiptsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: PaymentReceiptSchema,
})

export const getPaymentRequestsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    payment_status: z
      .enum(['pending', 'failed', 'succeeded'])
      .meta({ examples: ['pending'] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: PaymentRequestsPaginatedSchema,
})

export const postPaymentRequestsHandler = defineHandler({
  json: PaymentRequestCreateInputSchema,
  response: PaymentRequestSchema,
})

export const getPaymentRequestsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
  }),
  response: PaymentRequestSchema,
})

export const getPaymentsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    invoice_id: z
      .uuid()
      .meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] })
      .exactOptional(),
  }),
  response: PaymentsPaginatedSchema,
})

export const postPaymentsHandler = defineHandler({
  json: PaymentCreateInputSchema,
  response: PaymentSchema,
})

export const getPaymentsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['f4a842d6-4bde-11ec-81d3-0242ac130003'] }),
  }),
  response: PaymentSchema,
})

export const getPlansHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: PlansPaginatedSchema,
})

export const postPlansHandler = defineHandler({ json: PlanCreateInputSchema, response: PlanSchema })

export const getPlansCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  response: PlanSchema,
})

export const putPlansCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: PlanUpdateInputSchema,
  response: PlanSchema,
})

export const deletePlansCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  response: PlanSchema,
})

export const getPlansCodeEntitlementsHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  response: PlanEntitlementsSchema,
})

export const postPlansCodeEntitlementsHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: EntitlementUpdateInputSchema,
  response: PlanEntitlementsSchema,
})

export const patchPlansCodeEntitlementsHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: EntitlementUpdateInputSchema,
  response: PlanEntitlementsSchema,
})

export const getPlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    feature_code: z.string().meta({ examples: ['seats'] }),
  }),
  response: PlanEntitlementSchema,
})

export const deletePlansCodeEntitlementsFeatureCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    feature_code: z.string().meta({ examples: ['seats'] }),
  }),
  response: PlanEntitlementSchema,
})

export const deletePlansCodeEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    feature_code: z.string().meta({ examples: ['seats'] }),
    privilege_code: z.string().meta({ examples: ['max_admins'] }),
  }),
  response: PlanEntitlementSchema,
})

export const postPlansCodeMetadataHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: PlanMetadataResponseSchema,
  response: PlanMetadataResponseSchema,
})

export const deletePlansCodeMetadataHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  response: PlanMetadataResponseSchema,
})

export const patchPlansCodeMetadataHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: PlanMetadataResponseSchema,
  response: PlanMetadataResponseSchema,
})

export const deletePlansCodeMetadataKeyHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    key: z.string().meta({ examples: ['external_id'] }),
  }),
  response: PlanMetadataResponseSchema,
})

export const getPlansCodeChargesHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: ChargesPaginatedSchema,
})

export const postPlansCodeChargesHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: ChargeCreateInputSchema,
  response: ChargeSchema,
})

export const getPlansCodeChargesChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  response: ChargeSchema,
})

export const putPlansCodeChargesChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  json: ChargeUpdateInputSchema,
  response: ChargeSchema,
})

export const deletePlansCodeChargesChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  json: ChargeDeleteInputSchema,
  response: ChargeSchema,
})

export const getPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: ChargeFiltersPaginatedSchema,
})

export const postPlansCodeChargesChargeCodeFiltersHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  json: ChargeFilterCreateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: ChargeFilterResponseSchema,
})

export const putPlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: ChargeFilterUpdateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const deletePlansCodeChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: ChargeFilterDeleteInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getPlansCodeFixedChargesHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: FixedChargesPaginatedSchema,
})

export const postPlansCodeFixedChargesHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['startup'] }) }),
  json: FixedChargeCreateInputSchema,
  response: FixedChargeSchema,
})

export const getPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
  }),
  response: FixedChargeSchema,
})

export const putPlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
  }),
  json: FixedChargeUpdateInputSchema,
  response: FixedChargeSchema,
})

export const deletePlansCodeFixedChargesFixedChargeCodeHandler = defineHandler({
  param: z.object({
    code: z.string().meta({ examples: ['startup'] }),
    fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
  }),
  json: FixedChargeDeleteInputSchema,
  response: FixedChargeSchema,
})

export const getQuotesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['draft', 'approved', 'voided'])),
      )
      .exactOptional(),
    'order_type[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['subscription_creation', 'subscription_amendment', 'one_off'])),
      )
      .exactOptional(),
    'number[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^QT-\d{4}-\d{4,}$/)),
      )
      .meta({ examples: [['QT-2026-0001', 'QT-2026-0002']] })
      .exactOptional(),
    'owner_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .meta({ examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']] })
      .exactOptional(),
    'external_customer_id[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['external_id_1234']] })
      .exactOptional(),
    from_date: z.iso
      .date()
      .meta({ examples: ['2026-01-01'] })
      .exactOptional(),
    to_date: z.iso
      .date()
      .meta({ examples: ['2026-12-31'] })
      .exactOptional(),
  }),
  response: QuotesPaginatedSchema,
})

export const getQuotesLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: QuoteSchema,
})

export const getQuotesLagoIdVersionsHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: QuoteVersionsPaginatedSchema,
})

export const getQuoteVersionsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdApproveHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: QuoteVersionApproveInputSchema,
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdVoidHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: QuoteVersionSchema,
})

export const postQuoteVersionsLagoIdCloneHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: QuoteVersionSchema,
})

export const getSubscriptionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    external_id: z
      .string()
      .meta({ examples: ['my_sub_1234567890'] })
      .exactOptional(),
    plan_code: z
      .string()
      .meta({ examples: ['premium'] })
      .exactOptional(),
    overridden: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    'status[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['active', 'canceled', 'incomplete', 'pending', 'terminated'])),
      )
      .meta({ examples: [['active', 'pending']] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: SubscriptionsPaginatedSchema,
})

export const postSubscriptionsHandler = defineHandler({
  json: SubscriptionCreateInputSchema,
  response: SubscriptionExtendedSchema,
})

export const getSubscriptionsExternalIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    status: z
      .enum(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: SubscriptionExtendedSchema,
})

export const putSubscriptionsExternalIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    status: z
      .enum(['active', 'pending'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: SubscriptionUpdateInputSchema,
  response: SubscriptionExtendedSchema,
})

export const deleteSubscriptionsExternalIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    status: z
      .string()
      .default('active')
      .meta({ examples: ['incomplete'] })
      .exactOptional(),
    on_termination_credit_note: z
      .enum(['credit', 'refund', 'offset', 'skip'])
      .meta({ examples: ['credit'] })
      .exactOptional(),
    on_termination_invoice: z
      .enum(['generate', 'skip'])
      .meta({ examples: ['generate'] })
      .exactOptional(),
  }),
  response: SubscriptionExtendedSchema,
})

export const getSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  response: LifetimeUsageSchema,
})

export const putSubscriptionsExternalIdLifetimeUsageHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  json: LifetimeUsageInputSchema,
  response: LifetimeUsageSchema,
})

export const getSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: AlertsSchema,
})

export const postSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: z.xor([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
  response: z.xor([AlertSchema, AlertsSchema]),
})

export const deleteSubscriptionsExternalIdAlertsHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
})

export const getSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['storage_threshold_alert'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: AlertSchema,
})

export const putSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['storage_threshold_alert'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: AlertUpdateInputSchema,
  response: AlertSchema,
})

export const deleteSubscriptionsExternalIdAlertsCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    code: z.string().meta({ examples: ['storage_threshold_alert'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: AlertSchema,
})

export const getSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: SubscriptionEntitlementsSchema,
})

export const patchSubscriptionsExternalIdEntitlementsHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: EntitlementUpdateInputSchema,
  response: SubscriptionEntitlementsSchema,
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
    feature_code: z.string().meta({ examples: ['seats'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: SubscriptionEntitlementsSchema,
})

export const deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler =
  defineHandler({
    param: z.object({
      external_id: z.string().meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
      feature_code: z.string().meta({ examples: ['seats'] }),
      privilege_code: z.string().meta({ examples: ['max_admins'] }),
    }),
    query: z.object({
      subscription_status: z
        .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
        .default('active')
        .meta({ examples: ['active'] })
        .exactOptional(),
    }),
    response: SubscriptionEntitlementsSchema,
  })

export const getSubscriptionsExternalIdFixedChargesHandler = defineHandler({
  param: z.object({ external_id: z.string().meta({ examples: ['sub_1234567890'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: FixedChargesPaginatedSchema,
})

export const getSubscriptionsExternalIdChargesHandler = defineHandler({
  param: z.object({ external_id: z.string().meta({ examples: ['sub_1234567890'] }) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: ChargesPaginatedSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: ChargeSchema,
})

export const putSubscriptionsExternalIdChargesChargeCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: SubscriptionChargeOverrideSchema,
  response: ChargeSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: ChargeFiltersPaginatedSchema,
})

export const postSubscriptionsExternalIdChargesChargeCodeFiltersHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: ChargeFilterCreateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: ChargeFilterResponseSchema,
})

export const putSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: ChargeFilterUpdateInputSchema,
  response: ChargeFilterResponseSchema,
})

export const deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    charge_code: z.string().meta({ examples: ['api_requests_charge'] }),
    filter_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: ChargeFilterResponseSchema,
})

export const getSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  response: FixedChargeSchema,
})

export const putSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler = defineHandler({
  param: z.object({
    external_id: z.string().meta({ examples: ['sub_1234567890'] }),
    fixed_charge_code: z.string().meta({ examples: ['setup_fee_charge'] }),
  }),
  query: z.object({
    subscription_status: z
      .enum(['pending', 'active', 'terminated', 'canceled', 'incomplete'])
      .default('active')
      .meta({ examples: ['active'] })
      .exactOptional(),
  }),
  json: SubscriptionFixedChargeOverrideSchema,
  response: FixedChargeSchema,
})

export const getTaxesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: TaxesPaginatedSchema,
})

export const postTaxesHandler = defineHandler({ json: TaxCreateInputSchema, response: TaxSchema })

export const getTaxesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }),
  response: TaxSchema,
})

export const putTaxesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }),
  json: TaxUpdateInputSchema,
  response: TaxSchema,
})

export const deleteTaxesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }),
  response: TaxSchema,
})

export const getUsageAttributionTypesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    role: UsageAttributionTypeRoleEnumSchema.exactOptional(),
    search_term: z
      .string()
      .meta({ examples: ['team'] })
      .exactOptional(),
  }),
  response: UsageAttributionTypesPaginatedSchema,
})

export const postUsageAttributionTypesHandler = defineHandler({
  json: UsageAttributionTypeCreateInputSchema,
  response: UsageAttributionTypeSchema,
})

export const getUsageAttributionTypesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['team'] }) }),
  response: UsageAttributionTypeSchema,
})

export const putUsageAttributionTypesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['team'] }) }),
  json: UsageAttributionTypeUpdateInputSchema,
  response: UsageAttributionTypeSchema,
})

export const deleteUsageAttributionTypesCodeHandler = defineHandler({
  param: z.object({ code: z.string().meta({ examples: ['team'] }) }),
  response: UsageAttributionTypeSchema,
})

export const getWalletsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ examples: ['EUR'] })
      .exactOptional(),
    external_customer_id: z
      .string()
      .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
      .exactOptional(),
    'billing_entity_codes[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
      .exactOptional(),
  }),
  response: WalletsPaginatedSchema,
})

export const postWalletsHandler = defineHandler({
  json: WalletCreateInputSchema,
  response: WalletSchema,
})

export const getWalletsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WalletSchema,
})

export const putWalletsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: WalletUpdateInputSchema,
  response: WalletSchema,
})

export const deleteWalletsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WalletSchema,
})

export const postWalletsLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteWalletsLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WalletMetadataResponseSchema,
})

export const patchWalletsLagoIdMetadataHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: WalletMetadataResponseSchema,
  response: WalletMetadataResponseSchema,
})

export const deleteWalletsLagoIdMetadataKeyHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
    key: z.string().meta({ examples: ['external_id'] }),
  }),
  response: WalletMetadataResponseSchema,
})

export const getWalletsLagoIdWalletTransactionsHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['pending'] })
      .exactOptional(),
    transaction_status: z
      .string()
      .meta({ examples: ['purchased'] })
      .exactOptional(),
    transaction_type: z
      .string()
      .meta({ examples: ['inbound'] })
      .exactOptional(),
    'metadata[key]': z
      .string()
      .meta({ examples: ['someValue'] })
      .exactOptional(),
  }),
  response: WalletTransactionsPaginatedSchema,
})

export const postWalletTransactionsHandler = defineHandler({
  json: WalletTransactionCreateInputSchema,
  response: WalletTransactionsSchema,
})

export const getWalletTransactionsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['bb0a27be-51f7-4f4f-aad0-2abc80534c0f'] }),
  }),
  response: WalletTransactionSchema,
})

export const postWalletTransactionsLagoIdPaymentUrlHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WalletTransactionPaymentUrlSchema,
})

export const getWalletTransactionsLagoIdConsumptionsHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: WalletTransactionConsumptionsPaginatedSchema,
})

export const getWalletTransactionsLagoIdFundingsHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: WalletTransactionFundingsPaginatedSchema,
})

export const getWebhooksPublicKeyHandler = defineHandler({})

export const getWebhooksJsonPublicKeyHandler = defineHandler({ response: WebhookPublicKeySchema })

export const getWebhookEndpointsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [20] })
      .exactOptional(),
  }),
  response: WebhookEndpointsPaginatedSchema,
})

export const postWebhookEndpointsHandler = defineHandler({
  json: WebhookEndpointCreateInputSchema,
  response: WebhookEndpointSchema,
})

export const getWebhookEndpointsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WebhookEndpointSchema,
})

export const putWebhookEndpointsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  json: WebhookEndpointUpdateInputSchema,
  response: WebhookEndpointSchema,
})

export const deleteWebhookEndpointsLagoIdHandler = defineHandler({
  param: z.object({
    lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  }),
  response: WebhookEndpointSchema,
})
